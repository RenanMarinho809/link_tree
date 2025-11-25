import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export default function Input(props: InputProps) {
  return (
    <input
      type="text"
      {...props}
      className="border-0 h-9 rounded-md outline-none bg-amber-100 px-2 mb-3"
    />
  );
}
