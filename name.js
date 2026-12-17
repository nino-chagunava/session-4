const nickname = "";
const coins = 0;

// ცარიელი ტექსტი falsy-ა, ნებისმიერი სხვა ტექსტი - truthy
if (nickname) {
  console.log(`გამარჯობა, ${nickname}!`);
} else {
  console.log("სახელი ცარიელია");
}

// 0 falsy-ა, ნებისმიერი სხვა რიცხვი - truthy
console.log(coins ? `მონეტები: ${coins}` : "მონეტა არ გაქვს");
