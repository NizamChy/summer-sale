import { expect, test } from "vitest";
import { change, isCoupon, NEW_CART, parseCart, summary, type Cart } from "./cart";

const cart = (items: Cart["items"], coupon = false): Cart => ({ items, coupon });

test("adding and removing keeps the right quantities", () => {
  const two = change(change(NEW_CART, "pot", 1), "pot", 1);
  expect(two.items).toEqual({ pot: 2 });
  expect(change(change(two, "pot", -1), "pot", -1).items).toEqual({});
  expect(change(NEW_CART, "pot", -1).items).toEqual({});
});

test("below TK 200 the coupon takes nothing off", () => {
  expect(summary(cart({ armchair: 1 }, true))).toMatchObject({
    subtotal: 199,
    missing: 1,
    discount: 0,
    total: 199,
  });
});

test("from exactly TK 200 the coupon takes 20% off", () => {
  // 159 + 39 + 25 = 223
  expect(summary(cart({ shoes: 1, utensils: 1, boards: 1 }, true))).toMatchObject({
    subtotal: 223,
    missing: 0,
    discount: 44.6,
    total: 178.4,
  });
  expect(summary(cart({ boards: 8 }, true))).toMatchObject({ subtotal: 200, discount: 40, total: 160 });
});

test("without the coupon the total is the full price", () => {
  expect(summary(cart({ sofa: 1 }))).toMatchObject({ discount: 0, total: 299 });
});

test("the discount follows the cart when a product is added later", () => {
  const applied = cart({ sofa: 1 }, true);
  expect(summary(change(applied, "sofa", 1)).discount).toBe(119.6);
  expect(summary(change(applied, "sofa", -1)).discount).toBe(0);
});

test("the code works in any case and with spaces around it", () => {
  expect(isCoupon(" sell200 ")).toBe(true);
  expect(isCoupon("SELL20")).toBe(false);
  expect(isCoupon("")).toBe(false);
});

test.each([null, "", "nope", "null", "[]", '{"items":null}', '{"items":{"pot":-1,"gone":2,"cap":"3"}}'])(
  "a damaged saved cart (%s) opens empty",
  (saved) => expect(parseCart(saved)).toEqual(NEW_CART),
);

test("a saved cart opens as it was", () => {
  const saved = cart({ pot: 2, cap: 1 }, true);
  expect(parseCart(JSON.stringify(saved))).toEqual(saved);
});
