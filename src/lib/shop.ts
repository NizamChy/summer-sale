import armchair from "@/images/armchair.webp";
import beachChair from "@/images/beach-chair.webp";
import boards from "@/images/boards.webp";
import cap from "@/images/cap.webp";
import jersey from "@/images/jersey.webp";
import pot from "@/images/pot.webp";
import shoes from "@/images/shoes.webp";
import sofa from "@/images/sofa.webp";
import utensils from "@/images/utensils.webp";

export interface Product {
  id: string;
  name: string;
  /** In whole taka. */
  price: number;
  image: string;
}

export const SECTIONS: { name: string; products: Product[] }[] = [
  {
    name: "Kitchenware",
    products: [
      { id: "utensils", name: "Wooden Utensil Set", price: 39, image: utensils },
      { id: "boards", name: "Chopping Board Set", price: 25, image: boards },
      { id: "pot", name: "Cooking Pot", price: 49, image: pot },
    ],
  },
  {
    name: "Sportswear",
    products: [
      { id: "cap", name: "Sports Cap", price: 49, image: cap },
      { id: "jersey", name: "Full Jersey Set", price: 69, image: jersey },
      { id: "shoes", name: "Running Shoes", price: 159, image: shoes },
    ],
  },
  {
    name: "Furniture",
    products: [
      { id: "armchair", name: "Orange Armchair", price: 199, image: armchair },
      { id: "beach-chair", name: "Folding Beach Chair", price: 129, image: beachChair },
      { id: "sofa", name: "Grey Sofa", price: 299, image: sofa },
    ],
  },
];

export const PRODUCTS = SECTIONS.flatMap((section) => section.products);
export const COUPON = { code: "SELL200", from: 200, percent: 20 };
export const taka = (amount: number) => `TK ${amount.toFixed(2)}`;
