function sortByBirth(arr) {
  arr.sort(function (a, b) {
    let yearA = Number(a.split(", ")[1]);
    let yearB = Number(b.split(", ")[1]);
    return yearA - yearB;
  });

  return arr;
}

let people = [
  "Alan Turing, 1912",
  "Steve Jobs, 1955",
  "Steve Wozniak, 1950",
  "Brendan Eich, 1961",
  "John von Neumann, 1903"
];

console.log(sortByBirth(people));