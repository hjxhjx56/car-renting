const secDoms = {
  pickupProvince: document.querySelector('.form-group #pickup-province'),
  returnProvince: document.querySelector('.form-group #return-province'),
  pickupStore: document.querySelector('.form-group #pickup-store'),
  returnStore: document.querySelector('.form-group #return-store'),
  pickupRegion: document.querySelector('.form-group #pickup-region'),
  returnRegion: document.querySelector('.form-group #return-region'),
  pickDate: document.querySelector('.form-group #pickup-date'),
  returnDate: document.querySelector('.form-group #return-date'),
  pickTime: document.querySelector('.form-group #pickup-time'),
  returnTime: document.querySelector('.form-group #return-time'),
  isDrop: document.querySelector('.form-group #pickup-delivery'),
  isPick: document.querySelector('.form-group #return-delivery'),
  isOther: document.querySelector('.form-group #isOther'),
  secList: document.querySelector('.carScreen .right > div'),
  carList: document.querySelector('.selecter .carList'),
  listCount: document.querySelector('.carBox p.count > span'),
  secAll: document.querySelector('.carScreen div.right > a:nth-child(1)'),
  sortBtns: document.querySelector('.carScreen .control > div:nth-child(1)')
}

/**
 * 设置时间输入框的时间限制和分钟间隔。
 * @param {HTMLInputElement} inputElement - 要设置的时间输入框元素。必须是 type="time" 的元素。
 * @param {Object} [options] - 可选的配置对象，用于自定义小时范围和允许的分钟值。
 * @param {number} [options.minHour=9] - 最小允许的小时数（24小时制），默认为9。
 * @param {number} [options.maxHour=23] - 最大允许的小时数（24小时制），默认为23。
 * @param {number[]} [options.allowedMinutes=[0, 30]] - 允许的分钟数组，默认为 [0, 30]。
 * @example
 * // 应用默认设置
 * setupTimeInput(document.getElementById('timeInput1'));
 *
 * // 自定义设置
 * setupTimeInput(document.getElementById('timeInput2'), {
 *     minHour: 8,
 *     maxHour: 17,
 *     allowedMinutes: [0, 15, 30, 45]
 * });
 */
function _setupTimeInput(inputElement, options = {}) {
  const defaultOptions = {
      minHour: 9,
      maxHour: 23,
      allowedMinutes: [0, 30],
  };

  const settings = { ...defaultOptions, ...options };

  inputElement.min = `${String(settings.minHour).padStart(2, '0')}:00`;
  inputElement.max = `${String(settings.maxHour).padStart(2, '0')}:${settings.allowedMinutes[settings.allowedMinutes.length - 1]}`;

  // 监听 input 事件，实时调整分钟数
  inputElement.addEventListener('input', function() {
      let [hours, minutes] = this.value.split(':').map(Number);

      // 如果分钟不在允许的列表中，则调整为最接近的值
      if (!settings.allowedMinutes.includes(minutes)) {
          // 允许分钟数
          let closestMinute = settings.allowedMinutes.reduce((prev, curr) => {
              return Math.abs(curr - minutes) < Math.abs(prev - minutes) ? curr : prev;
          });

          // 如果两个允许的分钟数距离相等，选择较小的一个
          if (Math.abs(settings.allowedMinutes[0] - minutes) === Math.abs(settings.allowedMinutes[1] - minutes)) {
              closestMinute = Math.min(...settings.allowedMinutes);
          }

          // 更新分钟数
          minutes = closestMinute;

          // 确保调整后的小时在允许范围内
          if (hours < settings.minHour) hours = settings.minHour;
          if (hours > settings.maxHour) hours = settings.maxHour;

          // 更新输入框的值
          this.value = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
      }

      // 确保小时在指定范围内
      if (hours < settings.minHour) {
          this.value = `${String(settings.minHour).padStart(2, '0')}:00`;
      } else if (hours > settings.maxHour) {
          this.value = `${String(settings.maxHour).padStart(2, '0')}:${settings.allowedMinutes[settings.allowedMinutes.length - 1]}`;
      }
  });

  // 确保初始值也符合规则
  inputElement.dispatchEvent(new Event('input'));
}

/**
 * 将字符串转换为指定类型，并根据需要进行零填充，sessionStorage使用。
 * @param {string} str - 要转换的字符串。
 * @param {string} type - 目标类型，可以是 'date'、'time' 或 'number'。
 * @param {boolean} [padZero=true] - 是否对不足两位的数字进行零填充，默认为 true。
 * @returns {any} - 转换后的值。
 * @throws {Error} - 如果类型无效或转换失败。
 */
