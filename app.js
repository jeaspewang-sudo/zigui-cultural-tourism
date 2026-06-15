const spots = [
  { name: "屈原故里文化旅游区", shortName: "屈原故里", type: "文化", lng: 110.978, lat: 30.825, desc: "依山临江感受楚辞文化、峡江民俗与端午传统，是认识秭归人文底蕴的首站。可串联三峡大坝视角、端午民俗、楚辞研学和非遗体验。", status: "客流舒适", time: "建议游玩 3 小时", tag: "楚辞文化 · 非遗体验", keywords: "屈原 楚辞 端午 文化 研学 5A 三峡大坝" },
  { name: "三峡竹海生态风景区", shortName: "三峡竹海", type: "景区", lng: 110.865, lat: 30.938, desc: "竹林、瀑布、溪流与峡谷景观相映成趣，适合亲水游览、自然摄影、避暑和亲子轻徒步。", status: "客流舒适", time: "建议游玩 3 小时", tag: "瀑布竹林 · 亲水体验", keywords: "竹海 瀑布 亲子 避暑 徒步 摄影" },
  { name: "九畹溪旅游区", shortName: "九畹溪", type: "景区", lng: 110.757, lat: 30.733, desc: "九畹溪是长江上游右岸支流，峡谷观光与户外体验融合，夏季适合漂流、溯溪和夜游主题产品。", status: "客流适中", time: "建议游玩 4 小时", tag: "峡谷风光 · 户外体验", keywords: "九畹溪 漂流 峡谷 夜游 户外 屈原 滋兰" },
  { name: "链子崖风景区", shortName: "链子崖", type: "景区", lng: 110.690, lat: 30.965, desc: "雄奇险峻的地质奇观与长江观景地，可近距离感受峡江山体的磅礴气势，适合高峡观景和地质科普。", status: "客流舒适", time: "建议游玩 2 小时", tag: "地质奇观 · 高峡观景", keywords: "链子崖 地质 长江 观景 摄影" },
  { name: "秭归脐橙主题公园", shortName: "脐橙公园", type: "乡村", lng: 110.915, lat: 30.842, desc: "了解秭归脐橙产业与四季鲜橙特色，体验果园采摘、橙香市集、农旅研学和伴手礼选购。", status: "客流舒适", time: "建议游玩 2 小时", tag: "橙园采摘 · 农旅研学", keywords: "脐橙 橙园 采摘 亲子 伴手礼 农旅" },
  { name: "木鱼岛公园", shortName: "木鱼岛", type: "景区", lng: 110.976, lat: 30.822, desc: "县城近水休闲节点，可远眺峡江与城市风貌，适合作为屈原故里之后的江边散步、夜景拍照和轻休憩点。", status: "客流舒适", time: "建议游玩 1 小时", tag: "江景漫步 · 城市休闲", keywords: "木鱼岛 江景 县城 夜景 散步 拍照" },
  { name: "芝兰谷景区", shortName: "芝兰谷", type: "景区", lng: 110.742, lat: 30.760, desc: "以峡谷、兰文化和山水休闲为卖点，可与九畹溪片区组合成户外山水线，适合周末慢游。", status: "客流舒适", time: "建议游玩 2 小时", tag: "兰谷山水 · 周末慢游", keywords: "芝兰谷 兰花 山水 九畹溪 周末" },
  { name: "香溪长江大桥观景线", shortName: "香溪大桥", type: "文化", lng: 110.735, lat: 30.993, desc: "香溪长江公路大桥与香溪河大桥连接区域是秭归北部重要交通景观廊道，可作为自驾入境、桥梁观景和摄影打卡点。", status: "通行正常", time: "建议停留 30 分钟", tag: "桥梁地标 · 自驾观景", keywords: "香溪 长江 大桥 自驾 交通 摄影" }
];

const foods = [
  { name: "峡江肥鱼", type: "江鲜", icon: "鱼", desc: "取峡江鲜味，汤浓肉嫩，是来到秭归值得体验的江鲜风味，适合午餐或江边晚餐。", label: "鲜香暖胃", color: "food-river", keywords: "鱼 江鲜 肥鱼 午餐 晚餐" },
  { name: "榨广椒炒腊肉", type: "土家", icon: "辣", desc: "酸香榨广椒搭配烟熏腊肉，浓郁下饭，极具鄂西家常风味。", label: "酸辣醇厚", color: "chili", keywords: "榨广椒 腊肉 土家 酸辣 下饭" },
  { name: "橙香风味菜", type: "橙香", icon: "橙", desc: "将秭归脐橙的清甜果香融入本地食材，适合做年轻化菜单、亲子餐和城市伴手礼体验。", label: "清新果香", color: "orange", keywords: "橙香 脐橙 创意菜 年轻 亲子" },
  { name: "土家抬格子", type: "土家", icon: "蒸", desc: "蒸汽裹着肉香与谷物香，是热闹宴席和山乡人家的传统滋味。", label: "软糯咸香", color: "earth", keywords: "抬格子 土家 蒸菜 宴席" },
  { name: "脐橙鲜果", type: "伴手礼", icon: "果", desc: "秭归四季有鲜橙，春有伦晚、夏有夏橙、秋冬有纽荷尔等品类，适合现场品尝和快递到家。", label: "四季鲜甜", color: "gold", keywords: "脐橙 鲜果 伴手礼 伦晚 夏橙 纽荷尔" },
  { name: "峡江小吃拼盘", type: "伴手礼", icon: "味", desc: "集合地方糕点、农家风味与时令小食，一次尝遍秭归烟火气。", label: "边走边吃", color: "snack", keywords: "小吃 糕点 夜市 早市" },
  { name: "秭归脐橙宴", type: "橙香", icon: "宴", desc: "围绕脐橙做饮品、凉菜、热菜、甜品和文创套餐，适合团队餐、研学餐和城市形象展示。", label: "橙香成席", color: "orange", keywords: "脐橙宴 团餐 研学 餐饮 创意" },
  { name: "苞谷酒与农家菜", type: "土家", icon: "酒", desc: "山乡农家菜常见腊味、土豆、豆制品、时令蔬菜和苞谷酒，适合乡村慢游搭配。", label: "山乡烟火", color: "earth", keywords: "苞谷酒 农家菜 乡村 慢游 腊味" },
  { name: "江边夜市小吃", type: "伴手礼", icon: "夜", desc: "适合晚间补充消费的烟火场景，可和木鱼岛江景、县城住宿、夜游服务联动。", label: "夜游加餐", color: "snack", keywords: "夜市 江边 小吃 晚上 木鱼岛" }
];

