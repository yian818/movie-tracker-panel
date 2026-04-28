import { Movie, MovieCategory } from '../types/movie';

export const categories: MovieCategory[] = [
  '动作', '喜剧', '剧情', '科幻', '恐怖', '爱情', '动漫', '纪录片'
];

export const mockMovies: Movie[] = [
  {
    id: 1,
    title: '盗梦空间',
    poster: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Inception%20movie%20poster%20sci-fi%20thriller%20dreams&image_size=portrait_4_3',
    category: '科幻',
    rating: 8.8,
    userRating: 9,
    progress: 100,
    totalEpisodes: 1,
    watchedEpisodes: 1,
    description: '道姆·柯布是一位经验老道的窃贼，他在梦境共享技术的领域中是最顶尖的人才。柯布的特殊技能是在人们做梦时潜入梦境，盗取潜意识中最重要的秘密。',
    releaseYear: 2010,
    isWatching: false,
    lastWatched: '2024-01-15'
  },
  {
    id: 2,
    title: '狂飙',
    poster: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20crime%20drama%20The%20Knockout%20movie%20poster&image_size=portrait_4_3',
    category: '剧情',
    rating: 9.1,
    userRating: 8,
    progress: 75,
    totalEpisodes: 39,
    watchedEpisodes: 29,
    description: '以扫黑除恶专项斗争为背景，讲述了以刑警安欣为代表的正义力量，与黑恶势力及其保护伞展开的长达二十年的生死较量。',
    releaseYear: 2023,
    isWatching: true,
    lastWatched: '2024-04-20'
  },
  {
    id: 3,
    title: '鬼灭之刃',
    poster: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Demon%20Slayer%20Kimetsu%20no%20Yaiba%20anime%20poster%20Tanjiro&image_size=portrait_4_3',
    category: '动漫',
    rating: 8.7,
    userRating: 9,
    progress: 50,
    totalEpisodes: 44,
    watchedEpisodes: 22,
    description: '炭治郎是一位卖炭少年，某天他卖完炭回家，发现家人惨遭杀害，而唯一活下来的妹妹祢豆子也变成了鬼。炭治郎为了让妹妹变回人类，踏上了斩鬼之路。',
    releaseYear: 2019,
    isWatching: true,
    lastWatched: '2024-04-25'
  },
  {
    id: 4,
    title: '复仇者联盟4：终局之战',
    poster: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Avengers%20Endgame%20movie%20poster%20Marvel%20superheroes&image_size=portrait_4_3',
    category: '动作',
    rating: 8.4,
    userRating: null,
    progress: 0,
    totalEpisodes: 1,
    watchedEpisodes: 0,
    description: '在《复仇者联盟3：无限战争》的毁灭性事件过后，宇宙由于灭霸的行动而变得满目疮痍。无论前方将遭遇怎样的后果，复仇者联盟都必须在剩余盟友的帮助下再一次集结。',
    releaseYear: 2019,
    isWatching: false,
    lastWatched: null
  },
  {
    id: 5,
    title: '老友记',
    poster: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Friends%20TV%20show%20poster%20comedy%20six%20friends%20NYC&image_size=portrait_4_3',
    category: '喜剧',
    rating: 9.7,
    userRating: 10,
    progress: 100,
    totalEpisodes: 236,
    watchedEpisodes: 236,
    description: '莫妮卡、钱德、瑞秋、菲比、乔伊和罗斯是彼此最好的朋友，一起走过十年岁月的点点滴滴。虽然老友们各有各的性格特点，也会有矛盾和争执，但对于彼此，他们永远be there for you。',
    releaseYear: 1994,
    isWatching: false,
    lastWatched: '2023-12-20'
  },
  {
    id: 6,
    title: '泰坦尼克号',
    poster: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Titanic%20movie%20poster%20romance%20Jack%20Rose%20ocean&image_size=portrait_4_3',
    category: '爱情',
    rating: 9.4,
    userRating: 9,
    progress: 100,
    totalEpisodes: 1,
    watchedEpisodes: 1,
    description: '1912年4月10日，号称 "世界工业史上的奇迹"的豪华客轮泰坦尼克号开始了自己的处女航，从英国的南安普顿出发驶往美国纽约。',
    releaseYear: 1997,
    isWatching: false,
    lastWatched: '2024-02-14'
  },
  {
    id: 7,
    title: '流浪地球2',
    poster: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Wandering%20Earth%20II%20Chinese%20sci-fi%20movie%20poster%20space&image_size=portrait_4_3',
    category: '科幻',
    rating: 8.3,
    userRating: 8,
    progress: 30,
    totalEpisodes: 1,
    watchedEpisodes: 0,
    description: '太阳即将毁灭，人类在地球表面建造出巨大的推进器，寻找新的家园。然而宇宙之路危机四伏，为了拯救地球，流浪地球时代的年轻人再次挺身而出。',
    releaseYear: 2023,
    isWatching: false,
    lastWatched: null
  },
  {
    id: 8,
    title: '地球脉动',
    poster: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Planet%20Earth%20documentary%20nature%20wildlife%20poster&image_size=portrait_4_3',
    category: '纪录片',
    rating: 9.7,
    userRating: 9,
    progress: 60,
    totalEpisodes: 11,
    watchedEpisodes: 7,
    description: '《地球脉动》是英国广播公司（BBC）自然纪录片的又一里程碑式巨作，共11集。从南极到北极，从赤道到寒带，从非洲草原到热带雨林，再从荒凉峰顶到深邃大海。',
    releaseYear: 2006,
    isWatching: true,
    lastWatched: '2024-04-10'
  }
];