function _convertString(str, type, padZero = true) {
  // 辅助函数：对不足两位的数字进行零填充
  function pad(num) {
      return padZero ? String(num).padStart(2, '0') : String(num);
  }

  switch (type) {
      case 'date':
          // 检查是否符合 YYYY-M-D 或 YYYY-MM-DD 格式的日期字符串
          const dateMatch = str.match(/^(\d{4})-?(\d{1,2})-?(\d{1,2})$/);
          if (dateMatch) {
              const [_, year, month, day] = dateMatch;
              // 对月和日进行零填充
              return `${year}-${pad(month)}-${pad(day)}`;
          } else {
              throw new Error('请选择还车日期！');
          }
      case 'time':
          // 去除非数字字符（如 '分'），并尝试转换为整数
          const timeValue = parseInt(str.replace(/[^0-9]/g, ''), 10);
          if (!isNaN(timeValue)) {
              // 对时间进行零填充
              return pad(timeValue);
          } else {
              throw new Error('无效的时间格式!预期是一个数字后面跟着“分”。');
          }
      case 'number':
          // 尝试将字符串转换为数字
          const numValue = Number(str);
          if (!isNaN(numValue)) {
              // 对数字进行零填充
              return pad(numValue);
          } else {
              throw new Error('无效的数字格式。');
          }
      default:
          throw new Error(`传入了不支持的类型: ${type}`);
  }
}

function _initSelector() {
  const message = { ...getSessionStorage('message') };
  console.log(message);
  
  secDoms.pickDate.value = _tryError(_convertString, message.pickDate, 'date');
  secDoms.returnDate.value = _tryError(_convertString, message.returnDate, 'date');
  secDoms.pickTime.value = `${_tryError(_convertString, message.pickHour, 'time')}:${_tryError(_convertString, message.pickTime, 'time')}`;
  secDoms.returnTime.value = `${_tryError(_convertString, message.returnHour, 'time')}:${_tryError(_convertString, message.returnTime, 'time')}`;

  _tryError(
    CascadeSelect,
    secDoms.pickupProvince,
    secDoms.pickupStore,
    secDoms.pickupRegion,
    cityList,
    {
      placeholderText: ['取车省份', '取车城市', '取车市区'],
      autoSelectFirst: false,
      defaultProvince: message.pickupProvince,
      defaultCity: message.pickupStore,
      defaultDistrict: message.pickupRegion
    }
  )

  _tryError(
    CascadeSelect,
    secDoms.returnProvince,
    secDoms.returnStore,
    secDoms.returnRegion,
    cityList,
    {
      placeholderText: ['还车省份', '还车城市', '还车市区'],
      autoSelectFirst: false,
      defaultProvince: message.returnProvince,
      defaultCity: message.returnStore,
      defaultDistrict: message.returnRegion
    }
  )

  _setupTimeInput(secDoms.pickTime, {
    minHour: 9,
    maxHour: 22,
    allowedMinutes: [0, 30]
  })
  
  _setupTimeInput(secDoms.returnTime, {
    minHour: 9,
    maxHour: 22,
    allowedMinutes: [0, 30]
  })
}

// 更新最小日期
function updateEndDateMin() {
  const startDate = secDoms.pickDate.value;
  secDoms.returnDate.min = startDate;
}

// 接收
window.addEventListener('DOMContentLoaded', function() {
  _initSelector();

  const today = new Date().toISOString().split('T')[0];
  secDoms.pickDate.min = today;
  if(!secDoms.pickDate.value) {
    secDoms.pickDate.value = today;
  }
})

secDoms.pickDate.addEventListener('change', () => {
  updateEndDateMin();
});
secDoms.returnDate.addEventListener('change', () => {
  updateEndDateMin();
});

// ========================================

// 渲染品牌导航
function renderBrandNav(dom) {
  Object.keys(carList).forEach(brand => {
    const link = document.createElement('a');
    link.href = 'javascript:;';
    link.textContent = brand;
    link.addEventListener('click', () => filterCarsByBrand(brand));
    dom.appendChild(link);
  });
}