const transportTips = [
  { title: "外部抵达", text: "秭归通常以宜昌为门户，可先到宜昌东站、三峡机场或宜昌城区，再换乘客运、自驾或包车前往秭归县城和景区。" },
  { title: "自驾动线", text: "自驾游客可围绕宜昌城区、三峡大坝周边通道、秭归县城、九畹溪和三峡竹海规划环线；山区道路弯多，雨雾天气要预留时间。" },
  { title: "县内游玩", text: "屈原故里和木鱼岛更适合作为县城近程组合；三峡竹海、九畹溪、链子崖、芝兰谷建议分片区安排，优先选择景区直通车、旅游包车或自驾。" },
  { title: "服务提醒", text: "正式上线后应接入公交、停车、充电、厕所、天气、客流、票务和景区公告接口；当前页面为演示知识库，不替代实时班次。" }
];

const routes = [
  { title: "经典一日游", tags: "第一次 经典 一日 屈原", text: "上午屈原故里文化旅游区，午餐吃峡江肥鱼或橙香菜；下午木鱼岛江景漫步加脐橙主题体验，时间宽裕可看县城夜景。" },
  { title: "亲子两日游", tags: "亲子 两日 家庭 孩子", text: "D1 屈原故里研学、木鱼岛江景、橙香晚餐；D2 三峡竹海亲水自然课、脐橙主题公园采摘研学，强度轻，拍照点多。" },
  { title: "山水户外线", tags: "户外 漂流 九畹溪 竹海", text: "三峡竹海、九畹溪、芝兰谷适合做户外山水线。夏季可突出亲水、漂流、夜游，非夏季则突出峡谷观光和慢徒步。" },
  { title: "橙乡寻味线", tags: "美食 脐橙 伴手礼 寻味", text: "县城早市、峡江肥鱼午餐、脐橙主题公园或橙园采摘、橙香下午茶、江边夜市，适合短视频打卡和消费转化。" }
];

const projectModules = [
  { title: "游客端小程序/APP", category: "建设", text: "核心功能包含首页推荐、全域导览、景区详情、智能行程、橙小归问答、美食特产、活动预约、票务入口、停车厕所充电查询、投诉建议和消息提醒。" },
  { title: "AI 文旅智能体", category: "AI", text: "橙小归建议采用知识库 RAG + 意图识别 + 行程规划模板 + 人工客服兜底。数据源包括景区介绍、票务开放、交通停车、商家菜单、活动公告、投诉问答、应急预案。" },
  { title: "VR 全域沙盘", category: "建设", text: "VR 沙盘作为游客端沉浸导览入口，用于快速理解景点分布、交通方向、美食热点和线路组合。当前页面属于轻量 Web 演示原型。" },
  { title: "文旅数据中台", category: "数据", text: "沉淀游客画像、客流热力、景区订单、活动报名、停车充电、商户消费、投诉工单和内容运营数据，为游客推荐和管理决策服务。" },
  { title: "景区 IoT 与实时接口", category: "数据", text: "可接入闸机客流、停车余位、视频巡检、厕所人流、充电桩状态、天气预警、电子围栏、应急广播，让游客端提示更实时。" },
  { title: "运营后台与内容生产", category: "运营", text: "后台包含景区/活动/商家/线路/问答/公告/投诉/数据看板配置。建议设置文旅局、景区、商户、运营商四类角色，保障数据持续更新。" }
];

const budgetPlans = [
  { title: "游客一日轻预算", category: "游客预算", text: "适合学生、短途游客、县城轻游：人均约 180-350 元。构成可按交通 40-100、餐饮 60-120、景区/体验 60-120、脐橙/小吃伴手礼 20-80 估算。推荐屈原故里、木鱼岛、县城美食。" },
  { title: "游客一日舒适预算", category: "游客预算", text: "适合情侣、朋友、亲子轻度体验：人均约 350-650 元。构成可按交通 80-180、餐饮 120-220、景区/讲解/体验 100-180、饮品伴手礼 50-120 估算。推荐屈原故里 + 脐橙主题体验 + 峡江肥鱼。" },
  { title: "亲子两日预算", category: "游客预算", text: "适合 2 大 1 小或 2 大 2 小：家庭总预算约 1200-2600 元。构成含县城住宿、餐饮、景区体验、亲子研学、采摘/伴手礼和县内交通。线路建议屈原故里、三峡竹海、脐橙主题公园。" },
  { title: "自驾两日预算", category: "游客预算", text: "适合周边城市自驾：人均约 600-1100 元。构成含油费/停车、住宿、江鲜餐、景区体验、脐橙伴手礼。山区景点分散，建议一天县城文化，一天竹海或九畹溪。" },
  { title: "团队研学预算", category: "游客预算", text: "适合学校、政企团队、旅行社：人均约 280-680 元/日，取决于大巴、讲解、团餐、研学课程、保险和活动材料。可设计楚辞研学、端午民俗、脐橙农业、峡江生态四类主题。" },
  { title: "美食寻味预算", category: "游客预算", text: "县城寻味人均约 120-260 元可覆盖小吃、江鲜或土家菜；如果做脐橙宴、团队餐或特色鱼馆，人均可按 180-380 元估算。伴手礼另按 50-300 元浮动。" }
];

const foodSocialNotes = [
  { title: "社媒种草：峡江肥鱼", category: "美食社媒", text: "适合做小红书式标题：到秭归一定要吃一顿峡江肥鱼。卖点是江鲜、热汤、适合家庭聚餐和江边晚餐；拍摄建议用鱼汤特写、江景、多人夹菜场景。" },
  { title: "社媒种草：榨广椒炒腊肉", category: "美食社媒", text: "卖点是酸香、烟火气、鄂西家常味。适合标签：下饭菜、土家风味、本地人推荐、秭归家常菜。榨广椒本身是宜昌一带特色配料。" },
  { title: "社媒种草：脐橙鲜果", category: "美食社媒", text: "卖点是中国橙乡、四季鲜橙、可快递到家。适合关联果园采摘、亲子研学、伴手礼、橙香饮品和橙香甜品。" },
  { title: "社媒种草：江边夜市", category: "美食社媒", text: "适合夜游后承接消费，内容角度可以是县城烟火气、江边散步、夜宵小吃、年轻人打卡。与木鱼岛、县城住宿、夜景拍照联动。" },
  { title: "社媒种草：脐橙宴", category: "美食社媒", text: "适合做城市 IP 菜单，把脐橙做成饮品、凉菜、热菜、甜品和伴手礼组合。适合团队接待、研学餐、政务接待和短视频传播。" }
];

