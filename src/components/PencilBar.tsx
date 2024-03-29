import { BarWrapper } from "./BarWrapper";
import { Button } from "./Button";
import { SortIcon } from "./icons/SortIcon";
import { TagIcon } from "./icons/TagIcon";
import { LoginIcon } from "./icons/LoginIcon";
import { UpIcon } from "./icons/UpIcon";
import { useState } from "react";
import { BrowserMenu } from "./BrowserMenu";
import { PopularTagsMenu } from "./PopularTagsMenu";
import { useTopScrollPosition } from "../hooks/useTopScrollPosition";
import { navigateToURl } from "../utils.ts/window.utils";
import { twMerge } from "tailwind-merge";
import { useWindowDimensions } from "../hooks/useWindowDimentions";

type PencilBarOptions = "BROWSER_BY" | "POPULAR_TAGS" | "NONE";

type PencilBarProps = { className?: string };
export const PencilBar = ({ className }: PencilBarProps) => {
  const [selectedOption, setSelectedOption] =
    useState<PencilBarOptions>("NONE");
  const scrollTopPosition = useTopScrollPosition();
  const { height } = useWindowDimensions();

  const onScrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  return (
    <div
      className={twMerge(
        "max-w-[335px] md:max-w-[492px] flex flex-col gap-[8px] items-center md:items-start",
        className
      )}
    >
      {selectedOption !== "NONE" && (
        <div className={"w-full md:max-w-[407px] self-start"}>
          {selectedOption === "BROWSER_BY" && <BrowserMenu />}
          {selectedOption === "POPULAR_TAGS" && <PopularTagsMenu />}
        </div>
      )}

      <div className="flex justify-center gap-[8px]">
        <BarWrapper>
          <Button
            isSelected={selectedOption === "BROWSER_BY"}
            onClick={() => setSelectedOption("BROWSER_BY")}
          >
            <SortIcon />
            <span className="hidden md:inline">Browse by</span>
          </Button>
          <Button
            isSelected={selectedOption === "POPULAR_TAGS"}
            onClick={() => setSelectedOption("POPULAR_TAGS")}
          >
            <TagIcon />
            <span className="hidden md:inline">Popular Tags</span>
          </Button>
          <Button
            onClick={() => navigateToURl("https://dev.to/enter?state=new-user")}
          >
            <LoginIcon />
            <span className="hidden md:inline">Sign Up</span>
          </Button>
        </BarWrapper>

        {scrollTopPosition > height && (
          <BarWrapper>
            <Button onClick={onScrollToTop}>
              <UpIcon />
            </Button>
          </BarWrapper>
        )}
      </div>
    </div>
  );
};
