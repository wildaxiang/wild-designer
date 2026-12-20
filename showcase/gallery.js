'use strict';
// 只渲染本地定义的风格和场景，不把地址栏内容当成图片地址或 HTML。
const styles = [
  [
    '01',
    'wild-sketch',
    '自由手绘',
    'Wild Sketch',
    '像随手记下的发现',
    '写创作日记或分享日常观察时，试试松散的线条和一点亮色，像在笔记页边随手画下灵感。',
    '轻重不一的墨线，橙色只落在最值得看的一处。',
    '两根短毛、微卷的象鼻和略带飞白的轮廓。',
    '笔尖的一笔，延伸成纸飞机的航线。',
    '#f9f4ea',
    { brand: '野生阿象', cover: '先写一句', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '橙色下划线和纸上的短线，接住了刚落下的笔尖。',
      opinion: '一摞计划表，对着一张只写了一句的便签。', process: '翻笔记，挑个问题，写第一句。' },
  ],
  [
    '02',
    'minimal-ink',
    '极简黑白',
    'Minimal Ink',
    '留下一眼能记住的轮廓',
    '头像常常只显示成一个小圆点？用黑白剪影抓住最有辨识度的轮廓，省去容易糊成一团的细节。',
    '把颜色拿掉，用一块黑和一道白讲清关系。',
    '整块剪影只留月牙耳和一点白眼。小图先看耳朵会不会合上。',
    '巨大的笔尖落下，纸上长出一株小芽。',
    '#f4f3ee',
    { brand: '野生阿象', cover: '第一篇 先落笔', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '黑色剪影只伸出一支笔，白纸上留下一道弧线。',
      opinion: '一摞厚书旁，只放一张小纸条和一支笔。', process: '收集纸条，放大一条线索，打开笔记本。' },
  ],
  [
    '03',
    'flat-geometry',
    '几何扁平',
    'Flat Geometry',
    '让形状有自己的节奏',
    '想把一组产品功能画成系列图标，可以反复使用几种基本形状，靠大小和位置区分功能。',
    '圆弧和色块拼出动作，适合连续更新的知识栏目。',
    '在蓝色主体上放一枚黄色大耳朵，缩小仍保留鲜明色差。',
    '几何台阶一步步抬高，最后一块折成了飞机。',
    '#fef5e6',
    { brand: '野生阿象', cover: '从零开始', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '标题上方的蓝方块和红圆点，呼应右侧的几何色块。',
      opinion: '大块书脊和一张小便签形成对比。', process: '把零散色条挑出一张，再写进笔记本。' },
  ],
  [
    '04',
    'retro-print',
    '复古套印',
    'Retro Print',
    '让纸张也参与叙事',
    '给旧书、唱片或城市记忆做封面时，略微错开的色块会让画面带上老印刷品的质感。',
    '靛青压住轮廓，朱砂印出重点。保留一点网点和错版。',
    '用耳朵上的第二色代替装饰，细网点退到轮廓之后。',
    '一只红纸鹤从打字机里飞出来。',
    '#fae7d4',
    { brand: '野生阿象', cover: '第一笔', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '红耳朵和红铅笔隔着蓝色象身相呼应。',
      opinion: '成摞的书旁，留出一小块落笔的地方。', process: '从散页中选出一张，再动笔。' },
  ],
  [
    '05',
    'warm-storybook',
    '温暖绘本',
    'Warm Storybook',
    '把片刻画成故事',
    '想把亲子日常画成故事，可以从一个小动作开始，让柔和的色彩留住当时的心情。',
    '柔和的斜光和水彩边缘，让读者走进一个有温度的瞬间。',
    '灰蓝身体与杏黄领巾相衬。小尺寸时让环境退到后面。',
    '翻开一本书，书脊尽头是一条通向树林的路。',
    '#fcf2dd',
    { brand: '野生阿象', cover: '故事从这里开始', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '暖光从树间落到纸面上，标题留在画面左侧。',
      opinion: '厚书和薄便签落在同一片草地上。', process: '在草地上摊开纸片，挑出一张，写进书页。' },
  ],
  [
    '06',
    'clay-world',
    '黏土立体',
    'Clay World',
    '把想法捏在手心',
    '给新产品做入门介绍时，把抽象概念捏成圆润的小物件，读者更容易想象它怎么用。',
    '圆润的体块、细小压痕和落地的影子，让概念摸得着。',
    '薄荷色的圆脸和粉橘耳芯，用光影而非描边区分体块。',
    '一沓白纸里，只有一张已经准备起飞。',
    '#f5d5c2',
    { brand: '野生阿象', cover: '试着写第一句', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '铅笔点到纸面，弧线从笔尖向右延伸。',
      opinion: '厚厚的黏土书堆旁，一张小纸条就够写下开头。', process: '散落的纸片、放大镜和摊开的本子依次排开。' },
  ],
  [
    '07', 'type-journal', '编辑刊物', 'Editorial Typography',
    '把书页藏进轮廓',
    '做读书专栏或长篇访谈时，给标题留出足够空间，让图形和文字像杂志版面一样彼此呼应。',
    '书页是耳朵，红折角是翻页的起点。用一块留白把阅读和行动连起来。',
    '黑色侧影里留出书页，红角只点一次。',
    '沿着书脊向前走，纸页在前方折成飞机。', '#faedd7',
    { brand: '野生阿象', cover: '翻开第一页', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '字母 A 与象身共用轮廓，红色标题呼应纸飞机。',
      opinion: '书中飞出一架红色纸飞机。', process: '从单页到折页，再到打开的书。' },
  ],
  [
    '08', 'technical-atlas', '工程蓝图', 'Engineering Blueprint',
    '顺着一根轴看懂结构',
    '想讲清零件之间的关系，可以用细线、拆解视图和标注引导视线，适合做结构概念示意。',
    '从完整轮廓到拆开的扇耳，线条粗细区分主体和辅助视图。',
    '先认出大耳和卷鼻，再看两侧的橙色关节。',
    '从构造圆到零件，再看完整的侧面轮廓。', '#dceaff',
    { brand: '野生阿象', cover: '拆解想法', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '主视图拆开象耳，左边的小图交代不同角度。',
      opinion: '一根定位销把扇片串到同一条轴上。', process: '先看折线，再看机翼收拢，最后看纸飞机的轮廓。' },
  ],
  [
    '09', 'photo-notes', '摄影拼贴', 'Photographic Collage',
    '跨出照片的边界',
    '写旅行随笔时，试着让插画越过照片边缘，把镜头拍到的风景和当时的想象放在一起。',
    '黑白小象从彩色山谷中迈出，黄色纸飞机给视线指路。画面为 AI 合成示意。',
    '把长鼻与扇耳留在圆内，身后只露一角蓝纸。',
    '撕纸边缘像一条山路，纸飞机引着小象往前走。', '#f4eadb',
    { brand: '野生阿象', cover: '走出第一步', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '前脚越过纸边，用一截黄色纸签点出第一步。',
      opinion: '把天空和云折成纸飞机。', process: '选一张山景，撕出山脊，再用胶带固定。' },
  ],
  [
    '10',
    'ink-odyssey',
    '墨游',
    'Ink Odyssey',
    '一笔落下，飞鸟起身',
    '给诗歌或散文配图，不必画满场景。用一笔浓墨带出动作，把余韵留给空白。',
    '墨色在纸上散开，一点朱红落在花瓣上。',
    '大耳是一团浓墨，鼻尖是收笔。缩小时保留两者之间的纸白。',
    '象鼻牵出的弧线渐渐变成三只飞鸟。',
    '#f5ead8',
    {
      brand: '野生阿象',
      cover: '落笔生花',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '用一滴墨养出一朵花，题字留在没有落墨的一侧。',
      opinion: '一枝竹叶，最后只剩一抹红。',
      process: '收集纸条，选出一个问题，再写下第一句。',
    },
  ],
  [
    '11',
    'midnight-engraving',
    '夜刻',
    'Midnight Engraving',
    '从黑暗里刻出一束光',
    '想给夜读栏目做一张有力量的封面，可以从大面积暗色中刻出几道亮线，照出主角。',
    '一条细金线穿过密密的刻痕。黑底不是滤镜，空白的暗部也是画面。',
    '逆光的耳缘和鼻尖的星光先被看见。头像里减少排线，避免缩成灰块。',
    '月光落到书页上，第一笔成了一条路。',
    '#ede9df',
    {
      brand: '野生阿象',
      cover: '点亮一页',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '书页上的光点，照亮标题之外的黑场。',
      opinion: '从乱线中找到能穿过针眼的那一根。',
      process: '收集纸条，选出一个问题，再写下第一句。',
    },
  ],
  [
    '12',
    'paper-theatre',
    '纸境',
    'Paper Theatre',
    '掀开纸，走进另一层',
    '讲一个层层展开的故事时，用纸张的切边和投影分出前景与远景，让读者一层层看进去。',
    '折耳、林间小路和翻开的纸页，都来自同一个动作：折叠。',
    '扇形折耳是一组有方向的折痕。缩小时保住外弧与一两道大折面。',
    '一角纸页被掀开，下面藏着通往森林的阶梯。',
    '#e9f0df',
    {
      brand: '野生阿象',
      cover: '拾级而上',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '每一层纸，都是开始之后的下一步。',
      opinion: '层层书页，最后折成一只鸟。',
      process: '收集纸条，选出一个问题，再写下第一句。',
    },
  ],
  [
    '13',
    'pixel-night',
    '像素夜航',
    'Pixel Night',
    '一盏灯，一颗像素星',
    '写独立游戏或深夜开发日志时，用像素拼出小场景，再点亮一扇窗，给画面留下故事线索。',
    '靛蓝的夜里，书页和窗户共享同一束琥珀色的光。',
    '紫色轮廓和鼻尖星光先被看见。小图里用明暗色块分开耳朵与脸。',
    '桌灯照亮了书页，笔迹在窗外变成星星。',
    '#efeaf8',
    {
      brand: '野生阿象',
      cover: '灵感存档',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '用一颗星记录刚刚冒出的念头。',
      opinion: '散页汇入一张小小的存档盘。',
      process: '收集纸条，选出一个问题，再写下第一句。',
    },
  ],
  [
    '14',
    'surreal-cinema',
    '失重片场',
    'Surreal Cinema',
    '让平常的事变得不可能',
    '想给脑洞文章做封面？让熟悉的物件悬在半空，用一个不合常理的场景引出问题。',
    '让一件日常物品大到不合常理，其余光线、地平线和影子都服从现实。',
    '用蓝天把轮廓分离，一朵红花提示视线落点。小图不可只靠花瓣认人。',
    '一支巨大的铅笔，在盐地上写下第一笔。',
    '#e5f0f4',
    {
      brand: '野生阿象',
      cover: '翻过这一页',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '把普通的一页放大成一张风景。AI 合成概念图，并非现场照片。',
      opinion: '纸堆像塔，只有一页飞了出去。',
      process: '收集纸条，选出一个问题，再写下第一句。',
    },
  ],
  [
    '15',
    'comic-motion',
    '跳帧漫画',
    'Comic Motion',
    '第一笔也能有戏',
    '分享创作中的小插曲时，把转折画成夸张的一格漫画，笑点可以落在表情或动作上。',
    '用表情和对角线把一个普通动作放大，让人先看到冲突。',
    '红耳朵撑开轮廓，眉毛上挑。即使看不见全身，表情也能把动作带出来。',
    '墨点快要落地，小象还在跟钢笔较劲。',
    '#fff1c5',
    {
      brand: '野生阿象',
      cover: '先画一笔',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '一根夸张的动作线，带着视线从笔尖回到短题。',
      opinion: '一摞纸被削成了一个黑点。',
      process: '收集纸条，选出一个问题，再写下第一句。',
    },
  ],
  [
    '16',
    'stained-glass',
    '彩窗',
    'Stained Glass',
    '让光来分色',
    '做节日海报或文化专栏时，用深色轮廓隔开彩色光块，让一个简单图案也有窗花般的层次。',
    '用深色接缝托住大块透光玻璃，适合文化、音乐与艺术专栏。',
    '用明亮的琥珀耳与青蓝轮廓分开主体。小图先看外形，别让接缝遮住眼睛。',
    '光从书页中升起，化成一只飞鸟。',
    '#e5f2ee',
    {
      brand: '野生阿象',
      cover: '光从书里来',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '让太阳停在鼻尖，左边留出深色玻璃，托住标题。',
      opinion: '纷繁的颜色穿过棱镜，收成一道光。',
      process: '收集零散笔记，聚焦一个问题，再写下开头。',
    },
  ],
  [
    '17',
    'thread-notes',
    '布绣',
    'Thread Notes',
    '用一根线，缝起日常',
    '给手作记录或生活随笔配图时，让针脚顺着物件轮廓走，画面就有了织物的触感。',
    '贴布定轮廓，针脚带出动作。适合生活随笔、手作与慢成长记录。',
    '奶白的脸和靛蓝贴布耳是大形，线迹只在近看时出现。',
    '线轴里的一根线，在书页上绣出一朵花。',
    '#f8eaeb',
    {
      brand: '野生阿象',
      cover: '慢慢成形',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '不急着画完一幅画。先从线轴拉出第一根线。',
      opinion: '从一团乱线里，理出一颗心。',
      process: '收集零散笔记，聚焦一个问题，再写下开头。',
    },
  ],
  [
    '18',
    'iso-city',
    '等角微城',
    'Iso City',
    '把思路搭成一座城',
    '想解释一套系统怎么运转，可以把模块画成街区，再用道路连接它们，方便读者看清关系。',
    '用平台、层高和一条醒目的路径，讲清产品与系统的关系。',
    '一枚橙色方耳配合折角象鼻，缩小时留下最明显的两个面。',
    '翻开的书变成城市，页与页之间有路相连。',
    '#e5eff7',
    {
      brand: '野生阿象',
      cover: '搭第一块',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '把“开始”变成一个具体动作：放下第一块构件。',
      opinion: '越过曲折的迷宫，找到一条直达的路。',
      process: '收集零散笔记，聚焦一个问题，再写下开头。',
    },
  ],
  [
    '19',
    'travel-poster',
    '旅行海报',
    'Travel Poster',
    '把远方画成目的地',
    '写一座城市的旅行指南时，挑一个地标和几块代表当地的颜色，做成一张目的地海报。',
    '把低视角、长投影和远处的目标放在同一条斜线上。',
    '象牙色的大耳从深蓝轮廓里翻出来。小图先保留这个明暗转折。',
    '铁路穿过海岸，最后成了一本书的书签。',
    '#fff0d2',
    {
      brand: '野生阿象',
      cover: '出发吧',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '沿海高架桥伸向落日，带着视线向前走。',
      opinion: '让一面红帆从一队白帆里跳出来。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '20',
    'aurora-glass',
    '极光玻璃',
    'Aurora Glass',
    '让透明的东西有轮廓',
    '给数字产品做主页横幅，可以用半透明的层次和边缘亮光，把视线引向产品轮廓。',
    '让深色保持安静，只用折射的青紫光强调一处转折。',
    '透明的耳朵靠边缘反光显形，缩小要保住眼睛和轮廓之间的黑场。',
    '一束白光穿过书页，另一侧出现彩色光谱。',
    '#edeaf5',
    {
      brand: '野生阿象',
      cover: '点亮灵感',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '一页书只亮起一个点，玻璃的内外轮廓都朝它收束。',
      opinion: '散开的光球，聚成一颗。',
      process: '多束光穿过透镜，聚成一点，再沿书页写出一条亮线。',
    },
  ],
  [
    '21',
    'field-journal',
    '自然手稿',
    'Field Journal',
    '把发现留在纸上',
    '记录植物、器物或一次户外观察时，用细线画下关键细节，在旁边留出写注释的位置。',
    '细笔描出结构，淡彩只标出值得停留的细节。',
    '卷起的鼻尖和一小片蕨叶建立联系。缩小时先减毛发和叶脉。',
    '从书脊里长出一株蕨类，再放大卷曲的叶尖。',
    '#f4eddb',
    {
      brand: '野生阿象',
      cover: '观察入微',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '用一本摊开的笔记和一株幼芽，记录一次近距离观察。',
      opinion: '看过一整排叶片，再仔细看一条叶脉。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '22',
    'cyanotype',
    '蓝晒',
    'Cyanotype',
    '让光留下轮廓',
    '给自然观察或摄影系列做封面时，试试深蓝底上的浅色影印，让枝叶和物件的外形成为主角。',
    '只用普鲁士蓝与纸白，把半透明的重叠变成画面层次。',
    '一枚蕨叶印成耳朵，先让亮色外轮廓在蓝底上站稳。',
    '一本摊开的书，像一片向上生长的蕨叶。',
    '#e4edf6',
    {
      brand: '野生阿象',
      cover: '留下痕迹',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '让蒲公英与鼻尖相接，周围的蓝色留给画面呼吸。',
      opinion: '从密密的草叶里，飞出一颗种子。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '23',
    'xerox-zine',
    '复印志',
    'Xerox Zine',
    '给观点一道撕口',
    '想让一篇立场鲜明的评论更有冲击力，可以用撕纸边缘和粗颗粒拼出标题与图像的对比。',
    '粗颗粒黑白剪贴撞上荧光黄绿，撕口就是观点的边界。',
    '白色纸边把耳朵和底色隔开，轮廓不能碎成噪点。',
    '笔尖划开纸面，一架飞机穿过裂口。',
    '#edf2d7',
    {
      brand: '野生阿象',
      cover: '撕开一页',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '标题只占一块干净底色，撕口和动作留在另一侧。',
      opinion: '一堆碎纸，剪出一颗星。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '24',
    'marble-study',
    '石中形',
    'Marble Study',
    '从一整块石头里做减法',
    '希望品牌标志显得沉稳，可以把形象收成一个厚实的体块，只留下最有特点的转折。',
    '把凿痕留给未完成的部分，让钴蓝只出现一次。',
    '白色雕塑需要靠耳朵上的一块蓝和侧光稳定轮廓。',
    '一整块石头，一段通往亮处的蓝色阶梯。',
    '#f0ece6',
    {
      brand: '野生阿象',
      cover: '雕出开头',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '小象用鼻尖掀起第一页，书脊下还留着没凿完的原石。',
      opinion: '一片羽毛从沉重的原石中显出来。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '25',
    'folk-garden',
    '花园印记',
    'Folk Garden',
    '让重复里有一次意外',
    '做生活方式栏目的系列底纹时，重复花叶图案，再让其中一处稍有变化，给读者一个小发现。',
    '把叶、果和花排成有节奏的图案，只有一处打破重复。',
    '让耳朵上的花形与深色轮廓形成一对清楚的正负形。',
    '花园从翻开的书里长出来，越过了页边。',
    '#f5ecd4',
    {
      brand: '野生阿象',
      cover: '种下第一朵',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '以花朵和浇水的动作表现第一步，留出一块安静的题签区。',
      opinion: '同一排花苞，只有一朵开放。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '26',
    'signal-mesh',
    '信号地形',
    'Signal Mesh',
    '把信号变成山脉',
    '想表现声音、网络或信号的起伏，可以把变化画成层叠的山脊，给技术文章一个直观的比喻。',
    '在深色场里用一组等距网线的形变表现一次变化。',
    '轮廓比经纬线重要；小头像只留转折最强的几条曲线。',
    '一张平面网格向上折起，成为一架纸飞机。',
    '#e3f2eb',
    {
      brand: '野生阿象',
      cover: '从零起伏',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '一个顶点被轻轻提起，平面便有了高度。画面是概念示意，不是实测数据。',
      opinion: '从复杂波动里提取一条清楚的波形。',
      process: '铺开网格，提起一个顶点，让波纹向四周扩散。',
    },
  ],
  [
    '27',
    'manga-cut',
    '黑白分镜',
    'Manga Cut',
    '定格动作最紧的一帧',
    '讲一次比赛或一个关键决定时，选动作最紧张的一刻，用黑白对比让读者停在这一帧。',
    '用黑白明暗和透视线，让画面停在结果发生的前一刻。',
    '眉眼负责神态，外轮廓负责方向。缩小时去掉靠近眼睛的速度线。',
    '钢笔尖划过纸面，墨迹激起水波。',
    '#eeeef0',
    {
      brand: '野生阿象',
      cover: '破局',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '让挥笔动作向标题外延伸，不靠拟声字解释冲击力。',
      opinion: '一张张散页卷进漩涡，中心只剩一片白。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '28',
    'porcelain',
    '青花',
    'Porcelain',
    '让纹样跟着器形走',
    '做器物、茶文化或传统工艺专题时，让蓝色纹样沿着物件的弧度展开，顺势交代它的形状。',
    '把钴蓝留给白瓷表面，弧度、留白和反光共同表现体积。',
    '耳朵上的卷云纹是标记，缩小要把细纹合成一笔。',
    '釉下的蓝色笔触离开书页，变成飞燕。',
    '#e9eff6',
    {
      brand: '野生阿象',
      cover: '一笔成纹',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '以瓷书为纸，以一笔钴蓝写下开头。',
      opinion: '繁复的纹样，在另一块白瓷上只留下一笔。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '29',
    'optical-wave',
    '视错波纹',
    'Optical Wave',
    '把例外留给一个点',
    '文章讲的是规律中的例外？让一处波纹偏离节奏，读者就能顺着线条找到那个不同的点。',
    '平行的黑白线只在关键位置改变方向，红点标记转折。',
    '留足条纹之间的白色间隙，小图先减线，再保住眼睛的位置。',
    '平行线在红点周围让开，远看像一只睁开的眼睛。',
    '#f0eeeb',
    {
      brand: '野生阿象',
      cover: '打破规律',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '让一条弧线牵动周围的平行纹，题目放在不受干扰的白场。',
      opinion: '多条线在狭窄处汇合，成为一条。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '30',
    'after-dark',
    '雨夜黑片',
    'After Dark',
    '等一束光照进来',
    '给悬疑故事或城市夜谈做封面时，用雨中的反光勾出场景，只让一小块地方亮起来。',
    '以真实感的暗部、雨地反光与一盏暖灯组织故事。AI 合成影像，不是现场记录。',
    '借一圈逆光勾出耳缘，鼻尖的微光留给近看。',
    '门缝落下的光，刚好照到纸与笔。',
    '#eeeae4',
    {
      brand: '野生阿象',
      cover: '夜里动笔',
      topic: '《一个程序员如何从零开始做自媒体》',
      idea: '一束暖光落在笔尖和纸面上，四周隐入夜色。',
      opinion: '几只纸船里，只有一只漂进灯下。',
      process: '收集笔记，挑出一个问题，写下开头。',
    },
  ],
  [
    '31', 'modular-miniature', '积木世界', 'Brick World',
    '把一个点子搭出来',
    '给搭建教程配图时，把每一步画成新增的一块积木，让读者看见想法如何逐渐成形。',
    '蓝色积木搭出身形，黄色耳朵夹住头顶的凸榫，红色鼻尖接住下一块。',
    '让两扇黄耳和红色鼻尖先被认出来。',
    '小象走上积木桥，飞机从桥上飞过。', '#f8efda',
    { brand: '野生阿象', cover: '搭好第一块', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '标题紧挨一块红砖，另一块正要装上飞机。',
      opinion: '一根红色长砖把两个桥墩连起来。', process: '零散积木，拼出半翼，再合成一架飞机。' },
  ],
  [
    '32', 'collectible-character', '设计师潮玩', 'Designer Toy',
    '让表情带出态度',
    '想为个人账号设计常驻角色，可以先定一个招牌表情，再用姿势和小配件表现不同心情。',
    '半闭的眼睛、一边挑起的眉毛和插兜的姿势，让动作慢下来。',
    '大耳上的斜纹与橙色衣领相呼应。',
    '小象坐在巨大的橙色纸飞机上，双脚悬空。', '#d7f5e9',
    { brand: '野生阿象', cover: '按自己的节奏', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '不用腾出双手，鼻尖就能稳稳托住纸飞机。',
      opinion: '一排紫色飞机里，只有橙色那架朝反方向。', process: '沿对角线压出折痕，掀起一边，再合出两片机翼。' },
  ],
  [
    '33', 'hard-surface-mecha', '硬表面机甲', 'Hard-Surface Mecha',
    '用一块装甲开始组装',
    '做科幻角色设定时，从一块有明确用途的装甲开始，用接缝和关节交代它怎样活动。',
    '暖光沿着象牙白的耳甲滑过，暗色关节和红色镶边勾出机械象的轮廓。',
    '三片耳甲向后展开，琥珀色眼灯下方是向内卷起的分节象鼻。',
    '机械象伸长鼻子，将红色连接件推向两片装甲之间。', '#e5e3e1',
    { brand: '野生阿象', cover: '从零组装', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '象鼻将红色楔块嵌入书脊，散开的部件有了连接点。概念机甲不是工程图。',
      opinion: '一片红甲从整齐的白甲阵列中升起。', process: '摊开零件，接合书脊，翻开亮起的机械书。' },
  ],
  [
    '34', 'commercial-type', '商业字阶', 'Commercial Type',
    '用一个红角标出重点',
    '发布产品更新或活动公告时，用字号拉开信息层次，把醒目的色块留给最重要的一句话。',
    '群青纸张折出一个朱红角。标题分两行，动作放大，让读者先看到要做的事。',
    '暖白纸底衬出群青方纸，右上角的红白三角在小图里也能认出。',
    '一张蓝卡从平铺的浅色纸片间立起来，红角指向折痕。', '#f6f5ee',
    { brand: '折页', cover: '把想法做出来', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '把「做出来」放大，用红字呼应书角。右边是装订成册的想法。',
      opinion: '只把一张卡转出队列，露出红角。', process: '整理散卡，折角标记，装订成册。' },
  ],
  [
    '35', 'playful-collage', '拼贴童画', 'Playful Collage',
    '把碎纸拼成一本书',
    '记录亲子手工或课堂故事时，保留纸片不规则的边缘，让读者也能看出画面是怎样拼起来的。',
    '纸边不必对齐。深色刻纹和格子布拼出身形，一颗红点把目光带到书页上。',
    '深色长鼻夹在牛皮纸大耳之间，两点红脸颊留在圆内。',
    '格纹从衣服延伸到摊开的书里，最后一块拼片正要落下。', '#efe4d0',
    { brand: '野生阿象', cover: '把碎片拼起来', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '把一枚红圆贴进大书，也给第一篇文章找一个落点。',
      opinion: '刻纹、格布和木纹拼成一支铅笔。', process: '摊开碎片，拼成一页，再装订起来。' },
  ],
  [
    '36', 'naive-crayon', '稚拙蜡笔', 'Naïve Crayon',
    '歪一点也能出发',
    '分享第一次尝试的经历时，歪歪斜斜的蜡笔线条比工整的轮廓更能传达那份兴奋和忐忑。',
    '笔尖走得磕磕绊绊，脚步却很大。把认真赶路的神情画在一只半闭的眼睛里。',
    '看下折的大耳、半睁眼和弯成直角的鼻尖，别让粗线把眼睛填满。',
    '小象停下脚步，鼻尖托着一架纸飞机。', '#edf3fa',
    { brand: '野生阿象', cover: '先画第一笔', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '与其等第一篇写得完美，不如拖着大蜡笔先画一笔。',
      opinion: '短短一支蜡笔，画出一大圈线。', process: '拿起蜡笔，画出三角，变成纸飞机。' },
  ],
  [
    '37', 'bold-eyes', '大眼撞色', 'Bold Eyes',
    '让视线选出重点',
    '想让一张社交封面快速抓住视线，可以用撞色分出主次，再让角色的目光指向重点。',
    '通红的画面里，眼睛先找到一张亮色卡片。把提问留给那条挑起的眉毛。',
    '两块黑耳衬着相邻的眼白，眉毛只挑一边。',
    '象鼻从一堆黑卡里举起一张白卡。', '#f9d7ce',
    { brand: '野生阿象', cover: '只讲一件事', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '大眼睛向下看，文章的重点只占一张卡。',
      opinion: '一张亮纸从整排暗纸里立起来。', process: '叠好卡片，抽出一张，夹起展示。' },
  ],
  [
    '38', 'soft-doodle', '软萌简笔', 'Soft Doodle',
    '给日记浇点水',
    '给习惯打卡或日常小记画插图时，用几根圆润的线条和一个小表情，记下今天的心情。',
    '圆弧围住淡蓝色，纸面只添一小片绿。每天写下几行，就像给书里的嫩芽浇水。',
    '两只大耳和上翘的鼻尖围住小小的笑脸。',
    '躲到大叶子下面，正好有一小块地方写日记。', '#e6f3fb',
    { brand: '野生阿象', cover: '每天写一点', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '一片叶子落进书页，替今天做个记号。',
      opinion: '嫩芽从摊开的书缝里长出来。', process: '播种，发芽，长出两片叶子。' },
  ],
  [
    '39', 'expressive-toon', '灵动动画', 'Expressive Toon',
    '起飞之前的那一秒',
    '想让静态封面带着动感，可以画角色起跳前的蓄力姿势，让人猜到接下来会发生什么。',
    '目光先到，耳朵和围巾晚一步跟上。用姿势告诉读者，纸飞机下一秒会去哪儿。',
    '抬起的鼻尖与向后的耳朵拉开，颈间留一点黄。',
    '小象躺在翻开的书上，看着飞机划过头顶。', '#f0eafa',
    { brand: '野生阿象', cover: '让想法起飞', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '鼻尖托起黄色纸飞机，围巾向身后飘起。',
      opinion: '飞机冲出书页，带起几张散纸。', process: '铺开纸，向中线折角，放飞。' },
  ],
  [
    '40', 'deadpan-doodle', '冷面涂鸦', 'Deadpan Doodle',
    '为一条短线绕两个圈',
    '写轻松的吐槽或反常识观点时，让角色一本正经地做件荒唐事，把笑点留在反差里。',
    '小象面无表情，鼻子却兜了两个大圈。让读者自己发现这段多走的路。',
    '两点一横留出间距，橙色鼻尖是唯一亮点。',
    '绕了那么久，最后只在纸上画了一小横。', '#fef9ed',
    { brand: '野生阿象', cover: '别绕远路', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '为了够一支铅笔，鼻子先打了个结。',
      opinion: '铅笔停在一团密密的乱线旁。', process: '从乱线到一个松环，最后拉直。' },
  ],
  [
    '41', 'rubber-hose', '复古橡皮管', 'Rubber Hose',
    '大块头也能跳轻快',
    '给音乐或复古娱乐栏目设计角色时，用弯曲的手脚和弹跳的姿态，画出跟着节拍走的感觉。',
    '宽扇耳和小锥帽跟着节拍扬起来，沉甸甸的肚子只靠一只弯脚撑住。',
    '孔雀蓝长鼻在暖黄扇耳前翘起，头顶一点橙。',
    '手风琴一收，小象连帽子一起弹向空中。', '#f6e3be',
    { brand: '野生阿象', cover: '踩准节拍', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '一脚点地，一脚踢出，让纸飞机也踩上拍子。',
      opinion: '中间一根弹簧把飞机送上天。', process: '球压紧弹簧，弹簧伸展，球离开底座。' },
  ],
  [
    '42', 'oil-pastel', '油棒厚彩', 'Oil Pastel',
    '把光留在纸上',
    '想记住黄昏或灯下的一刻，可以用厚厚的彩色笔触叠出暗处，再让一小片暖光照亮画面。',
    '深蓝底上叠擦橘红和桃黄，青绿色的小灯把视线带进画面。',
    '从暖色耳朵到翘起的长鼻，深色纸底勾出外形。',
    '纸灯落到水面，倒影顺着水纹铺开。', '#e3e2fa',
    { brand: '野生阿象', cover: '把灵感点亮', topic: '《一个程序员如何从零开始做自媒体》',
      idea: '从一个小小的光源开始，把第一篇文章照亮。',
      opinion: '灯光落在摊开的书上。', process: '展开折痕纸，折出灯罩，点亮纸灯。' },
  ],
  [
    '43', 'scribble-creature', '乱线怪趣', 'Scribble Creature',
    '从乱线里找一条路',
    '适合随笔、创意卡壳。黑线反复绕出体积，轮廓外留下几根游丝。',
    '让目光接住线团上方的纸飞机，草丛越密，标题区越要安静。',
    '两圈大小不一的眼白里，小瞳孔追着一粒草籽。',
    '线团松开的一头牵着纸飞机飞过草地。', '#eff1ce',
    { brand: '野生阿象', cover: '脑子有点乱', topic: '《把脑子里的乱线写成第一篇文章》',
      idea: '草尖上方飞来一架白纸飞机，小象的目光跟着线头往上走。',
      opinion: '黑线卷成旋涡，最深处只有一粒亮白的种子。', process: '线头卷成一团，再松成圆环，顶端冒出绿芽。' },
  ],
  [
    '44', 'luminous-pastel', '光感粉彩', 'Luminous Pastel',
    '把阳光画进阴影',
    '适合情绪写作、日常光影。让冷暖色顺着物体的起伏过渡，用粉彩擦痕代替硬轮廓。',
    '让叶影跨过耳面，保留向阳一侧的纸白。',
    '闭合的眼睑和上扬的鼻梁穿过一道浅色光带。',
    '阳光穿过树冠，在湖心的小帆船上落脚。', '#e6efff',
    { brand: '野生阿象', cover: '迎着光走', topic: '《从第一束晨光开始散步》',
      idea: '小象闭上眼，光斑从耳朵一路滑向鼻梁。',
      opinion: '浅绿叶片投下蓝紫与粉红交织的影子。', process: '花苞微开，花瓣舒展，最后迎向阳光。' },
  ],
  [
    '45', 'quiet-glow', '微光绘本', 'Quiet Glow',
    '让一处暖光说话',
    '适合雨天故事、陪伴。用灰蓝暗部围住小片暖光，靠遮挡与姿态讲情绪。',
    '雨路上的暖光把伞下的小象引向窗边。',
    '大伞下的耳朵向下垂，留出鼻尖与伞柄的接触点。',
    '雨里只亮着一扇窗，倒影一直伸到岸边。', '#f4e5d6',
    { brand: '野生阿象', cover: '雨还在下', topic: '《一个人走完下雨的路》',
      idea: '远处的一扇亮窗，给伞下的脚步指了方向。',
      opinion: '两片落叶替雨中的火柴挡住了水滴。', process: '提灯从熄灭到点燃，暖光逐渐照开雨幕。' },
  ],
  [
    '46', 'grotesque-portrait', '怪诞肖像', 'Grotesque Portrait',
    '让两只眼睛唱反调',
    '适合职场吐槽、幽默评论。用不对称眼睑和顺着褶皱的排线放大反应。',
    '让卷曲的清单把视线引向挑起的眉毛。',
    '一只眼几乎合上，另一只眼瞪得很圆，重心跟着头歪过去。',
    '越想把弹簧理顺，回形针就缠得越紧。', '#f5e8c9',
    { brand: '野生阿象', cover: '又改需求？', topic: '《需求清单为什么越写越长》',
      idea: '清单在地上卷了一圈，还没读完眉毛就挑了起来。',
      opinion: '一只小咖啡杯坐在摇摇欲坠的碟子塔顶。', process: '铅笔越削越短，旁边的木屑越堆越高。' },
  ],
  [
    '47', 'sketchbook-soul', '灵感手稿', 'Sketchbook Soul',
    '让未完成的部分留在纸上',
    '适合创作复盘、灵感记录。细画一个焦点，四周留下轻淡的构造线和试画痕迹。',
    '把最清晰的脸放在未完成的草图前，给视线留出方向。',
    '鼻尖和仰望的眼睛朝向同一处，衣褶渐渐退成铅笔线。',
    '纸上的折线接上远山，一架飞机从草稿里起飞。', '#f0e7dd',
    { brand: '野生阿象', cover: '想法太多', topic: '《草稿墙上留哪一个想法》',
      idea: '阿象抬头看着一墙飞机草图，像在挑第一架能飞的。',
      opinion: '铅笔的影子已经是一架飞机。', process: '先搭出立方体轮廓，再排线，最后加上淡彩。' },
  ],
  [
    '48', 'neon-classical', '霓虹雕塑', 'Neon Classical',
    '一道亮黄，藏住眼神',
    '适合文化评论、实验海报。浅灰白衬托深青铜，荧光黄点出视线与结构转折。示例为概念造型，不是实物照片。',
    '荧光黄遮眼带沿眉弓转向，和浅灰白背景分开。',
    '荧光黄沿眉弓横过深青铜面部，耳褶与鼻梁保持完整。',
    '柱头悬在柱身上方，远处一道荧光黄的河流穿过山谷。', '#e9e9e4',
    { brand: '野生阿象', cover: '打破偏见', topic: '《打破第一印象》',
      idea: '荧光黄遮眼带随额头弯曲，遮住眼神，却没有切断鼻梁。',
      opinion: '系着黄带的青铜球撑起断开的柱身。', process: '完整方块上出现亮黄切线，随后两半分开。' },
  ],
  [
    '49', 'candy-crayon', '糖果蜡彩', 'Candy Crayon',
    '让暗部也有糖果色',
    '适合亲子、童趣日记。用蜡彩颗粒叠出橙红亮面与紫绿暗面，省掉黑边。',
    '把泡泡悬在视线交汇处，保留白纸上的空隙。',
    '眼睛往上看，短鼻和小脚挤在大脑袋下方。',
    '杯口冒出的泡泡从小到大排过山坡。', '#ffeadb',
    { brand: '野生阿象', cover: '等一颗泡泡', topic: '《小小的期待》',
      idea: '阿象屏住呼吸，等一颗泡泡停在鼻尖。',
      opinion: '一根弯下去的草叶托住一颗巨大的彩色泡泡。', process: '从一个圆点绕出螺旋，再添一根糖棒。' },
  ],
  [
    '50', 'electric-gouache', '炽光厚涂', 'Electric Gouache',
    '让画里的光照向读者',
    '适合阅读、惊喜瞬间。把光源放进故事里，以短促厚笔点亮向光边缘。',
    '从书缝向上照，最亮处只留给发现发生的一瞬。',
    '亮橙耳缘夹着蓝紫面颊，两只眼睛一起看向书页。',
    '纸飞机带着一串火星越过深蓝屋顶。', '#f4dfec',
    { brand: '野生阿象', cover: '书里有火', topic: '《读到停不下来的那一页》',
      idea: '书页间的一点火光同时点亮眼睛和耳朵。',
      opinion: '摊开的书页间长出一棵火树。', process: '烛芯冒出火星，火苗升起，照亮周围的蓝色。' },
  ],
  [
    '51', 'digital-ink', '数码黑潮', 'Digital Ink',
    '跳出像素格',
    '适合独立游戏、数字文化。用锯齿剪影和小块抖动网点表现速度。',
    '沿跳跃方向散开方块，重心离开地面才有腾空感。',
    '两道白色眼缝和卷鼻从黑色大形里切出来。',
    '黑色平台从中间裂开，蓝色闪电冲出缺口。', '#e8e7ff',
    { brand: '野生阿象', cover: '跳出方框', topic: '《从规则里跳出去》',
      idea: '小象跃出像素方框，脚后只剩一串碎块。',
      opinion: '一块蓝色方块撞开整面黑墙。', process: '像素从一个方块聚成一颗心。' },
  ],
  [
    '52', 'midnight-sketch', '暗夜速写', 'Midnight Sketch',
    '让黑暗留在轮廓里',
    '适合深夜随笔、低落情绪。银白断线在黑底上试探轮廓，暗部不填灰。',
    '把疲惫的重心压在枕头上，让黑底贯穿形体。',
    '眼皮往下压，鼻尖落在脚边，背线只描一半。',
    '空秋千悬在树下，月光只照亮了几根细线。', '#edeaf0',
    { brand: '野生阿象', cover: '今晚不想动', topic: '《今晚允许自己休息》',
      idea: '枕头压下去，象鼻也跟着垂了下来。',
      opinion: '小凳子投下高背椅的影子。', process: '一根线绕成结，再松成一个圈。' },
  ],
  [
    '53', 'acid-pop', '酸性亮彩', 'Acid Pop',
    '让一滴颜料弹起来',
    '适合潮流插画、活力活动。高纯度黄绿衬住橙色硬阴影，透明液滴负责高光。',
    '飞溅的弧线把动作抛向上方，亮底上留出深色字的位置。',
    '笑眼与翘鼻迎向液滴，鼻尖和液面留一点悬念。',
    '橙色纸船冲进一道青柠色浪头。', '#eaf8b8',
    { brand: '野生阿象', cover: '快乐溢出来', topic: '《把快乐分给身边的人》',
      idea: '飞出的绿色弧线比鼻尖还高，笑眼留在弧线下方。',
      opinion: '一滴青柠色液体即将碰到橙色水面。', process: '水滴下坠，溅起水冠，水面留下涟漪。' },
  ],
  [
    '54', 'glitch-reality', '故障现实', 'Glitch Reality',
    '让另一座城穿过视线',
    '适合城市观察、数字身份。只替换影像的一条窄带，在接缝处留下横向错片。示例是 AI 合成影像，不是实拍。',
    '控制影像替换的宽度，留住行走姿势和城市天际线。',
    '城市的地平线横穿双眼，象鼻和耳缘保持摄影质感。',
    '城市像一条横向窗口悬在蓝色墙面上。', '#dcefee',
    { brand: '野生阿象', cover: '眼里的城', topic: '《我们眼里的城市》',
      idea: '阿象走在空旷的蓝底上，只有眼前那一条窄带挤满了建筑。',
      opinion: '城市穿过悬空的透明方块。', process: '山中出现城市，城市边缘逐渐碎成横条。' },
  ],
  [
    '55', 'digital-mask', '数码遮蔽', 'Digital Mask',
    '让遮挡成为线索',
    '适合科技评论、隐私议题。把可见信息逐步块化，亮黄符号沿遮挡面转向。示例是 AI 合成影像，不是实拍。',
    '让块状黄带沿眉弓转折，不要遮住象鼻与衣领。',
    '亮色数字绕过眼睛，额头上方散成方块。',
    '衬衣还叠得整整齐齐，领口却开始碎成方块。', '#eeece3',
    { brand: '野生阿象', cover: '保持在线', topic: '《保持在线的代价》',
      idea: '亮黄色方块取代了头像里的数字，沿眉骨向后退去。',
      opinion: '镜子里的细节变成方块，黄线却绕到了镜子外面。', process: '球面上的方块逐渐变大，最后从球体上分离。' },
  ],
  [
    '56', 'charcoal-wild', '野性炭笔', 'Charcoal Wild',
    '从炭黑里擦出风',
    '适合人物特写、力量表达。用炭粉压出重量，再用擦出的亮面交代受力方向。',
    '让重心迎着风向前，身后的炭粉向相反方向拖出。',
    '象牙从炭黑中挑出来，额头和眼窝保留一硬一软两处边。',
    '山脊上的炭粉被风卷到半空中。', '#efe5d9',
    { brand: '野生阿象', cover: '逆风而行', topic: '《独自迎风的那一步》',
      idea: '炭粉向后散去，象脚还在向前。',
      opinion: '一根白羽毛从沉重的黑色岩面里显出来。', process: '一根炭条碎成小块，再扫成一笔炭粉。' },
  ],
  [
    '57', 'dream-wash', '梦境水彩', 'Dream Wash',
    '让水自己画边界',
    '适合诗歌、轻柔叙事。保留透明叠色和水痕，只在焦点收紧边缘。',
    '让气泡沿着留白升起，勿让湿色围住整张纸。',
    '耳面松散成一汪蓝紫与玫红，眼睛和鼻尖保持清楚。',
    '纸船的尾迹与远处的晚霞一起洇开。', '#f5e7fd',
    { brand: '野生阿象', cover: '梦的形状', topic: '《那些记不清的梦》',
      idea: '鼻尖对着一颗快要飘走的水泡，耳朵已经化成水色。',
      opinion: '一滴水和一朵花共用一条洇开的边。', process: '水滴落下，洇成水洼，再长出分叉的色边。' },
  ],
  [
    '58', 'paper-punk', '纸上朋克', 'Paper Punk',
    '让纸缝挑起眉毛',
    '适合独立出版、反叛表达。把不同纸片拼成同一张脸，用错位改变神态。',
    '让撕口成为出场动作，不把碎纸均匀铺满四周。',
    '眉线跨过纸缝，两眼不对称但目光有共同目标。',
    '撕开的层层山脊托住一轮粉红太阳。', '#f4e1da',
    { brand: '野生阿象', cover: '不按剧本', topic: '《为什么不按剧本走》',
      idea: '阿象从撕口里探出头，眉毛比裂口还斜。',
      opinion: '蓝色闪电沿撕口劈开纸墙，边上露出一点粉红。', process: '三角形纸片逐步拼成星星。' },
  ],
  [
    '59', 'odd-vinyl', '怪趣软胶', 'Odd Vinyl',
    '软到撑不起耳朵',
    '适合减压、冷幽默。让重量压扁柔软形体，表情反而尽量不动。示例为概念造型，不是实物照片。',
    '用一根很轻的羽毛对照下陷的耳朵，保留接触投影。',
    '小眼睛几乎埋进扁平身体，卷鼻和耳面仍有清楚分界。',
    '一根羽毛在软胶上压出深深的弧线。', '#fff1ba',
    { brand: '野生阿象', cover: '有点扁', topic: '《今天的压力有多重》',
      idea: '耳朵上只落了一根羽毛，眼神依然很平静。',
      opinion: '针尖抵住软胶，表面陷进一个小窝。', process: '软胶方块受压变扁，离地回弹成球。' },
  ],
  [
    '60', 'absurd-dream', '荒诞梦游', 'Absurd Dream',
    '把重量交给最小的支点',
    '适合荒诞随笔、情绪隐喻。让两件尺度悬殊的事物在一个可信的接触点相遇。',
    '把云压低，让远处平静的地面反衬不可能的重量。',
    '小象托起一整片云，缩小时先保住鼻尖与云底的连接。',
    '一整片云的雨只落进一只茶杯。', '#fae4d5',
    { brand: '野生阿象', cover: '托住一片云', topic: '《替自己托住一片云》',
      idea: '云压在小小的鼻尖上，雨却落在一旁。',
      opinion: '一朵乌云与一块小石头分占天平两端。', process: '小云落雨，积水里长出一朵花。' },
  ],
].map(([id, slug, name, en, title, advice, summary, identity, metaphor, tint, example]) => ({
  example,
  id,
  slug,
  name,
  en,
  title,
  advice,
  summary,
  identity,
  metaphor,
  tint,
}));
const scenes = {
  set: ['整套风格', '设计一套头像、主页横幅、文章封面、无字封面、观点插画和流程配图，先给整体方案，不出图'],
  cover: ['文章封面', '设计一张文章封面'],
  avatar: ['头像', '设计一个个人头像'],
  banner: ['主页横幅', '设计一张主页横幅'],
  wordless: ['无字封面', '设计一张无字封面'],
  xArticle: ['X 长文无字封面', '设计一张 X 长文无字封面'],
  opinion: ['观点插画', '把文章中最值得画的观点做成一张插画'],
  process: ['步骤插画', '把这篇文章里的步骤画成一张流程图'],
  article: ['文章配图', '给这篇文章配图'],
};
const $ = (s) => document.querySelector(s);
const work = $('#work');
// 校色版与原稿分开保存，列表和大图使用同一套底色。
const matched = new Set(['flat-geometry', 'warm-storybook', 'clay-world', 'type-journal', 'bold-eyes', 'deadpan-doodle']);
// 局部调整配色或排字的展示副本；正文缩略图随对应原图切换。
const gradedScenes = {
  'minimal-ink': ['cover'],
  'surreal-cinema': ['cover'],
  'field-journal': ['cover'],
  'retro-print': ['wordless', 'opinion', 'process'],
  'comic-motion': ['process'],
  'iso-city': ['wordless', 'opinion', 'process'],
  'cyanotype': ['opinion', 'process'],
  'porcelain': ['wordless', 'opinion', 'process'],
  'stained-glass': ['avatar'],
  'commercial-type': ['avatar'],
  'oil-pastel': ['avatar'],
  'midnight-sketch': ['avatar'],
};
const image = (style, key) => {
  const dir = `assets/${style.slug}`;
  const sceneKey = key.replace(/-display$/, '');
  if (matched.has(style.slug) || gradedScenes[style.slug]?.includes(sceneKey)) {
    return `${dir}/matched/${key}.webp`;
  }
  return `${dir}/${key}.${key === 'avatar' ? 'jpg' : 'webp'}`;
};
const displayImage = (style, key) =>
  image(style, ['opinion', 'process'].includes(key) ? `${key}-display` : key);
const action = (s, k, label = '复制指令') =>
  `<button class="copy" data-style="${s.id}" data-scene="${k}" aria-label="复制${s.name}的${scenes[k][0]}设计指令">${label}</button>`;
const art = (s, k, alt) =>
  `<a class="art ${k}" href="${image(s, k)}" aria-haspopup="dialog"><img loading="${k === 'banner' || k === 'avatar' ? 'eager' : 'lazy'}" decoding="${k === 'banner' || k === 'avatar' ? 'sync' : 'async'}" src="${displayImage(s, k)}" alt="${alt}"></a>`;
const categories = ['set', 'cover', 'avatar', 'banner', 'wordless', 'opinion', 'process'];
let scene = 'set';
let detail;
let returnCard;
let preferences = { mood: '', topic: '', query: '' };
const results = () => discover(styles, preferences);
function preference(key, label, values) {
  const options = Object.keys(values).map((name) =>
    `<option${preferences[key] === name ? ' selected' : ''}>${name}</option>`);
  return `<label class="choice"><select data-pref="${key}" aria-label="${label}"><option value="">${label}</option>${options.join('')}</select></label>`;
}
// 筛选条件写进片段，不上传搜索词。静态托管和本地文件共用同一套路由。
function route(slug = 'gallery') {
  const params = new URLSearchParams();
  if (scene !== 'set') params.set('scene', scene);
  for (const [key, value] of Object.entries(preferences)) if (value) params.set(key, value);
  return `#${slug}${params.toString() ? '?' + params.toString() : ''}`;
}
const galleryTitle = document.title;
function listing() {
  document.title = galleryTitle;
  work.innerHTML = `<section class="intro">
    <div><small>野生设计师　/　${styles.length} 套视觉风格</small><h1>找到你的视觉风格。</h1>
      <p>从一个想法、一段文字或一张参考图开始。</p>
      <p class="hint" id="browse-tip"></p>
      <p class="reference-tip">复制指令：<button data-reference>参考图文与海报</button>　<button data-listing>规划商品套图</button></p>
    </div>
    <div class="samples" aria-label="风格示例">${['43','09','50','37'].map(id => styles.find(s => s.id === id)).filter(Boolean).map(s => `<a href="#${s.slug}" aria-label="打开${s.name}"><img loading="lazy" decoding="async" src="${image(s,'avatar')}" alt="${s.name}"></a>`).join('')}</div>
  </section>
  <div class="browse-bar">
    <div class="filters" role="group" aria-label="按用途浏览">${categories.map(k => `<button data-filter="${k}" aria-pressed="${k === scene}">${scenes[k][0]}</button>`).join('')}</div>
    <div class="discover">
      <label class="search-field">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="m13 13 4.5 4.5" stroke-linecap="round"/></svg>
        <input id="search" type="search" placeholder="搜索风格、编号或关键词" aria-label="搜索风格、编号或关键词" maxlength="80" autocomplete="off">
      </label>
      ${preference('mood','视觉气质',moods)}${preference('topic','内容方向',topics)}
      <button id="reset" hidden>清空筛选</button>
    </div>
    <span id="matches" role="status"></span>
  </div>
  <section class="gallery" aria-label="全部作品"></section>
  <aside class="custom" aria-labelledby="custom-title">
    <div>
      <h2 id="custom-title">你的风格，不止这 ${styles.length} 种。</h2>
      <p>把喜欢的图文或海报发给 AI，结合你的内容重新设计与排版。</p>
    </div>
    <button id="reference" data-reference class="solid">复制参考设计指令</button>
    <div>
      <h2>想为自己的商品设计一套图片？</h2>
      <p>提供实拍和卖点，让 AI 分析参考商品页（Listing），结合你的商品特点规划整套图片。</p>
    </div>
    <button data-listing class="solid">复制商品套图指令</button>
  </aside>`;
  $('#search').value = preferences.query;
  populate();
}
function populate() {
  const gallery = $('.gallery');
  gallery.dataset.scene = scene;
  $('#browse-tip').textContent = scene === 'set'
    ? '小象只是示例，主角可以是你、你的品牌或你的产品。'
    : '点击图片看大图，点击风格名查看整套设计。';
  const items = results();
  const filtered = Object.values(preferences).some(Boolean);
  const unit = scene === 'set' ? '套风格' : `张${scenes[scene][0]}`;
  $('#matches').textContent = items.length ? `${filtered ? '找到' : '共'} ${items.length} ${unit}` : '0 个结果';
  $('#reset').hidden = !filtered;
  for (const el of work.querySelectorAll('[data-pref]')) el.classList.toggle('selected', !!el.value);
  gallery.innerHTML = items.map(card).join('') ||
    '<div class="empty"><h2>没有匹配的风格</h2><p>试试其他关键词，或减少一个筛选条件。</p><button class="more" id="clear">查看全部风格</button></div>';
}
function card(s, index) {
  const set = scene === 'set';
  const keys = set ? ['avatar','banner','cover','wordless','opinion','process'] : [scene];
  const eager = index < (set ? 1 : 3);
  const pictures = keys.map(key => {
    const label = `${s.id} ${s.name} · ${scenes[key][0]}`;
    const img = `<img loading="${eager ? 'eager' : 'lazy'}" decoding="${eager ? 'sync' : 'async'}" src="${displayImage(s,key)}" alt="${label}">`;
    if (set) return `<div class="frame" data-image="${key}">${img}</div>`;
    return `<a class="frame" data-image="${key}" href="${image(s,key)}" aria-haspopup="dialog" aria-label="放大${label}">${img}</a>`;
  }).join('');
  const href = route(s.slug);
  const more = set ? '<strong class="suite-more">查看整套 <i aria-hidden="true">→</i></strong>' : '';
  return `<article style="--tint:${s.tint}">
    ${set ? '' : pictures}
    <a class="entry" data-slug="${s.slug}" href="${href}" aria-label="${s.id} ${s.name}，查看整套案例">
      ${set ? `<div class="suite">${pictures}</div>` : ''}
      <div class="title"><span>${s.id}</span><h2>${s.name}</h2>${more}</div>
      <small>${s.en}</small><p class="hint">${s.title}</p>
    </a>
    <div class="line">${action(s,scene,set ? '复制整套指令' : '复制设计指令')}${set ? '' : `<a href="${href}" aria-label="查看${s.name}整套案例">查看整套 →</a>`}</div></article>`;
}
function updateListing() {
  const hash = route();
  try {
    history.replaceState(null, '', hash);
  } catch {
    // 部分本地文件浏览器限制历史记录，筛选仍可在当前页面使用。
  }
  populate();
}
function show(s) {
  document.title = `${s.name} · Wild Designer`;
  const example = s.example;
  const extra =
    s.id === '01'
      ? `<section class="split"><div><small>用文字描述风格</small><h2>换成你的主角</h2><p>没附小象原图，只用文字描述同一套笔触。读书小熊保留了干笔和留白，和完整案例中本地绘制的慢慢熊是两次独立尝试。</p><a class="more" href="wild-sketch/index.html">看 01 完整创作过程与示例</a></div>${art(s, 'transfer', '书签与小苗 · AI 生成示例')}</section>`
      : s.id === '08'
        ? '<aside class="credits">概念蓝图，不是可用于制造的工程图或装配说明。</aside>'
        : s.id === '09'
          ? '<aside class="credits">AI 合成的摄影拼贴，不是实拍或行程记录。纪实项目请使用已获授权的原片。</aside>'
          : ['31', '32', '59'].includes(s.id)
            ? '<aside class="credits">AI 玩具概念图，不是实物照片或在售产品。</aside>'
            : '';
  const filtered = results();
  const items = filtered.includes(s) ? filtered : styles;
  const index = items.indexOf(s);
  const steps = `<div class="steps"><a href="${route()}">← 返回风格册</a><span>${index+1} / ${items.length}</span>${items.length > 1 ? `<div><a href="${route(items.at(index-1).slug)}">上一套</a><a href="${route(items[(index+1)%items.length].slug)}">下一套 →</a></div>` : ''}</div>`;
  const tags = [...Object.entries(moods), ...Object.entries(topics)].filter(([,ids]) => ids.split(' ').includes(s.id)).map(([name]) => name);
  work.innerHTML = `${steps}
  <section class="hero" style="--tint:${s.tint}"><small>${s.id}　/　${s.en}</small><h1>${s.name}</h1><p>${s.advice}</p><div class="tags">${tags.join('　·　')}</div><p class="hint">点击图片查看原图，按用途复制设计指令。</p>
  ${art(s, 'banner', s.name + '主页横幅')}<div class="profile">${art(s, 'avatar', s.name + '头像')}<b>${example.brand}</b><div class="use">${action(s, 'avatar', '复制头像指令')}${action(s, 'banner', '复制横幅指令')}</div></div></section>
  <section class="split"><div><small>01　头像 · 圆形预览</small><h2>缩小后，还能认出来吗？</h2><p>${s.identity}</p><p class="hint">${s.summary}</p></div><div class="sizes">${[96, 48, 32].map((n) => `<figure><img src="${image(s, 'avatar')}" style="width:${n}px" alt="${n}像素头像"><figcaption>${n} px</figcaption></figure>`).join('')}</div></section>
  <section class="split"><div><small>02　文章封面 · 约 2.35:1</small><h2>${example.cover}</h2><p>${example.topic}</p><p>${example.idea}</p>${action(s, 'cover', '复制封面指令')}</div>${art(s, 'cover', example.cover)}</section>
  <section class="split"><div><small>03　X 长文封面 · 5:2</small><h2>不加文字，也能表达主题。</h2><p>${s.metaphor}</p>${action(s, 'xArticle', '复制 X 长文无字封面指令')}</div>${art(s, 'wordless', s.metaphor)}</section>
  <section class="body-art"><div class="line"><h2>正文插画</h2>${action(s, 'article', '复制文章配图指令')}</div><div class="pair"><figure>${art(s, 'opinion', example.opinion)}<figcaption>观点插画　／　${example.opinion}</figcaption>${action(s, 'opinion', '复制观点插画指令')}</figure><figure>${art(s, 'process', example.process)}<figcaption>步骤插画　／　${example.process}</figcaption>${action(s, 'process', '复制步骤插画指令')}</figure></div></section>${extra}
  <section class="finish" style="--tint:${s.tint}"><h2>想把「${s.name}」用在哪儿？</h2><p>选择用途，复制指令，再告诉 AI 你想设计什么。</p>
    <div class="use">${action(s, 'set', '整套风格')}${action(s, 'avatar', '头像')}${action(s, 'banner', '主页横幅')}${action(s, 'cover', '文章封面')}${action(s, 'wordless', '无字封面')}${action(s, 'article', '正文插画')}</div>
    <p>第一次使用？<button id="detailHelp" aria-haspopup="dialog">查看快速上手 →</button></p>
  </section>${steps}`;
  $('#detailHelp').onclick = openHelp;
}
function render() {
  const previous = detail;
  const [slug, search] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(search);
  scene = categories.includes(params.get('scene')) ? params.get('scene') : 'set';
  preferences = {
    mood: Object.hasOwn(moods,params.get('mood')) ? params.get('mood') : '',
    topic: Object.hasOwn(topics,params.get('topic')) ? params.get('topic') : '',
    query: (params.get('query') || '').slice(0,80),
  };
  detail = styles.find(s => s.slug === slug);
  clearTimeout(timer);
  $('#status').textContent = '';
  if ($('#viewer').open) $('#viewer').close();
  if (detail) show(detail);
  else listing();
  window.scrollTo(0, 0);
  if (previous && !detail) {
    const saved = returnCard?.route === route() ? returnCard : null;
    returnCard = null;
    const link = $(`[data-slug="${saved?.slug || previous.slug}"]`);
    (link || work).focus({ preventScroll: true });
    const card = link?.closest('article');
    if (card && saved) window.scrollBy(0, card.getBoundingClientRect().top - saved.top);
    else card?.scrollIntoView({ block: 'center' });
  } else if (location.hash) work.focus({ preventScroll: true });
}
let timer,
  copying = false;
function notify(message) {
  clearTimeout(timer);
  $('#status').textContent = message;
  timer = setTimeout(() => { $('#status').textContent = ''; }, 6000);
}
async function copy(b) {
  if (copying) return;
  const s = styles.find((item) => item.id === b.dataset.style);
  const key = b.dataset.scene;
  const [label, task] = scenes[key];
  const next = {
    set: '说明你的品牌和主题，先看整体方案。',
    avatar: '描述你想要的头像形象。',
    banner: '说明主页平台和横幅主题。',
    opinion: '附上想表达的观点。',
    process: '列出想画的步骤。',
    article: '附上需要配图的文章。',
  }[key] || '附上文章标题或正文。';
  const suffix =
    s.id === '09'
      ? '，纪实只用我授权的原片，概念合成请明确标注'
      : ['14', '30', '54', '55'].includes(s.id)
        ? '，标明是合成概念影像'
        : s.id === '08'
          ? '，按已知信息设计，不虚构数据'
          : '';
  const gallery = `https://wildaxiang.github.io/wild-designer/#${s.slug}`;
  const referenceKeys = ['avatar', 'banner', 'cover', 'wordless', 'opinion', 'process'];
  const references = referenceKeys.map(k => `${scenes[k][0]}：https://wildaxiang.github.io/wild-designer/${image(s, k)}`).join('\n');
  const text = `用 wild-designer 的 ${s.id} ${s.name}风格，帮我${task}${suffix}。
先查看完整六图（安装目录含这套风格时可先看本地六图预览），辨认细节或微调时打开本次用途的单张原图，不把缩图拼版当编辑母版，不要仅凭风格名称或观点样张重新想象。
套图：${gallery}
${references}
先区分参考风格与沿用原图：只借风格时保留我的主体；我明确要微调某张作品时，以该原图为基准，只改指定部分。参考不可见请说明，不把文生图重画称为微调。上传参考图和可能收费的生成前，先说明并核实授权。`;
  return writeCopy(text, `已复制「${s.name} · ${label}」指令。发给已加载 Wild Designer 的助手，${next}`, b);
}
async function writeCopy(text, message, b) {
  if (copying) return;
  copying = true;
  try {
    await navigator.clipboard.writeText(text);
    if (!b.isConnected) return;
    notify(message);
  } catch {
    if (!b.isConnected) return;
    const field = $('#manual textarea');
    field.value = text;
    $('#manual').showModal();
    field.focus();
    field.select();
  } finally {
    copying = false;
  }
}
const viewer = $('#viewer'),
  pane = $('.canvas'),
  full = $('#full'),
  zoom = $('#zoom');
let request = 0;
function magnify(on) {
  pane.classList.toggle('large', on);
  zoom.setAttribute('aria-pressed', String(on));
  zoom.textContent = on ? '适应窗口' : '查看原尺寸';
  pane.scrollTo((pane.scrollWidth - pane.clientWidth) / 2, (pane.scrollHeight - pane.clientHeight) / 2);
}
let activeLink;
function changePreview(direction) {
  const links = [...work.querySelectorAll('a.frame,.art')];
  preview(links[(links.indexOf(activeLink) + direction + links.length) % links.length]);
}
function preview(link) {
  if (!link) return;
  activeLink = link;
  const links = [...work.querySelectorAll('a.frame,.art')];
  const current = ++request;
  $('#label').textContent = full.alt = link.querySelector('img').alt;
  $('#position').textContent = `${links.indexOf(link)+1} / ${links.length}`;
  $('#flip').hidden = links.length < 2;
  $('#size').textContent = '正在加载原图…';
  full.hidden = true;
  zoom.hidden = false;
  zoom.disabled = true;
  full.src = link.href;
  if (!viewer.open) viewer.showModal();
  magnify(false);
  full
    .decode()
    .then(() => {
      if (current !== request || !viewer.open) return;
      full.hidden = false;
      zoom.disabled = false;
      $('#size').textContent = `原图 ${full.naturalWidth} × ${full.naturalHeight} px`;
      zoom.hidden = full.naturalWidth <= pane.clientWidth && full.naturalHeight <= pane.clientHeight;
    })
    .catch(() => {
      if (current !== request || !viewer.open) return;
      zoom.hidden = true;
      $('#size').textContent = '图片加载失败，请重试或查看其他作品。';
    });
}
viewer.addEventListener('close', () => {
  if (viewer.open) return;
  request++;
  if (activeLink?.isConnected) {
    activeLink.focus({preventScroll:true});
    activeLink.scrollIntoView({block:'nearest'});
  }
  activeLink = null;
});
work.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b?.hasAttribute('data-listing')) {
    return writeCopy('用 wild-designer 分析参考 Listing 的整套图片：每张回答了买家的什么问题？哪些做法适合我的商品？以本次实拍和已确认的卖点为准，逐张建议展示重点、构图和还需补充的素材。不照搬竞品，不默认沿用上一款的风格。先给方案，不出图。',
      '已复制。请发给 AI 助手，附上商品实拍、已确认的卖点和参考商品页截图。', b);
  }
  if (b?.hasAttribute('data-reference')) {
    return writeCopy('用 wild-designer 分析我提供的参考图，区分主体形象和视觉风格，看看配色、构图和排版有哪些值得借鉴。结合我的内容和用途给出原创方案，先不出图。',
      '已复制。粘贴给 AI，附上可使用的图片，说明用途和想保留的部分。', b);
  }
  if (b?.id === 'reset' || b?.id === 'clear') {
    preferences = { mood:'', topic:'', query:'' };
    $('#search').value = '';
    for (const el of work.querySelectorAll('[data-pref]')) el.value = '';
    updateListing();
    $('#search').focus();
    return;
  }
  if (b?.dataset.filter) {
    scene = b.dataset.filter;
    for (const el of work.querySelectorAll('[data-filter]')) el.setAttribute('aria-pressed',String(el===b));
    updateListing();
  }
  if (b?.dataset.style) return copy(b);
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const card = e.target.closest('.entry,.gallery .line a')?.closest('article');
  if (card) {
    // 记录卡片在视口中的位置，详情内翻页后也能回到最初的浏览位置。
    returnCard = { route: route(), slug: card.querySelector('.entry').dataset.slug, top: card.getBoundingClientRect().top };
    return;
  }
  const link = e.target.closest('.art,a.frame');
  if (link && viewer.showModal) {
    e.preventDefault();
    preview(link);
  }
});
work.addEventListener('input', ({target}) => {
  if (target.id !== 'search') return;
  preferences.query = target.value;
  updateListing();
});
work.addEventListener('change', ({target}) => {
  if (!target.dataset.pref) return;
  preferences[target.dataset.pref] = target.value;
  updateListing();
});
work.addEventListener('keydown', (e) => {
  if (
    !e.target.matches('[data-filter]') ||
    !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)
  )
    return;
  e.preventDefault();
  const items = [...e.target.closest('[role=group]').querySelectorAll('button')];
  const i =
    e.key === 'Home'
      ? 0
      : e.key === 'End'
        ? items.length - 1
        : (items.indexOf(e.target) + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
  items[i].focus();
  items[i].click();
});
for (const box of document.querySelectorAll('dialog')) {
  box.querySelector('[data-close]').onclick = () => box.close();
  box.onclick = (e) => {
    const r = box.getBoundingClientRect();
    if (
      e.target === box &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      box.close();
  };
}
$('#previous').onclick = () => changePreview(-1);
$('#following').onclick = () => changePreview(1);
$('#viewer').onkeydown = (e) => {
  if (pane.classList.contains('large')) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    changePreview(e.key === 'ArrowLeft' ? -1 : 1);
  }
};
zoom.onclick = full.onclick = () => magnify(!pane.classList.contains('large'));
function openHelp() {
  $('#help').showModal();
}
$('#how').onclick = openHelp;
$('#installSkill').onclick = (event) => {
  $('#help').close();
  writeCopy(`请从 https://github.com/wildaxiang/wild-designer 安装完整的 skills/wild-designer 目录。
优先按我指定的范围安装；未指定时，有明确项目就默认项目级，执行前告知目标路径。没有明确项目或宿主不支持项目级安装时，先问我，不自动全局安装。
先检查项目级和全局级是否已有版本；如有，说明位置并问我如何处理，不覆盖、不删除，也不自动重复安装。
请分别报告安装文件、Skill 实际加载、读图与生图/编辑、本地视觉档案的能力状态，未测就注明。检查时不要读写我的档案、上传或生图；资料足够就继续实际任务，不重复问卷。`, '已复制安装指令。请发给支持安装 Skill 的助手，查看安装和档案检查结果。', event.currentTarget);
};
$('#top').onclick = () => {
  scrollTo(0, 0);
  $('.brand').focus();
};
// 跳过导航只移动焦点，避免 #work 覆盖当前风格的路由。
$('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  work.focus({ preventScroll: true });
  work.scrollIntoView({ block: 'start' });
});
window.addEventListener('hashchange', render);
render();
