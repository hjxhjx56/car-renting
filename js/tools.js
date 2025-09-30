// 工具函数：处理异常
function _tryError(fn, ...args) {
  try {
    if (typeof fn !== 'function') {
      throw new Error('请传入可执行函数或类');
    }

    // 检查是否是构造函数（类）
    const isConstructor = 
      typeof fn === 'function' &&
      fn.prototype &&
      typeof fn.prototype.constructor === 'function' &&
      fn.prototype.constructor === fn &&
      fn !== Function &&
      fn !== Object &&
      fn !== Array &&
      fn !== String &&
      fn !== Number &&
      fn !== Boolean &&
      fn !== Date &&
      fn !== RegExp &&
      fn !== Error &&
      !fn.prototype.hasOwnProperty('length') && // 排除箭头函数
      fn.name !== '_convertString'; // 明确排除 _convertString

    if (isConstructor) {
      // 构造函数，实例化
      return Reflect.construct(fn, args);
      // return new fn(...args);
    } else {
      // 普通函数调用
      return fn(...args);
    }
  } catch (error) {
    // 捕获异常并返回错误信息
    alert(error.message);
    return null;
  }
}

// 工具函数：存储任何类型的数据到 sessionStorage
function setSessionStorage(key, data) {
  // 如果数据是null或undefined，则直接移除该项
  if (data === null || data === undefined) {
    sessionStorage.removeItem(key);
    return;
  }

  // 自定义序列化函数，将Date对象转换为ISO字符串
  function serialize(obj) {
    return JSON.stringify(obj, (key, value) => {
      if (value instanceof Date) {
        return {
          _type: 'date',
          value: value.toISOString()
        };
      }
      // 处理set类型[订单号]
      if (value instanceof Set) {
        return {
          _type: 'set',
          value: Array.from(value)
        };
      }
      return value;
    });
  }

  // 存储数据（先序列化）
  try {
    sessionStorage.setItem(key, serialize(data));
  } catch (error) {
    console.error(`从sessionStorage中存储${key}失败`, error);
  }
}

// 工具函数：从 sessionStorage 中检索任何类型的数据
function getSessionStorage(key) {
  const storedData = sessionStorage.getItem(key);

  // 如果没有找到对应的键值对，返回null
  if (storedData === null) {
    return null;
  }

  // 自定义反序列化函数，将ISO字符串转换回Date对象
  function _deserialize(jsonStr) {
    return JSON.parse(jsonStr, (key, value) => {
      if (typeof value === 'object' && value !== null && value._type === 'date') {
        return new Date(value.value);
      }
      // 处理set类型[订单号]
      if (typeof value === 'object' && value !== null && value._type === 'set') {
        return new Set(value.value);
      }
      return value;
    });
  }

  // 检索数据（先反序列化）
  try {
    return _deserialize(storedData);
  } catch (error) {
    console.error(`从sessionStorage中获取${key}失败`, error);
    return null;
  }
}

// 工具函数：从 sessionStorage 中清除
function clearSessionItem(key) {
  sessionStorage.removeItem(key);
}

// 工具函数：计算开始到结束日期的天数
function calculateDaysBetweenDates(startDate, endDate) {
  if (!startDate || !endDate) return '请先选择日期';

  const start = new Date(startDate);
  const end = new Date(endDate);

  // 最小1天
  if (start.toISOString().split('T')[0] === end.toISOString().split('T')[0]) {
    return 1;
  }

  // 确保结束日期不早于开始日期
  if (end < start) {
    return '结束日期不能早于开始日期';
  }

  if (end === start) return 1;

  // 计算两个日期之间的毫秒差，然后转换为天数
  const timeDifference = end - start;
  const daysDifference = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

  return daysDifference;
}

// 工具函数：转换数字
function convertToNumber(str) {
  // 去除前后空白字符
  const trimmedStr = str.trim();

  // 尝试将字符串转换为数字
  const num = +trimmedStr;

  // 检查是否为有效数字
  if (!isNaN(num)) {
    return num;
  } else {
    throw new Error('无法将字符串转换为数字');
  }
}

/**
 * 工具函数：处理点击事件，根据需要进行页面跳转
 * @param {Event} event - 触发点击事件的对象
 * @param {string} route - 目标路由（hash|url）。如果为空字符串或 `null`不进行跳转
 * @param {boolean} [shouldNavigate=false] - 是否执行页面跳转。默认为 `false`不跳转;
 * @param {Function} [onStore=null] - 可选的回调函数，在点击时存储自定义值。接受两个参数：`key` 和 `data`
 */
