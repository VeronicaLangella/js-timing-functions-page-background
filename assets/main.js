console.log("script caricato");

const page = document.querySelector("body");

const colors = ["red", "purple", "green", "blue"];

let counter = 0;

setInterval(() => {
    page.style.backgroundColor = colors[counter % colors.length];
    counter++;
}, 500);