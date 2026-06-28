const textarea = document.querySelector("textarea");
let pTag = document.querySelector("p");

const workHorse = () => {
 let input = textarea.value.length;
 pTag.textContent = `Character Count: ${input}/50`;

 
pTag.style.color = input >= 50 ? "red" : "black"
 
  
}
textarea.addEventListener("input", workHorse)