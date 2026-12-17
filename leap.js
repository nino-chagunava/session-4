const year = 2024;

// 1) პირველი გზა: else if ჯაჭვი, თითო პირობაში ერთი %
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

// 2) მეორე გზა: ერთი პირობა && და ||-ით
const oneResult = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? "ნაკიანია" : "ჩვეულებრივია";

console.log(`ჯაჭვი: ${year} ${chainResult}`);
console.log(`ერთი პირობა: ${year} ${oneResult}`);

// თუ ჯაჭვში % 4 პირველი დადგება, 2100 შეცდომით ნაკიანი გამოვა: 2100 4-ზე იყოფა, ამიტომ პირველივე შტო დაიჭერს და % 100-ის შემოწმებამდე ვეღარ მივა.
