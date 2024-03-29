import { navigateToURl } from "../utils.ts/window.utils";
import { BarWrapper } from "./BarWrapper";
import { Button } from "./Button";
import { LatestIcon } from "./icons/LatestIcon";
import { RelevantIcon } from "./icons/RelevantIcon";
import { TopIcon } from "./icons/TopIcon";

const TOP_OPTIONS: { label: string; link: string }[] = [
  { label: "Week", link: "https://dev.to/top/week" },
  { label: "Month", link: "https://dev.to/top/month" },
  { label: "Year", link: "https://dev.to/top/year" },
  { label: "Infinity", link: "https://dev.to/top/infinity" },
];

export const BrowserMenu = () => {
  return (
    <BarWrapper className="w-full flex-col">
      <Button
        onClick={() => navigateToURl("https://dev.to/")}
        className="w-full"
      >
        <RelevantIcon /> Relevant
      </Button>
      <Button
        onClick={() => navigateToURl("https://dev.to/latest")}
        className="w-full"
      >
        <LatestIcon /> Latest
      </Button>

      <h2 className="w-full px-[10px] py-[12px] flex items-center justify-center gap-[4px] text-cf-light whitespace-nowrap">
        <TopIcon /> Top
      </h2>
      <div className="w-full grid grid-cols-4 gap-[8px]">
        {TOP_OPTIONS.map((cur, idx) => (
          <Button
            key={idx}
            onClick={() => navigateToURl(cur.link)}
            className="w-full"
          >
            {cur.label}
          </Button>
        ))}
      </div>
    </BarWrapper>
  );
};
