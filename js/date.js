/**
 * 全站数据来源
 */

// 城市列表
window.cityList = [
  {
    id: 1,
    txt: '上海租车',
    url: `javascript:;`
  },
  {
    id: 2,
    txt: '广州租车',
    url: `javascript:;`
  },
  {
    id: 3,
    txt: '北京租车',
    url: `javascript:;`
  },
  {
    id: 4,
    txt: '深圳租车',
    url: `javascript:;`
  },
  {
    id: 5,
    txt: '杭州租车',
    url: `javascript:;`
  },
  {
    id: 6,
    txt: '成都租车',
    url: `javascript:;`
  },
  {
    id: 7,
    txt: '武汉租车',
    url: `javascript:;`
  },
  {
    id: 8,
    txt: '三亚租车',
    url: `javascript:;`
  },
  {
    id: 9,
    txt: '昆明租车',
    url: `javascript:;`
  },
  {
    id: 10,
    txt: '重庆租车',
    url: `javascript:;`
  },
  {
    id: 11,
    txt: '长沙租车',
    url: `javascript:;`
  },
  {
    id: 12,
    txt: '南京租车',
    url: `javascript:;`
  },
  {
    id: 13,
    txt: '天津租车',
    url: `javascript:;`
  }
]

// copyRight列表
window.copyList = [
  {
    id: 1,
    txt: '关于九天',
    url: `javascript:;`
  },
  {
    id: 2,
    txt: '移动客户端',
    url: `javascript:;`
  },
  {
    id: 3,
    txt: '帮助中心',
    url: `../pages/help.html`
  },
  {
    id: 4,
    txt: '建议专区',
    url: `javascript:;`
  },
  {
    id: 5,
    txt: '联系我们',
    url: `javascript:;`
  },
  {
    id: 6,
    txt: '投诉通道：18069070096',
    url: `javascript:;`
  },
  {
    id: 7,
    txt: '营业执照',
    url: `javascript:;`
  }
]

// footer链接列表
window.linkList = [
  {
    id: 1,
    title: '新手指南',
    links: [
      {
        id: 11,
        txt: '注册新用户',
        url: `javascript:;`
      },
      {
        id: 12,
        txt: '预定演示',
        url: `javascript:;`
      },
      {
        id: 13,
        txt: '取消/修改订单',
        url: `javascript:;`
      }
    ]
  },
  {
    id: 2,
    title: '租车贴士',
    links: [
      {
        id: 21,
        txt: '支付方式',
        url: `javascript:;`
      },
      {
        id: 22,
        txt: '精彩活动',
        url: `javascript:;`
      },
      {
        id: 23,
        txt: '增值服务',
        url: `javascript:;`
      }
    ]
  },
  {
    id: 3,
    title: '售后服务',
    links: [
      {
        id: 31,
        txt: '建议专区',
        url: `javascript:;`
      }
    ]
  },
  {
    id: 4,
    title: '会员服务',
    links: [
      {
        id: 41,
        txt: '忘记密码',
        url: `javascript:;`
      },
      {
        id: 42,
        txt: '积分说明',
        url: `javascript:;`
      }
    ]
  },
  {
    id: 5,
    title: '网站帮助',
    links: [
      {
        id: 51,
        txt: '租车动态',
        url: `javascript:;`
      },
      {
        id: 52,
        txt: '网站帮助',
        url: `../pages/help.html`
      },
      {
        id: 53,
        txt: '联系我们',
        url: `javascript:;`
      },
      {
        id: 54,
        txt: '网约车相关资质公示',
        url: `javascript:;`
      }
    ]
  }
]

// 取/还车门店列表
window.storeList = [
  {
    id: 1,
    txt: 'SM城市广场店'
  },
  {
    id: 2,
    txt: 'IOI棕城店'
  },
  {
    id: 3,
    txt: '集美万达广场店'
  },
  {
    id: 4,
    txt: '三里屯店'
  },
  {
    id: 5,
    txt: '人民广场店'
  }
]