const operationMetrics = [
  { title: "游客增长指标", category: "运营", text: "核心看 UV、访问转行程率、景点收藏率、导航点击率、活动预约率、复游率、分享率和游客满意度。演示目标可设：行程生成转化 18%-25%，活动预约转化 5%-12%。" },
  { title: "消费转化指标", category: "运营", text: "重点看美食点击、商户导航、优惠券领取、脐橙伴手礼下单、团餐咨询、酒店民宿跳转。橙乡寻味线适合承接农文旅消费。" },
  { title: "管理效率指标", category: "运营", text: "看咨询自动回复率、投诉响应时长、客流预警准确率、停车周转率、公告触达率和景区内容更新频次。AI 智能体目标是先承接 60%-75% 常见咨询。" },
  { title: "汇报价值指标", category: "汇报", text: "政府汇报可讲三件事：游客体验更顺、文旅资源更活、管理决策更准。用数据表达就是少搜索、多转化、可监测、能复盘。" }
];

const serviceScenarios = [
  { title: "老人友好", category: "服务", text: "推荐低强度路线、少台阶点位、卫生间和休息点、县城近程交通、人工客服入口。路线上优先屈原故里、木鱼岛、县城美食。" },
  { title: "亲子研学", category: "服务", text: "推荐屈原文化讲解、竹海自然课堂、脐橙采摘、端午手作、轻徒步和亲子餐。回答中要提示游玩时长、休息点和防晒补水。" },
  { title: "团队接待", category: "服务", text: "推荐大巴停车、团队票务、讲解员预约、团餐脐橙宴、会议/研学动线、应急联系人。适合政务接待、研学团和旅行社线路。" },
  { title: "雨天备选", category: "服务", text: "雨天减少漂流和山路自驾，推荐屈原故里室内文化体验、县城展陈、橙香美食、伴手礼选购和短距离江景点。" },
  { title: "应急服务", category: "服务", text: "应急能力包含天气预警、道路提醒、景区拥堵提示、医疗药店、失物招领、投诉建议、紧急求助。正式上线需接入值班工单系统。" }
];

const knowledgeBase = [
  ...spots.map(item => ({ topic: item.name, category: "景区", text: `${item.name}：${item.desc} 标签：${item.tag}。${item.time}。关键词：${item.keywords}` })),
  ...foods.map(item => ({ topic: item.name, category: "美食", text: `${item.name}：${item.desc} 类型：${item.type}，口味印象：${item.label}。关键词：${item.keywords}` })),
  ...transportTips.map(item => ({ topic: item.title, category: "交通", text: `${item.title}：${item.text}` })),
  ...routes.map(item => ({ topic: item.title, category: "线路", text: `${item.title}：${item.text} 关键词：${item.tags}` })),
  ...projectModules.map(item => ({ topic: item.title, category: item.category, text: `${item.title}：${item.text}` })),
  ...budgetPlans.map(item => ({ topic: item.title, category: item.category, text: `${item.title}：${item.text}` })),
  ...foodSocialNotes.map(item => ({ topic: item.title, category: item.category, text: `${item.title}：${item.text}` })),
  ...operationMetrics.map(item => ({ topic: item.title, category: item.category, text: `${item.title}：${item.text}` })),
  ...serviceScenarios.map(item => ({ topic: item.title, category: item.category, text: `${item.title}：${item.text}` })),
  { topic: "秭归概况", category: "城市", text: "秭归位于湖北宜昌，是屈原故里、中国脐橙重要产区之一，核心表达可围绕长江三峡、楚辞文化、端午民俗、峡江山水和四季橙香展开。" },
  { topic: "数据接口清单", category: "数据", text: "建议接口清单：景区开放时间、票务预约、客流热力、停车余位、公交客运、天气预警、商户菜单、酒店民宿、活动报名、投诉工单、应急联系人、脐橙电商和内容 CMS。" },
  { topic: "商业模式", category: "运营", text: "可组合政府公共服务、景区数字化服务费、商户营销位、活动报名佣金、脐橙电商分佣、旅行社线路合作、研学团队服务和数据运营服务。" },
  { topic: "项目分期", category: "建设", text: "建议一期做游客入口、资源库、智能问答、行程规划和轻量沙盘；二期接入票务停车客流和运营后台；三期做全域数据中台、IoT、VR/AR 和商业转化闭环。" },
  { topic: "智能体边界", category: "说明", text: "橙小归当前为本地演示智能体，适合回答景点、美食、交通、线路和服务建议；实时票价、开放时间、预约、班次、天气和客流需接入官方或景区后台接口。" }
];

const festivals = [
  { title: "楚辞雅集与端午民俗体验", spot: "屈原故里", date: "端午假期", type: "端午", icon: "辞", tone: "culture", desc: "诗词吟诵、香囊制作与民俗互动，沉浸感受秭归端午文化。", spotIndex: 0 },
  { title: "竹海自然探索营", spot: "三峡竹海", date: "周末及节假日", type: "亲子", icon: "竹", tone: "nature", desc: "竹林观察、瀑布寻踪与自然课堂，适合亲子家庭轻户外体验。", spotIndex: 1 },
  { title: "峡江星光夜游", spot: "九畹溪", date: "暑期夜间", type: "夜游", icon: "夜", tone: "night", desc: "山谷光影、溪畔音乐与夜间游线，解锁峡江的另一种打开方式。", spotIndex: 2 },
  { title: "橙园采摘与风味市集", spot: "脐橙主题公园", date: "采摘季", type: "亲子", icon: "橙", tone: "orange", desc: "走进橙园体验采摘，在主题市集品尝橙香饮品与特色农产品。", spotIndex: 4 }
];

const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-link, .mobile-nav button");
const isAndroidApp = document.documentElement.classList.contains("android-app");

