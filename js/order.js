const orderDoms = {
  carName: document.querySelector('.orderInfo .orderTxt p.name'),
  carImg: document.querySelector('.orderInfo .carTxt > img'),
  days: document.querySelector('.orderInfo .carTxt > p span'),
  pickProvince: document.querySelector('.orderTxt .qu p.pickupProvince > span'),
  returnProvince: document.querySelector('.orderTxt .huan p.returnProvince > span'),
  pickStore: document.querySelector('.orderTxt .qu span.store'),
  pickDetail: document.querySelector('.orderTxt .qu span.detail'),
  returnStore: document.querySelector('.orderTxt .huan span.store'),
  returnDetail: document.querySelector('.orderTxt .huan span.detail'),
  pickDate: document.querySelector('.orderTxt .qu span.date'),
  pickTime: document.querySelector('.orderTxt .qu span.time'),
  returnDate: document.querySelector('.orderTxt .huan span.date'),
  returnTime: document.querySelector('.orderTxt .huan span.time'),
  ortherList: document.querySelector('section.other .list'),
  shopList: document.querySelector('div.carShop .shopList'),
  goShop: document.querySelector('div.carShop div.bottom > a'),
  totalPrice: document.querySelector('div.carShop div.bottom span.total'),
  leftBox: document.querySelector('.orderContainer div.left'),
  goBack: document.querySelector('.orderInfo div.top > a')
}

function _initOrder() {
  const order = { ...getSessionStorage('order') };
  console.log(order);
  
  orderDoms.pickStore.textContent = order.pickupStore;
  orderDoms.returnStore.textContent = order.returnStore;
  orderDoms.pickDetail.textContent = order.pickupRegion;
  orderDoms.returnDetail.textContent = order.returnRegion;
  orderDoms.pickProvince.textContent = order.pickupProvince;
  orderDoms.returnProvince.textContent = order.returnProvince;
  orderDoms.pickDate.textContent = order.pickDate;
  orderDoms.returnDate.textContent = order.returnDate;
  orderDoms.pickTime.textContent = order.pickTime;
  orderDoms.returnTime.textContent = order.returnTime;
  orderDoms.days.textContent = `${order.days}天`;
  orderDoms.carImg.src = order.car.img;
  orderDoms.carName.textContent = order.car.name;
}

function _initOterList() {
  let ortherStr = '';
  otherList.forEach(item => {
    ortherStr += `
      <div class="item" id="${item.id}">
        <div class="btns check" id="${item.id}">
          <input type="checkbox" id="${item.id}" class="check">
        </div>
        <div class="listInfo">
          <p class="name">
            ${item.title}
            <span>
              <svg t="1733660483772" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9196" width="16" height="16"><path d="M512 1024C230.4 1024 0 793.6 0 512S230.4 0 512 0s512 230.4 512 512-230.4 512-512 512z m0-938.666667C277.333333 85.333333 85.333333 277.333333 85.333333 512s192 426.666667 426.666667 426.666667 426.666667-192 426.666667-426.666667S746.666667 85.333333 512 85.333333z" fill="#515151" p-id="9197"></path><path d="M512 307.2c-8.533333-8.533333-12.8-17.066667-12.8-29.866667 0-12.8 4.266667-21.333333 12.8-29.866666 8.533333-8.533333 17.066667-12.8 29.866667-12.8 12.8 0 21.333333 4.266667 29.866666 12.8 8.533333 8.533333 12.8 17.066667 12.8 29.866666 0 12.8-4.266667 21.333333-12.8 29.866667-8.533333 8.533333-21.333333 12.8-29.866666 12.8-12.8 0-21.333333-4.266667-29.866667-12.8zM610.133333 716.8c-4.266667 0-8.533333 4.266667-8.533333 4.266667-34.133333 55.466667-110.933333 106.666667-98.133333 34.133333 0-4.266667 68.266667-349.866667 68.266666-349.866667 4.266667-21.333333-12.8-46.933333-34.133333-51.2-21.333333-4.266667-38.4 8.533333-46.933333 29.866667L426.666667 721.066667c-21.333333 153.6 132.266667 128 192 12.8 4.266667-4.266667 4.266667-8.533333 4.266666-12.8-4.266667 0-8.533333-4.266667-12.8-4.266667z" fill="#515151" p-id="9198"></path></svg>
            </span>
          </p>
          ${
            item.tips.length > 0 ? `
              <p>
                ${item.tips.map(tip => `<span>${tip}</span>`).join('+')}
              </p>
            ` : ''
          }
          ${
            item.feauter.length > 0 ? `
              <div class="tag">
                ${item.feauter.map(feauter => `<p class="${feauter.type}">${feauter.txt}</p>`).join('')}
              </div>
            ` : ''
          }
        </div>
        <p>
          ¥
          <span>${item.price}</span>
        </p>
      </div>
    `;
  })
  orderDoms.ortherList.innerHTML = ortherStr;
}

