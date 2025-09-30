const sDoms = {
  // 取车-省份
  pickupProvince: document.querySelector('.form-group #pickup-province'),
  // 取车-城市
  pickupStore: document.querySelector('.form-group #pickup-store'),
  // 取车-市区
  pickupRegion: document.querySelector('.form-group #pickup-region'),
  // 还车-省份
  returnProvince: document.querySelector('.form-group #return-province'),
  // 还车-城市
  returnStore: document.querySelector('.form-group #return-store'),
  // 还车-市区
  returnRegion: document.querySelector('.form-group #return-region'),
  // 取车-date
  pickDate: document.querySelector('.date-time-group #pickup-date'),
  // 还车-date
  returnDate: document.querySelector('.date-time-group #return-date'),
  // 取车-hour
  pickHour: document.querySelector('.date-time-group #pickup-hour'),
  // 取车-time
  pickTime: document.querySelector('.date-time-group #pickup-minute'),
  // 还车-hour
  returnHour: document.querySelector('.date-time-group #return-hour'),
  // 还车-time
  returnTime: document.querySelector('.date-time-group #return-minute'),
  // 使用时间
  rental: document.querySelector('.rental-period #rental-period'),
  // 选车
  selectBtn: document.querySelector('.container #select-car')
}

function _initCitys(date, dom) {
  console.log(date,dom);
  
  date.forEach(province => {
    const option = document.createElement('option');
    option.value = province.name;
    option.textContent = province.name;
    dom.appendChild(option);
  })
}

function _initStore() {
  let storeStr = '';
  storeList.forEach(item => {
    storeStr += `
      <option id="${item.id}">${item.txt}</option>
    `;
  });
  sDoms.pickupStore.innerHTML = storeStr;
  sDoms.returnStore.innerHTML = storeStr;
}

function _initHour(dom, min, max) {
  console.log(dom,min,max);
  
  dom.innerHTML = '';
  if(min > max) throw new Error('传入值错误!');
  for(let hour = min;hour <= max;hour ++) {
    const optionNode = document.createElement('option');
    optionNode.value = hour;
    optionNode.textContent = hour.toString().padStart(2, '0') + '时';

    if(hour === 24) {
      optionNode.textContent = '24时';
    }
    dom.appendChild(optionNode);
  }
}

window.addEventListener('DOMContentLoaded', function() {
  _initStore();
  _initHour(sDoms.pickHour, 9, 23);
  
  this.requestAnimationFrame(() => {
    _initHour(sDoms.returnHour, 9, 23);
    _initCitys(window.cityList, sDoms.pickupProvince);
    _initCitys(window.cityList, sDoms.returnProvince);
  })

  _tryError(
    CascadeSelect,
    sDoms.pickupProvince,
    sDoms.pickupStore,
    sDoms.pickupRegion,
    cityList,
    {
      placeholderText: ['取车省份', '取车城市', '取车时去'],
      autoSelectFirst: false
    }
  )

  _tryError(
    CascadeSelect,
    sDoms.returnProvince,
    sDoms.returnStore,
    sDoms.returnRegion,
    cityList,
    {
      placeholderText: ['还车省份', '还车城市', '还车市区'],
      autoSelectFirst: true
    }
  )

  sDoms.pickupStore.selectedIndex = 0;
  sDoms.returnStore.selectedIndex = 0;

  const today = new Date().toISOString().split('T')[0];

  sDoms.pickDate.min = today;
  if(!sDoms.pickDate.value) {
    sDoms.pickDate.value = today;
  }

  sDoms.pickupProvince.innerHTML = '<option value="" disabled selected>取车省份</option>';
  sDoms.returnProvince.innerHTML = '<option value="" disabled selected>还车省份</option>';
  sDoms.pickupStore.innerHTML = '<option value="" disabled selected>城市</option>';
  sDoms.returnStore.innerHTML = '<option value="" disabled selected>城市</option>';
  sDoms.pickupRegion.innerHTML = '<option value="" disabled selected>市区</option>';
  sDoms.returnRegion.innerHTML = '<option value="" disabled selected>市区</option>';
})

function updateEndDateMin() {
  const startDate = sDoms.pickDate.value;
  sDoms.returnDate.min = startDate;
}

function updateDayCount() {
  const startDate = sDoms.pickDate.value;
  const endDate = sDoms.returnDate.value;

  const days = calculateDaysBetweenDates(startDate, endDate);
  sDoms.rental.textContent = `${days}天`;
}

sDoms.pickDate.addEventListener('change', () => {
  updateEndDateMin();
  updateDayCount();
});
sDoms.returnDate.addEventListener('change', () => {
  updateEndDateMin();
  updateDayCount();
});

// postMessage
sDoms.selectBtn.addEventListener('click', function(e) {
  const pickupProvince = sDoms.pickupProvince.value;
  const returnProvince = sDoms.returnProvince.value;
  const pickupStore = sDoms.pickupStore.value;
  const returnStore = sDoms.returnStore.value;
  const pickupRegion = sDoms.pickupRegion.value;
  const returnRegion = sDoms.returnRegion.value;
  const pickDate = sDoms.pickDate.value;
  const returnDate = sDoms.returnDate.value;
  const pickHour = sDoms.pickHour.value;
  const returnHour = sDoms.returnHour.value;
  const pickTime = sDoms.pickTime.value;
  const returnTime = sDoms.returnTime.value;

  const message = {
    pickupProvince: pickupProvince,
    returnProvince: returnProvince,
    pickupRegion: pickupRegion,
    returnRegion: returnRegion,
    pickupStore: pickupStore,
    returnStore: returnStore,
    pickDate: pickDate,
    returnDate: returnDate,
    pickHour: pickHour,
    returnHour: returnHour,
    pickTime: pickTime,
    returnTime: returnTime
  };

  // 跳转
  handleNavLinkClick(
    e,
    './select.html',
    true,
    _tryError(setSessionStorage, 'message', message)
  );
})