// 可选汽车列表
window.carList = {
  '丰田': [
    {
      id: 1,
      name: '丰田卡罗拉',
      img: '../images/car-1.png',
      gear: '无极变速箱',
      ment: '1.5L',
      space: '三厢',
      price: 159,
      feature: [
        {
          type: 'ar',
          txt: '数字钥匙自动取还'
        },
        {
          type: 'tr',
          txt: '蓝牙链接蓝牙链接'
        }
        ,{
          type: 'tr',
          txt: 'carPlay'
        }
      ]
    },
    {
      id: 2,
      name: '丰田亚洲狮',
      img: '../images/car-1.png',
      gear: '无级变速',
      ment: '2.0L',
      space: '三厢',
      price: 99,
      feature: [
        {
          type: 'ar',
          txt: '蜂巢柜自助取车'
        },
        {
          type: 'tr',
          txt: '蓝牙链接'
        },
        {
          type: 'tr',
          txt: '天窗'
        }
      ]
    },
    {
      id: 3,
      name: '丰田RAV4荣放',
      img: '../images/car-1.png',
      gear: '自动',
      ment: '2.0L',
      space: 'SUV',
      price: 99,
      feature: [
        {
          type: 'ar',
          txt: '蜂巢柜自助取车'
        },
        {
          type: 'tr',
          txt: '蓝牙链接'
        },
        {
          type: 'tr',
          txt: '倒车雷达'
        },
        {
          type: 'tr',
          txt: '倒车影像'
        }
      ]
    }
  ],
  '大众': [
    {
      id: 1,
      name: '大众朗逸新锐',
      img: '../images/car-1.png',
      gear: '自动',
      ment: '1.5L',
      space: '三厢',
      price: 109,
      feature: [
        {
          type: 'ar',
          txt: '蜂巢柜自助取车'
        },
        {
          type: 'tr',
          txt: '蓝牙链接'
        },
        {
          type: 'tr',
          txt: 'carPlay'
        }
      ]
    },
    {
      id: 2,
      name: '大众8代高尔夫',
      img: '../images/car-1.png',
      gear: '无级变速',
      ment: '1.2T',
      space: '两厢',
      price: 88,
      feature: [
        {
          type: 'ar',
          txt: '数字钥匙自助取还'
        },
        {
          type: 'tr',
          txt: '蓝牙链接'
        },
        {
          type: 'tr',
          txt: '倒车雷达'
        }
      ]
    },
    {
      id: 3,
      name: '大众新宝来',
      img: '../images/car-1.png',
      gear: '自动',
      ment: '1.3T',
      space: 'SUV',
      price: 99,
      feature: [
        {
          type: 'ar',
          txt: '蓝牙链接'
        },
        {
          type: 'tr',
          txt: '倒车雷达'
        },
        {
          type: 'tr',
          txt: '倒车影像'
        },
        {
          type: 'tr',
          txt: 'carPlay'
        }
      ]
    }
  ],
  '奥迪': [
    {
      id: 1,
      name: '奥迪Q3',
      img: '../images/car-1.png',
      gear: '自动',
      ment: '1.5T',
      space: 'SUV',
      price: 199,
      feature: [
        {
          type: 'ar',
          txt: '蜂巢柜自助取车'
        },
        {
          type: 'tr',
          txt: '蓝牙链接'
        },
        {
          type: 'tr',
          txt: '倒车雷达'
        }
      ]
    },
    {
      id: 2,
      name: '奥迪A4L',
      img: '../images/car-1.png',
      gear: '双离合',
      ment: '2.0T',
      space: '三厢',
      price: 188,
      feature: [
        {
          type: 'ar',
          txt: '数字钥匙自助取还'
        },
        {
          type: 'tr',
          txt: '蓝牙链接'
        },
        {
          type: 'tr',
          txt: '倒车雷达'
        },
        {
          type: 'tr',
          txt: '天窗'
        }
      ]
    },
    {
      id: 3,
      name: '奥迪Q6',
      img: '../images/car-1.png',
      gear: '自动',
      ment: '2.0T',
      space: 'SUV',
      price: 389,
      feature: [
        {
          type: 'ar',
          txt: '蜂巢柜自助取车'
        },
        {
          type: 'tr',
          txt: '蓝牙链接'
        },
        {
          type: 'tr',
          txt: '倒车雷达'
        },
        {
          type: 'tr',
          txt: '倒车影像'
        },
        {
          type: 'tr',
          txt: 'carPlay'
        }
      ]
    }
  ],
}

