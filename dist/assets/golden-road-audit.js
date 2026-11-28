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
const featuredRoadIds = new Set(["drive-ru-chuya","drive-ru-ladoga","drive-ru-dzhily-su","drive-ru-cola","drive-ru-kalevala","drive-ru-black-sea","drive-ru-elbrus","drive-ru-serov","drive-ru-usinsky","drive-ru-kamchatka","drive-ru-krasnaya-polyana","drive-ru-dombay","drive-ru-north-ossetia","drive-ru-lower-chuya","drive-ru-aktash-kosh","drive-ru-baikal-south","drive-ru-kolyma","drive-ru-teriberka","drive-ro-transfagarasan","drive-md-orhei","drive-ro-transalpina","drive-a814ebf2e6d9d7","drive-cfa4fbd81ce9c0","drive-eacb923da40d9b","drive-58f3021e8b6151","drive-6cf5cb13e893e2","drive-f88e75cdd73726","drive-8ca437da25060e","drive-5575564e97fcbe","drive-210b2369d02afc","drive-17898622a7638e","drive-184bf1987b8181","drive-381202fe50dcac","drive-78420fa4a085d0","drive-d4853683508fec","drive-98cc3dfee041c2","drive-70b3f01e0c1ca6","drive-fdde986e491d55","drive-9aa2c09ba42c40","drive-e9015194afc813","drive-4845dd0b54dde1","drive-b1044f2b7f888d","drive-81c323d23da828","drive-5cbdcd67d43d7e","drive-b7ed9beb05a654","drive-1950987c9c80d2","drive-29b13327376e1c","drive-8f7b1b8a628c1d","drive-4bd30cdf55a233","drive-a22883ef628369","drive-0d8252b2eeea23","drive-7d01386ccd43e0","drive-f8e40ea36c37db","drive-65410685672006","drive-8ad658c363d949","drive-b39840aac80b67","drive-0d05b078f971a2","drive-04003a65aa6437","drive-9fe8eda8bdafaa","drive-91fd1622ab4e4b","drive-4375119c59c331","drive-5381ba4cbe2f80","drive-72e60c8245ef93","drive-b9092cc375024c","drive-79f2134e7936c9","drive-0221da4d80f936","drive-c6e7a37fe91ede","drive-38492705a13630","drive-b00d3363debd53","drive-d36f80f04361d8","drive-940fd43d4f2d6f","drive-3a22203ea90fc4","drive-6510dd1868a392","drive-d6a9c6f058c893","drive-78fe5de2ab7a5c","drive-fc55b85950ccf3","drive-ea71212040c678","drive-7fddf2f5b7da19","drive-0a8248e4ae6d53","drive-35b14052588ab6","drive-83be97f4086c1d","drive-b7051be451788e","drive-76b328526f9d4f","drive-d0a7c24484efa0","drive-7a5d806250b69d","drive-45676d3e46157e","drive-52c383137742af","drive-7aa1d57a02dbca","drive-6b36101e42deee","drive-286e4a9309f53e","drive-e5a13e18d71648","drive-866729702876d4","drive-d16301b708121c","drive-840b6da39d4f01","drive-6f3398bccc0234","drive-e38d6d49114dcb","drive-5414db59cce152","drive-68d6b07d985bbf","drive-1ae21f0056247e","drive-91cffdb2816a34","drive-f711181195d412","drive-3afc794d25446d","drive-a74ce96e721902","drive-5c174df064d682","drive-1b53e9cb8c792f","drive-ec970fa15eb91c","drive-4c4d5c90dd6837","drive-e697d1ce92f588","drive-cb6c0c54fc6358","drive-cbc770327f0fa9","drive-cc8e9c4cb6357b","drive-46d128660bb4a2","drive-48e6d9752170da","drive-085f040b0d1af8","drive-8d15e2d9e504cb","drive-01778e8a571bf2","drive-21f7ef1e2d0110","drive-1ef2c9233bc5f9","drive-480f8e12d90c50","drive-25071907b2c89b","drive-21658d9ec5ec55","drive-97c0d611e34d41","drive-3102804a9e6f78","drive-ee8804eb36be32","drive-70cdbfef989459","drive-b5378a0e17d701","drive-96a3b3932436e9","drive-826646245cffb8","drive-2116b06ba18eb6","drive-90654880bd6568","drive-8f61f91218cf33","drive-d93858d15ce82e","drive-5f9c1cb4e8196e","drive-809a36ef83e8e7","drive-4d18e50b40a990","drive-4774bfd319baf9","drive-2d2c859948686d","drive-33bcf7ef161c94","drive-43e1ad1a4acce6","drive-e95368fca391b2","drive-12667974eafd29","drive-e239a6af99725a","drive-fa7a6d5a50aed7","drive-31f543b48001ed","drive-8ee2b564a4b43d","drive-dcf79fe6780c3f","drive-ef9198dd6e17fb","drive-b3b586600dfa24","drive-a1611cea672fbe","drive-266eafe9b0951d","drive-6345b5c6bb834d","drive-2d532f201d3db1","drive-625f699a461f13","drive-79f51b0ec167c9","drive-cb8ee2a322a4da","drive-1f3a29f03dc7c1","drive-5988d45916046e","drive-cd77cf622e8331","drive-2c51e41308c98d","drive-e808d4db23a777","drive-fb479b13e27d5e","drive-7bd97bb2af1cce","drive-207dcfdeb11bee","drive-8a5eb0703ec0d3","drive-4a71c1d24b306f","drive-3f494dad1b2ab0","drive-a39ae6e123fb73","drive-d25abd04c6a1ab","drive-747eeef468d92c","drive-1ad1250c5b27cf","drive-8bfc8b8c1b2913","drive-e8e39703f3de15","drive-4771d5c27f9a07","drive-980e2b66625494","drive-dae7c6280d2171","drive-2559f976e62729","drive-f93aab3118b137","drive-263bad3b4714de","drive-1f2e414f27be26","drive-b94e81ef1d8bca","drive-1e72d477163bff","drive-7423083d290b47","drive-f9154dc81efaa3","drive-3e5132d7d6287c","drive-69ffa65c070a33","drive-01658388e057e0","drive-74966dd5eb1dac","drive-0630a11ca22a2a","drive-447d002870c9bc","drive-28f97bbc39bf93","drive-8d7974e0135875","drive-7278205703e7be","drive-d851b9b1487f6d","drive-2504efd31e45c9","drive-688b45b8fdbc4d","drive-0c233ffce187ce","drive-74f823ffa3ed13","drive-d50ee1ba7de3ed","drive-ee81bbefa9a59f","drive-08137e621ffeb1","drive-891373e77f4cf3","drive-1b34ae9a22e998","drive-05db531e3c94b8","drive-eedf5cefa7b8b4","drive-2e85e8e94912e6","drive-a57e2138787b22","drive-709e24f9f3cfd8","drive-33836289c55add","drive-380480f6d0fdaa","drive-a5c2779d94644b","drive-f820b75b073a39","drive-2adf9fb8ae32ca","drive-b71717b7dfd808","drive-c173b5f4d64dd2","drive-764d152112923a","drive-ad77112d0f37e9","drive-c3745ff872e79a","drive-787658601fb772","drive-6deb962981de39","drive-708d45c46e9059","drive-c85d0d99130275","drive-8387dcffa6491e","drive-d264f313473a41","drive-54021a7d9a2e2f","drive-4d618339c986eb","drive-92b326c378cb87","drive-1fadfb8aa7a90b","drive-05ae7975cfe64e","drive-49649ddfd2e1ee","drive-300a32f6ee773c","drive-28494bc82b44cc","drive-5bc58666e5ddc2","drive-0a6c820aa7f765","drive-6e9292dab0654d","drive-b2fe44428a0609","drive-b4b4fd9fe171eb","drive-086da7cb186c01","drive-5dfc21452a4e60","drive-0eb9029175b37b","drive-61b877dac33404","drive-kg-issyk-south","drive-kg-issyk-north","drive-tj-pamir-west","drive-am-vayots-dzor","drive-am-goris-tatev","drive-uz-chimgan-charvak","drive-az-guba-khinalig","drive-kg-too-ashuu","drive-kg-jeti-oguz","drive-tj-pamir-east","drive-by-braslav","drive-ru-tunka","route-0","route-1","route-3","route-4","route-5","route-8","route-9","route-10","route-11","route-12","route-13","route-14","route-16","route-18","route-19","route-22","route-24","route-25","route-29","route-32","route-34","route-36","route-40","route-46","route-47","route-48","route-49","route-50","route-53","route-58","route-60","route-61","route-62","route-63","route-64","route-65","route-66","route-67","route-68","route-69","route-70","route-71","route-72","route-73","route-74","route-75","route-76","route-77","route-78","route-79","route-80","route-82","route-83","route-84","route-85","route-86","route-87","route-88","route-90","route-91","route-93","route-94","route-95","route-96","route-97","route-98","route-99","route-100","route-101","route-102","route-104","route-105","route-106","route-107","route-108","route-109","route-110","route-111","route-112","route-113","route-114","route-115","route-116"]);
