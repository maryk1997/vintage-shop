window.addEventListener("scroll", () => {
  const nav = document.querySelector(".custom-nav");

  if(window.scrollY > 50){
    nav.style.background = "rgba(246,241,232,0.95)";
  } else {
    nav.style.background = "rgba(246,241,232,0.9)";
  }
});