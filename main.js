const btnPrev = document.querySelector(".btn_prev");
const btnNext = document.querySelector(".btn_next");
const imgContainer = document.querySelector(".img_container");
const imgCarrousel = document.querySelectorAll(".img_container img");

// Index of the img for buttons
let currentIndex = 0;

// function for show the img and compare with index
function showImage(index) {
  const translateValue = -index * 100;
  imgContainer.style.transform = `translateX(${translateValue}%)`;
}

// previous button
function prevButton() {
  currentIndex -= 1;

  if (currentIndex < 0) {
    currentIndex = imgCarrousel.length - 1;
  }

  showImage(currentIndex);
}

// next button
function nextButton() {
  currentIndex += 1;

  if (currentIndex === imgCarrousel.length) {
    currentIndex = 0;
  }

  showImage(currentIndex);
}

showImage(currentIndex);
btnPrev.addEventListener("click", prevButton);
btnNext.addEventListener("click", nextButton);
