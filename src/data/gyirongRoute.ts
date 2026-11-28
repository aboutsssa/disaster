/** Settlement locations and interpretive connections, not a surveyed historic itinerary. */
export const routeCategories = [
  { id: 'all', label: ['路线总览', 'Route overview'], color: '#214d43' },
  { id: 'political', label: ['政治', 'Political'], color: '#9a503c' },
  { id: 'economic', label: ['经济', 'Economic'], color: '#917127' },
  { id: 'cultural', label: ['文化', 'Cultural'], color: '#376f7d' },
] as const;

export const routeNodes = [
  { id: 'lhasa', name: ['拉萨', 'Lhasa'], coordinates: [91.13, 29.65] },
  { id: 'shigatse', name: ['日喀则', 'Shigatse'], coordinates: [88.88, 29.27] },
  { id: 'zongga', name: ['宗嘎一带', 'Zongga area'], coordinates: [85.297, 28.856] },
  { id: 'gyirong', name: ['吉隆镇', 'Gyirong town'], coordinates: [85.326, 28.394] },
  { id: 'rasuwa', name: ['热索', 'Rasuwa'], coordinates: [85.378, 28.278] },
  { id: 'kathmandu', name: ['加德满都', 'Kathmandu'], coordinates: [85.32, 27.72] },
] as const;

