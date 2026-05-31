import { type HTMLAttributes } from "react";
import StoriesAddButton from "./StoriesAddButton";
import useStories from "./useStories";
import StoryBubble from "./StoryBubble";

function StoriesPanel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { stories, addStories, setSeen } = useStories();

  return (
    <div className={`flex gap-4 items-center ${className}`} {...props}>
      <StoriesAddButton action={addStories} />
      {stories.length === 0 && (
        <span className="text-gray-500">No stories available.</span>
      )}
      {stories.map((story, index) => (
        <StoryBubble
          story={story}
          onClick={() => (!story.seen ? setSeen(story) : null)}
          key={index}
        />
      ))}
    </div>
  );
}

export default StoriesPanel;
