// კარანტინის რეჟიმი: guardian.js-ის ასლი კარანტინის წესებით
const isQuarantine = true;
const age = 25;
const rank = "guest";
const hasSeal = false;
const arrivalHour = 14;
const debt = 0;

// 1) შესვლის უფლება
// ოსტატის შტოები კარანტინის შტოზე წინ დგას, რადგან ოსტატი კარანტინშიც შედის
let decision;
if (rank === "master" && age < 18) {
  decision = "ახალგაზრდა ოსტატი: შესვლა მხოლოდ მეურვე ოსტატთან ერთად";
} else if (rank === "master") {
  decision = "შესვლა დაშვებულია";
} else if (isQuarantine) {
  decision = "კარანტინი: კარიბჭე დაკეტილია";
} else if (rank === "apprentice" && hasSeal) {
  decision = "შესვლა დაშვებულია";
} else if (rank === "apprentice") {
  decision = "შეგირდს ბეჭედი აკლია";
} else if (rank === "guest" && arrivalHour >= 8 && arrivalHour < 20) {
  decision = "შესვლა დაშვებულია";
} else if (rank === "guest") {
  decision = "სტუმრისთვის კარიბჭე დაკეტილია";
} else {
  decision = "უცნობი რანგი: შესვლა აკრძალულია";
}

// 2) ხარკი რიცხვად
let fee;
switch (rank) {
  case "master":
    fee = 0;
    break;
  case "apprentice":
    fee = 2;
    break;
  case "guest":
    fee = 5;
    break;
  default:
    fee = 0;
}
// კარანტინში ხარკი ორმაგდება
fee = isQuarantine ? fee * 2 : fee;

// 3) ღამის რეჟიმი: ჩადგმა მაქსიმუმ 2 დონეა
let nightText;
if (arrivalHour >= 22 || arrivalHour < 6) {
  if (hasSeal) {
    nightText = "ღამის შესვლა: ბეჭედი შემოწმდა";
  } else {
    nightText = "ღამით ბეჭდის გარეშე არავინ შედის";
  }
} else {
  nightText = "დღის რეჟიმი";
}

// 4) ვალი ternary-ით
const debtText = debt > 0 ? `ვალი: ${debt} მონეტა` : "ვალი არ არის";

// 5) მცველის ანგარიში
console.log(`=== მცველის ანგარიში ===
რანგი: ${rank}
ასაკი: ${age}
საათი: ${arrivalHour}
გადაწყვეტილება: ${decision}
რეჟიმი: ${nightText}
ხარკი: ${fee} მონეტა
${debtText}`);

// სატესტო შემთხვევები (ყველა შემოწმებულია):
// 1. isQuarantine = true, rank = "guest", arrivalHour = 10 → კარანტინი: კარიბჭე დაკეტილია, ხარკი: 10 მონეტა
// 2. isQuarantine = true, rank = "apprentice", hasSeal = true → კარანტინი: კარიბჭე დაკეტილია, ხარკი: 4 მონეტა
// 3. isQuarantine = true, rank = "master", age = 15 → ახალგაზრდა ოსტატი: შესვლა მხოლოდ მეურვე ოსტატთან ერთად
// 4. isQuarantine = true, rank = "master", age = 30 → შესვლა დაშვებულია, ხარკი: 0 მონეტა
// 5. isQuarantine = false, rank = "apprentice", hasSeal = true, arrivalHour = 10 → შესვლა დაშვებულია, ხარკი: 2 მონეტა
// 6. isQuarantine = false, rank = "guest", arrivalHour = 20 → სტუმრისთვის კარიბჭე დაკეტილია, ხარკი: 5 მონეტა
