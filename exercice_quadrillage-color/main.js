///DEUXIEME PARTIE/////////////////////////////////////////////////
let maBaliseCells = document.querySelectorAll(".cell");
// console.log(maBaliseCells);
let compteur = 0;
maBaliseCells.forEach((cell) => {
  cell.addEventListener("click", handleClickChangeColor);
});

function handleClickChangeColor(event) {
  console.log("hello world !");
  let cell = event.target;

  if (compteur === 0) {
    console.log("revenir couleur");
    cell.style.backgroundColor = "red";
  } else if(compteur === 1) {
    console.log("deuxieme couleur !");
     cell.style.backgroundColor = "green";
  } else if (compteur === 2) {
    console.log("troisieme couleur !!");
     cell.style.backgroundColor = "pink";
  } else if (compteur === 3) {
    console.log("quatrieme couleur !!");
     cell.style.backgroundColor = "blue";
} else if (compteur === 4) {
  console.log("cinquieme couleur !!");
     cell.style.backgroundColor = "cyan";
} compteur ++;
}

///TROISIEME FACON /////////////////////////////////////////////////
let maBaliseCells = document.querySelectorAll(".cell");
// console.log(maBaliseCells);

maBaliseCells.forEach((cell) => {
  cell.addEventListener("click", handleClickChangeColor);
});

let colors = ["red", "darkgreen", "deeppink", "blue", "cyan"];
let compteur = 0;

function handleClickChangeColor(event) {
  console.log("hello world !");
  let cell = event.target;
  
  if (compteur >= colors.length) {
    console.log("changer couleur");
    cell.style.backgroundColor = colors[compteur];
  }
} compteur ++;


///PREMIERE PARTIE /////////////////////////////////////////////
// let maBaliseCells = document.querySelectorAll(".cell");
// // console.log(maBaliseCells);

// maBaliseCells.forEach((cell) => {
//   cell.addEventListener("click", handleClickChangeColor);
// });

// function handleClickChangeColor(event) {
//   console.log("hello world !");
//   let cell = event.target;

//   if (cell.classList.contains("bg-red")) {
//     console.log("revenir couleur");
//     cell.classList.remove("bg-red");
//     cell.classList.add("bg-blue");
//   } else {
//      console.log("autre couleur");
//     cell.classList.remove("bg-blue");
//     cell.classList.add("bg-red");
//   }
// }
