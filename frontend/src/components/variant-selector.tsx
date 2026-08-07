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
          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
            option.id === selectedId
              ? "border-neutral-400 bg-[#202020] text-white"
              : "border-[#333333] bg-[#181818] text-neutral-300 hover:border-neutral-500 hover:text-white"
          } ${option.disabled ? "cursor-not-allowed opacity-30 line-through border-[#202020] hover:border-[#202020]" : ""}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
