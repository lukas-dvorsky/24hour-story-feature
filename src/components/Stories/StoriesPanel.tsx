import { useEffect, useRef, useState } from "react";
import StoriesModal from "./StoriesModal";
import StoryBubble from "./StoryBubble";
import StoriesAddButton from "./StoriesAddButton";
import type { ModalHandle } from "../UI/Modal";
import type { Story } from "./useStories";
import useStories from "./useStories";

function StoriesPanel({ className, ...props }: any) {
  const { stories, addStories, setSeen } = useStories();
  const modalRef = useRef<ModalHandle>(null);

  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const handleBubbleClick = (story: Story) => {
    if (!story.seen) setSeen(story);

    const index = stories.findIndex((s) => s.id === story.id);
    setActiveStoryIndex(index);

    setIsOpen(true);
    modalRef.current?.open();
  };

  const nextStory = (story: Story) => {
    if (!story.seen) setSeen(story);
    setActiveStoryIndex((prev) => prev + 1);
  };

  const prevStory = (story: Story) => {
    if (!story.seen) setSeen(story);
    setActiveStoryIndex((prev) => Math.max(0, prev - 1));
  };

  useEffect(() => {
    if (!isOpen) return;

    const lastIndex = stories.length - 1;

    const timer = setTimeout(() => {
      setActiveStoryIndex((prev) => {
        if (prev >= lastIndex) {
          setIsOpen(false);
          modalRef.current?.close();
          return prev;
        }
        return prev + 1;
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [activeStoryIndex, stories.length, isOpen]);

  return (
    <>
      <div className={`flex gap-4 items-center ${className}`} {...props}>
        <StoriesAddButton action={addStories} />

        {stories.map((story) => (
          <StoryBubble
            key={story.id}
            story={story}
            onClick={() => handleBubbleClick(story)}
          />
        ))}
      </div>

      <StoriesModal
        ref={modalRef}
        stories={stories}
        activeIndex={activeStoryIndex}
        onNext={nextStory}
        onPrev={prevStory}
      />
    </>
  );
}

export default StoriesPanel;