function updateShopInfo() {
  // 是否选中异地还车
  const isHomeTwon = getSessionStorage('order').isHomeTwon;
  // 是否选中送车上门
  const isTakeSend = getSessionStorage('order').isTakeSend;
  
  if(isHomeTwon) {
    shopInfo.other.push(
      {
        id: `other-${shopInfo.other.length + 1}`,
        txt: '异地还车费',
        tip: '下单时勾选了异地还车',
        price: 100
      }
    )
  }

  if(isTakeSend) {
    shopInfo.other.push(
      {
        id: `other-${shopInfo.other.length + 1}`,
        txt: '上门取车费',
        tip: '下单时勾选了送车上门/取车',
        price: 100
      }
    )
  }

  return shopInfo;
}

function renderShopCart(info) {
  let itemStr = '', totalPrice = 0;
  orderDoms.shopList.innerHTML = '';
  const infoList = Object.values(shopInfo).flat();

  if(Array.isArray(infoList) && infoList.length > 0) {
    infoList.forEach(item => {
      itemStr += `
        <div class="item">
          <div class="txt">
            <p class="cTitle">${item.txt}</p>
            <p>${item.tip}</p>
          </div>
          <p class="price">¥${item.price}</p>
        </div>
      `;
      totalPrice += item.price;
    })
    orderDoms.shopList.innerHTML = itemStr;
  }
  orderDoms.totalPrice.textContent = totalPrice || 0;
  return totalPrice;
}

function _handleSelection(shopInfo, serve, isChecked) {
  if(isChecked) {
    // 勾选，添加到shopInfo
    shopInfo.serve.push(
      {
        id: `serve-${shopInfo.serve.length + 1}`,
        txt: serve.title,
        tip: serve.tips?.map(item => Array.isArray(item) ? item.join('+') : item),
        price: serve.price
      }
    )
  } else {
    // 取消勾选，删除
    shopInfo.serve = shopInfo.serve.filter(s => s.txt !== serve.title);
  }

  // 重新渲染
  renderShopCart(shopInfo);
}

orderDoms.ortherList.addEventListener('change', function(e) {
  if(e.target.classList.contains('check')) {
    const id = convertToNumber(e.target.getAttribute('id'));
    const isChecked = e.target.checked;
    const serve = otherList.filter(item => item.id === id)[0];
    console.log('serve',serve);
    
    _handleSelection(shopInfo, serve, isChecked);
  }
})

// 初始化
function _init() {
  const shopInfo = updateShopInfo();
  _initOterList();
  renderShopCart(shopInfo);
}

window.addEventListener('DOMContentLoaded', function() {
  _initOrder();
  _init();

  orderDoms.shopList.style.maxHeight = `${orderDoms.leftBox.clientHeight - (133 + 173)}px`;

  orderDoms.goShop.addEventListener('click', function(e) {
    let order = { ...getSessionStorage('order') };
    order.orderPrice = renderShopCart();
    order.orderNumber = getOrderNumber();
    order.otherList = shopInfo.other;
    
    // 重新存储
    clearSessionItem('order');

    // 跳转
    handleNavLinkClick(
      e,
      '../pages/user.html',
      true,
      _tryError(setSessionStorage, 'order', order)
    );
  })

  orderDoms.goBack.addEventListener('click', function(e) {
    e.preventDefault();
    window.history.back();
  })
})