import type { HTMLAttributes } from "react";
import type { Story } from "./useStories";

interface StoryBubbleProps extends Pick<
  HTMLAttributes<HTMLButtonElement>,
  "onClick"
> {
  story: Story;
}

function StoryBubble({ story, onClick }: StoryBubbleProps) {
  const borderClassNames = story.seen
    ? "border-gray-400"
    : "border-emerald-400";

  return (
    <button onClick={onClick}>
      <img
        src={story.data}
        className={`border-2 ${borderClassNames} w-16 h-16 rounded-full object-cover`}
      />
    </button>
  );
}

export default StoryBubble;
