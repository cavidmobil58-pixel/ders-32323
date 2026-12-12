function isvalidnumber(number) {
  if (number.startsWith("+7") && number.length === 12) {
    return true;
  } else {
    return false;
  }
}
// Test ucun :
console.log(isvalidnumber("+79123456789")); // true (+7 + 9 reqem = 11 reqem)
console.log(isvalidnumber("+7912345678"));  // false (catismayan reqem)
console.log(isvalidnumber("89123456789"));   // false (+7 ile baslamir)