export const routeStories = [
  {
    id: 'marriage', node: 'lhasa', category: 'political',
    era: ['7世纪', '7th century'], evidence: ['历史叙述', 'Historical accounts'],
    title: ['迎亲的记忆', 'A marriage remembered'],
    body: ['关于赤尊公主与松赞干布联姻的叙述，把尼泊尔与拉萨联系起来。迎亲的故事也带着佛像、工艺与艺术交流的记忆，在沿途寺院和地方传承中延续。', 'Accounts of Bhrikuti’s marriage to Songtsen Gampo connect Nepal with Lhasa. Memories of the marriage also carry Buddhist images, craftsmanship and artistic exchange, continuing in temples and local traditions along the corridor.'],
    note: ['联姻年代和具体行程有不同说法，连线不表示公主的确切路线。', 'The date and itinerary are debated; the line does not establish the princess’s precise route.'],
    source: ['中国藏学研究中心 · 赤尊公主研究', 'China Tibetology Research Center · Bhrikuti research', 'https://ctrc.cbpt.cnki.net/portal/journal/portal/client/paper/0a302ad23d134a2c8ab73bb1f355bf4b'],
  },
  {
    id: 'merchants', node: 'shigatse', category: 'economic',
    era: ['长期往来', 'Across generations'], evidence: ['研究记述', 'Research accounts'],
    title: ['后藏的商旅与手艺', 'Trade and craft in Tsang'],
    body: ['日喀则所在的后藏，是高原与南亚往来的中转区域。有关尼泊尔商人与手艺人的研究，记录了金银铜器、首饰和制作技艺在后藏城镇间的流动。交换留下了货物，也进入了日常生活。', 'Tsang, the region around Shigatse, connected the plateau with South Asia. Research on Nepalese merchants and artisans records the circulation of metalwork, jewellery and craft skills in its towns. Exchange brought goods and became part of everyday life.'],
    note: ['日喀则在这里表示后藏的交流节点，不代表古道只有一条固定走向。', 'Shigatse represents a regional exchange node, within a changing network of paths.'],
    source: ['中国藏学研究中心 · 尼泊尔商人与手工艺', 'China Tibetology Research Center · Nepalese trade and craft', 'https://www.tibetology.ac.cn/2022-03/11/content_41902256.htm'],
  },
  {
    id: 'envoy', node: 'zongga', category: 'political',
    era: ['公元658年', '658 CE'], evidence: ['摩崖石刻', 'Cliff inscription'],
    title: ['唐使留下的石刻', 'A Tang mission in stone'],
    body: ['宗嘎镇以北的“大唐天竺使出铭”，记下王玄策等使节出使天竺的行迹。使节穿行高原与山谷，石壁上的文字则让这条通道的外交往来有了可以辨认的实物见证。', 'North of Zongga, the cliff inscription recording a Tang mission to India preserves the passage of Wang Xuance and his fellow envoys. Their journeys crossed the plateau and mountain valleys; the inscription gives diplomatic exchange a surviving material witness.'],
    note: ['地图定位宗嘎聚落一带；石刻位于镇北，标点并非遗址的精确位置。', 'The marker locates the Zongga settlement area. The inscription lies north of town; this is not its exact location.'],
    source: ['中国藏学研究中心 · 大唐天竺使出铭', 'China Tibetology Research Center · the Tang mission inscription', 'https://www.tibetology.ac.cn/2023-07/27/content_42463205.htm'],
  },
  {
    id: 'padmasambhava', node: 'gyirong', category: 'cultural',
    era: ['8世纪的传法记忆', 'Memories of 8th-century teaching'], evidence: ['地方传说', 'Local tradition'],
    title: ['被命名的舒适之地', 'A valley named for comfort'],
    body: ['地方传说将莲花生途经此地，与“吉隆”这个意为舒适、欢乐的名字联系起来。传法、山水与命名的故事，让一处河谷有了可以代代讲述的来历，也保存了人们对家园的感受。', 'Local tradition associates Padmasambhava’s passage with the name Gyirong, a place of comfort or joy. Stories of religious teaching, landscape and naming give the valley a past that can be retold, preserving people’s feelings for their home.'],
    note: ['这里展示地方传承中的命名故事。', 'This is a naming story preserved in local tradition.'],
    source: ['中国藏学研究中心 · 吉隆历史与地名', 'China Tibetology Research Center · Gyirong history and naming', 'https://www.tibetology.ac.cn/2026-09/01/content_43484579.htm'],
  },
  {
    id: 'phagpa', node: 'gyirong', category: 'cultural',
    era: ['延续至今的地方记忆', 'An enduring local memory'], evidence: ['遗存与地方传说', 'Heritage and local tradition'],
    title: ['帕巴寺与公主的记忆', 'A princess remembered at Phagpa'],
    body: ['吉隆镇的帕巴寺保留着尼泊尔建筑风格。地方叙事把寺院与赤尊公主联系起来，迎亲与信仰的记忆由此留在聚落中。人们通过熟悉的建筑，继续讲述古道上的相遇。', 'Phagpa Temple in Gyirong carries Nepalese architectural forms. Local narratives associate it with Bhrikuti, anchoring memories of marriage and faith in the town. A familiar building keeps stories of encounters along the route in circulation.'],
    note: ['寺院与公主的联系属于地方叙事，不能据此确认她的具体行程。', 'The association belongs to local narratives; it does not establish Bhrikuti’s precise itinerary.'],
    source: ['中国藏学研究中心 · 吉隆文化遗存', 'China Tibetology Research Center · Gyirong heritage', 'https://www.tibetology.ac.cn/2026-09/01/content_43484579.htm'],
  },
  {
    id: 'war', node: 'rasuwa', category: 'political',
    era: ['1792年', '1792'], evidence: ['清宫战图与馆藏研究', 'Court battle prints and museum research'],
    title: ['桥头的战争', 'Conflict at the crossing'],
    body: ['1792年，清军与廓尔喀军在热索桥一带交战。清宫战图保存了渡河攻卡的叙事。同一处方便商旅和使节通行的渡口，也曾成为军事争夺的关隘。', 'In 1792, Qing and Gorkha forces fought around the Rasuwa crossing. A Qing court battle print records the river crossing and attack. The passage used by merchants and envoys was also a military choke point.'],
    note: ['此处标示桥头区域；现存热索堡并非1792年建造。', 'The marker indicates the crossing area; the surviving fort was not built in 1792.'],
    source: ['台北故宫博物院 · 清宫战图研究', 'National Palace Museum · Qing battle prints', 'https://theme.npm.edu.tw/Academic/ChineseArtDownload.ashx?bid=9807&eid=0'],
  },
  {
    id: 'livelihood', node: 'rasuwa', category: 'economic',
    era: ['当代', 'Today'], evidence: ['口岸生活纪实', 'Reporting from the crossing'],
    title: ['从驮运到口岸生活', 'From pack routes to livelihoods'],
    body: ['桥梁、公路和通关，把古道的往来延续为运输、食宿与交易。货物从人背到卡车，沿线家庭的工作也随之变化。桥头的繁忙是日常收入，桥一旦中断，这些生活便同时受到影响。', 'Bridges, roads and customs procedures extend the corridor into freight, lodging and trade. As goods moved from human carriers to trucks, work changed for families along the way. Activity at the crossing becomes daily income; a broken bridge interrupts those livelihoods.'],
    note: ['口岸与沿线聚落共同构成生计网络。', 'The crossing and the settlements along it form a shared livelihood network.'],
    source: ['人民日报 · 吉隆口岸生活纪实（教育部转载）', 'People’s Daily · life at Gyirong, via the Ministry of Education', 'https://www.moe.gov.cn/jyb_xwfb/moe_2082/zl_2019n/2019_zl62/201909/t20190923_400310.html'],
  },
  {
    id: 'arniko', node: 'kathmandu', category: 'cultural',
    era: ['1260年起', 'From 1260'], evidence: ['历史研究', 'Historical research'],
    title: ['工匠走向高原', 'Artisans travelling to the plateau'],
    body: ['1260年，阿尼哥随尼泊尔工匠赴萨迦造塔，后来前往元廷。古道所联通的，不只有货物与使节，还有工艺、图像和人的技艺。加德满都在这里是理解南亚交流的区域节点。', 'In 1260, Arniko travelled with Nepalese artisans to build a stupa at Sakya, later continuing to the Yuan court. The corridor carried skills and images as well as goods and envoys. Kathmandu represents a regional node of exchange with South Asia.'],
    note: ['此点表示尼泊尔一侧的交流起点，不确证阿尼哥的具体出发地与行程。', 'This marks the Nepalese side of regional exchange, not Arniko’s exact starting point or itinerary.'],
    source: ['中国藏学研究中心 · 蕃尼古道及其历史作用', 'China Tibetology Research Center · the Tibet–Nepal route', 'https://www.tibetology.ac.cn/2020-05/18/content_41700200.htm'],
  },
];

