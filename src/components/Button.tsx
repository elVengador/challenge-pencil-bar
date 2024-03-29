import { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  isSelected?: boolean;
  className?: string;
};

export const Button = ({
  children,
  isSelected = false,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={twMerge(
        `min-w-[48px] min-h-[44px] px-[10px] py-[12px] flex items-center justify-center gap-[4px] bg-cf-dark text-cf-light rounded-md whitespace-nowrap hover:border hover:border-[#525252] hover:px-[9px] hover:py-[11px] active:bg-cf-gray-500 ${
          isSelected ? "bg-cf-gray-500" : ""
        }`,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
