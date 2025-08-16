const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const links = navLinks.querySelectorAll("a"); //all nav links

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");

  // Toggle icon
  if (navLinks.classList.contains("show")) {
    hamburger.innerHTML = "&#10005;"; 
  } else {
    hamburger.innerHTML = "&#9776;"; 
  }
});

//
links.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    hamburger.innerHTML = "&#9776;"; // back to menu icon
  });
});
