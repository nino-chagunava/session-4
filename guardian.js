// კარიბჭის მცველი: წყვეტს, ვინ შემოვა და რამდენს გადაიხდის
const age = 25;
const rank = "guest";
const hasSeal = false;
const arrivalHour = 14;
const debt = 0;

// 1) შესვლის უფლება
// არასრულწლოვანი ოსტატი პირველი დგას: ჩვეულებრივი ოსტატის შტო რომ წინ ყოფილიყო,
// ყველა ოსტატს, 16 წლისასაც, ის დაიჭერდა და ეს შტო არასდროს შესრულდებოდა
let decision;
if (rank === "master" && age < 18) {
  decision = "ახალგაზრდა ოსტატი: შესვლა მხოლოდ მეურვე ოსტატთან ერთად";
} else if (rank === "master") {
  decision = "შესვლა დაშვებულია";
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

// 2) ხარკი რანგის მიხედვით
let feeText;
switch (rank) {
  case "master":
    feeText = "0 მონეტა";
    break;
  case "apprentice":
    feeText = "2 მონეტა";
    break;
  case "guest":
    feeText = "5 მონეტა";
    break;
  default:
    feeText = "უცნობი რანგი";
}

// 3) ღამის რეჟიმი: ჩადგმული პირობა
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
ხარკი: ${feeText}
${debtText}`);

// სატესტო შემთხვევები (ყველა შემოწმებულია):
// 1. rank = "master", age = 16 → ახალგაზრდა ოსტატი: შესვლა მხოლოდ მეურვე ოსტატთან ერთად
// 2. rank = "master", age = 40 → შესვლა დაშვებულია
// 3. rank = "apprentice", hasSeal = true → შესვლა დაშვებულია
// 4. rank = "apprentice", hasSeal = false → შეგირდს ბეჭედი აკლია
// 5. rank = "guest", arrivalHour = 8 → შესვლა დაშვებულია
// 6. rank = "guest", arrivalHour = 20 → სტუმრისთვის კარიბჭე დაკეტილია
// 7. rank = "king" → უცნობი რანგი: შესვლა აკრძალულია, ხარკი: უცნობი რანგი
// 8. rank = "apprentice", hasSeal = true, arrivalHour = 23 → რეჟიმი: ღამის შესვლა: ბეჭედი შემოწმდა, ხარკი: 2 მონეტა
// 9. rank = "master", age = 40, arrivalHour = 3, hasSeal = false, debt = 3 → რეჟიმი: ღამით ბეჭდის გარეშე არავინ შედის, ვალი: 3 მონეტა
