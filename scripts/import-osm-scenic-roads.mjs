import fs from 'node:fs';
import vm from 'node:vm';

const [snapshot, output] = process.argv.slice(2);
if (!snapshot || !output) throw Error('Usage: node scripts/import-osm-scenic-roads.mjs overpass.json output.json');
const assets = new URL('../dist/assets/', import.meta.url);
const read = file => fs.readFileSync(new URL(file, assets), 'utf8');
const { elements, remark } = JSON.parse(fs.readFileSync(snapshot, 'utf8'));
if (remark || !Array.isArray(elements) || !elements.length) throw Error(remark || 'Empty Overpass export');

const context = vm.createContext();
for (const asset of ['country-shapes', 'borders', 'visa-data']) {
  vm.runInContext(read(asset + '.js'), context);
}
const countryAt = vm.runInContext('(lon, lat) => visaData.iso2[countryAt(lat, lon)]', context);
const countryNames = new Intl.DisplayNames('ru', { type: 'region' });
const roadTypes = new Set(['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street']);
const restricted = new Set(['no', 'private', 'destination', 'customers', 'delivery', 'agricultural', 'forestry', 'permit', 'emergency']);
const normalized = name => name.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

function distance([x, y], [lon, lat]) {
  const rad = Math.PI / 180;
  const a = Math.sin((lat - y) * rad / 2) ** 2 +
    Math.cos(y * rad) * Math.cos(lat * rad) * Math.sin((lon - x) * rad / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(a, 1)));
}

const existing = new Map();
const existingWays = new Set();
for (const file of ['world', 'russia', 'europe', 'oceania']) {
  for (const [, name, , , url, , line] of JSON.parse(read(file + '-scenic-roads.json'))) {
    const way = url.match(/^https:\/\/(?:www\.)?openstreetmap\.org\/way\/(\d+)/);
    if (way) existingWays.add(Number(way[1]));
    const key = normalized(name);
    if (!existing.has(key)) existing.set(key, []);
    existing.get(key).push(line);
  }
}

const groups = new Map();
const seen = new Set();
for (const { type, id, tags, nodes, geometry } of elements) {
  if (type !== 'way' || seen.has(id) || existingWays.has(id) || tags?.scenic !== 'yes' ||
      !roadTypes.has(tags.highway) || restricted.has(tags.motorcar || tags.motor_vehicle || tags.vehicle || tags.access) ||
      nodes?.length !== geometry?.length || !geometry?.length || geometry.length < 2) continue;
  const name = (tags.name || tags.ref || '').trim();
  if (!normalized(name)) continue;
  const points = geometry.map(({ lon, lat }) => [lon, lat]);
  const country = countryAt(...points[Math.floor(points.length / 2)]) ||
    countryAt(...points[0]) || countryAt(...points.at(-1));
  if (!country) continue;
  seen.add(id);
  const key = country + ':' + normalized(name);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push({ id, name, country, points, start: nodes[0], end: nodes.at(-1) });
}

const roads = [];
for (const segments of groups.values()) {
  const endpointIndex = new Map();
  for (const segment of segments) {
    for (const node of new Set([segment.start, segment.end])) {
      if (!endpointIndex.has(node)) endpointIndex.set(node, []);
      endpointIndex.get(node).push(segment);
    }
  }
  const used = new Set();
  for (const segment of segments) {
    if (used.has(segment.id)) continue;
    used.add(segment.id);
    const extend = (node, points, ids) => {
      while (endpointIndex.get(node).length === 2) {
        const next = endpointIndex.get(node).find(way => !used.has(way.id));
        if (!next) break;
        used.add(next.id);
        ids.push(next.id);
        const forward = next.start === node;
        const line = forward ? next.points : [...next.points].reverse();
        points.push(...line.slice(1));
        node = forward ? next.end : next.start;
      }
    };
    const ids = [segment.id];
    const points = [...segment.points];
    extend(segment.end, points, ids);
    points.reverse();
    extend(segment.start, points, ids);
    points.reverse();
    const km = points.slice(1).reduce((total, point, index) => total + distance(points[index], point), 0);
    if (km < 0.5) continue;
    const duplicate = existing.get(normalized(segment.name))?.some(line =>
      points.some(point => line.some(other => distance(point, other) < 0.25)));
    if (duplicate) continue;
    const id = Math.min(...ids);
    const rounded = points.map(point => point.map(value => Number(value.toFixed(5))));
    const line = rounded.filter((point, index) =>
      index === 0 || point[0] !== rounded[index - 1][0] || point[1] !== rounded[index - 1][1]);
    if (line.length < 2) continue;
    roads.push(['osm-scenic-' + id, segment.name, countryNames.of(segment.country),
      '© OpenStreetMap contributors', 'https://www.openstreetmap.org/way/' + id,
      Number(km.toFixed(1)), line, { country: segment.country,
        why: 'Живописный участок по данным OpenStreetMap. Покрытие и сезонный проезд уточни перед поездкой.' }]);
  }
}
if (!roads.length) throw Error('No scenic driving roads found');
roads.sort((a, b) => b[5] - a[5] || a[0].localeCompare(b[0]));
fs.writeFileSync(output, '[\n' + roads.map(road => '  ' + JSON.stringify(road)).join(',\n') + '\n]\n');
console.log(`${elements.length} OSM ways → ${roads.length} roads in ${new Set(roads.map(road => road[7].country)).size} countries`);
