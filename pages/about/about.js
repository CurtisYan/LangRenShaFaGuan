Page({
  data: {
    version: '',
    canUseReward: false
  },

  onLoad() {
    let version = ''
    try {
      const account = wx.getAccountInfoSync()
      version = account.miniProgram.version || ''
    } catch (error) { /* 未提供版本号时不展示。 */ }
    this.setData({
      version,
      canUseReward: typeof wx.canIUse === 'function' && wx.canIUse('reward')
    })
  },

  copyFeedbackLink() {
    wx.setClipboardData({
      data: 'https://xhslink.cn/o/4k5RlkjgiYz',
      success() {
        wx.showToast({
          title: '链接已复制，请在浏览器打开',
          icon: 'none',
          duration: 2500
        })
      },
      fail() {
        wx.showToast({ title: '复制失败，请重试', icon: 'none' })
      }
    })
  }
})
