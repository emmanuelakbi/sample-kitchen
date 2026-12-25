// The menu. Prices are in kobo: 350000 is ₦3,500.
// In the course, Kiro builds the menu page from this list. It is not shown anywhere yet.

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  priceKobo: number;
  category: "Rice" | "Swallow" | "Sides" | "Drinks";
  available: boolean;
};

export const menu: MenuItem[] = [
  { id: "jollof", name: "Jollof rice and chicken", description: "Party jollof, fried plantain and a quarter chicken.", priceKobo: 350000, category: "Rice", available: true },
  { id: "fried-rice", name: "Fried rice and turkey", description: "With mixed vegetables and peppered turkey.", priceKobo: 420000, category: "Rice", available: true },
  { id: "ofada", name: "Ofada rice and ayamase", description: "Local rice with green pepper stew.", priceKobo: 380000, category: "Rice", available: false },
  { id: "amala", name: "Amala and ewedu", description: "With gbegiri and assorted meat.", priceKobo: 300000, category: "Swallow", available: true },
  { id: "pounded-yam", name: "Pounded yam and egusi", description: "With beef and stockfish.", priceKobo: 400000, category: "Swallow", available: true },
  { id: "moi-moi", name: "Moi moi", description: "Steamed bean pudding with egg.", priceKobo: 80000, category: "Sides", available: true },
  { id: "plantain", name: "Fried plantain", description: "A side portion of dodo.", priceKobo: 60000, category: "Sides", available: true },
  { id: "zobo", name: "Zobo, 50cl", description: "Chilled, with ginger and pineapple.", priceKobo: 70000, category: "Drinks", available: true },
  { id: "water", name: "Bottled water, 75cl", description: "", priceKobo: 30000, category: "Drinks", available: true },
];
