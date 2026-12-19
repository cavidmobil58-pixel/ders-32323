const text = prompt("Metn daxil edin:");
let found = false;

for (let i = 0; i < text.length; i++) {
  if (text[i] >= "0" && text[i] <= "9") {
    found = true;
  }
}

console.log(found ? "Reqəm ver" : "Reqem yoxdur");



