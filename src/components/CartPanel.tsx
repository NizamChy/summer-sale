import { useState, type FormEvent } from "react";
import { isCoupon, type summary } from "@/lib/cart";
import { COUPON, taka } from "@/lib/shop";
import { Coupon } from "./Coupon";

interface Props {
  sums: ReturnType<typeof summary>;
  coupon: boolean;
  onCoupon: (on: boolean) => void;
  onBuy: () => void;
}

export const CartPanel = ({ sums, coupon, onCoupon, onBuy }: Props) => {
  const { lines, subtotal, missing, discount, total } = sums;
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const apply = (event: FormEvent) => {
    event.preventDefault();
    if (!isCoupon(code)) return setError("This code does not exist. Check the spelling.");
    setError("");
    setCode("");
    onCoupon(true);
  };

  return (
    <section id="cart" aria-labelledby="cart-title" className="scroll-mt-4 rounded-[2rem] bg-sea p-5 sm:p-6">
      <h2 id="cart-title" className="mb-4 text-2xl font-semibold">
        Your cart
      </h2>
      <Coupon subtotal={subtotal} missing={missing} applied={coupon} />

      {lines.length === 0 ? (
        <p className="mt-5 text-ink-soft">Your cart is empty. Add something you like.</p>
      ) : (
        <ul className="mt-5 space-y-2">
          {lines.map(({ product, quantity }) => (
            <li key={product.id} className="flex justify-between gap-4">
              <span>
                {quantity} × {product.name}
              </span>
              <span className="shrink-0 tabular-nums">{taka(product.price * quantity)}</span>
            </li>
          ))}
        </ul>
      )}

      {coupon ? (
        <p className="mt-5 flex items-center justify-between gap-3">
          <span>
            Code <strong className="font-semibold">{COUPON.code}</strong>{" "}
            {missing > 0 ? `starts at TK ${COUPON.from}` : "applied"}
          </span>
          <button type="button" onClick={() => onCoupon(false)} className="py-2 underline underline-offset-4">
            Remove
          </button>
        </p>
      ) : (
        <form onSubmit={apply} className="mt-5">
          <label htmlFor="code" className="font-medium">
            Coupon code
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id="code"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              autoComplete="off"
              aria-invalid={!!error}
              aria-describedby="code-error"
              className="h-11 w-full min-w-0 rounded-full border-2 border-ink/50 bg-white px-4 uppercase"
            />
            <button
              type="submit"
              className="h-11 shrink-0 rounded-full border-2 border-ink px-5 font-medium hover:bg-ink hover:text-white"
            >
              Apply
            </button>
          </div>
          <p id="code-error" role="alert" className="mt-1 text-parasol">
            {error}
          </p>
        </form>
      )}

      <dl className="mt-5 grid grid-cols-[1fr_auto] gap-y-1 border-t-2 border-dashed border-ink/25 pt-4 tabular-nums">
        <dt>Price</dt>
        <dd className="text-right">{taka(subtotal)}</dd>
        <dt>Discount</dt>
        <dd className="text-right">{discount > 0 ? `−${taka(discount)}` : taka(0)}</dd>
        <dt className="pt-2 text-xl font-semibold">Total</dt>
        <dd className="pt-2 text-right text-xl font-semibold">{taka(total)}</dd>
      </dl>
      <button
        type="button"
        onClick={onBuy}
        disabled={lines.length === 0}
        className="mt-5 h-12 w-full rounded-full bg-parasol text-lg font-medium text-white hover:bg-ink disabled:cursor-not-allowed disabled:bg-ink/50"
      >
        Make purchase
      </button>
    </section>
  );
};
