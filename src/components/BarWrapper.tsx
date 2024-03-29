import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type BarWrapperProps = { children: ReactNode; className?: string };
export const BarWrapper = ({ children, className }: BarWrapperProps) => {
  return (
    <div
      className={twMerge(
        "w-full p-[8px] rounded-lg bg-cf-gray-800 flex items-center gap-[8px]",
        className
      )}
    >
      {children}
    </div>
  );
};
