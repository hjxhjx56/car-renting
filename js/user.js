const userDoms = {
  orderPrice: document.querySelector('.userContainer .right .top > p span'),
  orderNumber: document.querySelector('.userContainer .payCode > span'),
  navLinks: document.querySelectorAll('.userContainer .left div.list > a'),
  copyList: document.querySelector('footer .moreLink')
}

userDoms.navLinks.forEach((link ,index)=> {
  link.classList.remove('current');
  link.addEventListener('click', function(e) {
    e.preventDefault();
    userDoms.navLinks.forEach(item => item.classList.remove('current'));
    this.classList.add('current');
  })
})

function _initPage() {
  const order = { ...getSessionStorage('order') };

  userDoms.orderPrice.textContent = order.orderPrice;
  userDoms.orderNumber.textContent = order.orderNumber;

  let copyStr = '';
  copyList.forEach(item => {
    copyStr += `
      <a id="${item.id}" href="${item.url}">${item.txt}</a>
    `;
  });
  userDoms.copyList.innerHTML = copyStr;
}

window.addEventListener('DOMContentLoaded', function() {
  userDoms.navLinks[0].classList.add('current');
  _initPage();
})

window.addEventListener('unload', function() {
  clearSessionItem('order');
})