function routeTo(route) {
  if (!document.getElementById(route)) return;
  const targetPage = route === "map" ? "home" : route;
  document.body.classList.toggle("map-route-active", route === "map");
  pages.forEach(page => page.classList.toggle("active", page.id === targetPage));
  navButtons.forEach(button => button.classList.toggle("active", button.dataset.route === route));
  document.querySelector("#briefingModal").classList.remove("open");
  if (route === "map") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function readInitialRoute() {
  const params = new URLSearchParams(window.location.search);
  const view = params.get("view") || params.get("route");
  if (view === "map" || window.location.hash === "#map") return "map";
  if (["food", "planner", "services"].includes(view)) return view;
  return "home";
}

document.addEventListener("click", event => {
  const routeTarget = event.target.closest("[data-route]");
  if (!routeTarget) return;
  event.preventDefault();
  routeTo(routeTarget.dataset.route);
});

document.querySelectorAll(".mobile-nav button[data-route]").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    routeTo(button.dataset.route);
  }, true);
});

const mapCanvas = document.querySelector("#mapCanvas");
const sandtableStage = document.querySelector("#sandtableStage");
let sandtableAngle = 0;
let mapScale = 0.98;
let mapOffsetX = 0;
let mapOffsetY = 0;
let mapTiltX = 2;
let mapTiltY = 0;
let draggingMap = false;
let dragStartX = 0;
let dragStartY = 0;
let offsetStartX = 0;
let offsetStartY = 0;
let mapIdleTimer = null;
let mapIdlePhase = 0;
const savedSpots = new Set();

function applyMapTransform() {
  if (mapCanvas.classList.contains("stable-guide-map")) {
    sandtableStage.style.transform = "";
    return;
  }
  sandtableStage.style.transform = `translate3d(${mapOffsetX}px, ${mapOffsetY}px, 0) rotateX(${mapTiltX}deg) rotateY(${mapTiltY}deg) rotateZ(${sandtableAngle}deg) scale(${mapScale})`;
}

document.querySelector("#mobileSpotTrigger b").textContent = `查看 ${spots.length} 个目的地`;
document.querySelector(".map-data-strip").innerHTML = `<span><b>${spots.length}</b>重点景区</span><span><b>${foods.length}</b>必吃风味</span><span><b>${routes.length}</b>推荐线路</span>`;

function setMapScale(scale) {
  mapScale = Math.max(0.82, Math.min(1.75, scale));
  applyMapTransform();
}

function focusMapElement(element, scale = 1.4) {
  if (!element) return;
  if (mapCanvas.classList.contains("stable-guide-map")) return;
  const canvasRect = mapCanvas.getBoundingClientRect();
  const itemRect = element.getBoundingClientRect();
  mapOffsetX += canvasRect.left + canvasRect.width / 2 - (itemRect.left + itemRect.width / 2);
  mapOffsetY += canvasRect.top + canvasRect.height / 2 - (itemRect.top + itemRect.height / 2) - 30;
  mapOffsetX = Math.max(-260, Math.min(260, mapOffsetX));
  mapOffsetY = Math.max(-170, Math.min(170, mapOffsetY));
  mapScale = scale;
  applyMapTransform();
}

function pauseLivingMap() {
  mapCanvas.classList.add("user-active");
  clearTimeout(mapIdleTimer);
  mapIdleTimer = setTimeout(() => mapCanvas.classList.remove("user-active"), 3800);
}

function updateTripSpotCount() {
  document.querySelector("#tripSpotCount").textContent = savedSpots.size;
  document.querySelectorAll("[data-add-spot]").forEach(button => {
    const added = savedSpots.has(Number(button.dataset.addSpot));
    button.classList.toggle("added", added);
    button.textContent = added ? "已加入" : "+ 加入行程";
  });
}

function addSpotToTrip(index) {
  savedSpots.add(index);
  updateTripSpotCount();
  showToast(`${spots[index].shortName}已加入行程`);
}

function renderFestivals(filter = "all") {
  const visible = festivals.filter(item => filter === "all" || item.type === filter);
  document.querySelector("#festivalGrid").innerHTML = visible.map(item => `<article class="festival-card ${item.tone}">
    <div class="festival-visual"><i>${item.icon}</i><span>${item.type}限定</span></div>
    <div class="festival-copy"><div class="festival-meta"><span>${item.spot}</span><time>${item.date}</time></div><h3>${item.title}</h3><p>${item.desc}</p>
    <div class="festival-actions"><button data-festival-spot="${item.spotIndex}">地图查看</button><button data-festival-add="${item.spotIndex}">+ 加入行程</button></div></div>
  </article>`).join("");
  document.querySelectorAll("[data-festival-spot]").forEach(button => button.addEventListener("click", () => {
    routeTo("map");
    setTimeout(() => selectSpot(Number(button.dataset.festivalSpot), true), 450);
  }));
  document.querySelectorAll("[data-festival-add]").forEach(button => button.addEventListener("click", () => {
    addSpotToTrip(Number(button.dataset.festivalAdd));
    button.textContent = "已加入";
    button.classList.add("added");
  }));
}

renderFestivals();
document.querySelectorAll("[data-festival-filter]").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("[data-festival-filter]").forEach(item => item.classList.toggle("active", item === button));
  renderFestivals(button.dataset.festivalFilter);
}));

