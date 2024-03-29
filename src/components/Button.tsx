import { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {};

export const Button = ({ children, ...props }: ButtonProps) => {
  return (
    <button
      className="min-w-[48px] min-h-[44px] px-[12px] py-[10px] flex items-center gap-[4px] bg-cf-dark text-cf-light rounded-md"
      {...props}
    >
      {children}
    </button>
  );
};
