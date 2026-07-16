const photos = [
  "pic/img8.jpg",
  "pic/img10.jpg",
  "pic/img9.jpg"
];

const image = document.querySelector(".image");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
const box = document.querySelector(".box");

let index = 0;
let timer;

image.src = photos[index];

function showImage() {
  image.src = photos[index];
}

function start() {
  clearInterval(timer);
  timer = setInterval(() => {
    index = (index + 1) % photos.length;
    showImage();
  }, 1000);
}

function stop() {
  clearInterval(timer);
}


prev.addEventListener("click", () => {
  index = (index - 1 + photos.length) % photos.length;
  showImage();
  start(); 
});

next.addEventListener("click", () => {
  index = (index + 1) % photos.length;
  showImage();
  start(); 
});

box.addEventListener("mouseenter", stop);
box.addEventListener("mouseleave", start);

start();


const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;

const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
  bodyElement.classList.add('dark');
}

themeToggleBtn.addEventListener('click', () => {
  bodyElement.classList.toggle('dark');
  
  let theme = 'light';
  if (bodyElement.classList.contains('dark')) {
    theme = 'dark';
  }
  
  localStorage.setItem('theme', theme);
});
console.log(window.innerWidth);
console.log(document.documentElement.clientWidth);
console.log(document.documentElement.scrollWidth);