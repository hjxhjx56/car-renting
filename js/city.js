document.addEventListener('DOMContentLoaded', () => {
    const provinceBtns = document.querySelectorAll('.province-btn');
    const citySections = document.querySelectorAll('.city');
    const cityBtns = document.querySelectorAll('.city-btn');
    const countySections = document.querySelectorAll('.county');
  
    // 省级按钮点击事件
    provinceBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // 重置省级按钮样式
        provinceBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
  
        const province = btn.dataset.province;
  
        // 显示对应地级行政区
        citySections.forEach(section => {
          section.classList.add('hidden');
        });
        document.getElementById(`${province}-cities`).classList.remove('hidden');
  
        // 隐藏县级行政区
        countySections.forEach(section => {
          section.classList.add('hidden');
        });
      });
    });
  
    // 地级按钮点击事件
    cityBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // 重置地级按钮样式
        cityBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
  
        const city = btn.dataset.city;
  
        // 显示对应县级行政区
        countySections.forEach(section => {
          section.classList.add('hidden');
        });
        document.getElementById(`${city}-counties`).classList.remove('hidden');
      });
    });
  });
  