const helpDoms = {
  container: document.querySelector('section.help > div')
}

function initPage(title, options) {
  let accordionHTML = `
    <div class="${
      title === '预定流程' ? 'booking' : title === '取车流程' || title === '还车流程' ? 'pickUp' : 'calculation'
    }">
      <h3>${title}</h3>
      <div>
  `;
  console.log(options);
  
  options.forEach(option => {

      if (title === '预定流程') {
        accordionHTML += `<ul>`;
        option.children.forEach(item => {
          accordionHTML += `
            <li>
              <p class="pname">${item.pname}</p>
              <p class="info">${item.info}</p>
            </li>
          `;
        });
        accordionHTML += `</ul>`;
      } else if(title === '取车流程' || title === '还车流程') {
      
        accordionHTML += `
            <div class="list">
              <div class="top">
                <p>${option.name}</p>
              </div>
              <div class="container">
                <div class="dot" id="dot"></div>
        `;
        option.children.forEach(item => {
          accordionHTML += `
            <div class="item">
                <p class="nav">
                  <span>${item.pname}</span>
                </p>
                <p class="info">${item.info}</p>
            </div>
            `;
        });
        accordionHTML += `
            </div>
          </div>
        </div>
        `;
      } else if(title === '费用计算') {
        console.log('options费用',option);
        accordionHTML += 
          `<div class="list">
            <p class="pname">${option.name}</p>
            <div class="container">
              <div class="top">
                <div class="left">
                  收费项目
                </div>
                <div class="right">说明</div>
              </div>
              <div class="item">`;
              option.children.forEach(item => {
                accordionHTML +=
                `<div>
                  <div class="left">
                    ${item.pname}
                  </div>
                  <div class="right">
                    ${item.info}
                  </div>
                </div>`
              })
        accordionHTML += `
            </div>
          </div>
        </div>`;
      }
  });
  accordionHTML += `
    </div>
  </div>
  `;
  return accordionHTML;
}

window.addEventListener('DOMContentLoaded', function() {
  let content = '';
  window.helpList.forEach(section => {
    content += initPage(section.title, section.children)
  })

  helpDoms.container.innerHTML = content;
})