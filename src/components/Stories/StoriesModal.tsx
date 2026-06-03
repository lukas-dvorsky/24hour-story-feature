import type { RefObject } from "react";
import Modal, { type ModalHandle } from "../UI/Modal";
import type { Story } from "./useStories";

interface Props {
  ref: RefObject<ModalHandle | null>;
  stories: Story[];
  activeIndex: number;
  onNext: (story: Story) => void;
  onPrev: (story: Story) => void;
}

function StoriesModal({ ref, stories, activeIndex, onNext, onPrev }: Props) {
  if (!stories.length) return null;

  const activeStory = stories[activeIndex];
  if (!activeStory) return null;

  return (
    <Modal ref={ref}>
      <div className="w-screen md:w-4/5 h-screen md:h-4/5 flex flex-col items-center justify-center bg-gray-600 md:bg-transparent m-auto relative">
        <div className="absolute top-1 left-1 right-1 flex gap-1">
          {stories.map((story, index) => (
            <div
              key={story.id}
              className={`h-1 flex-1 ${
                index <= activeIndex ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => ref.current?.close()}
          className="absolute top-4 right-3 text-white z-30"
        >
          X
        </button>

        <img
          src={activeStory.data}
          className="w-full m-auto object-cover"
          draggable={false}
        />

        <div
          className="absolute left-0 top-0 bottom-0 w-1/2"
          onClick={() => onPrev(activeStory)}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-1/2"
          onClick={() => onNext(activeStory)}
        />
      </div>
    </Modal>
  );
}

export default StoriesModal;
