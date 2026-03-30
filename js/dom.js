// 1
const input = document.getElementById("input-text");
const button = document.getElementById("change-btn");

button.addEventListener("click", () => {
  button.textContent = input.value;
});

// 2
const image = document.getElementById("my-image");
const changeImgBtn = document.getElementById("change-image");

changeImgBtn.addEventListener("click", () => {
  image.src = "https://picsum.photos/200/300";
});

// 3
const link = document.getElementById("my-link");
const img = document.getElementById("link-image");
link.href = "https://google.com";
img.alt = "Це новий опис зображення";

// 4
const firstItem = document.querySelector("#my-list li");
firstItem.textContent = "Новий перший елемент";