// 订单可选服务列表
window.otherList = [
  {
    id: 1,
    title: '尊享保障',
    price: 30,
    tips: [
      '车辆损失险：保额按车辆实际价值确定',
      '第三者责任险：保额一般为 20 万元',
    ],
    feauter: [

      {
        type: 'sg',
        txt: '限时特惠'
      },
      {
        type: 'sg',
        txt: '新人必选'
      }
    ]
  },
  {
    id: 2,
    title: '尊享服务',
    price: 50,
    tips: [
      '无需承担保险理赔范围内的损失以及保险理赔范围外的轮胎损失',
    ],
    feauter: [
 
      {
        type: 'sg',
        txt: '限时特惠'
      },
      {
        type: 'hg',
        txt: '可升级'
      }
    ]
  },
  {
    id: 3,
    title: '尊享驾乘守护',
    price: 70,
    tips: [
      '包含全额车损，单方事故低于 5000 元免任何理赔材料',
    ],
    feauter: [

      {
        type: 'sg',
        txt: '限时特惠'
      },
      {
        type: 'hg',
        txt: '可升级'
      }
    ]
  },
  {
    id: 4,
    title: '尊享百万',
    price: 80,
    tips: [
      '为租车用户在发生重大事故时提供更充足的赔偿保障',

    ],
    feauter: [

      {
        type: 'sg',
        txt: '限时特惠'
      },
      {
        type: 'hg',
        txt: '可升级'
      }
    ]
  },
  {
    id: 5,
    title: '全程无忧',
    price: 90,
    tips: [
      '涵盖了车辆损失险、第三者责任险、不计免赔服务等基础保险及常用附加保险的组合',
    ],
    feauter: [

      {
        type: 'sg',
        txt: '限时专享'
      },
      {
        type: 'hg',
        txt: '可升级'
      }
    ]
  },
]

// 购物车列表[只修改'must'内容]
window.shopInfo = {
  'must': [
    {
      id: 1,
      txt: `租赁时长费`,
      tip: `${getSessionStorage('order')?.pickDate || ''}-${getSessionStorage('order')?.returnDate || ''}  共${getSessionStorage('order')?.days || 0}天`,
      price: getSessionStorage('order')?.car.price * getSessionStorage('order')?.days,
    },
    {
      id: 2,
      txt: `基础服务费`,
      tip: `门店基础服务`,
      price: 50
    },
    {
      id: 3,
      txt: `车辆整备费`,
      tip: `车辆出车整备费用`,
      price: 20
    }
  ],
  'other': [],
  'serve': []
}

// Banner图列表
window._list = [
  '../images/banner-1.jpg',
  '../images/banner-2.jpg',
  '../images/banner-3.jpg',
];

