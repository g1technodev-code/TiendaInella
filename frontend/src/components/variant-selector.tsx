export interface VariantOption {
  id: string;
  label: string;
  disabled: boolean;
}

interface VariantSelectorProps {
  options: VariantOption[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function VariantSelector({ options, selectedId, onSelect }: VariantSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          disabled={option.disabled}
          onClick={() => onSelect(option.id)}
          className={`rounded-lg border px-3 py-2 text-sm transition ${
            option.id === selectedId
              ? "border-brand-600 bg-brand-50 text-brand-700"
              : "border-neutral-300 text-neutral-700 hover:border-brand-400"
          } ${option.disabled ? "cursor-not-allowed opacity-40 hover:border-neutral-300" : ""}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
