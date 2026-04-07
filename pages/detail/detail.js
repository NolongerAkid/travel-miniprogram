// pages/detail/detail.js

var mockDetailData = {
  1: {
    id: 1,
    title: '云南大理丽江5天4晚深度游',
    price: 2980,
    originalPrice: 4580,
    days: 5,
    nights: 4,
    departure: '北京',
    sales: 3256,
    rating: 4.9,
    tags: ['热门', '纯玩无购物', '含机票'],
    banners: [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    ],
    highlights: [
      { title: '玉龙雪山', desc: '海拔5596米冰川公园', color: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' },
      { title: '洱海环游', desc: '环洱海骑行/吉普车', color: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)' },
      { title: '丽江古城', desc: '世界文化遗产', color: 'linear-gradient(135deg, #EA580C 0%, #F97316 100%)' },
      { title: '特色美食', desc: '过桥米线/鲜花饼', color: 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)' }
    ],
    itinerary: [
      {
        day: 1,
        title: '抵达昆明 - 入住酒店',
        description: '乘坐航班抵达春城昆明，专车接机送至酒店。如时间充裕，可自行前往翠湖公园、南屏步行街等地游览，品尝当地特色小吃。',
        spots: ['昆明长水机场', '翠湖公园', '南屏步行街'],
        meals: '晚餐（欢迎宴 - 云南过桥米线）',
        hotel: '昆明洲际酒店或同级五星'
      },
      {
        day: 2,
        title: '昆明 - 大理古城 - 洱海',
        description: '早餐后乘坐高铁前往大理（约2小时），抵达后游览大理古城，漫步洋人街、五华楼。下午乘坐吉普车环游洱海，打卡网红S弯、海舌生态公园、双廊古镇，欣赏苍山洱海的绝美风光。',
        spots: ['大理古城', '洋人街', '洱海', '海舌公园', '双廊古镇'],
        meals: '早餐 / 午餐（白族土八碗）/ 晚餐自理',
        hotel: '大理洱海天域酒店海景房'
      },
      {
        day: 3,
        title: '大理 - 丽江古城 - 束河古镇',
        description: '上午游览崇圣寺三塔，感受南诏大理国的历史底蕴。午后乘车前往丽江（约2.5小时），游览丽江古城四方街、木府、万古楼。傍晚前往束河古镇，感受比丽江更宁静的纳西古韵。',
        spots: ['崇圣寺三塔', '丽江古城', '四方街', '木府', '束河古镇'],
        meals: '早餐 / 午餐 / 晚餐（纳西族特色火锅）',
        hotel: '丽江古城花间堂精品客栈'
      },
      {
        day: 4,
        title: '玉龙雪山 - 蓝月谷 - 印象丽江',
        description: '早起前往玉龙雪山，乘坐大索道登上冰川公园（海拔4506米），俯瞰壮丽雪景。下山后游览蓝月谷，碧蓝的湖水如同镶嵌在雪山下的蓝宝石。下午观看张艺谋导演的大型实景演出《印象丽江》。',
        spots: ['玉龙雪山', '冰川公园', '蓝月谷', '印象丽江演出'],
        meals: '早餐 / 午餐（雪山脚下土鸡火锅）/ 晚餐自理',
        hotel: '丽江古城花间堂精品客栈'
      },
      {
        day: 5,
        title: '丽江 - 返程',
        description: '睡到自然醒，上午自由活动，可以在古城内逛逛手工艺品店，购买当地特产鲜花饼、普洱茶等伴手礼。根据航班时间专车送至丽江三义机场，结束愉快的云南之旅。',
        spots: ['丽江古城自由活动', '丽江三义机场'],
        meals: '早餐',
        hotel: ''
      }
    ],
    costInclude: [
      '往返机票（北京-昆明，丽江-北京）含税',
      '昆明-大理高铁二等座',
      '全程4晚五星/精品酒店住宿',
      '行程内标注的7顿正餐 + 4顿早餐',
      '景点首道大门票（崇圣寺三塔、玉龙雪山、蓝月谷、印象丽江）',
      '玉龙雪山大索道往返票',
      '全程空调旅游车及专业司机',
      '全程中文优秀导游服务',
      '旅行社责任险 + 旅游意外险',
      '每人每天1瓶矿泉水'
    ],
    costExclude: [
      '个人消费（酒店内洗衣、电话、mini吧等）',
      '行程外自费项目及未标注的餐食',
      '单房差（如需单独住一间需补差价800元/全程）',
      '丽江古城维护费（50元/人，已取消可忽略）',
      '玉龙雪山氧气瓶及防寒服租赁（建议自备或当地购买约60元）',
      '因不可抗力因素产生的额外费用'
    ],
    cancelPolicy: [
      '出发前30天以上取消，全额退款',
      '出发前15-29天取消，扣除团费的10%',
      '出发前7-14天取消，扣除团费的30%',
      '出发前3-6天取消，扣除团费的50%',
      '出发前1-2天取消，扣除团费的80%',
      '出发当天取消或未出行，不予退款'
    ],
    notes: [
      '云南地处高原，紫外线较强，请携带防晒霜、墨镜、遮阳帽',
      '玉龙雪山海拔较高，有心脏病、高血压等疾病者请谨慎前往',
      '建议穿着舒适的运动鞋，早晚温差大请备好外套',
      '丽江古城内石板路较多，请注意脚下安全',
      '尊重当地少数民族风俗习惯，进入寺庙请着装得体',
      '行程可能根据天气、交通等实际情况进行顺序调整',
      '请随身携带身份证原件，儿童请带户口本',
      '建议提前下载好离线地图，部分景区信号较弱'
    ]
  }
}

// 为没有详情的线路生成一个默认详情
function getDefaultDetail(id) {
  return {
    id: id,
    title: '精选旅行线路',
    price: 2980,
    originalPrice: 4580,
    days: 5,
    nights: 4,
    departure: '北京',
    sales: 1000,
    rating: 4.8,
    tags: ['品质游'],
    banners: [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    ],
    highlights: [
      { title: '精选景点', desc: '当地必游景点', color: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' },
      { title: '品质住宿', desc: '精选星级酒店', color: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)' },
      { title: '舒适交通', desc: '全程空调旅游车', color: 'linear-gradient(135deg, #EA580C 0%, #F97316 100%)' },
      { title: '地道美食', desc: '当地特色餐食', color: 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)' }
    ],
    itinerary: [
      { day: 1, title: '抵达目的地', description: '抵达目的地，入住酒店休息。', spots: ['机场接机'], meals: '晚餐', hotel: '当地五星酒店' },
      { day: 2, title: '景点游览', description: '全天游览当地著名景点。', spots: ['核心景区'], meals: '早餐 / 午餐 / 晚餐', hotel: '当地五星酒店' },
      { day: 3, title: '深度体验', description: '深入体验当地文化与美食。', spots: ['文化体验'], meals: '早餐 / 午餐', hotel: '当地五星酒店' },
      { day: 4, title: '自由活动', description: '自由活动，购买纪念品。', spots: ['自由活动'], meals: '早餐 / 午餐', hotel: '当地五星酒店' },
      { day: 5, title: '返程', description: '送机返回出发地，结束愉快旅程。', spots: ['机场送机'], meals: '早餐', hotel: '' }
    ],
    costInclude: ['往返交通', '全程住宿', '行程内餐食', '景点门票', '导游服务', '旅游保险'],
    costExclude: ['个人消费', '自费项目', '单房差', '不可抗力产生的额外费用'],
    cancelPolicy: [
      '出发前30天以上取消，全额退款',
      '出发前15-29天取消，扣除团费的10%',
      '出发前7-14天取消，扣除团费的30%',
      '出发前3天内取消，扣除团费的50%以上'
    ],
    notes: [
      '请携带有效身份证件',
      '注意天气变化，备好衣物',
      '尊重当地风俗习惯',
      '行程可能根据实际情况调整'
    ]
  }
}

Page({
  data: {
    detail: {},
    currentTab: 0,
    isFav: false,
    routeId: 0
  },

  onLoad: function (options) {
    var id = parseInt(options.id) || 1
    var detail = mockDetailData[id] || getDefaultDetail(id)
    this.setData({
      detail: detail,
      routeId: id
    })
    wx.setNavigationBarTitle({ title: detail.title })
  },

  switchTab: function (e) {
    this.setData({ currentTab: parseInt(e.currentTarget.dataset.index) })
  },

  toggleFav: function () {
    var isFav = !this.data.isFav
    this.setData({ isFav: isFav })
    wx.showToast({
      title: isFav ? '已收藏' : '已取消收藏',
      icon: 'none',
      duration: 1500
    })
  },

  onContact: function () {
    wx.showModal({
      title: '联系客服',
      content: '客服电话：400-888-6666\n服务时间：9:00-21:00',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onBook: function () {
    wx.navigateTo({
      url: '/pages/booking/booking?id=' + this.data.routeId
    })
  },

  onShareAppMessage: function () {
    return {
      title: this.data.detail.title,
      path: '/pages/detail/detail?id=' + this.data.routeId
    }
  }
})
