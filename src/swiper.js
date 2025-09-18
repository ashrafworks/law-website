import Swiper from "swiper/bundle";
import "swiper/css/bundle";

const swiper = new Swiper(".mySwiper", {
  loop: true,
  spaceBetween: 20,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    type: "bullets" 
  },
  breakpoints: {
    0: {   // Mobile
      slidesPerView: "auto",
      centeredSlides: true,
    },
    768: { // Tablet
      slidesPerView: "auto",
      centeredSlides: true,
    },
    1024: { // Desktop
      slidesPerView: 3,
      centeredSlides: false,
    },
  },
});