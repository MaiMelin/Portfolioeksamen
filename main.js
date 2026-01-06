/****FORSIDE 4*****/

// finder elementet og gemmer det i en variabel
const projektBillede = document.querySelector("#projektBillede4");

// tjekker  konsollen om jeg har fat i det rigtige
console.log(document.querySelector("#projektBillede4"));

// tilføjer en event listener til mouseover
document
  .querySelector("#projektBillede4")
  .addEventListener("mouseover", mouseoverBillede);

// tilføjer en til mouseout, så det skifter tilbage igen
document
  .querySelector("#projektBillede4")
  .addEventListener("mouseout", mouseoutBillede);

function mouseoverBillede() {
  console.log("Musen er over billedet");
  // ændrer stylingen direkte med JS
  document.querySelector("#projektBillede4").style.border = "5px solid black";
  document.querySelector("#projektBillede4").style.cursor = "pointer";
}

function mouseoutBillede() {
  console.log("Musen har forladt billedet");
  // fjerner rammen igen
  document.querySelector("#projektBillede4").style.border = "none";
}
