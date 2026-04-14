// pages/booking/booking.js
var api = require('../../utils/api')

// Mock 优惠券数据（优惠券暂不从API获取）
const mockCoupons = [
  { id: 'c1', name: '新人专享券', discount: 200, minAmount: 2000, expire: '2026-05-01', selected: false },
  { id: 'c2', name: '春季出游券', discount: 150, minAmount: 1500, expire: '2026-04-30', selected: false },
  { id: 'c3', name: '会员折扣券', discount: 100, minAmount: 1000, expire: '2026-06-30', selected: false }
];

Page({
  data: {
    routeInfo: null,
    loading: true,
    // 日期相关
    dateList: [],
    selectedDateIndex: -1,
    selectedDate: '',
    // 人数
    adultCount: 1,
    childCount: 0,
    // 出行人信息
    travelers: [
      { name: '', phone: '', idCard: '' }
    ],
    // 备注
    remark: '',
    // 优惠券
    coupons: [],
    selectedCouponIndex: -1,
    showCouponPicker: false,
    // 费用
    adultTotal: 0,
    childTotal: 0,
    childPrice: 0,
    couponDiscount: 0,
    totalPrice: 0
  },

  onLoad(options) {
    var routeId = options.id || '1';
    var dateList = this.generateDateList();
    var coupons = JSON.parse(JSON.stringify(mockCoupons));

    this.setData({ dateList: dateList, coupons: coupons })
    this.loadRouteInfo(routeId)
  },

  loadRouteInfo: function (id) {
    var that = this
    wx.showLoading({ title: '加载中...' })
    this.setData({ loading: true })

    api.getTourDetail(id).then(function (data) {
      wx.hideLoading()
      // 解析 JSON 字符串字段
      try { if (typeof data.tags === 'string') data.tags = JSON.parse(data.tags) } catch (e) {}
      // 兼容下划线字段名
      if (data.original_price && !data.originalPrice) data.originalPrice = data.original_price

      var childPrice = Math.round(data.price * 0.5)
      that.setData({
        routeInfo: data,
        childPrice: childPrice,
        loading: false
      })
      that.calcPrice()
    }).catch(function (err) {
      wx.hideLoading()
      that.setData({ loading: false })
      wx.showToast({ title: '加载线路信息失败: ' + (err || '网络异常'), icon: 'none' })
      console.error('loadRouteInfo error:', err)
    })
  },

  // 生成未来30天日期
  generateDateList() {
    const list = [];
    const weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const now = new Date();
    for (let i = 1; i <= 30; i++) {
      const d = new Date(now.getTime() + i * 86400000);
      const month = d.getMonth() + 1;
      const day = d.getDate();
      const weekDay = weekNames[d.getDay()];
      const dateStr = d.getFullYear() + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
      list.push({
        display: month + '月' + day + '日',
        weekDay: weekDay,
        dateStr: dateStr,
        isWeekend: d.getDay() === 0 || d.getDay() === 6
      });
    }
    return list;
  },

  // 选择日期
  onSelectDate(e) {
    const index = e.currentTarget.dataset.index;
    const selectedDate = this.data.dateList[index].dateStr;
    this.setData({ selectedDateIndex: index, selectedDate: selectedDate });
  },

  // 成人人数增减
  onAdultMinus() {
    if (this.data.adultCount <= 1) return;
    this.setData({ adultCount: this.data.adultCount - 1 });
    this.calcPrice();
  },
  onAdultPlus() {
    if (this.data.adultCount >= 10) return;
    this.setData({ adultCount: this.data.adultCount + 1 });
    this.calcPrice();
  },

  // 儿童人数增减
  onChildMinus() {
    if (this.data.childCount <= 0) return;
    this.setData({ childCount: this.data.childCount - 1 });
    this.calcPrice();
  },
  onChildPlus() {
    if (this.data.childCount >= 5) return;
    this.setData({ childCount: this.data.childCount + 1 });
    this.calcPrice();
  },

  // 添加出行人
  onAddTraveler() {
    var travelers = this.data.travelers;
    if (travelers.length >= 10) {
      wx.showToast({ title: '最多添加10位出行人', icon: 'none' });
      return;
    }
    travelers.push({ name: '', phone: '', idCard: '' });
    this.setData({ travelers: travelers });
  },

  // 删除出行人
  onRemoveTraveler(e) {
    var index = e.currentTarget.dataset.index;
    var travelers = this.data.travelers;
    if (travelers.length <= 1) {
      wx.showToast({ title: '至少保留一位出行人', icon: 'none' });
      return;
    }
    travelers.splice(index, 1);
    this.setData({ travelers: travelers });
  },

  // 出行人信息输入
  onTravelerInput(e) {
    var index = e.currentTarget.dataset.index;
    var field = e.currentTarget.dataset.field;
    var key = 'travelers[' + index + '].' + field;
    this.setData({ [key]: e.detail.value });
  },

  // 备注
  onRemarkInput(e) {
    this.setData({ remark: e.detail.value });
  },

  // 优惠券弹窗
  onShowCouponPicker() {
    this.setData({ showCouponPicker: true });
  },
  onCloseCouponPicker() {
    this.setData({ showCouponPicker: false });
  },
  onPreventScroll() {},

  // 选择优惠券
  onSelectCoupon(e) {
    var index = e.currentTarget.dataset.index;
    var coupons = this.data.coupons;
    var totalBeforeCoupon = this.data.adultTotal + this.data.childTotal;

    if (totalBeforeCoupon < coupons[index].minAmount) {
      wx.showToast({ title: '需满' + coupons[index].minAmount + '元才可使用', icon: 'none' });
      return;
    }

    var selectedCouponIndex = this.data.selectedCouponIndex === index ? -1 : index;
    this.setData({ selectedCouponIndex: selectedCouponIndex, showCouponPicker: false });
    this.calcPrice();
  },

  // 不使用优惠券
  onNoCoupon() {
    this.setData({ selectedCouponIndex: -1, showCouponPicker: false });
    this.calcPrice();
  },

  // 计算费用
  calcPrice() {
    var routeInfo = this.data.routeInfo;
    var adultCount = this.data.adultCount;
    var childCount = this.data.childCount;
    var selectedCouponIndex = this.data.selectedCouponIndex;
    var coupons = this.data.coupons;
    if (!routeInfo) return;

    var adultTotal = routeInfo.price * adultCount;
    var childPrice = Math.round(routeInfo.price * 0.5);
    var childTotal = childPrice * childCount;
    var couponDiscount = 0;

    if (selectedCouponIndex >= 0 && coupons[selectedCouponIndex]) {
      var coupon = coupons[selectedCouponIndex];
      if (adultTotal + childTotal >= coupon.minAmount) {
        couponDiscount = coupon.discount;
      }
    }

    var totalPrice = Math.max(0, adultTotal + childTotal - couponDiscount);

    this.setData({
      adultTotal: adultTotal,
      childTotal: childTotal,
      childPrice: childPrice,
      couponDiscount: couponDiscount,
      totalPrice: totalPrice
    });
  },

  // 表单验证
  validateForm() {
    var selectedDate = this.data.selectedDate;
    var adultCount = this.data.adultCount;
    var childCount = this.data.childCount;
    var travelers = this.data.travelers;

    if (!selectedDate) {
      wx.showToast({ title: '请选择出行日期', icon: 'none' });
      return false;
    }

    if (adultCount + childCount <= 0) {
      wx.showToast({ title: '请选择出行人数', icon: 'none' });
      return false;
    }

    var phoneReg = /^1[3-9]\d{9}$/;
    var idCardReg = /^[1-9]\d{5}(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/;

    for (var i = 0; i < travelers.length; i++) {
      var t = travelers[i];
      if (!t.name.trim()) {
        wx.showToast({ title: '请填写第' + (i + 1) + '位出行人姓名', icon: 'none' });
        return false;
      }
      if (!phoneReg.test(t.phone)) {
        wx.showToast({ title: '第' + (i + 1) + '位出行人手机号格式不正确', icon: 'none' });
        return false;
      }
      if (!idCardReg.test(t.idCard)) {
        wx.showToast({ title: '第' + (i + 1) + '位出行人身份证号格式不正确', icon: 'none' });
        return false;
      }
    }

    return true;
  },

  // 提交订单
  onSubmitOrder() {
    if (!this.validateForm()) return;
    var that = this;

    wx.showModal({
      title: '确认下单',
      content: '订单总额 ¥' + that.data.totalPrice + '，确认提交订单？',
      confirmText: '提交订单',
      confirmColor: '#FF6B35',
      success: function(res) {
        if (res.confirm) {
          wx.showLoading({ title: '提交订单中...' });

          var firstTraveler = that.data.travelers[0] || {};
          var orderData = {
            customer_name: firstTraveler.name,
            phone: firstTraveler.phone,
            tour_id: that.data.routeInfo.id,
            tour_title: that.data.routeInfo.title,
            travel_date: that.data.selectedDate,
            adult_count: that.data.adultCount,
            child_count: that.data.childCount,
            travelers: that.data.travelers,
            remark: that.data.remark,
            total_price: that.data.totalPrice
          };

          api.createOrder(orderData).then(function (order) {
            wx.hideLoading();
            var orderId = order.id;

            // 创建订单成功后发起支付
            wx.showLoading({ title: '发起支付...' });
            api.requestPayment(orderId).then(function () {
              wx.hideLoading();
              wx.showToast({
                title: '支付成功',
                icon: 'success',
                duration: 1500
              });
              setTimeout(function() {
                wx.redirectTo({ url: '/pages/orders/orders' });
              }, 1500);
            }).catch(function (err) {
              wx.hideLoading();
              // 支付失败但订单已创建，跳转到订单列表
              wx.showModal({
                title: '支付未完成',
                content: '订单已创建，您可以稍后在订单列表中完成支付。',
                showCancel: false,
                confirmText: '查看订单',
                success: function () {
                  wx.redirectTo({ url: '/pages/orders/orders' });
                }
              });
              console.error('payment error:', err);
            });
          }).catch(function (err) {
            wx.hideLoading();
            wx.showToast({ title: '下单失败: ' + (err || '网络异常'), icon: 'none' });
            console.error('createOrder error:', err);
          });
        }
      }
    });
  }
});
