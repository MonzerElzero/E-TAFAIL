let links = document.querySelectorAll(".nav-link");

links.forEach((link) => {
  link.onclick = () => {
    links.forEach((l) => {
      l.classList.remove("active");
    });
    link.classList.add("active");
  };
});

document.querySelector(".shopping").onclick = () => {
   document.querySelector(".shopping-cart").style.transform = 'translateX(0)';
}

document.querySelector(".close").onclick = () => {
   document.querySelector(".shopping-cart").style.transform = 'translateX(100%)';
}

document.querySelectorAll(".w-75").forEach((b) => {
  b.onclick = () => {
    b.classList.toggle("cancel");
  }
})