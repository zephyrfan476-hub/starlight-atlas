// =============================================================================
// World Travel Globe — Chinese Country Dictionary & Global Cities Database
// =============================================================================
(function (global) {
  'use strict';

  // Map Natural Earth country ID -> Chinese name
  const COUNTRY_ZH = {
    '156': '中国', '158': '中国',
    '392': '日本', '410': '韩国', '408': '朝鲜', '496': '蒙古',
    '764': '泰国', '704': '越南', '458': '马来西亚', '360': '印度尼西亚',
    '608': '菲律宾', '116': '柬埔寨', '418': '老挝', '104': '缅甸',
    '096': '文莱', '626': '东帝汶',
    '356': '印度', '524': '尼泊尔', '144': '斯里兰卡', '064': '不丹',
    '050': '孟加拉国', '586': '巴基斯坦', '004': '阿富汗',
    '398': '哈萨克斯坦', '860': '乌兹别克斯坦', '417': '吉尔吉斯斯坦',
    '762': '塔吉克斯坦', '795': '土库曼斯坦',
    '784': '阿联酋', '634': '卡塔尔', '682': '沙特阿拉伯', '512': '阿曼',
    '414': '科威特', '400': '约旦', '376': '以色列', '275': '巴勒斯坦',
    '422': '黎巴嫩', '760': '叙利亚', '368': '伊拉克', '364': '伊朗', '887': '也门',
    '792': '土耳其', '196': '塞浦路斯', 'N. Cyprus': '北塞浦路斯',
    '268': '格鲁吉亚', '051': '亚美尼亚', '031': '阿塞拜疆',
    '250': '法国', '380': '意大利', '826': '英国', '276': '德国',
    '724': '西班牙', '620': '葡萄牙', '756': '瑞士', '040': '奥地利',
    '528': '荷兰', '056': '比利时', '442': '卢森堡', '372': '爱尔兰',
    '352': '冰岛', '578': '挪威', '752': '瑞典', '246': '芬兰', '208': '丹麦',
    '300': '希腊', '191': '克罗地亚', '705': '斯洛文尼亚', '203': '捷克',
    '703': '斯洛伐克', '348': '匈牙利', '616': '波兰', '642': '罗马尼亚',
    '100': '保加利亚', '688': '塞尔维亚', '070': '波黑', '499': '黑山',
    '008': '阿尔巴尼亚', '807': '北马其顿', 'Kosovo': '科索沃',
    '804': '乌克兰', '112': '白俄罗斯', '498': '摩尔多瓦',
    '440': '立陶宛', '428': '拉脱维亚', '233': '爱沙尼亚',
    '643': '俄罗斯',
    '840': '美国', '124': '加拿大', '484': '墨西哥', '304': '格陵兰',
    '192': '古巴', '388': '牙买加', '044': '巴哈马', '214': '多米尼加',
    '332': '海地', '630': '波多黎各', '780': '特立尼达和多巴哥',
    '188': '哥斯达黎加', '591': '巴拿马', '320': '危地马拉', '084': '伯利兹',
    '340': '洪都拉斯', '222': '萨尔瓦多', '558': '尼加拉瓜',
    '076': '巴西', '032': '阿根廷', '152': '智利', '604': '秘鲁',
    '170': '哥伦比亚', '218': '厄瓜多尔', '068': '玻利维亚', '858': '乌拉圭',
    '600': '巴拉圭', '862': '委内瑞拉', '328': '圭亚那', '740': '苏里南',
    '238': '福克兰群岛',
    '036': '澳大利亚', '554': '新西兰', '242': '斐济', '598': '巴布亚新几内亚',
    '540': '新喀里多尼亚', '090': '所罗门群岛', '548': '瓦努阿图',
    '818': '埃及', '504': '摩洛哥', '788': '突尼斯', '012': '阿尔及利亚',
    '434': '利比亚', '732': '西撒哈拉',
    '710': '南非', '404': '肯尼亚', '834': '坦桑尼亚', '516': '纳米比亚',
    '072': '博茨瓦纳', '716': '津巴布韦', '894': '赞比亚', '450': '马达加斯加',
    '231': '埃塞俄比亚', '800': '乌干达', '646': '卢旺达', '566': '尼日利亚',
    '288': '加纳', '686': '塞内加尔', '384': '科特迪瓦', '120': '喀麦隆',
    '024': '安哥拉', '508': '莫桑比克', '454': '马拉维', '748': '斯威士兰',
    '426': '莱索托', '180': '刚果(金)', '178': '刚果(布)', '266': '加蓬',
    '226': '赤道几内亚', '140': '中非', '148': '乍得', '562': '尼日尔',
    '466': '马里', '478': '毛里塔尼亚', '854': '布基纳法索', '204': '贝宁',
    '768': '多哥', '324': '几内亚', '624': '几内亚比绍', '694': '塞拉利昂',
    '430': '利比里亚', '270': '冈比亚', '729': '苏丹', '728': '南苏丹',
    '232': '厄立特里亚', '262': '吉布提', '706': '索马里', 'Somaliland': '索马里兰',
    '108': '布隆迪',
    '010': '南极洲', '260': '法属南部领地',
  };

  // Curated major travel cities: [id, 中文名, lng, lat, enName]
  const COUNTRY_CITIES = {
    '156': [
      ['beijing', '北京', 116.407, 39.904, 'Beijing'],
      ['shanghai', '上海', 121.474, 31.230, 'Shanghai'],
      ['guangzhou', '广州', 113.264, 23.129, 'Guangzhou'],
      ['shenzhen', '深圳', 114.058, 22.543, 'Shenzhen'],
      ['hangzhou', '杭州', 120.155, 30.274, 'Hangzhou'],
      ['chengdu', '成都', 104.066, 30.572, 'Chengdu'],
      ['chongqing', '重庆', 106.551, 29.563, 'Chongqing'],
      ['xian', '西安', 108.940, 34.342, 'Xi\'an'],
      ['nanjing', '南京', 118.797, 32.060, 'Nanjing'],
      ['suzhou', '苏州', 120.585, 31.299, 'Suzhou'],
      ['wuhan', '武汉', 114.305, 30.593, 'Wuhan'],
      ['changsha', '长沙', 112.939, 28.228, 'Changsha'],
      ['xiamen', '厦门', 118.089, 24.479, 'Xiamen'],
      ['qingdao', '青岛', 120.383, 36.067, 'Qingdao'],
      ['dali', '大理', 100.225, 25.589, 'Dali'],
      ['lijiang', '丽江', 100.233, 26.872, 'Lijiang'],
      ['lhasa', '拉萨', 91.117, 29.647, 'Lhasa'],
      ['sanya', '三亚', 109.512, 18.253, 'Sanya'],
      ['harbin', '哈尔滨', 126.535, 45.803, 'Harbin'],
      ['urumqi', '乌鲁木齐', 87.617, 43.825, 'Urumqi'],
      ['hongkong', '香港', 114.169, 22.319, 'Hong Kong'],
      ['macau', '澳门', 113.544, 22.199, 'Macau'],
      ['taipei', '台北', 121.565, 25.033, 'Taipei'],
      ['kaohsiung', '高雄', 120.301, 22.627, 'Kaohsiung'],
    ],
    '392': [
      ['tokyo', '东京', 139.692, 35.689, 'Tokyo'],
      ['kyoto', '京都', 135.768, 35.012, 'Kyoto'],
      ['osaka', '大阪', 135.502, 34.694, 'Osaka'],
      ['sapporo', '札幌', 141.354, 43.062, 'Sapporo'],
      ['fukuoka', '福冈', 130.402, 33.590, 'Fukuoka'],
      ['nara', '奈良', 135.805, 34.685, 'Nara'],
      ['nagoya', '名古屋', 136.907, 35.181, 'Nagoya'],
      ['yokohama', '横滨', 139.638, 35.444, 'Yokohama'],
      ['hakone', '箱根', 139.107, 35.232, 'Hakone'],
      ['naha', '冲绳·那霸', 127.681, 26.212, 'Okinawa'],
      ['hiroshima', '广岛', 132.455, 34.385, 'Hiroshima'],
      ['kanazawa', '金泽', 136.656, 36.561, 'Kanazawa'],
    ],
    '410': [
      ['seoul', '首尔', 126.978, 37.567, 'Seoul'],
      ['busan', '釜山', 129.076, 35.180, 'Busan'],
      ['jeju', '济州岛', 126.531, 33.499, 'Jeju'],
      ['incheon', '仁川', 126.705, 37.456, 'Incheon'],
      ['gyeongju', '庆州', 129.225, 35.856, 'Gyeongju'],
      ['gangneung', '江陵', 128.876, 37.752, 'Gangneung'],
    ],
    '764': [
      ['bangkok', '曼谷', 100.502, 13.756, 'Bangkok'],
      ['chiangmai', '清迈', 98.985, 18.788, 'Chiang Mai'],
      ['phuket', '普吉岛', 98.392, 7.880, 'Phuket'],
      ['pattaya', '芭提雅', 100.882, 12.924, 'Pattaya'],
      ['krabi', '甲米', 98.906, 8.086, 'Krabi'],
      ['samui', '苏梅岛', 100.014, 9.512, 'Koh Samui'],
      ['chiangrai', '清莱', 99.841, 19.910, 'Chiang Rai'],
    ],
    '704': [
      ['hanoi', '河内', 105.854, 21.028, 'Hanoi'],
      ['hcmc', '胡志明市', 106.660, 10.763, 'Ho Chi Minh City'],
      ['danang', '岘港', 108.202, 16.054, 'Da Nang'],
      ['nhatrang', '芽庄', 109.197, 12.239, 'Nha Trang'],
      ['phuquoc', '富国岛', 103.984, 10.227, 'Phu Quoc'],
      ['dalat', '大叻', 108.458, 11.940, 'Da Lat'],
    ],
    '458': [
      ['kualalumpur', '吉隆坡', 101.687, 3.139, 'Kuala Lumpur'],
      ['penang', '槟城', 100.333, 5.416, 'Penang'],
      ['kk', '亚庇(沙巴)', 116.075, 5.980, 'Kota Kinabalu'],
      ['malacca', '马六甲', 102.250, 2.189, 'Malacca'],
      ['langkawi', '兰卡威', 99.843, 6.350, 'Langkawi'],
      ['singapore', '新加坡(毗邻)', 103.820, 1.352, 'Singapore'],
    ],
    '360': [
      ['bali', '巴厘岛', 115.189, -8.409, 'Bali'],
      ['jakarta', '雅加达', 106.846, -6.209, 'Jakarta'],
      ['yogyakarta', '日惹', 110.369, -7.796, 'Yogyakarta'],
      ['surabaya', '泗水', 112.752, -7.258, 'Surabaya'],
      ['lombok', '龙目岛', 116.325, -8.650, 'Lombok'],
    ],
    '608': [
      ['manila', '马尼拉', 120.984, 14.599, 'Manila'],
      ['cebu', '宿务', 123.885, 10.316, 'Cebu'],
      ['boracay', '长滩岛', 121.924, 11.967, 'Boracay'],
      ['palawan', '巴拉望', 118.738, 9.835, 'Palawan'],
    ],
    '116': [
      ['siemreap', '暹粒(吴哥)', 103.867, 13.363, 'Siem Reap'],
      ['phnompenh', '金边', 104.928, 11.556, 'Phnom Penh'],
      ['sihanouk', '西哈努克', 103.529, 10.625, 'Sihanoukville'],
    ],
    '144': [
      ['colombo', '科伦坡', 79.861, 6.927, 'Colombo'],
      ['kandy', '康提', 80.634, 7.291, 'Kandy'],
      ['galle', '加勒', 80.221, 6.054, 'Galle'],
      ['ella', '埃勒', 81.047, 6.867, 'Ella'],
    ],
    '524': [
      ['kathmandu', '加德满都', 85.324, 27.717, 'Kathmandu'],
      ['pokhara', '博卡拉', 83.986, 28.209, 'Pokhara'],
      ['chitwan', '奇特旺', 84.430, 27.529, 'Chitwan'],
    ],
    '356': [
      ['delhi', '新德里', 77.209, 28.614, 'New Delhi'],
      ['mumbai', '孟买', 72.878, 19.076, 'Mumbai'],
      ['jaipur', '斋浦尔', 75.787, 26.912, 'Jaipur'],
      ['agra', '阿格拉', 78.008, 27.177, 'Agra'],
      ['goa', '果阿', 74.124, 15.299, 'Goa'],
      ['varanasi', '瓦拉纳西', 82.974, 25.318, 'Varanasi'],
    ],
    '784': [
      ['dubai', '迪拜', 55.271, 25.205, 'Dubai'],
      ['abudhabi', '阿布扎比', 54.377, 24.454, 'Abu Dhabi'],
      ['sharjah', '沙迦', 55.421, 25.346, 'Sharjah'],
    ],
    '792': [
      ['istanbul', '伊斯坦布尔', 28.978, 41.008, 'Istanbul'],
      ['cappadocia', '卡帕多奇亚', 34.829, 38.643, 'Cappadocia'],
      ['antalya', '安塔利亚', 30.713, 36.897, 'Antalya'],
      ['izmir', '伊兹密尔', 27.143, 38.424, 'Izmir'],
      ['fethiye', '费特希耶', 29.116, 36.622, 'Fethiye'],
      ['ankara', '安卡拉', 32.860, 39.933, 'Ankara'],
    ],
    '818': [
      ['cairo', '开罗', 31.236, 30.044, 'Cairo'],
      ['luxor', '卢克索', 32.640, 25.687, 'Luxor'],
      ['aswan', '阿斯旺', 32.899, 24.089, 'Aswan'],
      ['alexandria', '亚历山大', 29.919, 31.200, 'Alexandria'],
      ['hurghada', '赫尔格达', 33.812, 27.258, 'Hurghada'],
    ],
    '504': [
      ['marrakesh', '马拉喀什', -7.981, 31.630, 'Marrakesh'],
      ['casablanca', '卡萨布兰卡', -7.589, 33.573, 'Casablanca'],
      ['chefchaouen', '舍夫沙万', -5.268, 35.169, 'Chefchaouen'],
      ['fes', '菲斯', -5.000, 34.033, 'Fes'],
      ['merzouga', '撒哈拉·梅尔祖卡', -4.013, 31.080, 'Merzouga'],
    ],
    '250': [
      ['paris', '巴黎', 2.352, 48.857, 'Paris'],
      ['nice', '尼斯', 7.262, 43.710, 'Nice'],
      ['lyon', '里昂', 4.836, 45.764, 'Lyon'],
      ['marseille', '马赛', 5.370, 43.297, 'Marseille'],
      ['bordeaux', '波尔多', -0.579, 44.838, 'Bordeaux'],
      ['strasbourg', '斯特拉斯堡', 7.752, 48.573, 'Strasbourg'],
      ['avignon', '阿维尼翁(普罗旺斯)', 4.806, 43.949, 'Avignon'],
      ['annecy', '安纳西', 6.129, 45.899, 'Annecy'],
    ],
    '380': [
      ['rome', '罗马', 12.496, 41.903, 'Rome'],
      ['milan', '米兰', 9.190, 45.464, 'Milan'],
      ['venice', '威尼斯', 12.316, 45.441, 'Venice'],
      ['florence', '佛罗伦萨', 11.256, 43.770, 'Florence'],
      ['naples', '那不勒斯', 14.268, 40.852, 'Naples'],
      ['amalfi', '阿马尔菲', 14.603, 40.634, 'Amalfi'],
      ['cinqueterre', '五渔村', 9.710, 44.127, 'Cinque Terre'],
      ['palermo', '西西里·巴勒莫', 13.361, 38.116, 'Palermo'],
    ],
    '826': [
      ['london', '伦敦', -0.128, 51.507, 'London'],
      ['edinburgh', '爱丁堡', -3.188, 55.953, 'Edinburgh'],
      ['manchester', '曼彻斯特', -2.243, 53.481, 'Manchester'],
      ['oxford', '牛津', -1.258, 51.752, 'Oxford'],
      ['cambridge', '剑桥', 0.122, 52.205, 'Cambridge'],
      ['york', '约克', -1.080, 53.960, 'York'],
      ['bath', '巴斯', -2.359, 51.378, 'Bath'],
      ['glasgow', '格拉斯哥', -4.252, 55.864, 'Glasgow'],
    ],
    '276': [
      ['berlin', '柏林', 13.405, 52.520, 'Berlin'],
      ['munich', '慕尼黑', 11.582, 48.135, 'Munich'],
      ['frankfurt', '法兰克福', 8.682, 50.111, 'Frankfurt'],
      ['hamburg', '汉堡', 9.994, 53.551, 'Hamburg'],
      ['cologne', '科隆', 6.960, 50.938, 'Cologne'],
      ['heidelberg', '海德堡', 8.672, 49.399, 'Heidelberg'],
      ['dresden', '德累斯顿', 13.737, 51.050, 'Dresden'],
    ],
    '724': [
      ['barcelona', '巴塞罗那', 2.173, 41.385, 'Barcelona'],
      ['madrid', '马德里', -3.704, 40.417, 'Madrid'],
      ['seville', '塞维利亚', -5.984, 37.389, 'Seville'],
      ['granada', '格拉纳达', -3.599, 37.177, 'Granada'],
      ['valencia', '瓦伦西亚', -0.376, 39.470, 'Valencia'],
      ['bilbao', '毕尔巴鄂', -2.935, 43.263, 'Bilbao'],
    ],
    '620': [
      ['lisbon', '里斯本', -9.139, 38.722, 'Lisbon'],
      ['porto', '波尔图', -8.629, 41.158, 'Porto'],
      ['faro', '法鲁(阿尔加维)', -7.930, 37.019, 'Faro'],
      ['coimbra', '科英布拉', -8.410, 40.203, 'Coimbra'],
    ],
    '756': [
      ['zurich', '苏黎世', 8.542, 47.377, 'Zurich'],
      ['geneva', '日内瓦', 6.143, 46.204, 'Geneva'],
      ['interlaken', '因特拉肯', 7.863, 46.686, 'Interlaken'],
      ['lucerne', '卢塞恩', 8.309, 47.050, 'Lucerne'],
      ['zermatt', '采尔马特', 7.749, 46.021, 'Zermatt'],
      ['bern', '伯尔尼', 7.447, 46.948, 'Bern'],
    ],
    '040': [
      ['vienna', '维也纳', 16.374, 48.208, 'Vienna'],
      ['salzburg', '萨尔茨堡', 13.055, 47.809, 'Salzburg'],
      ['hallstatt', '哈尔施塔特', 13.649, 47.562, 'Hallstatt'],
      ['innsbruck', '因斯布鲁克', 11.404, 47.269, 'Innsbruck'],
    ],
    '528': [
      ['amsterdam', '阿姆斯特丹', 4.904, 52.368, 'Amsterdam'],
      ['rotterdam', '鹿特丹', 4.478, 51.924, 'Rotterdam'],
      ['hague', '海牙', 4.301, 52.071, 'The Hague'],
      ['giethoorn', '羊角村', 6.078, 52.740, 'Giethoorn'],
      ['utrecht', '乌得勒支', 5.121, 52.091, 'Utrecht'],
    ],
    '056': [
      ['brussels', '布鲁塞尔', 4.352, 50.850, 'Brussels'],
      ['bruges', '布鲁日', 3.225, 51.209, 'Bruges'],
      ['ghent', '根特', 3.717, 51.054, 'Ghent'],
      ['antwerp', '安特卫普', 4.403, 51.219, 'Antwerp'],
    ],
    '203': [
      ['prague', '布拉格', 14.438, 50.076, 'Prague'],
      ['ck', 'CK小镇(克鲁姆洛夫)', 14.315, 48.813, 'Cesky Krumlov'],
      ['brno', '布尔诺', 16.607, 49.195, 'Brno'],
      ['kv', '卡罗维发利', 12.872, 50.232, 'Karlovy Vary'],
    ],
    '348': [
      ['budapest', '布达佩斯', 19.040, 47.498, 'Budapest'],
      ['balaton', '巴拉顿湖', 17.734, 46.830, 'Lake Balaton'],
      ['eger', '埃格尔', 20.377, 47.903, 'Eger'],
    ],
    '300': [
      ['athens', '雅典', 23.728, 37.984, 'Athens'],
      ['santorini', '圣托里尼', 25.462, 36.393, 'Santorini'],
      ['mykonos', '米科诺斯', 25.329, 37.447, 'Mykonos'],
      ['crete', '克里特岛', 25.144, 35.339, 'Crete'],
      ['rhodes', '罗德岛', 28.223, 36.435, 'Rhodes'],
    ],
    '191': [
      ['dubrovnik', '杜布罗夫尼克', 18.094, 42.651, 'Dubrovnik'],
      ['split', '斯普利特', 16.440, 43.508, 'Split'],
      ['zagreb', '萨格勒布', 15.982, 45.815, 'Zagreb'],
      ['zadar', '扎达尔', 15.231, 44.119, 'Zadar'],
    ],
    '352': [
      ['reykjavik', '雷克雅未克', -21.943, 64.147, 'Reykjavik'],
      ['vik', '维克黑沙滩', -19.006, 63.419, 'Vik'],
      ['akureyri', '阿克雷里', -18.090, 65.684, 'Akureyri'],
      ['hofn', '赫本(冰河湖)', -15.202, 64.254, 'Hofn'],
    ],
    '578': [
      ['oslo', '奥斯陆', 10.752, 59.914, 'Oslo'],
      ['bergen', '卑尔根', 5.322, 60.391, 'Bergen'],
      ['tromso', '特罗姆瑟(极光)', 18.955, 69.649, 'Tromso'],
      ['lofoten', '罗弗敦群岛', 13.638, 68.209, 'Lofoten'],
      ['stavanger', '斯塔万格', 5.733, 58.970, 'Stavanger'],
    ],
    '752': [
      ['stockholm', '斯德哥尔摩', 18.069, 59.329, 'Stockholm'],
      ['gothenburg', '哥德堡', 11.975, 57.709, 'Gothenburg'],
      ['kiruna', '基律纳(极光)', 20.225, 67.856, 'Kiruna'],
      ['malmo', '马尔默', 13.004, 55.605, 'Malmo'],
    ],
    '246': [
      ['helsinki', '赫尔辛基', 24.938, 60.170, 'Helsinki'],
      ['rovaniemi', '罗瓦涅米(圣诞村)', 25.729, 66.504, 'Rovaniemi'],
      ['turku', '图尔库', 22.267, 60.452, 'Turku'],
      ['tampere', '坦佩雷', 23.761, 61.498, 'Tampere'],
    ],
    '208': [
      ['copenhagen', '哥本哈根', 12.568, 55.676, 'Copenhagen'],
      ['aarhus', '奥胡斯', 10.204, 56.163, 'Aarhus'],
      ['odense', '欧登塞', 10.402, 55.404, 'Odense'],
    ],
    '372': [
      ['dublin', '都柏林', -6.260, 53.350, 'Dublin'],
      ['galway', '高威', -9.057, 53.271, 'Galway'],
      ['cork', '科克', -8.476, 51.899, 'Cork'],
    ],
    '616': [
      ['warsaw', '华沙', 21.012, 52.230, 'Warsaw'],
      ['krakow', '克拉科夫', 19.945, 50.065, 'Krakow'],
      ['gdansk', '格但斯克', 18.647, 54.352, 'Gdansk'],
    ],
    '643': [
      ['moscow', '莫斯科', 37.617, 55.756, 'Moscow'],
      ['spb', '圣彼得堡', 30.335, 59.934, 'Saint Petersburg'],
      ['murmansk', '摩尔曼斯克', 33.083, 68.959, 'Murmansk'],
      ['irkutsk', '伊尔库茨克(贝加尔湖)', 104.281, 52.287, 'Irkutsk'],
      ['vladivostok', '海参崴', 131.886, 43.116, 'Vladivostok'],
      ['sochi', '索契', 39.730, 43.603, 'Sochi'],
    ],
    '840': [
      ['nyc', '纽约', -74.006, 40.713, 'New York'],
      ['la', '洛杉矶', -118.244, 34.052, 'Los Angeles'],
      ['sf', '旧金山', -122.419, 37.775, 'San Francisco'],
      ['chicago', '芝加哥', -87.630, 41.878, 'Chicago'],
      ['seattle', '西雅图', -122.332, 47.606, 'Seattle'],
      ['boston', '波士顿', -71.059, 42.360, 'Boston'],
      ['dc', '华盛顿', -77.037, 38.907, 'Washington D.C.'],
      ['miami', '迈阿密', -80.192, 25.762, 'Miami'],
      ['vegas', '拉斯维加斯', -115.140, 36.170, 'Las Vegas'],
      ['orlando', '奥兰多', -81.379, 28.538, 'Orlando'],
      ['neworleans', '新奥尔良', -90.072, 29.951, 'New Orleans'],
      ['denver', '丹佛', -104.990, 39.739, 'Denver'],
    ],
    '124': [
      ['vancouver', '温哥华', -123.121, 49.283, 'Vancouver'],
      ['toronto', '多伦多', -79.383, 43.653, 'Toronto'],
      ['montreal', '蒙特利尔', -73.567, 45.502, 'Montreal'],
      ['banff', '班夫国家公园', -115.571, 51.178, 'Banff'],
      ['quebec', '魁北克城', -71.208, 46.814, 'Quebec City'],
      ['yellowknife', '黄刀镇(极光)', -114.372, 62.454, 'Yellowknife'],
    ],
    '484': [
      ['mexicocity', '墨西哥城', -99.133, 19.433, 'Mexico City'],
      ['cancun', '坎昆', -86.852, 21.162, 'Cancun'],
      ['guanajuato', '瓜纳华托', -101.257, 21.019, 'Guanajuato'],
      ['oaxaca', '瓦哈卡', -96.727, 17.073, 'Oaxaca'],
    ],
    '192': [
      ['havana', '哈瓦那', -82.367, 23.114, 'Havana'],
      ['varadero', '巴拉德罗', -81.244, 23.157, 'Varadero'],
      ['trinidad', '特立尼达', -79.984, 21.802, 'Trinidad'],
    ],
    '076': [
      ['rio', '里约热内卢', -43.173, -22.907, 'Rio de Janeiro'],
      ['saopaulo', '圣保罗', -46.633, -23.551, 'Sao Paulo'],
      ['iguazu', '伊瓜苏', -54.585, -25.516, 'Foz do Iguacu'],
      ['manaus', '玛瑙斯(亚马逊)', -60.022, -3.119, 'Manaus'],
      ['salvador', '萨尔瓦多', -38.501, -12.978, 'Salvador'],
    ],
    '032': [
      ['ba', '布宜诺斯艾利斯', -58.382, -34.604, 'Buenos Aires'],
      ['ushuaia', '乌斯怀亚(世界尽头)', -68.303, -54.802, 'Ushuaia'],
      ['calafate', '埃尔卡拉法特(冰川)', -72.265, -50.338, 'El Calafate'],
      ['mendoza', '门多萨', -68.846, -32.890, 'Mendoza'],
    ],
    '604': [
      ['lima', '利马', -77.043, -12.046, 'Lima'],
      ['cusco', '库斯科(马丘比丘)', -71.968, -13.532, 'Cusco'],
      ['arequipa', '阿雷基帕', -71.537, -16.409, 'Arequipa'],
      ['puno', '普诺(的的喀喀湖)', -70.020, -15.840, 'Puno'],
    ],
    '152': [
      ['santiago', '圣地亚哥', -70.669, -33.449, 'Santiago'],
      ['atacama', '阿塔卡马沙漠', -68.199, -22.909, 'San Pedro de Atacama'],
      ['valparaiso', '瓦尔帕莱索', -71.613, -33.047, 'Valparaiso'],
      ['puntaarenas', '蓬塔阿雷纳斯(百内)', -70.917, -53.164, 'Punta Arenas'],
    ],
    '036': [
      ['sydney', '悉尼', 151.209, -33.869, 'Sydney'],
      ['melbourne', '墨尔本', 144.963, -37.814, 'Melbourne'],
      ['brisbane', '布里斯班', 153.025, -27.470, 'Brisbane'],
      ['cairns', '凯恩斯(大堡礁)', 145.778, -16.919, 'Cairns'],
      ['perth', '珀斯', 115.861, -31.951, 'Perth'],
      ['hobart', '霍巴特(塔州)', 147.327, -42.882, 'Hobart'],
      ['uluru', '乌鲁鲁', 131.037, -25.344, 'Uluru'],
    ],
    '554': [
      ['auckland', '奥克兰', 174.763, -36.849, 'Auckland'],
      ['queenstown', '皇后镇', 168.663, -45.031, 'Queenstown'],
      ['christchurch', '基督城', 172.636, -43.532, 'Christchurch'],
      ['wellington', '惠灵顿', 174.776, -41.287, 'Wellington'],
      ['tekapo', '蒂卡波湖(星空)', 170.477, -44.005, 'Lake Tekapo'],
      ['rotorua', '罗托鲁瓦', 176.249, -38.137, 'Rotorua'],
    ],
    '710': [
      ['capetown', '开普敦', 18.424, -33.925, 'Cape Town'],
      ['johannesburg', '约翰内斯堡', 28.047, -26.204, 'Johannesburg'],
      ['kruger', '克鲁格国家公园', 31.555, -23.988, 'Kruger'],
      ['durban', '德班', 31.022, -29.859, 'Durban'],
    ],
    '404': [
      ['nairobi', '内罗毕', 36.822, -1.292, 'Nairobi'],
      ['masaimara', '马赛马拉', 35.144, -1.493, 'Maasai Mara'],
      ['mombasa', '蒙巴萨', 39.668, -4.043, 'Mombasa'],
      ['amboseli', '安博塞利', 37.261, -2.653, 'Amboseli'],
    ],
    '834': [
      ['serengeti', '塞伦盖蒂', 34.833, -2.333, 'Serengeti'],
      ['zanzibar', '桑给巴尔岛', 39.208, -6.166, 'Zanzibar'],
      ['arusha', '阿鲁沙(乞力马扎罗)', 36.683, -3.387, 'Arusha'],
    ],
    '516': [
      ['windhoek', '温得和克', 17.066, -22.561, 'Windhoek'],
      ['sossusvlei', '苏丝斯黎红沙漠', 15.367, -24.727, 'Sossusvlei'],
      ['swakopmund', '斯瓦科普蒙德', 14.528, -22.678, 'Swakopmund'],
    ],
    '268': [
      ['tbilisi', '第比利斯', 44.827, 41.715, 'Tbilisi'],
      ['kazbegi', '卡兹别克雪山', 44.643, 42.659, 'Kazbegi'],
      ['batumi', '巴统(黑海)', 41.637, 41.617, 'Batumi'],
      ['sighnaghi', '西格纳吉', 45.922, 41.621, 'Sighnaghi'],
    ],
    '398': [
      ['almaty', '阿拉木图', 76.889, 43.238, 'Almaty'],
      ['astana', '阿斯塔纳', 71.449, 51.169, 'Astana'],
      ['shymkent', '奇姆肯特', 69.590, 42.342, 'Shymkent'],
    ],
    '860': [
      ['tashkent', '塔什干', 69.240, 41.299, 'Tashkent'],
      ['samarkand', '撒马尔罕', 66.960, 39.654, 'Samarkand'],
      ['bukhara', '布哈拉', 64.456, 39.775, 'Bukhara'],
      ['khiva', '希瓦古城', 60.364, 41.378, 'Khiva'],
    ],
    '634': [
      ['doha', '多哈', 51.531, 25.285, 'Doha'],
      ['lusail', '卢赛尔', 51.493, 25.430, 'Lusail'],
      ['alkhor', '豪尔', 51.497, 25.680, 'Al Khor'],
    ],
    '400': [
      ['amman', '安曼', 35.911, 31.954, 'Amman'],
      ['petra', '佩特拉古城', 35.444, 30.329, 'Petra'],
      ['wadirum', '瓦迪拉姆火星沙漠', 35.420, 29.577, 'Wadi Rum'],
      ['deadsea', '死海', 35.588, 31.559, 'Dead Sea'],
    ],
    '688': [
      ['belgrade', '贝尔格莱德', 20.449, 44.787, 'Belgrade'],
      ['novisad', '诺维萨德', 19.834, 45.267, 'Novi Sad'],
      ['zlatibor', '木头村(兹拉蒂博尔)', 19.699, 43.729, 'Zlatibor'],
    ],
    '705': [
      ['ljubljana', '卢布尔雅那', 14.506, 46.057, 'Ljubljana'],
      ['bled', '布莱德湖', 14.115, 46.368, 'Lake Bled'],
      ['piran', '皮兰', 13.568, 45.528, 'Piran'],
    ],
  };

  // Focus center [lng, lat] & max polygon distance (deg) for multi-territory countries
  // so zooming into France/USA/Norway/etc. shows their clean mainland instead of oceans!
  const MAINLAND_FOCUS = {
    '250': { center: [2.5, 46.6], maxDistDeg: 14 },     // Metropolitan France
    '840': { center: [-98.5, 39.5], maxDistDeg: 32 },   // Contiguous United States
    '578': { center: [14.0, 64.5], maxDistDeg: 16 },    // Mainland Norway
    '528': { center: [5.3, 52.2], maxDistDeg: 8 },      // European Netherlands
    '208': { center: [10.0, 56.0], maxDistDeg: 8 },     // Denmark proper
    '724': { center: [-3.7, 40.2], maxDistDeg: 12 },    // Mainland Spain
    '620': { center: [-8.2, 39.6], maxDistDeg: 10 },    // Mainland Portugal
    '643': { center: [95.0, 62.0], maxDistDeg: 95 },    // Russia (centered to avoid antimeridian tear)
    '554': { center: [172.5, -41.5], maxDistDeg: 15 },  // New Zealand main islands
    '036': { center: [134.0, -25.5], maxDistDeg: 35 },  // Australia mainland + Tasmania
    '156': { center: [104.5, 35.5], maxDistDeg: 40 },   // China
    '392': { center: [138.0, 36.2], maxDistDeg: 18 },   // Japan
  };

  function getCountryNameZh(id, fallbackEn) {
    return COUNTRY_ZH[id] || fallbackEn || '未知地区';
  }

  function getPresetCities(countryId, countryFeature, d3Ref) {
    if (COUNTRY_CITIES[countryId]) {
      return COUNTRY_CITIES[countryId].map(([id, name, lng, lat, en]) => ({
        cityId: id,
        name,
        en: en || '',
        lng,
        lat,
        isCustom: false,
      }));
    }
    // For countries without curated cities yet, provide a clean default pin at the country centroid
    if (countryFeature && d3Ref) {
      const c = d3Ref.geoCentroid(countryFeature);
      if (c && Number.isFinite(c[0]) && Number.isFinite(c[1])) {
        const zh = getCountryNameZh(countryId, countryFeature.properties && countryFeature.properties.name);
        return [
          {
            cityId: 'capital',
            name: `${zh}核心打卡点`,
            en: 'Main Destination',
            lng: Number(c[0].toFixed(3)),
            lat: Number(c[1].toFixed(3)),
            isCustom: false,
          },
        ];
      }
    }
    return [];
  }

  // Continent classification by ISO numeric code
  const CONTINENT_SETS = {
    AS: new Set(['156','158','392','410','408','496','764','704','458','360','608','116','418','104','096','626','356','524','144','064','050','586','004','398','860','417','762','795','784','634','682','512','414','400','376','275','422','760','368','364','887','792','196','N. Cyprus','268','051','031']),
    EU: new Set(['250','380','826','276','724','620','756','040','528','056','442','372','352','578','752','246','208','300','191','705','203','703','348','616','642','100','688','070','499','008','807','Kosovo','804','112','498','440','428','233','643']),
    NA: new Set(['840','124','484','304','192','388','044','214','332','630','780','188','591','320','084','340','222','558']),
    SA: new Set(['076','032','152','604','170','218','068','858','600','862','328','740','238']),
    OC: new Set(['036','554','242','598','540','090','548']),
    AF: new Set(['818','504','788','012','434','732','710','404','834','516','072','716','894','450','231','800','646','566','288','686','384','120','024','508','454','748','426','180','178','266','226','140','148','562','466','478','854','204','768','324','624','694','430','270','729','728','232','262','706','Somaliland','108']),
    AN: new Set(['010','260']),
  };

  const CONTINENT_NAMES = {
    AS: { zh: '亚洲', en: 'Asia' },
    EU: { zh: '欧洲', en: 'Europe' },
    NA: { zh: '北美洲', en: 'North America' },
    SA: { zh: '南美洲', en: 'South America' },
    OC: { zh: '大洋洲', en: 'Oceania' },
    AF: { zh: '非洲', en: 'Africa' },
    AN: { zh: '南极洲', en: 'Antarctica' },
  };

  function getContinentCode(countryId) {
    for (const [code, set] of Object.entries(CONTINENT_SETS)) {
      if (set.has(countryId)) return code;
    }
    return 'AS';
  }

  function computeTravelStats(memoriesList, countryById, d3Ref, lang) {
    const lit = memoriesList
      .filter((m) => m && m.visited && Number.isFinite(m.lng) && Number.isFinite(m.lat))
      .slice()
      .sort((a, b) => {
        const da = a.travelDate || '9999-99';
        const db = b.travelDate || '9999-99';
        if (da !== db) return da.localeCompare(db);
        return (a.updatedAt || 0) - (b.updatedAt || 0);
      });

    const countriesSet = new Set();
    const continentsSet = new Set();
    let totalPhotos = 0;
    let northernmost = null;
    let southernmost = null;

    for (const m of lit) {
      countriesSet.add(m.countryId);
      continentsSet.add(getContinentCode(m.countryId));
      totalPhotos += (m.photos || []).length;
      if (!northernmost || m.lat > northernmost.lat) northernmost = m;
      if (!southernmost || m.lat < southernmost.lat) southernmost = m;
    }

    const flightLegs = [];
    let totalKm = 0;
    let longestHop = null;
    for (let i = 1; i < lit.length; i++) {
      const a = lit[i - 1];
      const b = lit[i];
      const distRad = d3Ref ? d3Ref.geoDistance([a.lng, a.lat], [b.lng, b.lat]) : 0;
      const km = Math.round(distRad * 6371);
      if (km >= 30) {
        totalKm += km;
        const leg = { from: a, to: b, km };
        flightLegs.push(leg);
        if (!longestHop || km > longestHop.km) longestHop = leg;
      }
    }

    const cCount = countriesSet.size;
    const ctCount = lit.length;
    const contCount = continentsSet.size;
    const earthLoops = totalKm / 40075;

    let rank;
    if (ctCount === 0) rank = { icon: '✨', zh: '星尘启程者', en: 'Stardust Dreamer' };
    else if (ctCount <= 2) rank = { icon: '🛫', zh: '初光追寻者', en: 'First-Light Explorer' };
    else if (ctCount <= 5 && contCount <= 1) rank = { icon: '✈️', zh: '跨城星光行者', en: 'Skyline Voyager' };
    else if (ctCount <= 9 || contCount === 2) rank = { icon: '🌌', zh: '洲际星辰漫游家', en: 'Intercontinental Rover' };
    else if (ctCount <= 16 || contCount === 3) rank = { icon: '🪐', zh: '半球光轨征服者', en: 'Hemisphere Navigator' };
    else rank = { icon: '👑', zh: '银河传奇地球旅人', en: 'Galactic Earth Legend' };

    return {
      orderedCities: lit,
      litCountriesCount: cCount,
      litCitiesCount: ctCount,
      totalPhotos,
      continentsCount: contCount,
      continentLabels: [...continentsSet].map((code) => CONTINENT_NAMES[code][lang === 'en' ? 'en' : 'zh']),
      totalKm,
      earthLoops,
      flightLegs,
      northernmost,
      southernmost,
      longestHop,
      rank: { icon: rank.icon, title: lang === 'en' ? rank.en : rank.zh },
    };
  }

  // Procedural stylized travel art generator for the optional 1-click Demo Journey
  function makeScenicCardDataUrl(theme) {
    const c = document.createElement('canvas');
    c.width = 960;
    c.height = 720;
    const g = c.getContext('2d');

    // Sky gradient
    const sky = g.createLinearGradient(0, 0, 0, 720);
    theme.sky.forEach(([stop, col]) => sky.addColorStop(stop, col));
    g.fillStyle = sky;
    g.fillRect(0, 0, 960, 720);

    // Stars or atmospheric haze
    for (let i = 0; i < 65; i++) {
      const sx = (Math.sin(i * 78.233 + theme.seed) * 0.5 + 0.5) * 960;
      const sy = (Math.cos(i * 45.164 + theme.seed) * 0.5 + 0.5) * 340;
      g.fillStyle = `rgba(255,255,255,${0.25 + (i % 5) * 0.14})`;
      g.beginPath();
      g.arc(sx, sy, 1 + (i % 3) * 0.7, 0, Math.PI * 2);
      g.fill();
    }

    // Sun / Moon / Aurora orb
    if (theme.aurora) {
      for (let k = 0; k < 3; k++) {
        const ag = g.createLinearGradient(120 + k * 140, 80, 680, 380);
        ag.addColorStop(0, 'rgba(52,211,153,0)');
        ag.addColorStop(0.45, k === 1 ? 'rgba(56,189,248,0.42)' : 'rgba(52,211,153,0.48)');
        ag.addColorStop(1, 'rgba(167,139,250,0)');
        g.fillStyle = ag;
        g.beginPath();
        g.moveTo(0, 260 - k * 45);
        g.bezierCurveTo(260, 90 + k * 25, 620, 310 - k * 30, 960, 140 + k * 20);
        g.lineTo(960, 390);
        g.lineTo(0, 420);
        g.closePath();
        g.fill();
      }
    } else {
      const orb = g.createRadialGradient(theme.orbX, theme.orbY, 12, theme.orbX, theme.orbY, 175);
      orb.addColorStop(0, theme.orbCore);
      orb.addColorStop(0.35, theme.orbMid);
      orb.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = orb;
      g.beginPath();
      g.arc(theme.orbX, theme.orbY, 175, 0, Math.PI * 2);
      g.fill();
    }

    // Distant silhouette mountains / skyline
    g.fillStyle = theme.farColor;
    g.beginPath();
    g.moveTo(0, 720);
    g.lineTo(0, 470);
    for (let x = 0; x <= 960; x += 60) {
      const y = 455 - Math.abs(Math.sin(x * 0.008 + theme.seed)) * 125 - Math.cos(x * 0.02 + theme.seed) * 28;
      g.lineTo(x, y);
    }
    g.lineTo(960, 720);
    g.closePath();
    g.fill();

    // Foreground water/city glow
    g.fillStyle = theme.nearColor;
    g.fillRect(0, 535, 960, 185);

    // Shimmering city lights / water reflections
    for (let i = 0; i < 42; i++) {
      const lx = (Math.sin(i * 19.3 + theme.seed) * 0.5 + 0.5) * 900 + 30;
      const ly = 548 + (i % 7) * 21;
      const lw = 14 + (i % 5) * 14;
      g.fillStyle = theme.accentGlow;
      g.fillRect(lx, ly, lw, 3);
    }

    // Subtle film watermark
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.font = '700 34px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    g.fillText(theme.badgeTitle, 44, 668);
    g.fillStyle = 'rgba(255,255,255,0.62)';
    g.font = '500 20px ui-monospace, Menlo, monospace';
    g.fillText(theme.badgeSub, 44, 698);

    const dataUrl = c.toDataURL('image/jpeg', 0.88);
    const thumb = document.createElement('canvas');
    thumb.width = 360;
    thumb.height = 270;
    thumb.getContext('2d').drawImage(c, 0, 0, 360, 270);
    return { dataUrl, thumbUrl: thumb.toDataURL('image/jpeg', 0.78) };
  }

  function getDemoJourneySpecs() {
    return [
      {
        countryId: '156', cityId: 'shanghai', name: '上海', en: 'Shanghai', lng: 121.474, lat: 31.230,
        travelDate: '2025-05', moodNote: '外滩晚风吹过黄浦江，对岸霓虹像倒映在海面上的星河。',
        song: { type: 'preset', presetId: 'neon-walk', title: '夜空中最亮的星', artist: '逃跑计划' },
        caption: '陆家嘴蓝调时刻',
        art: { seed: 1.2, sky: [[0,'#090d24'],[0.55,'#1d2654'],[1,'#582c6d']], orbX: 740, orbY: 220, orbCore: '#fef08a', orbMid: 'rgba(244,114,182,0.35)', farColor: '#111834', nearColor: '#090f24', accentGlow: 'rgba(251,191,36,0.45)', badgeTitle: 'SHANGHAI NIGHTS', badgeSub: '31.23°N · 121.47°E' },
      },
      {
        countryId: '392', cityId: 'tokyo', name: '东京', en: 'Tokyo', lng: 139.692, lat: 35.689,
        travelDate: '2025-10', moodNote: '涩谷雨夜的街头灯光和耳机里的电钢琴刚好合拍。',
        song: { type: 'preset', presetId: 'rainy-cafe', title: 'Plastic Love', artist: '竹内玛莉亚' },
        caption: '东京塔雨夜微光',
        art: { seed: 2.7, sky: [[0,'#0f102b'],[0.5,'#311b52'],[1,'#c24168']], orbX: 250, orbY: 270, orbCore: '#fde68a', orbMid: 'rgba(251,113,133,0.45)', farColor: '#1a1130', nearColor: '#0f0a21', accentGlow: 'rgba(244,114,182,0.55)', badgeTitle: 'TOKYO TWILIGHT', badgeSub: '35.69°N · 139.69°E' },
      },
      {
        countryId: '392', cityId: 'kyoto', name: '京都', en: 'Kyoto', lng: 135.768, lat: 35.012,
        travelDate: '2025-10', moodNote: '鸭川傍晚的橘色天空，让人觉得时间真的慢了下来。',
        song: { type: 'preset', presetId: 'sunset-train', title: '富士山下', artist: '陈奕迅' },
        caption: '鸭川落日与晚霞',
        art: { seed: 3.9, sky: [[0,'#1e1b4b'],[0.45,'#9a3412'],[1,'#fbbf24']], orbX: 480, orbY: 330, orbCore: '#fffbeb', orbMid: 'rgba(251,146,60,0.6)', farColor: '#2a1622', nearColor: '#1b1019', accentGlow: 'rgba(253,224,71,0.55)', badgeTitle: 'KYOTO SUNSET', badgeSub: '35.01°N · 135.77°E' },
      },
      {
        countryId: '392', cityId: 'sapporo', name: '札幌', en: 'Sapporo', lng: 141.354, lat: 43.062,
        travelDate: '2026-01', moodNote: '北海道初雪落下的时候，整个世界安静得只剩脚步声。',
        song: { type: 'preset', presetId: 'starry-whisper', title: 'First Love', artist: '宇多田光' },
        caption: '小樽运河雪夜',
        art: { seed: 5.1, sky: [[0,'#061329'],[0.55,'#16385e'],[1,'#67b7d9']], orbX: 680, orbY: 190, orbCore: '#f0f9ff', orbMid: 'rgba(125,211,252,0.45)', farColor: '#12263f', nearColor: '#0b192d', accentGlow: 'rgba(186,230,253,0.55)', badgeTitle: 'HOKKAIDO SNOW', badgeSub: '43.06°N · 141.35°E' },
      },
      {
        countryId: '250', cityId: 'paris', name: '巴黎', en: 'Paris', lng: 2.352, lat: 48.857,
        travelDate: '2026-06', moodNote: '塞纳河畔的爵士乐与整点闪烁的铁塔，浪漫得像一场电影。',
        song: { type: 'preset', presetId: 'old-town-jazz', title: 'La Vie En Rose', artist: 'Édith Piaf' },
        caption: '塞纳河金色黄昏',
        art: { seed: 6.4, sky: [[0,'#171430'],[0.5,'#4c2c57'],[1,'#d97757']], orbX: 300, orbY: 250, orbCore: '#fef3c7', orbMid: 'rgba(245,158,11,0.45)', farColor: '#1e162c', nearColor: '#120e1e', accentGlow: 'rgba(252,211,77,0.5)', badgeTitle: 'PARIS IN GOLD', badgeSub: '48.86°N · 2.35°E' },
      },
      {
        countryId: '250', cityId: 'nice', name: '尼斯', en: 'Nice', lng: 7.262, lat: 43.710,
        travelDate: '2026-06', moodNote: '蔚蓝海岸的阳光太慷慨，连海风都是柑橘味的。',
        song: { type: 'preset', presetId: 'coastal-morning', title: 'Mojito', artist: '周杰伦' },
        caption: '天使湾蔚蓝午后',
        art: { seed: 7.8, sky: [[0,'#0c4a6e'],[0.55,'#0284c7'],[1,'#7dd3fc']], orbX: 730, orbY: 165, orbCore: '#fffbeb', orbMid: 'rgba(253,224,71,0.5)', farColor: '#0e3a59', nearColor: '#072a47', accentGlow: 'rgba(254,240,138,0.55)', badgeTitle: 'CÔTE D\'AZUR', badgeSub: '43.71°N · 7.26°E' },
      },
      {
        countryId: '352', cityId: 'reykjavik', name: '雷克雅未克', en: 'Reykjavik', lng: -21.943, lat: 64.147,
        travelDate: '2026-11', moodNote: '极光在头顶舞动的那一分钟，突然理解了为什么人类向往远方。',
        song: { type: 'preset', presetId: 'mountain-breeze', title: 'Hoppípolla', artist: 'Sigur Rós' },
        caption: '北纬 64° 翡翠极光',
        art: { seed: 9.3, aurora: true, sky: [[0,'#030917'],[0.55,'#0a1f33'],[1,'#133a4a']], farColor: '#081523', nearColor: '#040c17', accentGlow: 'rgba(52,211,153,0.45)', badgeTitle: 'ICELAND AURORA', badgeSub: '64.15°N · 21.94°W' },
      },
    ];
  }

  global.COUNTRY_ZH = COUNTRY_ZH;
  global.COUNTRY_CITIES = COUNTRY_CITIES;
  global.MAINLAND_FOCUS = MAINLAND_FOCUS;
  global.getCountryNameZh = getCountryNameZh;
  global.getPresetCities = getPresetCities;
  global.getContinentCode = getContinentCode;
  global.computeTravelStats = computeTravelStats;
  global.makeScenicCardDataUrl = makeScenicCardDataUrl;
  global.getDemoJourneySpecs = getDemoJourneySpecs;
})(window);