const revealTargets = document.querySelectorAll(".journey-entry, .home-map-section .page-title, .map-layout, .festival-heading, .festival-card, .section-heading, .feature-card, .strategy-band");
revealTargets.forEach((element, index) => {
  element.classList.add("motion-reveal");
  element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 70}ms`);
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach(element => revealObserver.observe(element));

const hero = document.querySelector(".hero");
const heroMascot = document.querySelector(".hero-mascot");
hero.addEventListener("pointermove", event => {
  if (isAndroidApp) return;
  if (event.pointerType === "touch") return;
  const rect = hero.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  hero.style.setProperty("--hero-x", `${x * 10}px`);
  hero.style.setProperty("--hero-y", `${y * 7}px`);
  heroMascot.style.setProperty("--mascot-x", `${x * -12}px`);
  heroMascot.style.setProperty("--mascot-y", `${y * -8}px`);
});
hero.addEventListener("pointerleave", () => {
  hero.style.setProperty("--hero-x", "0px");
  hero.style.setProperty("--hero-y", "0px");
  heroMascot.style.setProperty("--mascot-x", "0px");
  heroMascot.style.setProperty("--mascot-y", "0px");
});

function renderSpots(filter = "all", query = "") {
  const list = document.querySelector("#spotList");
  const normalizedQuery = query.trim().toLowerCase();
  const visible = spots.filter(spot => {
    const searchable = `${spot.name}${spot.shortName}${spot.type}${spot.desc}${spot.tag}${spot.keywords || ""}`.toLowerCase();
    return (filter === "all" || spot.type === filter) && (!normalizedQuery || searchable.includes(normalizedQuery));
  });
  list.innerHTML = visible.map(spot => {
    const spotIndex = spots.indexOf(spot);
    return `<article class="spot-card ${spotIndex === 0 ? "active" : ""}" data-name="${spot.name}">
    <div class="spot-card-top"><em>0${spotIndex + 1}</em><span>${spot.type}</span></div><h3>${spot.name}</h3><p>${spot.desc}</p>
    <div class="spot-card-foot"><b>● ${spot.status} · ${spot.time}</b><button data-add-spot="${spotIndex}">${savedSpots.has(spotIndex) ? "已加入" : "+ 加入行程"}</button></div>
  </article>`;
  }).join("") || "<p>未找到相关资源</p>";
  document.querySelectorAll(".spot-card").forEach(card => card.addEventListener("click", () => {
    const spotIndex = spots.findIndex(spot => spot.name === card.dataset.name);
    selectSpot(spotIndex, true);
    document.querySelectorAll(".spot-card").forEach(item => item.classList.toggle("active", item === card));
  }));
  document.querySelectorAll("[data-add-spot]").forEach(button => button.addEventListener("click", event => {
    event.stopPropagation();
    addSpotToTrip(Number(button.dataset.addSpot));
  }));
}

function selectSpot(index, focus = false) {
  const spot = spots[index];
  document.body.classList.add("map-popover-open");
  mapCanvas.classList.add("is-focusing");
  clearTimeout(mapCanvas.focusTimer);
  mapCanvas.focusTimer = setTimeout(() => mapCanvas.classList.remove("is-focusing"), 850);
  document.querySelectorAll(".map-pin").forEach((pin, i) => pin.classList.toggle("active", i === index));
  const popover = document.querySelector("#spotPopover");
  popover.classList.remove("show");
  popover.innerHTML = `<button class="spot-close" aria-label="关闭">×</button><p class="eyebrow dark">${spot.type}推荐</p><h3>${spot.name}</h3><span class="spot-tag">${spot.tag}</span><p>${spot.desc}</p><div class="spot-meta"><b>● ${spot.status}</b><small>${spot.time}</small></div><div class="spot-actions"><button class="spot-add-action" data-add-current="${index}">${savedSpots.has(index) ? "已加入行程" : "+ 加入行程"}</button><button class="spot-action" data-service="${spot.name}导航">路线导航 →</button></div>`;
  const shouldShowPopover = focus || !window.matchMedia("(max-width: 700px)").matches;
  if (shouldShowPopover) requestAnimationFrame(() => popover.classList.add("show"));
  popover.querySelector(".spot-close").addEventListener("click", () => {
    popover.classList.remove("show");
    document.body.classList.remove("map-popover-open");
  });
  popover.querySelector(".spot-action").addEventListener("click", () => showToast(`${spot.name}导航功能已预留`));
  popover.querySelector("[data-add-current]").addEventListener("click", event => {
    addSpotToTrip(index);
    event.currentTarget.textContent = "已加入行程";
    event.currentTarget.classList.add("added");
  });
  if (focus) focusMapElement(document.querySelector(`.scenic-pin[data-spot="${index}"]`), 1.42);
}

renderSpots();
selectSpot(0);
const initialRoute = readInitialRoute();
if (initialRoute !== "home") {
  requestAnimationFrame(() => routeTo(initialRoute));
}
const mobileSpotTrigger = document.querySelector("#mobileSpotTrigger");
const mapFilterPanel = document.querySelector("#mapFilterPanel");
function setMobileSpotPanel(open) {
  mapFilterPanel.classList.toggle("mobile-open", open);
  mobileSpotTrigger.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("map-panel-open", open);
}
mobileSpotTrigger.addEventListener("click", () => setMobileSpotPanel(!mapFilterPanel.classList.contains("mobile-open")));
document.querySelector("#mobilePanelClose").addEventListener("click", () => setMobileSpotPanel(false));
mapFilterPanel.addEventListener("click", event => {
  if (event.target.closest(".spot-card")) setTimeout(() => setMobileSpotPanel(false), 180);
});
document.querySelectorAll(".scenic-pin").forEach(pin => pin.addEventListener("click", event => {
  event.stopPropagation();
  selectSpot(Number(pin.dataset.spot), true);
}));
document.querySelectorAll(".map-food-pin").forEach(pin => pin.addEventListener("click", event => {
  event.stopPropagation();
  document.querySelectorAll(".map-food-pin").forEach(item => item.classList.toggle("active", item === pin));
  focusMapElement(pin, 1.5);
  openFoodDetail(foods[Number(pin.dataset.foodIndex)]);
}));
document.querySelectorAll("[data-map-layer]").forEach(button => button.addEventListener("click", () => {
  const layer = button.dataset.mapLayer;
  document.querySelectorAll("[data-map-layer]").forEach(item => item.classList.toggle("active", item === button));
  document.querySelector("#mapCanvas").dataset.layer = layer;
  mapCanvas.classList.add("layer-changing");
  setTimeout(() => mapCanvas.classList.remove("layer-changing"), 420);
  showToast(layer === "food" ? "已切换寻味图层" : layer === "scenic" ? "已切换景区图层" : "已展示全域资源");
}));
document.querySelectorAll(".filter-tabs button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-tabs button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderSpots(button.dataset.filter, document.querySelector("#mapSearch").value.trim());
}));
document.querySelector("#mapSearch").addEventListener("input", event => {
  const filter = document.querySelector(".filter-tabs button.active").dataset.filter;
  renderSpots(filter, event.target.value.trim());
});

mapCanvas.addEventListener("wheel", event => {
  event.preventDefault();
  pauseLivingMap();
  setMapScale(mapScale + (event.deltaY < 0 ? 0.1 : -0.1));
}, { passive: false });
mapCanvas.addEventListener("pointermove", event => {
  if (isAndroidApp) return;
  if (draggingMap || event.pointerType === "touch") return;
  const rect = mapCanvas.getBoundingClientRect();
  mapTiltY = ((event.clientX - rect.left) / rect.width - 0.5) * 3;
  mapTiltX = 2 - ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  applyMapTransform();
});
mapCanvas.addEventListener("pointerleave", () => {
  if (draggingMap) return;
  mapTiltX = 2;
  mapTiltY = 0;
  applyMapTransform();
});
sandtableStage.addEventListener("pointerdown", event => {
  if (event.target.closest("button")) return;
  pauseLivingMap();
  draggingMap = true;
  dragStartX = event.clientX;
  dragStartY = event.clientY;
  offsetStartX = mapOffsetX;
  offsetStartY = mapOffsetY;
  sandtableStage.classList.add("dragging");
  sandtableStage.setPointerCapture(event.pointerId);
});
sandtableStage.addEventListener("pointermove", event => {
  if (!draggingMap) return;
  mapOffsetX = offsetStartX + event.clientX - dragStartX;
  mapOffsetY = offsetStartY + event.clientY - dragStartY;
  applyMapTransform();
});
function stopMapDrag(event) {
  draggingMap = false;
  sandtableStage.classList.remove("dragging");
  if (sandtableStage.hasPointerCapture(event.pointerId)) sandtableStage.releasePointerCapture(event.pointerId);
}
sandtableStage.addEventListener("pointerup", stopMapDrag);
sandtableStage.addEventListener("pointercancel", stopMapDrag);
document.querySelector("#rotateMap").addEventListener("click", () => {
  sandtableAngle = sandtableAngle === 0 ? -4 : sandtableAngle === -4 ? 4 : 0;
  applyMapTransform();
});
document.querySelector("#resetMap").addEventListener("click", () => {
  sandtableAngle = 0;
  mapScale = 0.98;
  mapOffsetX = 0;
  mapOffsetY = 0;
  mapTiltX = 2;
  mapTiltY = 0;
  applyMapTransform();
});
const mapTimeButton = document.querySelector("#toggleMapTime");
mapTimeButton.addEventListener("click", () => {
  const night = mapCanvas.classList.toggle("night");
  mapTimeButton.textContent = night ? "☾ 蓝调夜景" : "☀ 日景";
  showToast(night ? "已进入峡江蓝调夜游" : "已切换晴日畅游模式");
});

let mapTourTimer = null;
let mapTourIndex = 0;
const mapTourButton = document.querySelector("#playMapTour");
function stopMapTour() {
  clearInterval(mapTourTimer);
  mapTourTimer = null;
  mapTourButton.classList.remove("playing");
  mapTourButton.textContent = "▶";
}
function showNextMapStop() {
  selectSpot(mapTourIndex, true);
  document.querySelectorAll(".spot-card").forEach(card => card.classList.toggle("active", card.dataset.name === spots[mapTourIndex].name));
  mapTourIndex = (mapTourIndex + 1) % spots.length;
}
mapTourButton.addEventListener("click", () => {
  if (mapTourTimer) {
    stopMapTour();
    return;
  }
  mapTourButton.classList.add("playing");
  mapTourButton.textContent = "■";
  showNextMapStop();
  mapTourTimer = setInterval(showNextMapStop, 2200);
});
document.querySelectorAll(".map-region").forEach(region => region.addEventListener("click", event => {
  if (draggingMap) return;
  event.stopPropagation();
  focusMapElement(region, 1.28);
  showToast(`已进入${region.dataset.region}，点击景区地标继续探索`);
}));

setInterval(() => {
  if (draggingMap || mapCanvas.classList.contains("user-active") || mapTourTimer) return;
  const regions = [...document.querySelectorAll(".map-region")];
  regions.forEach((region, index) => region.classList.toggle("live", index === mapIdlePhase));
  mapIdlePhase = (mapIdlePhase + 1) % regions.length;
}, isAndroidApp ? 5200 : 2800);

const mapPresets = {
  first: [0, 5, 4],
  culture: [0],
  family: [1, 4, 6],
  food: [4, 5]
};
document.querySelectorAll("[data-map-preset]").forEach(button => button.addEventListener("click", () => {
  const preset = button.dataset.mapPreset;
  document.querySelectorAll("[data-map-preset]").forEach(item => item.classList.toggle("active", item === button));
  routeTo("map");
  const targetIndex = mapPresets[preset][0];
  setTimeout(() => selectSpot(targetIndex, true), 450);
  if (preset === "food") {
    document.querySelector('[data-map-layer="food"]').click();
  } else {
    document.querySelector('[data-map-layer="scenic"]').click();
  }
}));

function renderFoods(filter = "all") {
  const visible = foods.filter(food => filter === "all" || food.type === filter);
  document.querySelector("#foodGrid").innerHTML = visible.map(food => `<article class="food-card ${food.color}" data-food-name="${food.name}" role="button" tabindex="0">
    <div class="food-visual"><i>${food.icon}</i><span>${food.label}</span></div>
    <div class="food-copy"><small>${food.type}</small><h3>${food.name}</h3><p>${food.desc}</p><button class="food-open">查看美食详情 →</button></div>
  </article>`).join("");
  document.querySelectorAll(".food-card").forEach(card => {
    const open = () => openFoodDetail(foods.find(food => food.name === card.dataset.foodName));
    card.addEventListener("click", open);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

const foodModal = document.querySelector("#foodModal");
let selectedFood = null;
function openFoodDetail(food) {
  if (!food) return;
  selectedFood = food;
  document.querySelector("#foodDetailType").textContent = food.type;
  document.querySelector("#foodDetailName").textContent = food.name;
  document.querySelector("#foodDetailLabel").textContent = food.label;
  document.querySelector("#foodDetailDesc").textContent = food.desc;
  const visual = document.querySelector("#foodDetailVisual");
  visual.className = `food-detail-visual ${food.color}`;
  visual.innerHTML = `<i>${food.icon}</i>`;
  foodModal.classList.add("open");
  foodModal.setAttribute("aria-hidden", "false");
}
function closeFoodDetail() {
  foodModal.classList.remove("open");
  foodModal.setAttribute("aria-hidden", "true");
}
document.querySelector("#foodModalClose").addEventListener("click", closeFoodDetail);
foodModal.addEventListener("click", event => {
  if (event.target === foodModal) closeFoodDetail();
});
document.querySelector("#foodRestaurantBtn").addEventListener("click", () => {
  closeFoodDetail();
  showToast(`${selectedFood?.name || "美食"}附近餐厅功能已预留`);
});
renderFoods();
document.querySelectorAll("[data-food-filter]").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("[data-food-filter]").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderFoods(button.dataset.foodFilter);
}));
document.querySelector("#foodExplore").addEventListener("click", () => document.querySelector("#foodSection").scrollIntoView({ behavior: "smooth" }));

document.querySelectorAll(".choice-row button").forEach(button => button.addEventListener("click", () => {
  const row = button.parentElement;
  if (row.classList.contains("multi")) button.classList.toggle("selected");
  else {
    row.querySelectorAll("button").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
  }
}));

const tripResult = document.querySelector("#tripResult");
document.querySelector("#generateTrip").addEventListener("click", () => {
  tripResult.classList.add("loading");
  setTimeout(() => {
    tripResult.classList.remove("loading");
    showToast("专属行程已生成");
  }, 900);
});

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

document.querySelector("#briefingBtn").addEventListener("click", () => document.querySelector("#briefingModal").classList.add("open"));
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => document.querySelector("#briefingModal").classList.remove("open")));
document.querySelector("#playStory").addEventListener("click", () => showToast("城市故事宣传片接口预留"));
document.querySelectorAll("[data-service]").forEach(button => button.addEventListener("click", () => {
  showToast(`${button.dataset.service}功能已预留`);
}));

const mascotChat = document.querySelector("#mascotChat");
document.querySelector("#mascotFloat").addEventListener("click", () => {
  mascotChat.classList.toggle("open");
  mascotChat.setAttribute("aria-hidden", String(!mascotChat.classList.contains("open")));
});
document.querySelector("#chatClose").addEventListener("click", () => {
  mascotChat.classList.remove("open");
  mascotChat.setAttribute("aria-hidden", "true");
});

function openMascotChat(seed = "") {
  mascotChat.classList.add("open");
  mascotChat.setAttribute("aria-hidden", "false");
  if (seed) {
    document.querySelector("#chatInput").value = seed;
    document.querySelector("#chatInput").focus();
  }
}

document.querySelectorAll('[data-service="橙小归智能问答"]').forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    openMascotChat("我第一次来秭归，帮我推荐景点、美食和交通");
  }, true);
});

function tokenize(text) {
  return [...new Set(String(text).toLowerCase().replace(/[，。！？、；：,.!?;:]/g, " ").split(/\s+/).filter(Boolean).concat(
    String(text).match(/[\u4e00-\u9fa5]{2,}/g) || []
  ))];
}

function normalizeQuestion(text) {
  return String(text).toLowerCase()
    .replace(/\s+/g, "")
    .replace(/咋/g, "怎么")
    .replace(/哪里/g, "哪")
    .replace(/哪些/g, "什么")
    .replace(/好玩儿/g, "好玩")
    .replace(/小孩|娃|儿童|宝宝/g, "孩子")
    .replace(/爸妈|父母|长辈/g, "老人")
    .replace(/多少钱|贵不贵|费用|花销|消费/g, "预算")
    .replace(/吃啥|吃什么|餐厅|饭店|探店/g, "美食")
    .replace(/坐车|开车|路线怎么走|过去/g, "交通")
    .replace(/下雨|雨天|阴雨/g, "雨天");
}

function includesAny(text, words) {
  return words.some(word => text.includes(word));
}

function compactEvidence(hits, limit = 4) {
  if (!hits.length) return "";
  return hits.slice(0, limit).map(item => `- ${item.topic}：${item.text.replace(`${item.topic}：`, "").slice(0, 92)}`).join("\n");
}

function scoreKnowledge(question, item) {
  const q = String(question).toLowerCase();
  const source = `${item.topic} ${item.category} ${item.text}`.toLowerCase();
  let score = 0;
  tokenize(q).forEach(token => {
    if (source.includes(token)) score += token.length > 2 ? 3 : 1;
  });
  if (q.includes("美食") || q.includes("吃") || q.includes("伴手礼") || q.includes("小红书") || q.includes("种草") || q.includes("打卡")) score += item.category === "美食" || item.category === "美食社媒" ? 10 : 0;
  if (q.includes("预算") || q.includes("花费") || q.includes("人均") || q.includes("多少钱") || q.includes("消费")) score += item.category === "游客预算" ? 14 : item.category === "预算" ? 2 : 0;
  if (q.includes("建设") || q.includes("开发") || q.includes("平台") || q.includes("上线")) score += item.category === "建设" || item.category === "数据" || item.category === "AI" ? 7 : 0;
  if (q.includes("交通") || q.includes("怎么去") || q.includes("自驾") || q.includes("坐车") || q.includes("停车")) score += item.category === "交通" ? 8 : 0;
  if (q.includes("路线") || q.includes("行程") || q.includes("一日") || q.includes("两日") || q.includes("亲子")) score += item.category === "线路" ? 8 : 0;
  if (q.includes("景点") || q.includes("去哪") || q.includes("推荐") || q.includes("玩")) score += item.category === "景区" ? 4 : 0;
  return score;
}

function searchKnowledge(question, limit = 5) {
  return knowledgeBase
    .map(item => ({ ...item, score: scoreKnowledge(question, item) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function buildAgentAnswer(question) {
  const q = question.trim();
  const nq = normalizeQuestion(q);
  let hits = searchKnowledge(`${q} ${nq}`, 8);
  const wantsBudget = includesAny(nq, ["预算", "人均", "省钱", "学生党", "穷游"]);
  const wantsFood = includesAny(nq, ["美食", "吃", "伴手礼", "特产", "脐橙", "夜市", "小红书", "种草", "打卡"]);
  const wantsTransport = includesAny(nq, ["交通", "宜昌", "机场", "高铁", "客运", "自驾", "停车"]);
  const wantsFamily = includesAny(nq, ["亲子", "孩子", "家庭"]);
  const wantsElder = includesAny(nq, ["老人", "轻松", "不累", "少走路"]);
  const wantsRain = includesAny(nq, ["雨天", "室内", "备选"]);
  const wantsOutdoor = includesAny(nq, ["漂流", "户外", "山水", "避暑", "竹海", "九畹溪"]);
  const wantsCulture = includesAny(nq, ["屈原", "楚辞", "端午", "文化", "研学", "历史"]);
  const wantsHotel = includesAny(nq, ["住", "住宿", "酒店", "民宿"]);
  const wantsTime = includesAny(nq, ["半天", "一日", "一天", "两日", "三天", "多久", "时间"]);
  const wantsBuild = includesAny(nq, ["建设", "开发", "平台", "上线", "系统", "接口"]);

  if (!hits.length) {
    hits = searchKnowledge("秭归 景区 美食 交通 预算 线路", 6);
  }

  const answer = [];

  if (wantsBudget) {
    answer.push("按游客出游预算来算：不住宿的一日轻游，人均约 180-350 元；吃得舒服一点、加讲解/体验，人均约 350-650 元；亲子两日家庭预算约 1200-2600 元；自驾两日人均约 600-1100 元。");
    answer.push("省钱玩法：屈原故里 + 木鱼岛 + 县城小吃/脐橙伴手礼。舒适玩法：屈原故里 + 峡江肥鱼 + 脐橙主题体验。");
    if (wantsFood) {
      answer.push("吃饭可以按场景选：亲子和长辈优先鱼汤、蒸菜、脐橙甜品；朋友聚餐可以点峡江肥鱼、榨广椒炒腊肉、土家抬格子；想拍照就选江景餐厅、橙园采摘和脐橙宴。");
    }
    if (wantsFamily) {
      answer.push("亲子两日更稳的排法：第一天屈原故里 + 木鱼岛 + 县城晚餐，第二天三峡竹海或脐橙主题公园，减少跨片区折返。");
    }
    if (wantsTransport) {
      answer.push("交通费用要看出发地：到宜昌后再进秭归，非自驾建议预留县内包车/打车预算；自驾则把油费、停车和山区慢行时间一起算进去。");
    }
  } else if (wantsFood) {
    answer.push("秭归美食我建议优先抓这几类：峡江肥鱼、榨广椒炒腊肉、土家抬格子、脐橙鲜果、脐橙宴、江边夜市小吃。");
    answer.push("如果按小红书打卡口径：拍鱼汤热气、橙园采摘、江边夜景、多人聚餐、脐橙甜品。标题可以走“到秭归一定要吃一顿峡江肥鱼”“中国橙乡的橙香菜单”。");
  } else if (wantsTransport) {
    answer.push("到秭归通常先到宜昌：高铁到宜昌东站、飞机到三峡机场，之后转客运、旅游包车、自驾到秭归县城。县内景点比较分散，屈原故里和木鱼岛适合县城近程组合，三峡竹海、九畹溪、链子崖建议按片区安排车。");
    answer.push("如果自驾，山区路弯多，雨雾天气要多预留时间；如果不是自驾，建议优先选择景区直通车、包车或旅行社线路。");
  } else if (wantsRain) {
    answer.push("雨天建议少走山路和漂流，把行程改成文化、县城、美食和伴手礼：屈原故里室内展陈/讲解、县城江景短停、橙香美食、脐橙伴手礼。");
  } else if (wantsElder) {
    answer.push("带老人建议少折腾：屈原故里 + 木鱼岛 + 县城风味餐最稳。尽量少安排九畹溪、链子崖这类路程和体力要求更高的点，车程、休息点、厕所和用餐位置要提前确认。");
  } else if (wantsFamily) {
    answer.push("亲子推荐：D1 屈原故里做楚辞/端午文化启蒙，木鱼岛江边散步，晚上吃橙香菜或峡江肥鱼；D2 三峡竹海亲水自然体验，再去脐橙主题公园做采摘/研学。");
  } else if (wantsOutdoor) {
    answer.push("想玩山水户外，可以把三峡竹海、九畹溪、芝兰谷放在一条线。夏季突出亲水、漂流、夜游；其他季节突出峡谷观光、竹林徒步和摄影。");
  } else if (wantsCulture) {
    answer.push("文化线优先屈原故里。讲解重点可以围绕屈原、楚辞、端午民俗、峡江迁建和秭归城市记忆，再搭配木鱼岛江景和脐橙文化。");
  } else if (wantsHotel) {
    answer.push("住宿建议先选县城，吃饭、交通、江边散步都方便；如果第二天去竹海或九畹溪，也可以考虑靠近片区的民宿或团队包车。演示版暂未接入实时酒店价格。");
  } else if (wantsBuild) {
    answer.push("游客端能力可以讲成：一个入口、一张地图、一个智能体、一套行程、一组服务。重点不是炫技术，而是让游客少搜索、少迷路、能消费、能求助。");
  } else if (wantsTime || includesAny(nq, ["第一次", "经典", "推荐", "好玩", "怎么玩", "去哪"])) {
    answer.push("第一次来秭归，我建议先走经典线：屈原故里文化旅游区 → 秭归风味午餐 → 木鱼岛江景漫步 → 脐橙主题体验/伴手礼。时间多再加三峡竹海或九畹溪。");
  } else {
    answer.push("我先给你一个稳妥建议：如果你想轻松不踩雷，就住县城，上午屈原故里，中午吃峡江肥鱼或榨广椒腊肉，下午木鱼岛或脐橙主题体验；如果想山水感更强，再加三峡竹海或九畹溪。");
  }

  const evidence = compactEvidence(hits, 4);
  if (evidence) answer.push(`\n参考资料：\n${evidence}`);

  if (wantsFood && includesAny(nq, ["小红书", "笔记"])) {
    answer.push("\n说明：演示版还没有接入真实小红书笔记正文；如果你给我笔记链接或截图，我可以把店名、人均、菜名、避雷点继续训练进去。");
  } else if (wantsTransport) {
    answer.push("\n提醒：实时班次、票价、停车余位和开放状态需要接入官方接口，演示版先给规划建议。");
  } else {
    answer.push("\n你还可以继续问我：人均多少、带老人/孩子、住哪、雨天怎么办、想吃什么、从哪里出发。");
  }

  return answer.join("\n");
}

function appendChatMessage(role, text) {
  const log = document.querySelector("#chatLog");
  const message = document.createElement("div");
  message.className = `chat-message ${role}`;
  message.textContent = text;
  log.appendChild(message);
  log.scrollTop = log.scrollHeight;
}

function askMascot(question) {
  const clean = question.trim();
  if (!clean) return;
  appendChatMessage("user", clean);
  appendChatMessage("bot", buildAgentAnswer(clean));
}

document.querySelector("#chatForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#chatInput");
  askMascot(input.value);
  input.value = "";
});

document.querySelectorAll("[data-chat-prompt]").forEach(button => {
  button.addEventListener("click", () => askMascot(button.dataset.chatPrompt));
});

document.querySelectorAll(".scenic-pin").forEach(pin => {
  pin.addEventListener("dblclick", () => {
    const spot = spots[Number(pin.dataset.spot)];
    openMascotChat(`介绍一下${spot.name}，并推荐怎么和周边景点、美食组合`);
  });
});
