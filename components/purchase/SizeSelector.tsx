"use client";

type SizeSelectorProps = {
  sizes: readonly string[];
  selectedSize: string;
  onChange: (size: string) => void;
};

export function SizeSelector({ sizes, selectedSize, onChange }: SizeSelectorProps) {
  return (
    <div className="purchase-size-block">
      <p className="purchase-label">SIZE</p>
      <div className="purchase-size-grid" role="radiogroup" aria-label="Select size">
        {sizes.map((size) => {
          const isActive = size === selectedSize;

          return (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`purchase-size-option${isActive ? " is-active" : ""}`}
              onClick={() => onChange(size)}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
