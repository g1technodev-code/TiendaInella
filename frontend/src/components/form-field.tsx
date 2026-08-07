import { InputHTMLAttributes } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FormField({ label, id, className, ...inputProps }: FormFieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-700">
      <span>{label}</span>
      <input
        id={id}
        {...inputProps}
        className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm font-medium text-neutral-900 outline-none transition-all focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
      />
    </label>
  );
}
