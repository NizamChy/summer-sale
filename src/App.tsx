import { useEffect, useRef, useState } from "react";
import { CartPanel } from "@/components/CartPanel";
import { ProductCard } from "@/components/ProductCard";
import summer from "@/images/summer.webp";
import { change, NEW_CART, parseCart, summary, type Cart } from "@/lib/cart";
import { COUPON, SECTIONS, taka } from "@/lib/shop";

const KEY = "summer-sale-cart";

const readCart = () => {
  try {
    return parseCart(localStorage.getItem(KEY));
  } catch {
    return NEW_CART; // Storage is blocked: the cart lasts until the page is closed.
  }
};

export const App = () => {
  const [cart, setCart] = useState<Cart>(readCart);
  const [paid, setPaid] = useState(0);
  const thanks = useRef<HTMLDialogElement>(null);
  const sums = summary(cart);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      // See readCart().
    }
  }, [cart]);

  const buy = () => {
    setPaid(sums.total);
    setCart(NEW_CART);
    thanks.current?.showModal();
  };

  return (
    <>
      <header className="overflow-hidden bg-sun">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 py-10 md:grid-cols-[1.1fr_1fr] md:py-6">
          <div>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Spend TK {COUPON.from}, take {COUPON.percent}% off
            </h1>
            <p className="mt-5 text-xl">
              Use the code{" "}
              <strong className="rounded-lg bg-white px-3 py-1 font-semibold">{COUPON.code}</strong> in your
              cart.
            </p>
          </div>
          <img
            src={summer}
            alt="Summer sale, end of season"
            width={708}
            height={708}
            className="mx-auto w-full max-w-[300px] md:max-w-[430px]"
          />
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-12 px-5 py-12 pb-28 lg:grid-cols-[1fr_360px] lg:pb-16">
        <div className="space-y-14">
          {SECTIONS.map(({ name, products }) => (
            <section key={name} aria-labelledby={name}>
              <h2 id={name} className="mb-5 text-3xl font-semibold">
                {name}
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantity={cart.items[product.id] ?? 0}
                    onChange={(by) => setCart((current) => change(current, product.id, by))}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
        <aside>
          <div className="lg:sticky lg:top-4">
            <CartPanel
              sums={sums}
              coupon={cart.coupon}
              onCoupon={(coupon) => setCart((current) => ({ ...current, coupon }))}
              onBuy={buy}
            />
          </div>
        </aside>
      </main>

      <footer className="border-t-2 border-sea px-5 py-6 pb-24 text-center text-ink-soft lg:pb-6">
        A practice shop by Nizam Chowdhury. Nothing is really sold here.
      </footer>

      {sums.lines.length > 0 && (
        <a
          href="#cart"
          className="fixed inset-x-4 bottom-4 flex h-14 items-center justify-between rounded-full bg-ink px-6 text-lg font-medium text-white lg:hidden"
        >
          <span>
            {sums.missing > 0 ? `TK ${sums.missing} more for ${COUPON.percent}% off` : "See your cart"}
          </span>
          <span className="tabular-nums">{taka(sums.total)}</span>
        </a>
      )}

      <dialog
        ref={thanks}
        aria-labelledby="thanks"
        className="w-[min(92vw,26rem)] rounded-[2rem] p-8 text-center text-ink backdrop:bg-ink/70"
      >
        <h2 id="thanks" className="text-3xl font-semibold">
          Thank you!
        </h2>
        <p className="mt-3 text-lg">Your order of {taka(paid)} is complete.</p>
        <p className="mt-1 text-ink-soft">This is a practice shop, so nothing was charged.</p>
        <form method="dialog">
          <button className="mt-6 h-12 rounded-full bg-sun px-8 font-medium hover:bg-ink hover:text-white">
            Keep shopping
          </button>
        </form>
      </dialog>
    </>
  );
};
