const bDoms = {
  list: document.querySelector('.banner .list'),
  arrowLeft: document.querySelector('.banner .arrow-left'),
  arrowRight: document.querySelector('.banner .arrow-right'),
  indicator: document.querySelector('.banner .indicator'),
  indicators: document.querySelectorAll('.banner .indicator > span')
}

let curIndex = 0;
let timer = null;

function _initBanner() {
  let htmlStr = '';
  let spanStr = '';
  if(!window._list || !Array.isArray(window._list) || window._list.length === 0) {
    console.error('Banner列表无数据或格式错误!')
    return;
  }
  window._list.forEach((item, index) => {
    htmlStr += `
      <div class="list-item" index="${index}">
        <img src="${item}"/>
      </div>
    `;
    spanStr += `
      <span></span>
    `;
  });
  bDoms.list.innerHTML = htmlStr;
  bDoms.indicator.innerHTML = spanStr;
  bDoms.indicator.firstElementChild.className = 'current';

  // 重新绑定事件监听器
  bDoms.indicators = document.querySelectorAll('.banner .indicator > span');
  bDoms.indicators.forEach((item, index) => {
    item.onclick = () => {
      pauseAutoPlay();
      moveTo(index);
    }
  })
}

function moveTo(index) {
  bDoms.list.style.transform = `translateX(-${index * 100}%)`;
  bDoms.list.style.transition = `transform .4s`;
  bDoms.indicators.forEach((item, i) => {
    item.className = i === index ? 'current' : '';
  });
  curIndex = index;
  startAutoPlayAfterDelay();
}

function _init() {
  const firstNode = bDoms.list.firstElementChild.cloneNode(true);
  const lastNode = bDoms.list.lastElementChild.cloneNode(true);
  bDoms.list.appendChild(firstNode);
  bDoms.list.insertBefore(lastNode, bDoms.list.firstElementChild);
  lastNode.style.marginLeft = '-100%';
}

function left() {
  if (curIndex === 0) {
    bDoms.list.style.transition = 'none';
    bDoms.list.style.transform = `translateX(-${_list.length * 100}%)`;
    // 强制渲染（同步代码）
    bDoms.list.clientHeight;
    // 立刻更新到最后一张真实图片
    setTimeout(() => {
      moveTo(window._list.length - 1);
    }, 0);
  } else {
    moveTo(curIndex - 1);
  }
}

function right() {
  if (curIndex === window._list.length - 1) {
    bDoms.list.style.transition = 'none';
    bDoms.list.style.transform = `translateX(0)`;
    // 强制渲染（同步代码）
    bDoms.list.clientHeight;
    // 立刻更新到第一张真实图片
    setTimeout(() => {
      moveTo(0);
    }, 0);
  } else {
    moveTo(curIndex + 1);
  }
}

function startAutoPlay() {
  if (timer) return; // 如果已经有定时器在运行，则不重新启动
  timer = setInterval(right, 1000);
}

function pauseAutoPlay() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

function startAutoPlayAfterDelay() {
  pauseAutoPlay();
  setTimeout(startAutoPlay, 3000);
}

// 绑定箭头点击事件
bDoms.arrowLeft.onclick = () => {
  pauseAutoPlay();
  left();
};
bDoms.arrowRight.onclick = () => {
  pauseAutoPlay();
  right();
};

// 初始化轮播图
window.addEventListener('DOMContentLoaded', function() {
  _initBanner();
  _init(); // 确保在初始化轮播图后调用 _init
  startAutoPlay();

  // 鼠标悬停事件以暂停自动播放
  bDoms.list.addEventListener('mouseenter', pauseAutoPlay);
  bDoms.list.addEventListener('mouseleave', startAutoPlayAfterDelay);
});