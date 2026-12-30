import { COUPON } from "@/lib/shop";

/** The coupon fills with colour as the cart gets closer to it. */
export const Coupon = ({
  subtotal,
  missing,
  applied,
}: {
  subtotal: number;
  missing: number;
  applied: boolean;
}) => (
  <div className="coupon relative overflow-hidden rounded-xl bg-sun-tint px-7 py-3 text-center">
    <div
      className="absolute inset-y-0 left-0 bg-sun transition-[width] duration-500"
      style={{ width: `${Math.min(100, (subtotal / COUPON.from) * 100)}%` }}
    />
    <p className="relative font-medium" role="status">
      {missing > 0 ? (
        <>
          TK {missing} more for {COUPON.percent}% off
        </>
      ) : (
        <>
          {COUPON.percent}% off {applied ? "your cart" : `is yours: use ${COUPON.code}`}
        </>
      )}
    </p>
  </div>
);
