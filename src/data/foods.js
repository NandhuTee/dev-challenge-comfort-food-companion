// all figures below are estimates for one standard serving, meant for the
// "learn something" angle of this page - not sourced from a nutrition
// database, so don't quote these anywhere that needs to be exact.

export const FOODS = [
  { id: "pizza", name: "Pizza", veg: false, unit: "slice", servingLabel: "1 slice (107 g)",
    calories: 285, protein: 12, carbs: 36, fat: 10, health: 2,
    emoji: "🍕", from: "#e0672b", to: "#c2451c",
    blurb: "Blistered crust, melted cheese - the reigning champion of Friday nights." },
  { id: "burger", name: "Burger", veg: false, unit: "burger", servingLabel: "1 burger (220 g)",
    calories: 540, protein: 25, carbs: 40, fat: 29, health: 2,
    emoji: "🍔", from: "#d99a3f", to: "#a5641c",
    blurb: "Stacked, juicy, built for two hands." },
  { id: "ramen", name: "Ramen", veg: false, unit: "bowl", servingLabel: "1 bowl (400 g)",
    calories: 460, protein: 18, carbs: 60, fat: 14, health: 2,
    emoji: "🍜", from: "#d9491f", to: "#992f11",
    blurb: "A steaming broth that fixes most bad days." },
  { id: "biryani", name: "Biryani", veg: false, unit: "plate", servingLabel: "1 plate (350 g)",
    calories: 520, protein: 22, carbs: 65, fat: 18, health: 3,
    emoji: "🍛", from: "#c97a1e", to: "#8f5313",
    blurb: "Layered rice, spice, and Sunday-lunch nostalgia." },
  { id: "idli", name: "Idli & Sambar", veg: true, unit: "serving", servingLabel: "2 idlis + sambar (250 g)",
    calories: 240, protein: 8, carbs: 45, fat: 3, health: 5,
    emoji: "🥣", from: "#6f9a4a", to: "#4a7030",
    blurb: "Steamed, gentle, the kindest breakfast there is." },
  { id: "pongal", name: "Pongal", veg: true, unit: "bowl", servingLabel: "1 bowl (250 g)",
    calories: 310, protein: 9, carbs: 48, fat: 9, health: 4,
    emoji: "🍲", from: "#d9a839", to: "#a5791d",
    blurb: "Rice and lentils simmered with pepper and ghee." },
  { id: "curdrice", name: "Curd Rice", veg: true, unit: "bowl", servingLabel: "1 bowl (250 g)",
    calories: 220, protein: 7, carbs: 38, fat: 5, health: 5,
    emoji: "🍚", from: "#7ba85a", to: "#547a37",
    blurb: "Cool, tempered, the end of every South Indian meal." },
  { id: "lemonrice", name: "Lemon Rice", veg: true, unit: "bowl", servingLabel: "1 bowl (220 g)",
    calories: 290, protein: 6, carbs: 46, fat: 9, health: 4,
    emoji: "🍋", from: "#c9b23a", to: "#8f7d1f",
    blurb: "Bright, tangy, gone in five minutes flat." },
  { id: "pancakes", name: "Pancakes", veg: true, unit: "serving", servingLabel: "2 pancakes + syrup (150 g)",
    calories: 350, protein: 8, carbs: 55, fat: 11, health: 2,
    emoji: "🥞", from: "#d9a24f", to: "#a5721f",
    blurb: "A stack worth waking up early for." },
  { id: "icecream", name: "Ice Cream", veg: true, unit: "scoop", servingLabel: "1 scoop (65 g)",
    calories: 210, protein: 3, carbs: 24, fat: 11, health: 1,
    emoji: "🍨", from: "#c96f8f", to: "#95395c",
    blurb: "The reward at the end of a long week." },
];

export const ALTERNATIVES = [
  { from: "French Fries", to: "Baked Potato Wedges", fromKcal: 365, toKcal: 150,
    note: "Same potato, oven instead of oil - roughly 60% fewer calories per 100 g." },
  { from: "Burger", to: "Veggie Burger", fromKcal: 540, toKcal: 350,
    note: "Swap the patty, keep the bun and toppings, save about 190 kcal." },
  { from: "Ice Cream", to: "Greek Yogurt + Honey", fromKcal: 210, toKcal: 120,
    note: "Nearly double the protein, less than half the added sugar." },
  { from: "White Rice", to: "Brown Rice", fromKcal: 205, toKcal: 215,
    note: "Calories are close, but brown rice brings roughly 3x the fiber per cup." },
];

export const TIPS = [
  { title: "Moderation, not elimination", body: "Comfort food earns its name. Let it be part of your week, not something to fear." },
  { title: "Balance the plate", body: "A side of vegetables or a salad stretches the meal and adds fiber for free." },
  { title: "Stay hydrated", body: "Thirst gets mistaken for hunger a lot. Water before a meal helps you eat what you actually need." },
  { title: "Cook it at home", body: "Homemade versions let you control oil, salt, and portion size without losing the flavor." },
  { title: "Watch the portion, not the food", body: "One slice and three slices are different meals. The amount is usually the issue, not the dish." },
];

export const FAQS = [
  { q: "Is comfort food unhealthy?",
    a: "Not inherently. Most comfort foods become a concern through portion size and frequency, not the dish itself. A bowl of biryani once a week fits comfortably into a balanced diet." },
  { q: "Can I eat comfort food every day?",
    a: "You can, if portions are sized sensibly and the rest of your day includes vegetables, protein, and water. Daily large portions of calorie-dense food are where most people run into trouble." },
  { q: "How can I reduce calories without sacrificing taste?",
    a: "Bake instead of fry, swap half the refined grain for a whole grain, and lean on herbs and spices instead of extra oil or sugar. Small swaps add up." },
  { q: "What is a healthy serving size?",
    a: "It varies by food and person, but a decent rule of thumb: half your plate vegetables, a quarter protein, a quarter grains or starch." },
];