/** Smooth regional connections; short adjacent segments limit each tangent's reach. */
export const buildRouteGeometry = () => {
  type Point = [number, number];
  const nodes: Point[] = routeNodes.map(node => [...node.coordinates]);
  const coordinates: Point[] = [nodes[0]];
  const nodeStops = [0];
  const distance = (a: Point,b: Point) => Math.hypot(b[0] - a[0],b[1] - a[1]);
  const tangent = (from: Point,to: Point,length: number): Point => {
    const magnitude = distance(from,to) || 1;
    return [(to[0] - from[0]) / magnitude * length,(to[1] - from[1]) / magnitude * length];
  };
  for (let i = 0;i < nodes.length - 1;i++) {
    const p0 = nodes[Math.max(0,i - 1)];
    const p1 = nodes[i];
    const p2 = nodes[i + 1];
    const p3 = nodes[Math.min(nodes.length - 1,i + 2)];
    const span = distance(p1,p2);
    const before = tangent(p0,p2,Math.min(span,i ? distance(p0,p1) : span) / 3);
    const after = tangent(p1,p3,Math.min(span,i + 2 < nodes.length ? distance(p2,p3) : span) / 3);
    const c1: Point = [p1[0] + before[0],p1[1] + before[1]];
    const c2: Point = [p2[0] - after[0],p2[1] - after[1]];
    for (let sample = 1;sample <= 32;sample++) {
      const t = sample / 32;
      const u = 1 - t;
      coordinates.push([0,1].map(axis => u ** 3 * p1[axis] + 3 * u ** 2 * t * c1[axis] + 3 * u * t ** 2 * c2[axis] + t ** 3 * p2[axis]) as Point);
    }
    nodeStops.push(coordinates.length - 1);
  }
  return {coordinates,nodeStops};
};
