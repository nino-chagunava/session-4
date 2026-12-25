const year = 2024;

// else if ჯაჭვი
let chainResult;
if (year % 400 === 0) {
  chainResult = "ნაკიანია";
} else if (year % 100 === 0) {
  chainResult = "ჩვეულებრივია";
} else if (year % 4 === 0) {
  chainResult = "ნაკიანია";
} else {
  chainResult = "ჩვეულებრივია";
}

// & და ||-ით, ternary-ით
const oneResult = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? "ნაკიანია" : "ჩვეულებრივია";

console.log(`ჯაჭვი: ${year} ${chainResult}`);
console.log(`ერთი პირობა: ${year} ${oneResult}`);

// თუ ჯაჭვში % 4 პირველი დადგება, 2100 შეცდომით ნაკიანი გამოვა. 2100 4-ზე იყოფა და % 100-ის შემოწმებამდე ვეღარ მივა