// 渲染汽车数据
function renderCars(cars, dom) {
  dom.innerHTML = '';
  let carStr = '';
  cars.forEach(car => {
    const featureStr = car.feature.map(feature => {
      return `<p class="${feature.type}">${feature.txt}</p>`;
    }).join('');

    carStr += `
      <div>
          <div class="img">
            <img src="${car.img}" alt="" loading="lazy">
          </div>
          <div class="carInfo">
            <p class="name">${car.name}</p>
            <p class="tip">
              <span class="one">${car.gear}</span>
              <span class="two">${car.ment}</span>
              <span>|</span>
              <span class="three">${car.space}</span>
              <span class="link">车辆详情></span>
            </p>
            <div class="or">
              <!-- 插入特征列表 -->
              ${featureStr}
            </div>
          </div>
          <div class="carPrice">
            <p>
              ¥
              <span>${car.price}</span>
              /日均
            </p>
            <a href="javascript:;" class="goOrder" carName="${car.name}">预订</a>
          </div>
        </div>
    `;
  });
  dom.innerHTML = carStr;
}

// 收集params
function _collect(element) {
  const pickupProvince = secDoms.pickupProvince.value;
  const returnProvince = secDoms.returnProvince.value;
  const pickupStore = secDoms.pickupStore.value;
  const returnStore = secDoms.returnStore.value;
  const pickupRegion = secDoms.pickupRegion.value;
  const returnRegion = secDoms.returnRegion.value;
  const pickDate = secDoms.pickDate.value;
  const returnDate = secDoms.returnDate.value;
  const pickTime = secDoms.pickTime.value;
  const returnTime = secDoms.returnTime.value;
  const car = Object.values(carList).flat().filter(car => car.name === element)[0];
  const days = calculateDaysBetweenDates(secDoms.pickDate.value, secDoms.returnDate.value);
  const isHomeTwon = secDoms.isOther.checked;
  const isTakeSend = secDoms.isDrop.checked || secDoms.isPick.checked;

  const order = {
    pickupProvince: pickupProvince,
    returnProvince: returnProvince,
    pickupStore: pickupStore,
    returnStore: returnStore,
    pickupRegion: pickupRegion,
    returnRegion: returnRegion,
    pickDate: pickDate,
    returnDate: returnDate,
    pickTime: pickTime,
    returnTime: returnTime,
    days: days,
    isHomeTwon: isHomeTwon,
    isTakeSend: isTakeSend,
    car: car
  }
  
  return order;
}

// 渲染所有汽车数据
function renderAllCars() {
  const allCars = Object.values(carList).flat();
  
  // 如果 carList 是空对象，返回空数组
  if (!Array.isArray(allCars) || allCars.length === 0) {
    console.warn('carList为空!');
    applySorting([]);
    return;
  }

  applySorting(allCars);
}

/**
 * 应用排序并渲染汽车数据。
 * 根据当前选中的排序方式对传入的汽车数据进行排序，并将排序后的结果渲染到页面上。
 * 如果传入的 `cars` 是 `null` 或 `undefined`，则使用空数组作为默认值。如果 `cars` 不是数组类型，抛出错误
 * 排序方式由 `getCurrentSortValue()` 函数决定，默认情况下不进行排序。
 * 排序完成后，调用 `renderCars` 将排序后的汽车数据渲染到页面，并更新汽车总数显示。
 * @param {Array} [cars=[]] - 要排序的汽车数据数组。如果为 `null` 或 `undefined`，则使用空数组作为默认值。
 */
function applySorting(cars) {
  console.log('cars',cars);

  cars = cars || [];  // null || undeined使用空数组
  if(!Array.isArray(cars)) {
    console.error('排序需要传入源数组类型!');
    return;
  }
  const currentSort = getCurrentSortValue();

  let sortedCars = [...cars]; // 复制数组以避免修改原始数据

  if (currentSort === 'priceAsc') {
    sortedCars.sort((a, b) => a.price - b.price); // 按租金升序排序
  }

  renderCars(sortedCars, secDoms.carList);
  updateTotalCount(sortedCars.length, secDoms.listCount);
}

// 获取当前选中的排序
function getCurrentSortValue() {
  const currentSortButton = document.querySelector('.carScreen .control > div a.current');
  if (currentSortButton) {
    return currentSortButton.dataset.sort;
  } else {
    console.error('未找到当前选中的排序按钮');
    return 'default'; // 默认排序方式
  }
}

