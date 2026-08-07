import { InputHTMLAttributes } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FormField({ label, id, className, ...inputProps }: FormFieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-300">
      <span>{label}</span>
      <input
        id={id}
        {...inputProps}
        className="rounded-lg border border-[#333333] bg-[#181818] px-3.5 py-2.5 text-sm font-medium text-white placeholder:text-neutral-500 outline-none transition-all focus:border-neutral-400"
      />
    </label>
  );
}
