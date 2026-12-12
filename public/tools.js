// Website display data, checked against the current plugin tool catalog.
export const categories = [
  {
    "id": "layout",
    "name": "排版与对象",
    "english": "ARRANGE"
  },
  {
    "id": "production",
    "name": "加工与制作",
    "english": "PRODUCE"
  },
  {
    "id": "image",
    "name": "图像与色彩",
    "english": "REFINE"
  },
  {
    "id": "content",
    "name": "文字与数据",
    "english": "CREATE"
  },
  {
    "id": "output",
    "name": "导出与交付",
    "english": "DELIVER"
  },
  {
    "id": "resources",
    "name": "素材与资源",
    "english": "EXPLORE"
  },
  {
    "id": "companions",
    "name": "实用与陪伴",
    "english": "ENJOY"
  },
  {
    "id": "personal",
    "name": "个性与设置",
    "english": "PERSONALIZE"
  }
];

export const tools = [
  {
    "id": "align",
    "name": "对齐",
    "category": "layout",
    "summary": "对齐、等距分布与行列排布，常用位置操作集中完成。",
    "benefits": [
      "六向对齐，可按所填间距贴齐或留缝",
      "固定首尾，按对象中心或边缘等距均分",
      "每堆重叠对象分别居中，可在居中后分别群组",
      "按行列与 Z／N 顺序排列或复制，分别调整组内与组间距离"
    ],
    "icon": "./assets/icons/align.png",
    "controls": [
      "对齐",
      "左侧",
      "顶部",
      "右侧",
      "水平居中",
      "底部",
      "垂直居中",
      "间距",
      "绑定对齐",
      "重叠居中",
      "叠后群组",
      "组对齐"
    ],
    "panel": "align",
    "width": 240
  },
  {
    "id": "size",
    "name": "尺寸",
    "category": "layout",
    "summary": "统一宽高与批量调节尺寸，四边智能标注直接在画布操作。",
    "benefits": [
      "读取、锁定比例、统一或定向增减尺寸",
      "智能标注显示四边箭头，左键添加对应方向，中心按钮标注四边",
      "右键方向箭头删除该方向标注，右键中心按钮清除全部",
      "沿用标注面板参数，自动群组按每条边的线与文字独立成组",
      "标注横竖间距、角度、线段长度、圆弧半径与两点路径",
      "测量框内间距，生成尺寸、周长与面积备注，常用标注参数可存为预设"
    ],
    "icon": "./assets/icons/size.png",
    "controls": [
      "目标尺寸",
      "锁定比例",
      "自动群组",
      "获取尺寸",
      "统一尺寸",
      "设置参数",
      "智能标注",
      "线段标注",
      "圆弧标注",
      "两点标注",
      "框内标记"
    ],
    "panel": "size",
    "width": 240,
    "note": "按方向删除适用于新版智能标注生成的标记。"
  },
  {
    "id": "select-same",
    "name": "选同",
    "category": "layout",
    "summary": "按尺寸、颜色、字体等条件，找出想要的同类对象。",
    "benefits": [
      "组合尺寸、填充、轮廓、文字、角度、透明度与对象类型等条件，右键匹配参数可调容差",
      "在框选范围、本页或所有页查找，支持反选",
      "替换时可跟随大小或角度，也可保留原图",
      "匹配后可群组、解组、改尺寸、旋转、定距移动或复制"
    ],
    "icon": "./assets/icons/select-same.png",
    "controls": [
      "匹配参数",
      "尺寸",
      "宽度",
      "高度",
      "填充",
      "外框",
      "线宽",
      "线色",
      "文字",
      "范围",
      "反选",
      "对象替换",
      "增强操作"
    ],
    "panel": "select-same",
    "width": 240
  },
  {
    "id": "group",
    "name": "群组",
    "category": "layout",
    "summary": "按重叠与关联关系整理对象，让零散图形成组。",
    "benefits": [
      "重叠群组与智能群组，处理所选对象或当前页",
      "自定义外扩范围与描边扩线，预览群组判定使用的轮廓",
      "每组独立去色、去边、合并或焊接"
    ],
    "icon": "./assets/icons/group.png",
    "controls": [
      "范围",
      "选中对象",
      "本页全部",
      "外扩范围",
      "描边扩线",
      "显示扩线",
      "重叠群组",
      "智能群组",
      "去色",
      "焊接"
    ],
    "panel": "group",
    "width": 240
  },
  {
    "id": "dedup",
    "name": "去重",
    "category": "layout",
    "summary": "检查重合、近似图形与重线，整理重复内容。",
    "benefits": [
      "检查完全重合或在容差内近似的对象",
      "去重后可还原检查前的选择范围",
      "处理重叠线段，提供保留单线、焊接单线与取中心线"
    ],
    "icon": "./assets/icons/dedup.png",
    "controls": [
      "重合",
      "近似",
      "重线",
      "容差",
      "检查",
      "去重",
      "还原选择",
      "保留单线",
      "取消",
      "焊接单线",
      "取中心线"
    ],
    "panel": "dedup",
    "width": 240
  },
  {
    "id": "convert",
    "name": "转曲",
    "category": "layout",
    "summary": "批量转曲并处理外观，也能把对象沿曲线放置。",
    "benefits": [
      "只转文字、只转矢量或全部转曲",
      "去色、去边、细线、群组或解组等后处理",
      "按数量或间距沿开口或闭合路径排列，可跟随曲线角度"
    ],
    "icon": "./assets/icons/convert.png",
    "controls": [
      "只转矢量图",
      "只转文字",
      "全部转曲",
      "转曲后处理（可多选）",
      "去色",
      "去边",
      "群组",
      "合并",
      "细线",
      "沿曲线放置"
    ],
    "panel": "convert",
    "width": 240
  },
  {
    "id": "container",
    "name": "容器",
    "category": "layout",
    "summary": "置入、适配、缩放与释放内容，集中整理图框。",
    "benefits": [
      "置入顶层或底层容器",
      "微移、居中、拉伸与放大内部内容",
      "清空容器、批量加框与内容锁定",
      "批量加框后可直接置入，亦可释放、旋转或解散容器内容"
    ],
    "icon": "./assets/icons/container.png",
    "controls": [
      "微移动",
      "距离",
      "↑ 上",
      "↓ 下",
      "← 左",
      "→ 右",
      "置入",
      "置入顶层",
      "置入底层",
      "加框并置入",
      "容器组散",
      "容器删同"
    ],
    "panel": "container",
    "width": 240
  },
  {
    "id": "angle",
    "name": "角度",
    "category": "layout",
    "summary": "选基点、转角度、做镜像，图形朝向按需调整。",
    "benefits": [
      "九宫格旋转基点",
      "快捷角度与水平、垂直镜像",
      "读取角度并按设定值调整",
      "两点拉平、角度归零、统一角度和随机旋转"
    ],
    "icon": "./assets/icons/angle.png",
    "controls": [
      "快捷旋转",
      "镜像",
      "⇋ 水平镜像",
      "⇅ 垂直镜像",
      "角度",
      "读取角度",
      "角度归零",
      "两点拉平",
      "随机旋转",
      "统一角度"
    ],
    "panel": "angle",
    "width": 300
  },
  {
    "id": "page",
    "name": "页面",
    "category": "layout",
    "summary": "辅助线、分页与跨页整理，把画面安排得有条理。",
    "benefits": [
      "按方向、角度或间距生成辅助线，也可生成对象中心十字线",
      "按行列与间距分页、合并页面，或把对象分别放在单独页",
      "把选中内容复制到指定页段，管理新增与删除页面",
      "给本页所选外框编号，可设置前后缀、初始编号与递增数"
    ],
    "icon": "./assets/icons/page.png",
    "controls": [
      "辅助线",
      "颜色",
      "↑ 上",
      "↓ 下",
      "← 左",
      "→ 右",
      "竖线",
      "横线",
      "十字",
      "跨页",
      "复制到页",
      "所选外框编号"
    ],
    "panel": "page",
    "width": 240
  },
  {
    "id": "scale",
    "name": "比例",
    "category": "layout",
    "summary": "用两点、线长或比例还原尺寸，随时查看对象数据。",
    "benefits": [
      "两点缩放与参考线长缩放",
      "图上尺寸与真实尺寸换算",
      "查看个数、总宽高、面积与线长"
    ],
    "icon": "./assets/icons/scale.png",
    "controls": [
      "两点缩放 · mm",
      "尺寸：",
      "两点缩放",
      "线长缩放法",
      "取参考线",
      "按线长缩放",
      "比例缩放法",
      "图上",
      "真实"
    ],
    "panel": "scale",
    "width": 240
  },
  {
    "id": "unlock",
    "name": "解锁",
    "category": "layout",
    "summary": "锁定、解锁、隐藏与查询，管理文档里的对象。",
    "benefits": [
      "解锁当前页或所有页",
      "锁定选择并临时查看锁定对象",
      "一键隐藏、显示与文件查询"
    ],
    "icon": "./assets/icons/unlock.png",
    "controls": [
      "解锁",
      "解锁此页",
      "解锁全页",
      "锁定对象",
      "显示锁定",
      "隐藏",
      "一键隐藏",
      "全显隐藏",
      "查询"
    ],
    "panel": "unlock",
    "width": 240
  },
  {
    "id": "three-d",
    "name": "3D",
    "category": "production",
    "summary": "读取矢量对象构建场景，绘线、切割、贴合与贴图一处完成。",
    "benefits": [
      "读取 CDR 对象，搭建矢量场景、包装盒、手提袋、杯子、瓶罐和展示样机",
      "以点画线支持节点编辑，单击选线、Shift 多选、Ctrl 选择连接路径",
      "沿所选线的真实路径拉出刀切面，移动或旋转预览后确认切割或分离",
      "画线切割支持自由曲线与 Shift 直线，选择删除一侧或保留两侧",
      "线段生成圆管，可调整首尾直径、空心与壁厚，并跟随节点编辑",
      "两点贴合可选择缩放和左中右位置，三点贴合确定平面，远程吸附停留一秒后匹配视觉节点",
      "原始、线条、黑白灰和透视沙盒风格，支持查看遮挡边与内部结构",
      "命名预设保存场景、贴图和参数，可改名、置顶、删除并通过存盘迁移",
      "绘线中空格确认，其他操作中空格返回上一个工具"
    ],
    "icon": "./assets/icons/three-d.png",
    "image": "./assets/panels/three-d.webp",
    "width": 1100,
    "controls": [
      "读取对象",
      "以点画线",
      "画线切割",
      "生成圆管",
      "切割",
      "分离",
      "两点贴合",
      "三点贴合",
      "远程吸附",
      "沙盒",
      "保存预设",
      "导出对象"
    ],
    "note": "预览展示 3D 视口的透视沙盒风格。",
    "keywords": [
      "3d",
      "三维",
      "sw",
      "sanwei",
      "模型",
      "贴图",
      "切面",
      "透视",
      "圆管",
      "样机",
      "预设"
    ]
  },
  {
    "id": "nesting",
    "name": "省料",
    "category": "production",
    "summary": "设置板材、间距与旋转规则，预览多次排样方案。",
    "benefits": [
      "自定义板材、摆放间隙与每对象数量，预览排样或复制铺满一张板",
      "按对象限制旋转角度，可锁定、镜像或允许孔内放置",
      "按颜色分板或在同一板内按颜色分区",
      "设定搜索次数和每板时限，比较普通排样与精度搜寻结果"
    ],
    "icon": "./assets/icons/nesting.png",
    "controls": [
      "排样预览",
      "尚未读取对象",
      "读取对象后开始排样",
      "材料尺寸 · mm",
      "宽度",
      "高度",
      "使用页面尺寸",
      "复制铺满一张板",
      "每对象数量",
      "锁定旋转",
      "颜色处理",
      "允许孔内放置",
      "精度搜寻"
    ],
    "panel": "nesting",
    "width": 860
  },
  {
    "id": "bridge",
    "name": "连筋",
    "category": "production",
    "summary": "给镂空文字与图形加桥位，也能手动连筋、断筋。",
    "benefits": [
      "按桥宽与跨距自动连筋",
      "分布文字、补桥与恢复文字",
      "手动连筋、断筋及自动焊接"
    ],
    "icon": "./assets/icons/bridge.png",
    "controls": [
      "桥位参数 · mm",
      "桥宽",
      "最大跨距倍数",
      "补桥",
      "横竖优先",
      "自动焊接",
      "生成与整理",
      "分布文字",
      "分布连筋"
    ],
    "panel": "bridge",
    "width": 240
  },
  {
    "id": "bleed",
    "name": "加工",
    "category": "production",
    "summary": "雕刻出血、PVC 封边、打样与白墨，围绕制作准备。",
    "benefits": [
      "设置内孔、扩边样式、取色深度与输出 DPI，生成 RGB 或 CMYK 雕刻出血",
      "PVC 封边可记录起点、按长度分段、标接缝并预留搭接",
      "颜色打样可调色块、间距和色差，支持专色白墨处理"
    ],
    "icon": "./assets/icons/bleed.png",
    "controls": [
      "雕刻出血",
      "PVC 封边",
      "颜色打样",
      "专色白墨",
      "对象与轮廓",
      "读取选择",
      "记录起点",
      "尚未读取对象",
      "生成参数"
    ],
    "panel": "bleed",
    "width": 300
  },
  {
    "id": "keyhole",
    "name": "钥孔",
    "category": "production",
    "summary": "按方位或选中节点开孔，向外生成耳朵并处理连接圆角。",
    "benefits": [
      "设置内外孔径、四向偏移与八个开孔方位",
      "节点加孔在 CDR 选中节点向外生成耳朵，支持多个节点",
      "节点与已勾选方向可同时生成，按需焊接、群组与连接圆角",
      "独立工具栏入口，支持快捷键、收纳箱搜索和存盘参数分享"
    ],
    "icon": "./assets/icons/keyhole.svg",
    "controls": [
      "孔内大小",
      "孔外大小",
      "四向偏移",
      "开孔方位",
      "焊接",
      "群组",
      "耳朵",
      "圆角",
      "开槽加孔",
      "节点加孔"
    ],
    "panel": "keyhole",
    "width": 240,
    "keywords": [
      "yk",
      "yaokong",
      "钥匙孔",
      "耳朵",
      "节点"
    ]
  },
  {
    "id": "slot",
    "name": "槽孔",
    "category": "production",
    "summary": "立牌开槽与尺寸调整，把制作参数放在一起。",
    "benefits": [
      "设置板厚、凸槽宽度和数量",
      "控制底座、圆角、群组与焊接",
      "按方向修改宽高、间距与对齐",
      "常用改宽、改高与立牌加工参数支持保存预设"
    ],
    "icon": "./assets/icons/slot.png",
    "controls": [
      "立牌开槽",
      "立牌厚度",
      "凸槽宽",
      "凸槽数量",
      "凸槽厚",
      "底座宽",
      "左右",
      "上下",
      "圆角"
    ],
    "panel": "slot",
    "width": 240
  },
  {
    "id": "layout",
    "name": "盒子",
    "category": "production",
    "summary": "输入规格生成板材与包装展开，减少重复绘制。",
    "benefits": [
      "按长宽高、板厚和边到边间距生成板材展开",
      "支持五面、六面盒和圆柱、纸杯、梯形等形状",
      "反插盒、天地盖、抽屉盒、飞机盒等结构可输出包装刀版和 SVG",
      "包装参数含纸厚、插舌、粘口、出血、面名称与设计区域框"
    ],
    "icon": "./assets/icons/layout.png",
    "controls": [
      "普通盒 · 板材展开",
      "包装盒 · 展开展示",
      "盒形分类",
      "方形盒",
      "正方盒",
      "圆柱",
      "纸杯",
      "双边梯形",
      "四边梯形",
      "生成包装刀版",
      "导出 SVG"
    ],
    "panel": "layout",
    "width": 710
  },
  {
    "id": "double-sided",
    "name": "对裱",
    "category": "production",
    "summary": "读取正反面、检查配对，让双面位置更好核对。",
    "benefits": [
      "读取正反面并检查配对",
      "正面、反面、换位及镂空对裱",
      "设置编号、显示绑定与跟随关系"
    ],
    "icon": "./assets/icons/double-sided.png",
    "controls": [
      "1.框选正面",
      "检查配对",
      "正面自动跟随",
      "正面对裱",
      "反面对裱",
      "换位对裱",
      "镂空对裱",
      "间距",
      "编号"
    ],
    "panel": "double-sided",
    "width": 240
  },
  {
    "id": "curve",
    "name": "弧面",
    "category": "production",
    "summary": "从基本形状到圆锥弧面，把尺寸变成展开图。",
    "benefits": [
      "矩形、梯形与多边形生成",
      "按顶径、底径和高度展开圆锥弧面",
      "控制板厚方向与内外尺寸",
      "按份数和线长画均分线，也可按数量和角度从对象中心生成分线"
    ],
    "icon": "./assets/icons/curve.png",
    "controls": [
      "画图形",
      "等边",
      "等腰",
      "梯形",
      "矩形",
      "边长",
      "边数",
      "腰长",
      "底宽",
      "画均分线",
      "对象分线"
    ],
    "panel": "curve",
    "width": 240
  },
  {
    "id": "image-cut",
    "name": "均切",
    "category": "production",
    "summary": "按份数横切、竖切，批量拆分大幅画面。",
    "benefits": [
      "按设定份数横切或竖切",
      "设置拼接重叠量、切块间距和出血",
      "处理选中、本页或全部页面，可转曲、保留原图或用图框保留画面"
    ],
    "icon": "./assets/icons/image-cut.png",
    "controls": [
      "方向",
      "竖切",
      "横切",
      "范围",
      "选中",
      "当前页",
      "全部页",
      "处理",
      "图框"
    ],
    "panel": "image-cut",
    "width": 240
  },
  {
    "id": "size-cut",
    "name": "尺切",
    "category": "production",
    "summary": "按指定尺寸和次数切割，方便分块制作。",
    "benefits": [
      "上下左右选择切割方向",
      "自定义切割尺寸、次数与拼接",
      "支持选中、当前页或全部页范围",
      "按次数逐刀切割，剩余部分保留为最后一块"
    ],
    "icon": "./assets/icons/size-cut.png",
    "controls": [
      "方向",
      "↑ 上",
      "↓ 下",
      "← 左",
      "→ 右",
      "范围",
      "选中",
      "当前页",
      "全部页",
      "图框",
      "留原图"
    ],
    "panel": "size-cut",
    "width": 240
  },
  {
    "id": "stroke",
    "name": "描边",
    "category": "production",
    "summary": "多层轮廓、透明图描边与节点整理，一处处理边线。",
    "benefits": [
      "设置出血距离、层数与上下顺序，按需焊接、合并或置入",
      "可按图像可见区域描边，选择只取外轮廓或内孔轮廓",
      "对所选节点或整个对象精简节点，并调用智能优化",
      "按毫米半径生成圆角、扇形角或棱角"
    ],
    "icon": "./assets/icons/stroke.png",
    "controls": [
      "出血 / 描边",
      "层数",
      "斜角",
      "圆角",
      "置顶",
      "置底",
      "出血后",
      "出血群组",
      "出血合并",
      "透明",
      "精简节点",
      "智能优化"
    ],
    "panel": "stroke",
    "width": 240
  },
  {
    "id": "point",
    "name": "点位",
    "category": "production",
    "summary": "生成定位点与脚线，也可围绕多个对象的整体外围生成角线。",
    "benefits": [
      "圆点、方点、角线与选中对象模板",
      "设置点宽高、偏移、颜色，以及加框、垫白和自动群组",
      "右键脚线打开阈值面板，启用外围角线",
      "按所选独立对象与混合群组的整体边界生成，单独设置线粗、线长及外围间距",
      "按横距或竖距补点，可去掉相应边末端的角点"
    ],
    "icon": "./assets/icons/point.png",
    "controls": [
      "点类型",
      "圆点",
      "方点",
      "角线",
      "脚线",
      "外围角线",
      "线粗",
      "线长",
      "间距",
      "加框",
      "垫白"
    ],
    "panel": "point",
    "width": 240,
    "note": "外围角线的间距表示距整体外边界的偏移，颜色、事后加框与垫白继续参与。",
    "keywords": [
      "脚线",
      "外围",
      "角线",
      "dw",
      "dianwei"
    ]
  },
  {
    "id": "edge",
    "name": "寻边",
    "category": "production",
    "summary": "从工具入口调用寻边，衔接后续制作流程。",
    "benefits": [
      "从工具栏打开寻边工具",
      "配合图形轮廓进行寻边处理",
      "按寻边工具的参数完成制作准备"
    ],
    "icon": "./assets/icons/edge.png",
    "controls": [],
    "note": "寻边由对应辅助工具提供，界面与参数以工具实际打开的内容为准。"
  },
  {
    "id": "ai-image",
    "name": "AI",
    "category": "image",
    "summary": "参考选区生成、修改图片，多张结果在聊天中完整查看并置入 CDR。",
    "benefits": [
      "从 CDR 选区或本地图片添加参考图，按厂商和模型设置画幅、画质与背景",
      "智能模式衔接选区与结果置入，多图按接口返回顺序叠放到文档",
      "接口返回超过三张时继续显示、记录并处理全部结果",
      "已发送文字可拖选局部复制，生成结果支持查看、下载与历史记录",
      "内置 18 条常用提示词，涵盖修图、元素拆分、海报处理、老照片修复等",
      "管理接口与模型，可通过获取密钥按钮打开注册页面"
    ],
    "icon": "./assets/icons/ai-image.png",
    "panel": "ai-image",
    "width": 1055,
    "controls": [
      "参考图",
      "提示词",
      "接口厂商",
      "模型",
      "画幅和分辨率",
      "画质",
      "背景",
      "智能模式",
      "生成图片",
      "获取密钥"
    ],
    "note": "使用前配置自己的 API 密钥。可用分辨率、透明背景和多图结果取决于所选模型与接口，最终尺寸以返回图片为准。",
    "keywords": [
      "ai",
      "生图",
      "AI生图",
      "banana",
      "banana3",
      "banan3",
      "nano-banana",
      "gpt",
      "sunburst",
      "分层",
      "海报"
    ]
  },
  {
    "id": "correct",
    "name": "矫正",
    "category": "image",
    "summary": "调整区域与透视，把拍摄图像和贴图摆正。",
    "benefits": [
      "拖动控制点调整矫正区域",
      "整体矫正、裁切矫正与贴图",
      "控制尺寸、颜色模式与光滑处理"
    ],
    "icon": "./assets/icons/correct.png",
    "controls": [
      "参数区",
      "颜色模式",
      "尺寸",
      "像素",
      "光滑处理",
      "重置",
      "浏览",
      "缩略预览区域",
      "导出图片"
    ],
    "panel": "correct",
    "width": 900
  },
  {
    "id": "graphic-text",
    "name": "图文",
    "category": "image",
    "summary": "本地高清放大、边缘虚化、颜色转换与位图处理集中操作。",
    "benefits": [
      "选中位图提升像素，置入时保留原有物理尺寸与位置",
      "设置模型、倍率、分块、显卡、保留原图和精细增强",
      "圆形或矩形边缘虚化，调节清晰区域与边缘透明度",
      "RGB、CMYK、灰度转换，填充规则与随机配色",
      "按 DPI、颜色模式、透明背景及光滑设置转换位图"
    ],
    "icon": "./assets/icons/graphic-text.png",
    "panel": "graphic-text",
    "width": 300,
    "controls": [
      "高清放大",
      "模式",
      "倍率",
      "分块",
      "显卡",
      "保留原图",
      "精细增强",
      "边缘虚化",
      "颜色模式",
      "转换图片"
    ],
    "keywords": [
      "图文",
      "tw",
      "tuwen",
      "高清",
      "超分",
      "放大",
      "虚化"
    ]
  },
  {
    "id": "watermark",
    "name": "水印",
    "category": "image",
    "summary": "给整页或选中内容添加图片水印，按需平铺。",
    "benefits": [
      "选择水印图片或从对象提取",
      "设置图片宽度与透明度",
      "平铺画面并应用到选中或整页"
    ],
    "icon": "./assets/icons/watermark.png",
    "controls": [
      "加水印",
      "修改水印图片",
      "从选中对象提取",
      "图片宽度",
      "透明度",
      "平铺整个画面",
      "应用到整页",
      "应用到选中"
    ],
    "panel": "watermark",
    "width": 240
  },
  {
    "id": "bitmap-outline",
    "name": "扩边",
    "category": "image",
    "summary": "读取图像轮廓，调整内外孔与边缘形状。",
    "benefits": [
      "取背景色并设置容差，按原图透明度识别轮廓",
      "用蒙版画笔填补或擦除区域，单独提取外轮廓、内孔或两者",
      "设置扩边、圆滑、圆角、斜角与保角，可按面积滤除杂碎轮廓",
      "常用参数可以保存为预设"
    ],
    "icon": "./assets/icons/bitmap-outline.png",
    "controls": [
      "选择预设",
      "选择图形",
      "适合",
      "画笔",
      "不透明度 %",
      "深浅",
      "轮廓识别",
      "平滑",
      "去色",
      "蒙版编辑",
      "去杂",
      "透明"
    ],
    "panel": "bitmap-outline",
    "width": 900
  },
  {
    "id": "cutout",
    "name": "抠图",
    "category": "image",
    "summary": "分离图像背景，并为边缘和指定颜色留出控制。",
    "benefits": [
      "调整阈值、前景和背景抑制",
      "保护指定颜色及框选区域",
      "GPU 优先，不可用时回落 CPU"
    ],
    "icon": "./assets/icons/cutout.png",
    "controls": [
      "抠图参数",
      "阈值",
      "前景增强",
      "背景抑制",
      "边缘平滑",
      "保护指定颜色",
      "仅在框选区域保护",
      "吸色 / 框选",
      "重新读取选中图"
    ],
    "panel": "cutout",
    "width": 310
  },
  {
    "id": "vectorize",
    "name": "矢量",
    "category": "image",
    "summary": "在转换预览中调整参数，再把矢量结果导回文档。",
    "benefits": [
      "从文档对象或文件发起转换，可并排比较原图和矢量结果",
      "调整聚类、合成方式与曲线拟合，保存常用转换预设",
      "从预览导入结果，或用工具栏按已保存参数快速转换"
    ],
    "icon": "./assets/icons/vectorize.png",
    "controls": [
      "刷新",
      "转换预览与参数",
      "主页",
      "导入文件",
      "导出文件",
      "取消处理",
      "网页 100%",
      "并排对比",
      "聚类",
      "合成方式",
      "曲线拟合"
    ],
    "panel": "vectorize",
    "width": 980
  },
  {
    "id": "palette",
    "name": "色盘",
    "category": "image",
    "summary": "取色、搭配与收藏，把喜欢的颜色留在色样库。",
    "benefits": [
      "查找相近颜色与搭配方案",
      "分类管理与收藏色样",
      "导入、导出色样库并应用到对象",
      "色样左键用于填充，右键用于轮廓，整组搭配色可直接导入 CDR"
    ],
    "icon": "./assets/icons/palette.png",
    "controls": [
      "取色",
      "相近搜索",
      "搜索搭配色",
      "收藏搭配色",
      "导入 CDR",
      "导入色样库",
      "导出色样库",
      "色样库",
      "推荐色"
    ],
    "panel": "palette",
    "width": 720
  },
  {
    "id": "selection-capture",
    "name": "截图",
    "category": "image",
    "summary": "选中对象即截图，透明区与备注也能一并处理。",
    "benefits": [
      "自定义 DPI 并复制到剪贴板",
      "附带备注、背景和外扩",
      "裁切透明区域与批量裁切",
      "透明区域裁切可保留原图或使用图框，也可批量处理"
    ],
    "icon": "./assets/icons/selection-capture.png",
    "controls": [
      "附带备注",
      "附带背景",
      "颜色",
      "外扩",
      "截图到剪贴板",
      "裁切透明区",
      "保留原图",
      "图框裁切",
      "批量裁切透明区"
    ],
    "panel": "selection-capture",
    "width": 240
  },
  {
    "id": "color",
    "name": "换色",
    "category": "image",
    "summary": "批量替换颜色、转换模式，也能提取对象配色。",
    "benefits": [
      "取旧色、新色，替换所选或当前页面中的文字、填充和外框颜色",
      "按行列及色块大小生成色卡，最多提取 64 个代表色",
      "支持位图、矢量、渐变与群组取色，按需略去近白或近黑"
    ],
    "icon": "./assets/icons/color.png",
    "controls": [
      "颜色",
      "旧色",
      "取旧色",
      "新色",
      "取新色",
      "新旧互换",
      "范围",
      "选择对象",
      "当前页面"
    ],
    "panel": "color",
    "width": 240
  },
  {
    "id": "ocr",
    "name": "识字",
    "category": "content",
    "summary": "提取图中文字、原位回填，并处理文本翻译。",
    "benefits": [
      "提取文字并编辑、复制与清理",
      "原位识别与回填所选文字",
      "文本翻译、双语与批量回填"
    ],
    "icon": "./assets/icons/ocr.png",
    "controls": [
      "提取文字",
      "打开面板",
      "自动注入",
      "复制内容",
      "清理空格",
      "自动换行",
      "原位回填",
      "文本翻译",
      "自动检测"
    ],
    "panel": "ocr",
    "width": 260
  },
  {
    "id": "two-dimensional",
    "name": "二维",
    "category": "content",
    "summary": "二维码、条码与表格数据放在一起，支持批量生成。",
    "benefits": [
      "生成二维码和 Code128、EAN-13 等条码，支持 PNG 或 SVG",
      "导入 Excel 或粘贴表格，按列逐条与批量生成，附行号或自定义备注",
      "结果可保存到目录，也可按指定尺寸与行列间距排进 CDR",
      "提供二维码批量解析和独立的识别二维码入口"
    ],
    "icon": "./assets/icons/two-dimensional.png",
    "controls": [
      "二维码 / 条码生成",
      "二维码解析",
      "Excel 数据",
      "选择文件",
      "粘贴表格",
      "清空表格",
      "数据列",
      "0 行",
      "首行标题"
    ],
    "panel": "two-dimensional",
    "width": 560
  },
  {
    "id": "qr-recognition",
    "name": "识别二维码",
    "category": "content",
    "summary": "从图片、选中对象或截图识别码图，复制内容并重建矢量。",
    "benefits": [
      "从本地图片、CDR 选区或截图读取二维码、条形码和 Data Matrix",
      "复制解码内容，识别标准码与部分平台外观",
      "将原码图案重建为 SVG，设置毫米宽度后生成到 CDR"
    ],
    "icon": "./assets/icons/two-dimensional.png",
    "panel": "qr-recognition",
    "width": 360,
    "controls": [
      "选择图片",
      "所选对象",
      "截图识别",
      "复制解码内容",
      "原码矢量化",
      "另存 SVG",
      "生成到 CDR"
    ],
    "note": "私有码可用内容取决于码制，部分只能还原图案。",
    "keywords": [
      "二维码识别",
      "条码",
      "qr",
      "Data Matrix"
    ]
  },
  {
    "id": "banner",
    "name": "横幅",
    "category": "content",
    "summary": "一行一条横幅，统一字体、规格与落款样式。",
    "benefits": [
      "按文本行批量生成横幅或竖幅",
      "分别设置正文、落款与布长布高",
      "设置颜色、裁切标记与逐条群组",
      "可用规格标记与尺寸备注，文字过长时可锁定字高并压缩宽度"
    ],
    "icon": "./assets/icons/banner.png",
    "controls": [
      "字体与尺寸 · mm",
      "正文字体",
      "获取字体",
      "落款字体",
      "布长",
      "布高",
      "字高",
      "边距",
      "条幅间距"
    ],
    "panel": "banner",
    "width": 410
  },
  {
    "id": "word-cloud",
    "name": "云词",
    "category": "content",
    "summary": "把文字或对象按设定密度与方向排入指定的闭合轮廓。",
    "benefits": [
      "添加对象与自定义外形",
      "控制随机大小、颜色、角度和间距",
      "词云、蜂窝与环绕等填充方式"
    ],
    "icon": "./assets/icons/word-cloud.png",
    "controls": [
      "添加对象",
      "添加外形",
      "开始生成",
      "对象名称",
      "尺寸 mm",
      "数量",
      "清除",
      "外形：未添加",
      "生成参数"
    ],
    "panel": "word-cloud",
    "width": 240
  },
  {
    "id": "calendar",
    "name": "日历",
    "category": "content",
    "summary": "生成单月或全年日历，按需显示农历与节日。",
    "benefits": [
      "设置年份、月份与整体尺寸",
      "分别设置日期、农历和星期字体",
      "控制节日、邻月日期与网格",
      "可按选中对象的外框尺寸生成月历，设置内边距和各类日期颜色"
    ],
    "icon": "./assets/icons/calendar.png",
    "controls": [
      "年份",
      "月份",
      "当前月份",
      "日期号字体",
      "获取字体",
      "农历字体",
      "星期字体",
      "四边间距",
      "日期颜色"
    ],
    "panel": "calendar",
    "width": 430
  },
  {
    "id": "font-manager",
    "name": "字管",
    "category": "content",
    "summary": "按名称或分类查找系统字体，预览后直接应用。",
    "benefits": [
      "按分类与样例浏览字体",
      "读取文字并生成字体对比",
      "应用、收藏与导出字体"
    ],
    "icon": "./assets/icons/font-manager.png",
    "controls": [
      "新建",
      "清选",
      "编辑",
      "删除",
      "读取文字",
      "生成对比",
      "导出字体",
      "应用字体"
    ],
    "panel": "font-manager",
    "width": 420
  },
  {
    "id": "text",
    "name": "文字",
    "category": "content",
    "summary": "批量编辑字体、字号、颜色与文本内容。",
    "benefits": [
      "同步获取字体与字号",
      "空格空行、大小写与拼音整理",
      "文本重组、拆分与转曲",
      "按字体、字号、颜色和文字类型查找替换，保存常用格式预设"
    ],
    "icon": "./assets/icons/text.png",
    "controls": [
      "修改字体",
      "获取字体",
      "颜色",
      "选择文字",
      "添加预设",
      "管理预设",
      "识别字体",
      "粘贴剪贴板",
      "粘贴文本",
      "查找替换"
    ],
    "panel": "text",
    "width": 240
  },
  {
    "id": "note",
    "name": "备注",
    "category": "content",
    "summary": "用序号、字母和尺寸代号，批量生成对象备注。",
    "benefits": [
      "支持序号、字母和尺寸等代号",
      "九宫格位置、偏移与文字样式",
      "保存、搜索与管理备注预设"
    ],
    "icon": "./assets/icons/note.png",
    "controls": [
      "备注内容",
      "创建预设",
      "搜索",
      "预设名称",
      "文字颜色",
      "生成顺序",
      "Z 序（正）",
      "N 序（倒）",
      "放置位置"
    ],
    "panel": "note",
    "width": 240
  },
  {
    "id": "data",
    "name": "数据",
    "category": "content",
    "summary": "把表格字段绑定到模板对象，生成批量内容与编号。",
    "benefits": [
      "导入或粘贴表格并编辑字段",
      "字段绑定到 CDR 对象",
      "极速编号、行列阵列与一键生成",
      "编号可设前后缀、起始编号和跳号，也可绑定现有数字并保持文字中心"
    ],
    "icon": "./assets/icons/data.png",
    "controls": [
      "粘贴表格",
      "导入表格",
      "复制表格",
      "删除空格",
      "删除空列",
      "刷新",
      "清空界面",
      "起始编号",
      "跳过编号"
    ],
    "panel": "data",
    "width": 880
  },
  {
    "id": "clipboard-bridge",
    "name": "转换",
    "category": "output",
    "summary": "在 CDR、AI、CAD 和表格之间衔接常用内容。",
    "benefits": [
      "在 CorelDRAW 与 Adobe Illustrator 之间传递矢量",
      "导入 CAD，按需统一为黑色或细线",
      "将表格粘贴为可编辑矢量，可去除白色单元格底色"
    ],
    "icon": "./assets/icons/clipboard-bridge.png",
    "controls": [
      "CDR 转 AI",
      "AI 转 CDR",
      "CAD 导入 CDR",
      "全部转换为细线",
      "颜色统一为黑色",
      "粘贴表格",
      "去除白色单元格底色"
    ],
    "panel": "clipboard-bridge",
    "width": 240
  },
  {
    "id": "print",
    "name": "打印",
    "category": "output",
    "summary": "确认打印对象，再看预览、设置份数与纸张。",
    "benefits": [
      "选择打印机、纸张与方向",
      "控制份数、颜色和页码范围",
      "确认对象并检查打印预览",
      "自动适配纸张方向，也可旋转或移除当前预览对象"
    ],
    "icon": "./assets/icons/print.png",
    "controls": [
      "已选 0 个打印对象",
      "识别顺序",
      "打印机",
      "设置",
      "份数",
      "颜色",
      "页码",
      "当前页",
      "全部打印"
    ],
    "panel": "print",
    "width": 240
  },
  {
    "id": "export",
    "name": "导图",
    "category": "output",
    "summary": "按选区或页面输出图片，格式、精度与颜色按需设置。",
    "benefits": [
      "设置格式、分辨率与颜色模式",
      "控制透明、光滑、压缩与输出尺寸",
      "选中、当前页或全部页导出",
      "可按备注绑定文件名，设置命名前后缀、白墨与导出预设"
    ],
    "icon": "./assets/icons/export.png",
    "controls": [
      "名称",
      "导出目录",
      "浏览",
      "绑备注",
      "绑新色",
      "单位：",
      "格式",
      "颜色",
      "像素"
    ],
    "panel": "export",
    "width": 240
  },
  {
    "id": "save-as",
    "name": "另存",
    "category": "output",
    "summary": "选取另存、转曲另存与批量存，整理不同版本文件。",
    "benefits": [
      "选择保存版本、名称和目录",
      "设置前后缀、日期与转曲",
      "选取另存、批量存与高版本辅助导入"
    ],
    "icon": "./assets/icons/save-as.png",
    "controls": [
      "文件名",
      "前缀",
      "后缀",
      "日期",
      "版本",
      "转曲",
      "实际文件名：-",
      "保存目录",
      "浏览"
    ],
    "panel": "save-as",
    "width": 240
  },
  {
    "id": "psd",
    "name": "转PS",
    "category": "output",
    "summary": "设置分辨率与颜色，把设计转入 Photoshop。",
    "benefits": [
      "识别或选择 Photoshop 程序",
      "设置颜色模式与分辨率",
      "按单层或多层转入"
    ],
    "icon": "./assets/icons/psd.png",
    "controls": [
      "识别 PS",
      "选择目录",
      "输出设置",
      "颜色",
      "分辨率",
      "自动分辨率",
      "转入单层",
      "转入多层"
    ],
    "panel": "psd",
    "width": 240
  },
  {
    "id": "pdf",
    "name": "导PDF",
    "category": "output",
    "summary": "单页、多页与质量档位，按交付需要输出 PDF。",
    "benefits": [
      "导出单页或多页 PDF，也可将 PDF 内容导入 CorelDRAW",
      "选择印刷级等质量档位和 RGB、CMYK 或灰度",
      "自定义压缩质量、彩色与单色位图 DPI，按需转曲并保留原稿"
    ],
    "icon": "./assets/icons/pdf.png",
    "controls": [
      "输出目录",
      "选择",
      "文件名",
      "导出单页PDF",
      "导出多页PDF",
      "原高清",
      "印刷级",
      "高质量",
      "中质量",
      "自定义参数",
      "限制位图 DPI"
    ],
    "panel": "pdf",
    "width": 240
  },
  {
    "id": "web-icon",
    "name": "图标",
    "category": "resources",
    "summary": "按关键词搜索图标，给设计补上合适的小元素。",
    "benefits": [
      "关键词搜索图标",
      "按页浏览与刷新结果",
      "从图标列表挑选所需元素"
    ],
    "icon": "./assets/icons/web-icon.png",
    "controls": [
      "搜索",
      "刷新",
      "输入关键词开始搜索"
    ],
    "panel": "web-icon",
    "width": 250
  },
  {
    "id": "ai-browser",
    "name": "豆包",
    "category": "resources",
    "summary": "在工作窗口打开 AI 对话，并管理常用提示词。",
    "benefits": [
      "对话、导航与页面缩放，插文、插图和截图衔接",
      "内置 18 条常用提示词，与 AI 工具使用同一默认词库",
      "涵盖糊转清晰、文本还原、元素与海报拆分、提取主体、修老照片等",
      "自定义提示词支持管理、保存与预设"
    ],
    "icon": "./assets/icons/ai-browser.png",
    "controls": [
      "选择预设",
      "刷新",
      "打开",
      "新对话",
      "插图",
      "插文",
      "截图",
      "管理",
      "预设"
    ],
    "panel": "ai-browser",
    "width": 900,
    "keywords": [
      "doubao",
      "db",
      "提示词",
      "拆分海报"
    ]
  },
  {
    "id": "website",
    "name": "网站",
    "category": "resources",
    "summary": "把常用网站集中管理，衔接复制与下载内容。",
    "benefits": [
      "创建、管理并访问网站",
      "网页导航与万能复制",
      "按设置自动导入下载或复制内容"
    ],
    "icon": "./assets/icons/website.png",
    "controls": [
      "创建网站",
      "管理网站",
      "访问",
      "自动导入",
      "万能复制",
      "下载目录",
      "选择网站或输入网址"
    ],
    "panel": "website",
    "width": 880
  },
  {
    "id": "search",
    "name": "搜寻",
    "category": "resources",
    "summary": "按文件名和修改日期查找，缩短翻文件的过程。",
    "benefits": [
      "输入关键词查找文件",
      "按修改时间排序",
      "用起止日期筛选结果"
    ],
    "icon": "./assets/icons/search.png",
    "controls": [
      "搜寻",
      "修改时间排序",
      "最新优先",
      "最早优先",
      "起始日期",
      "选择日期",
      "结束日期",
      "筛选",
      "清空筛选"
    ],
    "panel": "search",
    "width": 900
  },
  {
    "id": "asset",
    "name": "素材",
    "category": "resources",
    "summary": "按目录浏览、存入与导入素材，让常用文件更好找。",
    "benefits": [
      "缩略图浏览 CDR、PNG、JPG 等素材",
      "书签、格式筛选与排序",
      "把选择存入素材库或导入文档"
    ],
    "icon": "./assets/icons/asset.png",
    "controls": [
      "加入书签",
      "管理书签",
      "选择目录",
      "打开目录",
      "缩略图",
      "名称：自然顺序",
      "名称：倒序",
      "修改时间：最新",
      "修改时间：最早"
    ],
    "panel": "asset",
    "width": 900
  },
  {
    "id": "entertainment",
    "name": "视频解析",
    "category": "companions",
    "summary": "输入视频地址，选择直接播放或站点解析。",
    "benefits": [
      "输入直链或官方嵌入地址",
      "切换直接播放与站点解析",
      "管理常用视频站点"
    ],
    "icon": "./assets/icons/entertainment.png",
    "controls": [
      "站点解析",
      "直接播放",
      "立即播放",
      "刷新",
      "创建网站",
      "管理网站",
      "请输入视频地址"
    ],
    "panel": "entertainment",
    "width": 920,
    "note": "可从仓库打开视频解析，站点内容与播放可用性由相应服务提供。",
    "keywords": [
      "shipin",
      "sp",
      "视频"
    ]
  },
  {
    "id": "video-library",
    "name": "皮蛋视频",
    "category": "companions",
    "summary": "从仓库打开视频播放窗口，浏览与搜索视频内容。",
    "benefits": [
      "仓库中的视频播放入口",
      "在独立窗口浏览、搜索与播放视频",
      "自动保留窗口与搜索设置"
    ],
    "icon": "./assets/icons/entertainment.png",
    "controls": [],
    "note": "视频内容由对应服务加载，可从仓库点击视频播放进入。",
    "keywords": [
      "视频播放",
      "视频",
      "shipin",
      "sp"
    ]
  },
  {
    "id": "warehouse",
    "name": "仓库",
    "category": "companions",
    "summary": "集中打开视频、计算器、小游戏与 eCut 制作工具。",
    "benefits": [
      "视频解析、视频播放与计算器",
      "五子棋、围棋、中国象棋、麻将、斗地主、跳跳棋、扫雷和萌宠消除",
      "eCut 分区提供异形排料、刻绘输出、面积与成本计算、连接物件等入口",
      "按中文、首字母或多个关键词查找仓库功能"
    ],
    "icon": "./assets/icons/warehouse.png",
    "controls": [
      "搜索功能 / 首字母",
      "视频解析",
      "视频播放",
      "计算器",
      "萌宠消除",
      "麻将",
      "eCut 分区"
    ],
    "panel": "warehouse",
    "width": 290,
    "note": "钥孔、AI 和 3D 均可直接从主工具栏及收纳箱打开。",
    "keywords": [
      "cangku",
      "ck",
      "eCut",
      "小游戏"
    ]
  },
  {
    "id": "calculator",
    "name": "计算器",
    "category": "companions",
    "summary": "进行基础与科学计算，也可计算 CDR 里选中的文字算式。",
    "benefits": [
      "数字、加减乘除与回车计算",
      "括号、百分比和科学计算",
      "查看历史结果并复制答案",
      "可在 CDR 中原位计算所选文字算式，选择是否保留算式并指定结果颜色"
    ],
    "icon": "./assets/icons/calculator.svg",
    "controls": [
      "科学",
      "历史",
      "角度制",
      "复制",
      "使用结果",
      "清空历史",
      "开始计算"
    ],
    "panel": "calculator",
    "width": 240
  },
  {
    "id": "music",
    "name": "音乐",
    "category": "companions",
    "summary": "听歌、收藏与管理歌单，让工作多一点陪伴。",
    "benefits": [
      "搜索音乐与切换歌源，按需选择轻量模式",
      "管理收藏与歌单，并通过存盘分享",
      "通过收纳箱底部控件播放、暂停与切歌"
    ],
    "icon": "./assets/icons/music.svg",
    "controls": [],
    "note": "音乐播放与收藏在独立音乐界面中管理。可使用“存盘”导出支持的收藏与歌单。"
  },
  {
    "id": "pet",
    "name": "宠物",
    "category": "companions",
    "summary": "在桌面留一位可爱的小伙伴，陪伴工作间隙。",
    "benefits": [
      "打开桌面萌宠",
      "在独立窗口中互动",
      "根据宠物工具设置调整使用习惯"
    ],
    "icon": "./assets/icons/pet.svg",
    "controls": [],
    "note": "从收纳箱底部宠物图标打开桌面宠物，使用独立辅助窗口进行互动。"
  },
  {
    "id": "toolbox",
    "name": "收纳箱",
    "category": "personal",
    "summary": "按功能名、关键词或首字母找工具，常用入口集中收纳。",
    "benefits": [
      "钥孔、AI、3D 与其他工具一同搜索和打开",
      "在调整工具栏中设置显示、隐藏和顺序",
      "底部快捷打开宠物、关闭所有页面、设置中心与快捷键",
      "音乐播放控制与运行信息集中显示，记录工具窗口位置"
    ],
    "icon": "./assets/icons/toolbox.png",
    "controls": [
      "搜索工具名称或拼音首字母",
      "钥孔",
      "AI",
      "3D",
      "音乐",
      "宠物",
      "关闭所有页面",
      "设置",
      "快捷键"
    ],
    "panel": "toolbox",
    "width": 240,
    "keywords": [
      "snx",
      "shounaxiang"
    ]
  },
  {
    "id": "disk",
    "name": "存盘",
    "category": "personal",
    "summary": "按工具分享参数，或一次导出整套配置与预设。",
    "benefits": [
      "单工具参数与命名预设导出，或全部参数 ZIP 导出及导入",
      "钥孔、AI、3D 各有独立工具项",
      "3D 预设包含场景参数、视角、贴图与标注，并可随参数包迁移",
      "支持音乐收藏与歌单等工具数据，导出时过滤账号、登录及服务密钥"
    ],
    "icon": "./assets/icons/disk.png",
    "controls": [
      "工具参数与预设",
      "搜索工具 / 关键词",
      "导出所选工具",
      "全部导出 ZIP",
      "导入参数 ZIP"
    ],
    "panel": "disk",
    "width": 400,
    "keywords": [
      "导入",
      "导出",
      "参数",
      "3D预设",
      "cp",
      "cunpan"
    ]
  },
  {
    "id": "shortcut",
    "name": "快捷键",
    "category": "personal",
    "summary": "录制常用组合键，也能联动打开多个工具。",
    "benefits": [
      "录制常用组合键，覆盖行为按需设置",
      "一个组合键联动多个工具",
      "钥孔、AI、3D 已加入可配置工具列表"
    ],
    "icon": "./assets/icons/shortcut.svg",
    "controls": [
      "联动快捷",
      "添加联动",
      "已添加",
      "保存并刷新"
    ],
    "panel": "shortcut",
    "width": 240,
    "note": "可从收纳箱底部键盘图标打开快捷键设置。"
  },
  {
    "id": "toolbar-custom",
    "name": "调整工具栏",
    "category": "personal",
    "summary": "拖动工具排序，按使用习惯显示或隐藏工具栏按钮。",
    "benefits": [
      "拖动调整顺序，勾选显示或隐藏工具",
      "钥孔、AI、3D 与其他按钮使用相同的布局管理",
      "保存后应用工具栏配置，隐藏工具仍可从收纳箱查找"
    ],
    "icon": "./assets/icons/toolbar-custom.svg",
    "controls": [
      "保存",
      "取消"
    ],
    "panel": "toolbar-custom",
    "width": 420
  },
  {
    "id": "settings",
    "name": "设置中心",
    "category": "personal",
    "summary": "统一管理外观、字体和提示位置，打造自己的工具环境。",
    "benefits": [
      "白色、深色与自定义界面色，支持渐变外观",
      "按钮文字随背景明暗调整对比度",
      "统一默认字体、图标及悬浮提示位置",
      "工具窗口按内容收缩高度，保存参数与窗口位置"
    ],
    "icon": "./assets/icons/settings.svg",
    "controls": [],
    "note": "从收纳箱底部齿轮图标打开设置中心。"
  }
];
