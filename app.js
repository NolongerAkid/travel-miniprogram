App({
  onLaunch() {
    // 获取系统信息
    const systemInfo = wx.getWindowInfo()
    this.globalData.statusBarHeight = systemInfo.statusBarHeight
    this.globalData.screenWidth = systemInfo.screenWidth
    this.globalData.screenHeight = systemInfo.screenHeight
  },

  globalData: {
    userInfo: null,
    statusBarHeight: 0,
    screenWidth: 375,
    screenHeight: 667,
    currentCity: '北京',

    // Mock 旅游线路数据
    tourList: [
      {
        id: 1,
        title: '三亚5天4晚自由行',
        subtitle: '亚龙湾+天涯海角+南山寺 含接送机',
        price: 2999,
        originalPrice: 4580,
        duration: '5天4晚',
        departure: '北京',
        destination: '三亚',
        coverImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        coverColor: '#667eea',
        rating: 4.9,
        salesCount: 3268,
        tags: ['热销', '含接送机', '海景房']
      },
      {
        id: 2,
        title: '云南大理丽江6日游',
        subtitle: '洱海骑行+玉龙雪山+古城漫步',
        price: 3580,
        originalPrice: 5200,
        duration: '6天5晚',
        departure: '上海',
        destination: '云南',
        coverImage: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        coverColor: '#f093fb',
        rating: 4.8,
        salesCount: 2156,
        tags: ['网红打卡', '纯玩无购物']
      },
      {
        id: 3,
        title: '日本东京大阪7日精华游',
        subtitle: '富士山+浅草寺+心斋桥+奈良小鹿',
        price: 6999,
        originalPrice: 9800,
        duration: '7天6晚',
        departure: '北京',
        destination: '日本',
        coverImage: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        coverColor: '#4facfe',
        rating: 4.9,
        salesCount: 1890,
        tags: ['出境热门', '含签证', '五星酒店']
      },
      {
        id: 4,
        title: '桂林阳朔山水4日游',
        subtitle: '漓江竹筏+银子岩+龙脊梯田',
        price: 1880,
        originalPrice: 2680,
        duration: '4天3晚',
        departure: '广州',
        destination: '桂林',
        coverImage: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        coverColor: '#43e97b',
        rating: 4.7,
        salesCount: 4521,
        tags: ['特价', '山水经典']
      },
      {
        id: 5,
        title: '泰国曼谷芭提雅6日游',
        subtitle: '大皇宫+四面佛+沙美岛出海',
        price: 3299,
        originalPrice: 4999,
        duration: '6天5晚',
        departure: '成都',
        destination: '泰国',
        coverImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        coverColor: '#fa709a',
        rating: 4.6,
        salesCount: 2788,
        tags: ['免签', '含机票', '网红']
      },
      {
        id: 6,
        title: '西藏拉萨林芝8日深度游',
        subtitle: '布达拉宫+纳木错+雅鲁藏布大峡谷',
        price: 4680,
        originalPrice: 6999,
        duration: '8天7晚',
        departure: '西安',
        destination: '西藏',
        coverImage: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
        coverColor: '#a18cd1',
        rating: 4.9,
        salesCount: 986,
        tags: ['深度游', '小团精品', '含供氧']
      },
      {
        id: 7,
        title: '成都重庆双城5日美食游',
        subtitle: '宽窄巷子+洪崖洞+大熊猫基地',
        price: 2280,
        originalPrice: 3380,
        duration: '5天4晚',
        departure: '北京',
        destination: '成都',
        coverImage: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        coverColor: '#fcb69f',
        rating: 4.8,
        salesCount: 3102,
        tags: ['美食之旅', '网红打卡']
      },
      {
        id: 8,
        title: '新疆天山天池喀纳斯7日游',
        subtitle: '天山天池+喀纳斯湖+禾木村+魔鬼城',
        price: 5280,
        originalPrice: 7600,
        duration: '7天6晚',
        departure: '乌鲁木齐',
        destination: '新疆',
        coverImage: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
        coverColor: '#66a6ff',
        rating: 4.9,
        salesCount: 756,
        tags: ['秋季限定', '摄影天堂']
      }
    ],

    // 轮播图数据
    bannerList: [
      { id: 1, title: '春季特惠 低至5折', subtitle: '精选国内游线路', color1: '#0EA5E9', color2: '#38BDF8' },
      { id: 2, title: '出境游 签证无忧', subtitle: '日韩泰东南亚热卖', color1: '#EA580C', color2: '#F97316' },
      { id: 3, title: '亲子游专场', subtitle: '带娃出行省心之选', color1: '#0EA5E9', color2: '#7C3AED' },
      { id: 4, title: '蜜月海岛 浪漫之旅', subtitle: '马尔代夫 巴厘岛 普吉岛', color1: '#EC4899', color2: '#F43F5E' }
    ],

    // 分类数据 — iconType 用于 CSS 图标绘制
    categories: [
      { id: 1, name: '国内游', iconType: 'mountain' },
      { id: 2, name: '出境游', iconType: 'plane' },
      { id: 3, name: '周边游', iconType: 'location' },
      { id: 4, name: '主题游', iconType: 'camera' },
      { id: 5, name: '签证', iconType: 'document' },
      { id: 6, name: '定制游', iconType: 'diamond' }
    ]
  }
})
