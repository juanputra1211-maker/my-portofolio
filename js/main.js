const menu = document.querySelector(".menu");
const navbarLogo = document.querySelector(".navbar-logo");

navbarLogo.addEventListener("click", displayMenu);
menu.addEventListener("click", displayMenu);

function displayMenu() {
  if (menu.classList.contains("tampil")) {
    menu.classList.remove("tampil");
  } else {
    menu.classList.add("tampil");
  }
}
