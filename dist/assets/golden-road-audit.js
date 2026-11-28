const goldenRoadAudit = {
  "drive-ru-chuya": {
    "name": "Чуйский тракт · Онгудай — Акташ",
    "eligible": true,
    "km": 155.2,
    "points": 2693,
    "turnDensity": 60,
    "viewCount": 1,
    "withPhoto": 4,
    "stops": 4,
    "surface": "unknown",
    "surfaceSource": null,
    "source": "https://altai.travel/tourism/tours/chuyskiy-trakt",
    "scores": {
      "balanced": 62,
      "scenic": 63,
      "twisty": 60
    }
  },
  "drive-ru-ladoga": {
    "name": "А-121 · Вдоль Ладоги до Рускеалы",
    "eligible": true,
    "km": 153.3,
    "points": 2285,
    "turnDensity": 48,
    "viewCount": 1,
    "withPhoto": 4,
    "stops": 4,
    "surface": "unknown",
    "surfaceSource": null,
    "source": "https://sortavala.city/blog/177-kak-dobratsya-iz-priozerska-v-sortavala/",
    "scores": {
      "balanced": 57,
      "scenic": 61,
      "twisty": 52
    }
  },
  "drive-ru-dzhily-su": {
    "name": "Серпантин Кисловодск — Джилы-Су",
    "eligible": true,
    "km": 83.5,
    "points": 1782,
    "turnDensity": 163,
    "viewCount": 1,
    "withPhoto": 3,
    "stops": 3,
    "surface": "easy",
    "surfaceSource": "https://kavkaz.travel/touristRoutes/47",
    "source": "https://kavkaz.travel/touristRoutes/47",
    "scores": {
      "balanced": 79,
      "scenic": 72,
      "twisty": 90
    }
  },
  "drive-ru-kalevala": {
    "name": "86К-3 · Кемь — Калевала",
    "eligible": true,
    "km": 181.1,
    "points": 1377,
    "turnDensity": 30,
    "viewCount": 2,
    "withPhoto": 2,
    "stops": 2,
    "surface": "unknown",
    "surfaceSource": null,
    "source": "https://experience.tripster.ru/journal/articles/samye-krasivye-dorogi-rossii/",
    "scores": {
      "balanced": 57,
      "scenic": 67,
      "twisty": 41
    }
  },
  "drive-ru-serov": {
    "name": "Серовский тракт · через уральскую тайгу",
    "eligible": true,
    "km": 347.4,
    "points": 2233,
    "turnDensity": 7,
    "viewCount": 1,
    "withPhoto": 4,
    "stops": 4,
    "surface": "unknown",
    "surfaceSource": null,
    "source": "https://experience.tripster.ru/journal/articles/samye-krasivye-dorogi-rossii/",
    "scores": {
      "balanced": 43,
      "scenic": 55,
      "twisty": 26
    }
  },
  "drive-ru-krasnaya-polyana": {
    "name": "А-149 · Адлер — Красная Поляна",
    "eligible": true,
    "km": 49.3,
    "points": 969,
    "turnDensity": 58,
    "viewCount": 1,
    "withPhoto": 3,
    "stops": 3,
    "surface": "unknown",
    "surfaceSource": null,
    "source": "https://travel.yandex.ru/journal/10-zhivopisnyh-avtomarshrutov-rossii-i-zarubezhya/",
    "scores": {
      "balanced": 60,
      "scenic": 61,
      "twisty": 57
    }
  },
  "drive-ru-north-ossetia": {
    "name": "Кармадонское ущелье · Владикавказ — Даргавс",
    "eligible": true,
    "km": 55.8,
    "points": 1253,
    "turnDensity": 161,
    "viewCount": 2,
    "withPhoto": 3,
    "stops": 3,
    "surface": "unknown",
    "surfaceSource": null,
    "source": "https://etokavkaz.ru/nestandartnyi-marshrut/krasivo-edem-samye-zhivopisnye-avtomobilnye-marshruty-kavkaza",
    "scores": {
      "balanced": 83,
      "scenic": 79,
      "twisty": 88
    }
  },
  "drive-ru-aktash-kosh": {
    "name": "Чуйский тракт · Акташ — Кош-Агач",
    "eligible": true,
    "km": 102.9,
    "points": 1259,
    "turnDensity": 40,
    "viewCount": 2,
    "withPhoto": 2,
    "stops": 2,
    "surface": "unknown",
    "surfaceSource": null,
    "source": "https://experience.tripster.ru/journal/articles/samye-krasivye-dorogi-rossii/",
    "scores": {
      "balanced": 60,
      "scenic": 69,
      "twisty": 47
    }
  }
};
const featuredRoadIds = new Set(["drive-ru-chuya","drive-ru-ladoga","drive-ru-dzhily-su","drive-ru-cola","drive-ru-kalevala","drive-ru-elbrus","drive-ru-serov","drive-ru-usinsky","drive-ru-kamchatka","drive-ru-krasnaya-polyana","drive-ru-dombay","drive-ru-north-ossetia","drive-ru-lower-chuya","drive-ru-aktash-kosh","drive-ru-baikal-south","drive-ru-kolyma","drive-ru-teriberka","drive-md-orhei","drive-f88e75cdd73726","drive-381202fe50dcac","drive-d4853683508fec","drive-9fe8eda8bdafaa","drive-b9092cc375024c","drive-a39ae6e123fb73","drive-891373e77f4cf3","drive-eedf5cefa7b8b4","drive-a57e2138787b22","drive-ad77112d0f37e9","drive-c3745ff872e79a","drive-54021a7d9a2e2f","drive-kg-issyk-south","drive-kg-issyk-north","drive-tj-pamir-west","drive-am-vayots-dzor","drive-am-goris-tatev","drive-uz-chimgan-charvak","drive-az-guba-khinalig","drive-kg-jeti-oguz","drive-tj-pamir-east","drive-by-braslav","drive-ru-tunka","route-0","route-63","route-64","route-65","route-73","route-74","route-83","route-84","route-88","route-91","route-94","route-95","route-97","route-99","route-100","route-101","route-104","route-106","route-107","route-112","route-113"]);
