import { navigateToURl } from "../utils.ts/window.utils";
import { BarWrapper } from "./BarWrapper";
import { Button } from "./Button";
import { TagIcon } from "./icons/TagIcon";

type Tag = { label: string; link: string };
const tags: Tag[] = [
  { label: "webdev", link: "https://dev.to/t/webdev" },
  { label: "javascript", link: "https://dev.to/t/javascript" },
  { label: "beginners", link: "https://dev.to/t/beginners" },
  { label: "programming", link: "https://dev.to/t/programming" },
  { label: "tutorial", link: "https://dev.to/t/tutorial" },
  { label: "react", link: "https://dev.to/t/react" },
  { label: "python", link: "https://dev.to/t/python" },
  { label: "ai", link: "https://dev.to/t/ai" },
];
export const PopularTagsMenu = () => {
  return (
    <BarWrapper className="w-full flex-wrap">
      {tags.map((cur, idx) => (
        <Button key={idx} onClick={() => navigateToURl(cur.link)}>
          <TagIcon /> {cur.label}
        </Button>
      ))}
    </BarWrapper>
  );
};
