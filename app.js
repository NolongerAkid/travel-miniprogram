var api = require('./utils/api')

App({
  onLaunch: function () {
    // 获取系统信息
    var systemInfo = wx.getWindowInfo()
    this.globalData.statusBarHeight = systemInfo.statusBarHeight
    this.globalData.screenWidth = systemInfo.screenWidth
    this.globalData.screenHeight = systemInfo.screenHeight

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
    userInfo: null,
    apiBase: 'https://api.qiharshuangfeng.com/api', // 本地调试改为 http://localhost:3000/api
    statusBarHeight: 0,
    screenWidth: 375,
    screenHeight: 667,
    currentCity: '北京',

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