// 更新排序按钮的活动状态
function updateSortButtonActiveState(sortValue) {
  // 移除所有排序按钮的 active 类
  document.querySelectorAll('.carScreen .control > div a').forEach(button => {
    button.classList.remove('current');
  });

  // 为当前选中的排序按钮添加 active 类
  const selectedButton = document.querySelector(`.carScreen .control > div a[data-sort="${sortValue}"]`);
  console.log('selectedButton',selectedButton);
  
  if (selectedButton) {
    selectedButton.classList.add('current');
  }
}

// 更新总数显示
function updateTotalCount(count, dom) {
  dom.textContent = count;
}
/**
 * 根据品牌过滤汽车数据，并应用排序和渲染。
 * 根据传入的品牌名称 `brand` 过滤汽车数据，并调用 `applySorting` 对结果进行排序，然后使用 `renderCars` 渲染
 * 如果 `brand` 是 `'全部'`，则显示所有品牌的汽车数据。否则，仅显示指定品牌的数据。
 * @param {string} brand - 要过滤的品牌名称。如果为 `'全部'`，则显示所有品牌的汽车数据。
 * @param {boolean} [preserveCurrent=false] - 是否保留当前选中的品牌样式。默认为 `false`。
 */
function filterCarsByBrand(brand, preserveCurrent = false) {
  document.querySelectorAll('.carScreen .right a').forEach(link => {
    link.classList.remove('current');
  })
  let cars;
  console.log('传入的brand',brand, typeof brand);
  
  if (brand.trim() === '全部') {
    renderAllCars();
    document.querySelectorAll('.carScreen .right a')[0].classList.add('current');
    cars = Object.values(carList).flat();
    console.log('默认排序数组',cars);
    
    _checkCars(cars);
  } else {
    const currentLink = Array.from(document.querySelectorAll('.carScreen .right a')).find(link => link.textContent.trim() === brand);
    if(currentLink) {
      currentLink.classList.add('current');
    }

    cars = carList[brand];
    _checkCars(cars);
    console.log('filterCars',cars,'brand',brand);
  }

  function _checkCars(cars) {
    if(Array.isArray(cars)) {
      applySorting(cars);
    } else {
      console.error('过滤的数据不是源数组!');
    }

    if(!preserveCurrent) {
      return;
    }

    const currentBrand = document.querySelector('.carScreen .right a.current');
    if(currentBrand) {
      currentBrand.classList.add('current');
    }
  }
}
// 处理contains伪类
Element.prototype.matchesContains = function (text) {
  return this.textContent.includes(text);
};
// 拓展到queryselector支持
(function () {
  const originalQuerySelector = Element.prototype.querySelector;
  Element.prototype.querySelector = function (selector) {
    if (selector.includes(':contains')) {
      const [baseSelector, containsText] = selector.split(':contains("');
      const text = containsText.slice(0, -1); // 去掉结尾的引号
      const elements = this.querySelectorAll(baseSelector);
      for (let el of elements) {
        if (el.matchesContains(text)) {
          return el;
        }
      }
      return null;
    }
    return originalQuerySelector.call(this, selector);
  };
})();

// 初始化页面
function initCar() {
  secDoms.secAll.addEventListener('click', () => filterCarsByBrand('全部'));

  // 渲染品牌导航
  renderBrandNav(secDoms.secList);

  // 默认渲染所有汽车数据
  renderAllCars();

  // 设置默认排序方式为“默认排序”
  updateSortButtonActiveState('default');

  // 排序事件监听器
  document.querySelectorAll('.carScreen .control > div a').forEach(button => {
    button.addEventListener('click', (event) => {
      event.preventDefault(); // 防止页面跳转
      const sortValue = button.dataset.sort;
      console.log('sortValue', sortValue);
      
      updateSortButtonActiveState(sortValue);

      const currentBrand = document.querySelector('.carScreen .right a.current')?.textContent || '全部';
      console.log('currentBrand',currentBrand);
      filterCarsByBrand(currentBrand, true);  //传入true保留样式
    });
  });

  // 品牌选择事件监听器
  document.querySelectorAll('.carScreen .right a').forEach(link => {
    link.addEventListener('click', () => {
      console.log('品牌',link.textContent.trim());

      filterCarsByBrand(link.textContent.trim(), true);
    });
  });
}

// 页面加载时调用初始化函数
window.onload = initCar;

// ==============================================

secDoms.carList.addEventListener('click', function(e) {
  if(e.target.classList.contains('goOrder')) {
    const order = _collect(e.target.getAttribute('carname'));

    // 跳转
    handleNavLinkClick(
      e,
      '../pages/order.html',
      true,
      _tryError(setSessionStorage, 'order', order)
    );
  }
})