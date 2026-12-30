import { COUPON, PRODUCTS } from "./shop";

export interface Cart {
  /** How many of each product, by id. */
  items: Record<string, number>;
  coupon: boolean;
}

export const NEW_CART: Cart = { items: {}, coupon: false };

export const change = (cart: Cart, id: string, by: number): Cart => {
  const items = { ...cart.items, [id]: (cart.items[id] ?? 0) + by };
  if (items[id] <= 0) delete items[id];
  return { ...cart, items };
};

export const isCoupon = (code: string) => code.trim().toUpperCase() === COUPON.code;

export const summary = ({ items, coupon }: Cart) => {
  const lines = PRODUCTS.flatMap((product) => {
    const quantity = items[product.id];
    return quantity ? [{ product, quantity }] : [];
  });
  const subtotal = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  const missing = Math.max(0, COUPON.from - subtotal);
  // Prices are whole taka, so the discount is worked out in whole poisha.
  const discount = coupon && missing === 0 ? (subtotal * COUPON.percent) / 100 : 0;
  return { lines, subtotal, missing, discount, total: (subtotal * 100 - Math.round(discount * 100)) / 100 };
};

/** Reads a cart saved in the browser, which may be old or damaged. */
export const parseCart = (saved: string | null): Cart => {
  try {
    const { items, coupon } = JSON.parse(saved ?? "") as Partial<Cart>;
    const known = PRODUCTS.flatMap(({ id }) => {
      const quantity = items?.[id];
      return typeof quantity === "number" && Number.isInteger(quantity) && quantity > 0
        ? [[id, quantity]]
        : [];
    });
    return { items: Object.fromEntries(known), coupon: coupon === true };
  } catch {
    return NEW_CART;
  }
};