function handleNavLinkClick(event, route, shouldNavigate = false, onStore = null) {
  // 阻止默认行为（防止页面跳转）
  event.preventDefault();

  // 获取所有的导航链接
  const navLinks = document.querySelectorAll('.nav-link');

  // 移除所有链接的 'current' 类
  navLinks.forEach(link => link.classList.remove('current'));

  // 为当前点击的链接添加 'current' 类
  const clickedLink = event.target.closest('.nav-link');
  if (clickedLink) {
    clickedLink.classList.add('current');
  }

  // 根据 shouldNavigate 参数决定是否进行页面跳转
  if (shouldNavigate && route) {
    // 如果是哈希路由（#home, #about, 等等）
    if (route.startsWith('#')) {
      const targetSection = document.querySelector(route);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
      window.location.hash = route;
    } else {
      // 如果是传统页面跳转或单页应用的路由
      window.location.href = route;
    }
  }

  // 如果提供了 onStore 回调函数，则调用它来存储自定义值
  if (typeof onStore === 'function') {
    onStore();
  }
}

// 工具函数：生成订单号
function getOrderNumber() {
  let orderNumber, counter = getSessionStorage('order').counter || 0;
  let generatedOrder = getSessionStorage('order').orderNumber;

  if(generatedOrder && Array.isArray(generatedOrder)) {
    generatedOrder = new Set(generatedOrder);
  } else {
    generatedOrder = new Set();
  }

  // 确保生成的订单号是唯一的
  do {
    // 获取当前时间戳（精确到毫秒）
    const timestamp = Date.now().toString();

    // 递增计数器
    counter++;

    // 生成 2 位随机数（0-99），确保订单号总长度为 10 位
    const randomPart = Math.floor(Math.random() * 100).toString().padStart(2, '0');

    // 组合成订单号，格式为 ZC + 时间戳后 4 位 + 计数器部分 + 随机数
    orderNumber = `ZC${timestamp.slice(-4)}${counter.toString().padStart(4, '0')}${randomPart}`;
  } while (generatedOrder.has(orderNumber));

  // 将生成的订单号加入集合
  generatedOrder.add(orderNumber);

  return orderNumber;
}

/**
 * 工具类 CascadeSelect 实现省、市、区县的三级联动选择
 * @class CascadeSelect
 * @param {HTMLElement} provinceElement - 省份选择框的 DOM 元素
 * @param {HTMLElement} cityElement - 城市选择框的 DOM 元素
 * @param {HTMLElement} districtElement - 市区选择框的 DOM 元素
 * @param {Object} data - 包含省份、城市和区县数据的对象
 * @param {Object} [options={}] - 可选配置项,传入对象
 * @param {string[]} [options.placeholderText=['请选择省份', '请选择城市', '请选择区县']] - 对应的提示文本
 * @param {string} [options.defaultProvince] - 默认选择的省份名称[可选]
 * @param {string} [options.defaultCity] - 默认选择的城市名称[可选]
 * @param {string} [options.defaultDistrict] - 默认选择的区县名称[可选]
 * @param {boolean} [options.autoSelectFirst=true] - 是否自动选择第一条数据[可选,默认选择第一个]
 */
class CascadeSelect {
  constructor(provinceElement, cityElement, districtElement, data, options = {}) {
    this.provinceSelect = provinceElement;
    this.citySelect = cityElement;
    this.districtSelect = districtElement;
    this.data = data;
    this.options = options;

    // 确保传入的是有效的 DOM 元素
    if (!this.provinceSelect || !this.citySelect || !this.districtSelect) {
      throw new Error('请传入有效的DOM节点');
    }

    // 是否自动选中第一条[Boolean]
    if (typeof options.autoSelectFirst !== 'boolean') {
      throw new Error('autoSelectFirst必须传入布尔值');
    }

    // 设置默认选项
    this.defaultOptions = {
      placeholderText: ['请选择省份', '请选择城市', '请选择区县'],
      defaultProvince: null,
      defaultCity: null,
      defaultDistrict: null,
      autoSelectFirst: true // 是否自动选择第一条数据
    };

    // 合并选项与默认选项
    this.options = { ...this.defaultOptions, ...options };

    this.init();
  }

