const mainImage = document.getElementById('main-image')
const bgColor = document.getElementById('bg-color')
function changeImage(img, color) {
  mainImage.src = img
  bgColor.style.backgroundColor = color

  mainImage.classList.add('scale-110')
  setTimeout(function () {
    mainImage.classList.remove('scale-110')
  }, 100)
}
