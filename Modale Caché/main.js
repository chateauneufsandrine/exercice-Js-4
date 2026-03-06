let monBouton = document.querySelector("button");
let maCase = document.querySelector(".case");
// let monBody = document.querySelector(".background");
let filtre = document.querySelector(".filtreBackground");
// console.log(monBody);

monBouton.addEventListener("click", handleClickAfficheText);

function handleClickAfficheText() {
  console.log("hello world");
  maCase.classList.remove("hidden");
  maCase.classList.add("flex");
  filtre.classList.remove("hidden");
  filtre.classList.add("flex");
  //   monBody.classList.remove("background");
  //   monBody.classList.add("background2");

  //   let body2 = document.querySelector(".background2");
  //   body2.addEventListener("click", handleClickDisplayCaseBackground);
  //   let closeModalBtn = document.querySelector("#closeModal");
  filtre.addEventListener("click", handleClickDisplayCaseBackground);
}

function handleClickDisplayCaseBackground() {
  console.log("hello tout le monde");
  maCase.classList.remove("flex");
  maCase.classList.add("hidden");
  filtre.classList.remove("flex");
  filtre.classList.add("hidden");

  removeEventListener("click", handleClickDisplayCaseBackground);
}
