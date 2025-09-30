document.querySelector('section#goTop').addEventListener('click', function(e) {
  e.preventDefault();
  window.scrollTo(0, 0);
})

function scrollShow(_height) {
  if(document.body.scrollTop > _height || document.documentElement.scrollTop > _height) {
    document.querySelector('section#goTop').style.display = 'flex';
  } else {
    document.querySelector('section#goTop').style.display = 'none';
  }
}

window.onscroll = function() { scrollShow(100) };