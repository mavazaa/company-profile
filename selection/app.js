// const allImages = document.getElementsByTagName("img");

// for (let img of allImages) {
//   // console.log(img.src);
//   img.src =
//     "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Cat_August_2010-4.jpg/1920px-Cat_August_2010-4.jpg";
// }

// const squareImages = document.getElementsByClassName("square");

// for (let img of squareImages) {
//   img.src =
//     "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Cat_August_2010-4.jpg/1920px-Cat_August_2010-4.jpg";
// }

// const links = document.querySelectorAll("a");

// for (let link of links) {
//   link.style.color = "rgb(0, 108, 134)";
//   link.style.textDecorationColor = "magenta";
//   link.style.textDecorationStyle = "wavy";
// }

// ! Pemanggilan Id dari banner
// const banner = () => {
//   const bannerImg = document.getElementById("banner");
//   console.log(bannerImg);
// };

// banner();

// const square = document.querySelector(".square");
const classSquare = document.querySelector(".square");
const bannerId = document.querySelector("#banner");
const para = document.querySelector("p");

// console.dir(square);
// console.log(para.innerText);

// ! ganti text dari element p
para.innerText = "this is descripsion of cat";

console.log(bannerId);
