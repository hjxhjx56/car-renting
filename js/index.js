const iDoms = {
  cityBox: document.querySelector('section.city .links'),
  copyBox: document.querySelector('section.copy .moreLink'),
  linkBox: document.querySelector('section.links .left'),
}

function _initPage() {
  let cityStr = '', copyStr = '', linkStr = '';
  cityList.forEach(item => {
    cityStr += `
      <div id="${item.id}">
        <a id="${item.id}" href="${item.url}">${item.txt}</a>
      </div>
    `;
  });
  copyList.forEach(item => {
    copyStr += `
      <a id="${item.id}" href="${item.url}">${item.txt}</a>
    `;
  });
  linkList.forEach(item => {
    linkStr += `
    <div id="${item.id}">
      <p class="fTitle" id="${item.id}">
        ${item.title}
      </p>
      <div class="links">
        ${item.links.map(link => {
          return `<a href="${link.url}" id="${item.id}-${link.id}">${link.txt}</a>`
        }).join('')}
      </div>
    </div>
    `;
  });
  iDoms.cityBox.innerHTML = cityStr;
  iDoms.copyBox.innerHTML = copyStr;
  iDoms.linkBox.innerHTML = linkStr;
}

window.addEventListener('DOMContentLoaded', function() {
  _initPage();
})
