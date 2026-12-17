const age = 10;

let price;
if (age < 7) {
  price = "უფასო";
} else if (age < 18) {
  price = "3 მონეტა";
} else if (age >= 65) {
  price = "2 მონეტა";
} else {
  price = "5 მონეტა";
}

console.log(`ბილეთი: ${price}`);
