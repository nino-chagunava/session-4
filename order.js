const itemsText = "7";
const pricePerItem = 5;
const promo = "VECTOR10";
const isMember = true;

const count = Number(itemsText);

// 0 და NaN falsy-ა, უარყოფითი რიცხვი კი ცალკე მოწმდება
if (!count || count < 0) {
  console.log("რაოდენობა არასწორია");
} else {
  const subtotal = count * pricePerItem;

  let percent;
  let isUnknownPromo = false;
  switch (promo) {
    case "VECTOR10":
      percent = 10;
      break;
    case "ALGOR20":
      percent = 20;
      break;
    case "":
      percent = 0;
      break;
    default:
      percent = 0;
      isUnknownPromo = true;
  }

  // წევრს 20 მონეტიდან დამატებით 5% ეკუთვნის
  if (isMember && subtotal >= 20) {
    percent += 5;
  }

  const total = subtotal - subtotal * percent / 100;

  console.log(`რაოდენობა: ${count}
ჯამი: ${subtotal} მონეტა
ფასდაკლება: ${percent}%
გადასახდელი: ${total} მონეტა`);

  if (isUnknownPromo) {
    console.log("შენიშვნა: პრომოკოდი უცნობია");
  }
}
