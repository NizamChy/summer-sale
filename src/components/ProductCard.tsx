import { taka, type Product } from "@/lib/shop";

interface Props {
  product: Product;
  quantity: number;
  onChange: (by: number) => void;
}

const round = "h-11 w-11 rounded-full bg-sun text-2xl leading-none hover:bg-ink hover:text-white";

export const ProductCard = ({ product: { name, price, image }, quantity, onChange }: Props) => (
  <li className="flex flex-col items-center text-center">
    <div className="flex aspect-square w-full items-center justify-center rounded-[2.5rem] bg-sea">
      <img src={image} alt="" loading="lazy" className="h-32 w-auto object-contain sm:h-36" />
    </div>
    <h3 className="mt-3 text-lg font-medium leading-tight">{name}</h3>
    <p className="mb-3 text-ink-soft">{taka(price)}</p>
    {quantity === 0 ? (
      <button
        type="button"
        onClick={() => onChange(1)}
        aria-label={`Add ${name}`}
        className="mt-auto h-11 rounded-full bg-sun px-7 font-medium hover:bg-ink hover:text-white"
      >
        Add
      </button>
    ) : (
      <div className="mt-auto flex items-center gap-3">
        <button type="button" onClick={() => onChange(-1)} aria-label={`One less ${name}`} className={round}>
          −
        </button>
        <span className="min-w-6 text-lg font-medium tabular-nums" aria-live="polite">
          {quantity}
        </span>
        <button type="button" onClick={() => onChange(1)} aria-label={`One more ${name}`} className={round}>
          +
        </button>
      </div>
    )}
  </li>
);
