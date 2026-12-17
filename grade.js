const score = 86;

let grade;
if (score < 0 || score > 100) {
  grade = "არასწორი ქულა";
} else if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

console.log(`ქულა ${score}: ${grade}`);