// 帮助中心列表
window.helpList = [
  {
    title: '预定流程',
    children: [
      {
        name: '',
        children: [
          {
            pname: '选择租赁网点和日期',
            info: `租赁者通过客户端选择租赁网点和租车日期。`
          },
          {
            pname: '查看车辆清单',
            info: `系统根据选择的时间和网点，展示可用车辆清单及详细信息。`
          },
          {
            pname: '筛选车辆',
            info: `租赁者可以通过车型、价格范围等条件筛选车辆。`
          },
          {
            pname: '选择异地还车服务（如果需要）',
            info: `租赁者选择异地还车，系统展示支持此服务的网点列表及附加费用。`
          },
          {
            pname: '确认还车网点确认还车网点',
            info: `租赁者选择还车网点，系统显示预定的总费用。`
          },
          {
            pname: '核对信息',
            info: `租赁者核对租赁时长、预计还车时间及费用明细。`
          },
          {
            pname: '提交预定',
            info: `确认无误后，租赁者提交预定请求。`
          },
          {
            pname: '生成租赁合同',
            info: `预定成功后，系统生成租赁合同，租赁者签名后合同生效。`
          },
          {
            pname: '选择商业保险',
            info: `租赁者在车辆预览界面选择商业保险。`
          },
          {
            pname: '支付',
            info: `租赁者点击支付，跳转到支付界面。支付包括押金和租金，押金为车辆价格的5%。`
          },
          {
            pname: '信用评估',
            info: `系统根据芝麻信用分和履约程度判断是否免押租。`
          },
          {
            pname: '选择支付方式',
            info: `租赁者选择第三方支付或银行卡支付。`
          },
          {
            pname: '完成支付',
            info: `支付完成后，跳转到移动成功界面。`
          }
        ]
      }
    ]
  },
  {
    title: '取车流程',
    children: [
      {
        name: '取车流程',
        children: [
          {
            pname: '预订车辆',
            info: `客户通过平台或服务提供商预订车辆。`
          },
          {
            pname: '身份验证',
            info: `客户需要提供个人身份证件以确认身份。`
          },
          {
            pname: '支付押金',
            info: `客户根据平台或服务方要求支付押金。`
          },
          {
            pname: '签署租车合同',
            info: `完成租车协议的签署，明确双方权利和义务。`
          },
          {
            pname: '前往网点',
            info: `客户前往指定的租车服务网点。`
          },
          {
            pname: '验车',
            info: `对车辆状况进行检查，记录车辆现状。`
          },
          {
            pname: '驾离网点',
            info: `确认无误后，客户即可驾驶车辆离开网点。`
          }
        ]
      },
      {
        name: '自助取车流程',
        children: [
          {
            pname: '预订车辆',
            info: `通过自助平台或系统预订所需车辆。`
          },
          {
            pname: '身份及驾照认证',
            info: `在线或线下完成身份和驾驶资格验证。`
          },
          {
            pname: '支付押金',
            info: `根据租车平台的要求支付押金。`
          },
          {
            pname: '自助取车',
            info: `通过自助服务（例如扫码、输入验证码）获取车辆。`
          },
          {
            pname: '开门验车',
            info: `检查车辆状况，确保记录无误。`
          },
          {
            pname: '完成取车',
            info: `确认流程完成，客户可正式使用车辆。`
          }
        ]
      }
    ]
  },
  {
    title: '还车流程',
    children: [
      {
        name: '还车流程',
        children: [
          {
            pname: '前往约定还车网点',
            info: `首先，您需要开车到之前约定的还车地点。`
          },
          {
            pname: '验车',
            info: `到达网点后，工作人员会对车辆进行检查，确认车辆状况是否与租赁时一致。`
          },
          {
            pname: '检查私人物品',
            info: `在验车结束后，您需要检查车内是否有遗留的私人物品，确保没有物品遗失在车上。`
          },
          {
            pname: '离开网点',
            info: `确认所有步骤完成后，您可以离开还车网点，完成还车流程。`
          }
        ]
      }
    ]
  },
  {
    title: '费用计算',
    children: [
      {
        name: '附加费用',
        children: [
          {
            pname: '异地还车费',
            info: `根据客户订单取车城市至订单还车城市的实际行驶距离、车型、选择时间等进行计价。异地还车服务费 = 还车网点与取车网点之间的实际距离(公里)*1元`
          },
          {
            pname: '保险费用',
            info: `客户选择购买的保险费用`
          },
          {
            pname: '上门取还车费',
            info: `当客户订单取车或还车方式为上门取车时，若因客户将车辆停放至违停地点产生违章，需由客户自行承担。当租赁者需要网点上门送车或取车时所产生的服务费用。上门送取车服务费=网点与租赁者车辆所在位置之间的实际距离(公里)*3院`
          },
          {
            pname: '升级服务费',
            info: `您的预订车型在有机会升级时，通过加价的方式升级为其他车型时产生的费用`
          },
          {
            pname: 'ETC费用',
            info: `包括使用ETC支付的停车费用、使用ETC支付的高速公路通行费用，以及行程中使用我司提供的ETC设备，产生的ETC停车费、ETC通行费将按实际发生收取费用，并收取总金额2%的ETC服务费。`
          },
          {
            pname: '附加服务费',
            info: `租用儿童安全座椅或导航设备等的额外费用，50-100元/件`
          }
        ]
      },
      {
        name: '补缴费用',
        children: [
          {
            pname: '还车时补油费',
            info: `还车时油量低于取车时的油量，需要补足的费用。还车时补油费 = 还车时补油量*当地市场燃油价格`
          },
          {
            pname: '还车时充电费',
            info: `还车时电量低于取车时的电量，需要补充的费用。还车时充电费 = 还车时补电量*电量单价`
          },
          {
            pname: '加油服务费',
            info: `每次加油服务的费用，50元/次`
          },
          {
            pname: '充电服务费',
            info: `每次充电服务的费用，50元/次`
          },
          {
            pname: '超时服务费',
            info: `未在约定时间内还车产生的额外费用，超时30分钟不收超时费；超时4小时内根据不同的车型按照每小时单价收取超时费(根据车辆id查询)；超过4小时以上但在24小时以内，增加一天租期的超时费`
          },
          {
            pname: '车辆维修费',
            info: `因非正常使用导致的车辆损坏或故障的维修费用。因非正常使用导致的车辆损坏或故障的维修费用。`
          },
          {
            pname: '违章罚款',
            info: `租赁期间违反交通规则产生的罚款费用`
          }
        ]
      },
      {
        name: '必缴费用',
        children: [
          {
            pname: '车辆租赁及服务费',
            info: `以1天（24小时）为最低起租单位和基本使用单位，指各车型在24小时租赁中形成的费用。租期不满24小时的按24小时计算。超过4小时以上按照1天（24小时）计算。不超过4小时（含4小时）的，按小时收取超时服务费。`
          },
          {
            pname: '基础服务费',
            info: `客户必须购买的项目，包括车辆发生意外损失1500元以上部分，神州租车协助处理事故需要呼叫中心服务等相关服务费用。均以1天（24小时）为基本计费单位。租期大于4小时部分不足24小时的，按1天（24小时）计基础服务费`
          },
          {
            pname: '车辆整备费',
            info: `办理车辆整备的人工费、场地费等。按单计费，是租车办理手续时的必缴费用。不区分车型和会员级别，每个城市、每个门店车辆整备费标准有所不同（以APP提示为准）。`
          },
          {
            pname: '充电服务费',
            info: `每次充电服务的费用，50元/次`
          },
          {
            pname: '超时服务费',
            info: `未在约定时间内还车产生的额外费用，超时30分钟不收超时费；超时4小时内根据不同的车型按照每小时单价收取超时费(根据车辆id查询)；超过4小时以上但在24小时以内，增加一天租期的超时费`
          },
          {
            pname: '车辆维修费',
            info: `因非正常使用导致的车辆损坏或故障的维修费用。因非正常使用导致的车辆损坏或故障的维修费用。`
          },
          {
            pname: '违章罚款',
            info: `租赁期间违反交通规则产生的罚款费用`
          }
        ]
      }
    ]
  }
];
// 城市数据
window.cityList = [
  {
    name: '江苏省',
    cities: [
      {
        name: '南京市',
        districts: ['玄武区','秦淮区','建邺区']
      },
      {
        name: '苏州市',
        districts: ['姑苏区','吴中区','吴江区']
      },
      {
        name: '无锡市',
        districts: ['梁溪区','惠山区','锡山区']
      }
    ]
  },
  {
    name: '浙江省',
    cities: [
      {
        name: '杭州市',
        districts: ['上城区','西湖区','萧山区']
      },
      {
        name: '宁波市',
        districts: ['海曙区','江北区','鄞州区']
      },
      {
        name: '温州市',
        districts: ['鹿城区','龙湾区','瓯海区']
      }
    ]
  },
  {
    name: '福建省',
    cities: [
      {
        name: '福州市',
        districts: ['鼓楼区','台江区','仓山区']
      },
      {
        name: '厦门市',
        districts: ['思明区','集美区','湖里区']
      },
      {
        name: '泉州市',
        districts: ['鲤城区','丰泽县','洛江县']
      }
    ]
  }
]