  init() {
    this.clearOptions(this.provinceSelect);
    this.clearOptions(this.citySelect);
    this.clearOptions(this.districtSelect);

    // 使用传入的提示文本
    this.addDefaultOption(this.provinceSelect, this.options.placeholderText[0]);
    this.addDefaultOption(this.citySelect, this.options.placeholderText[1], true);
    this.addDefaultOption(this.districtSelect, this.options.placeholderText[2], true);

    this.fillProvinceOptions();

    this.provinceSelect.addEventListener('change', this.onProvinceChange.bind(this));
    this.citySelect.addEventListener('change', this.onCityChange.bind(this));

    // 自动选择第一条数据（如果传入了true）
    if (this.options.autoSelectFirst && this.provinceSelect.options.length > 1) {
      this.provinceSelect.value = this.provinceSelect.options[1].value;
      this.onProvinceChange(); // 触发省份变化事件，填充城市选项

      // 自动选择第一个城市
      if (this.citySelect.options.length > 1) {
        this.citySelect.value = this.citySelect.options[1].value;
        this.onCityChange(); // 触发城市变化事件，填充区县选项

        // 自动选择第一个区县
        if (this.districtSelect.options.length > 1) {
          this.districtSelect.value = this.districtSelect.options[1].value;
        }
      }
    }

    // 设置默认值（如果有提供）
    if (this.options.defaultProvince) {
      this.setDefaultValue();
    }
  }

  clearOptions(selectElement) {
    while (selectElement.firstChild) {
      selectElement.removeChild(selectElement.firstChild);
    }
  }

  addDefaultOption(selectElement, text, disabled = false) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = text;
    if (disabled) {
      option.disabled = true;
    }
    option.selected = true;
    selectElement.appendChild(option);
  }

  fillProvinceOptions() {
    this.data.forEach(province => {
      const option = document.createElement('option');
      option.value = province.name;
      option.textContent = province.name;
      this.provinceSelect.appendChild(option);
    });
  }

  onProvinceChange() {
    const selectedProvince = this.provinceSelect.value;
    if (selectedProvince) {
      this.clearOptions(this.citySelect);
      this.clearOptions(this.districtSelect);
      this.addDefaultOption(this.citySelect, this.options.placeholderText[1], true);
      this.addDefaultOption(this.districtSelect, this.options.placeholderText[2], true);
      this.citySelect.disabled = false;
      this.districtSelect.disabled = true;

      const cities = this.data.find(p => p.name === selectedProvince).cities;
      cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city.name;
        option.textContent = city.name;
        this.citySelect.appendChild(option);
      });

      // 如果配置了 autoSelectFirst 并且有城市数据，则自动选择第一个城市
      if (this.options.autoSelectFirst && this.citySelect.options.length > 1) {
        this.citySelect.value = this.citySelect.options[1].value;
        this.onCityChange();
      }
    } else {
      this.citySelect.disabled = true;
      this.districtSelect.disabled = true;
    }
  }

  onCityChange() {
    const selectedCity = this.citySelect.value;
    if (selectedCity) {
      this.clearOptions(this.districtSelect);
      this.addDefaultOption(this.districtSelect, this.options.placeholderText[2], true);
      this.districtSelect.disabled = false;

      const selectedProvince = this.provinceSelect.value;
      const districts = this.data.find(p => p.name === selectedProvince).cities.find(c => c.name === selectedCity).districts;
      districts.forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        this.districtSelect.appendChild(option);
      });

      // 如果配置了 autoSelectFirst 并且有市区数据，则自动选择第一个市区
      if (this.options.autoSelectFirst && this.districtSelect.options.length > 1) {
        this.districtSelect.value = this.districtSelect.options[1].value;
      }
    } else {
      this.districtSelect.disabled = true;
    }
  }

  setDefaultValue() {
    const { defaultProvince, defaultCity, defaultDistrict } = this.options;

    // 设置默认省份
    const provinceOption = Array.from(this.provinceSelect.options).find(option => option.value === defaultProvince);
    if (provinceOption) {
      provinceOption.selected = true;
      this.onProvinceChange(); // 触发省份变化事件，填充城市选项
    }

    // 设置默认城市
    if (defaultCity && this.citySelect) {
      const cityOption = Array.from(this.citySelect.options).find(option => option.value === defaultCity);
      if (cityOption) {
        cityOption.selected = true;
        this.onCityChange(); // 触发城市变化事件，填充市区选项
      }
    }

    // 设置默认区县
    if (defaultDistrict && this.districtSelect) {
      const districtOption = Array.from(this.districtSelect.options).find(option => option.value === defaultDistrict);
      if (districtOption) {
        districtOption.selected = true;
      }
    }
  }
}

window._tryError = _tryError;
window.setSessionStorage = setSessionStorage;
window.getSessionStorage = getSessionStorage;
window.clearSessionItem = clearSessionItem;
window.calculateDaysBetweenDates = calculateDaysBetweenDates;
window.convertToNumber = convertToNumber;
window.handleNavLinkClick = handleNavLinkClick;
window.getOrderNumber = getOrderNumber;
window.CascadeSelect = CascadeSelect;