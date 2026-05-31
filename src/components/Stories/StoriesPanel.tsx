import { type HTMLAttributes } from "react";
import StoriesAddButton from "./StoriesAddButton";
import useStories from "./useStories";

function StoriesPanel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const { stories, addStory } = useStories();

  return (
    <div className={`flex gap-4 items-center ${className}`} {...props}>
      <StoriesAddButton action={addStory} />
      {stories.length === 0 && (
        <span className="text-gray-500">No stories available.</span>
      )}
      {stories.map((story, index) => (
        <img src={story.data} key={index} />
      ))}
    </div>
  );
}

export default StoriesPanel;
