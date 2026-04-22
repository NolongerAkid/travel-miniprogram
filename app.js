var api = require('./utils/api')

App({
  onLaunch: function () {
    // 获取系统信息
    var systemInfo = wx.getWindowInfo()
    this.globalData.statusBarHeight = systemInfo.statusBarHeight
    this.globalData.screenWidth = systemInfo.screenWidth
    this.globalData.screenHeight = systemInfo.screenHeight

    // 性能分级：低端 Android 关闭氛围光斑/降级视觉特效
    // benchmarkLevel: -1=无法判断, 0~9=低端, 10~19=入门, 20~29=中端, 30+=旗舰
    try {
      var device = wx.getDeviceInfo()
      this.globalData.enableAmbient =
        device.platform === 'ios' || (device.benchmarkLevel || 0) >= 20
    } catch (e) {
      this.globalData.enableAmbient = false
    }

    // 自动微信登录
    this.autoLogin()
  },

  autoLogin: function () {
    var that = this
    // 检查是否已有 token
    var token = api.getToken()
    if (token) {
      console.log('已有登录 token，跳过登录')
      return
    }

    api.wxLogin().then(function (data) {
      console.log('微信登录成功:', data.user.nickname)
      that.globalData.userInfo = {
        avatarUrl: data.user.avatarUrl || '',
        nickName: data.user.nickname || '微信用户',
        openid: data.user.openid
      }
    }).catch(function (err) {
      console.error('微信登录失败:', err)
      // 登录失败不阻塞使用，用户可以浏览但不能下单
    })
  },

  globalData: {
    enableAmbient: false, // 由 onLaunch 根据机型性能分级设置
    userInfo: null,
    apiBase: 'https://api.qiharshuangfeng.com/api', // 本地调试改为 http://localhost:3000/api
    statusBarHeight: 0,
    screenWidth: 375,
    screenHeight: 667,
    currentCity: '北京',

    // 轮播图数据
    bannerList: [
      { id: 1, title: '春季特惠 低至5折', subtitle: '精选国内游线路', color1: '#1D1D1F', color2: '#3A3A3C' },
      { id: 2, title: '出境游 签证无忧', subtitle: '日韩泰东南亚热卖', color1: '#FF6B35', color2: '#FF8F5E' },
      { id: 3, title: '亲子游专场', subtitle: '带娃出行省心之选', color1: '#007AFF', color2: '#5AC8FA' },
      { id: 4, title: '蜜月海岛 浪漫之旅', subtitle: '马尔代夫 巴厘岛 普吉岛', color1: '#FF2D55', color2: '#FF6482' }
    ],

    // 分类数据 — iconType 用于 CSS 图标绘制, bgColor 用于 Bento 卡片
    categories: [
      { id: 1, name: '火车游', iconType: 'train', bgColor: '#007AFF', bgLight: 'rgba(0, 122, 255, 0.1)' },
      { id: 2, name: '飞机游', iconType: 'plane', bgColor: '#FF6B35', bgLight: 'rgba(255, 107, 53, 0.1)' },
      { id: 3, name: '短线游', iconType: 'location', bgColor: '#34C759', bgLight: 'rgba(52, 199, 89, 0.1)' },
      { id: 4, name: '主题游', iconType: 'camera', bgColor: '#FF2D55', bgLight: 'rgba(255, 45, 85, 0.1)' },
      { id: 5, name: '定制游', iconType: 'diamond', bgColor: '#AF52DE', bgLight: 'rgba(175, 82, 222, 0.1)' }
    ]
  }
})
