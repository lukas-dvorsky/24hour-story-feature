import { useCallback, useState, type HTMLAttributes } from "react";
import StoriesAddButton from "./StoriesAddButton";

const LOCAL_STORAGE_STORIES_KEY = "stories";

function StoriesPanel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const [stories, setStories] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem(LOCAL_STORAGE_STORIES_KEY) || "[]");
  });

  const addStory = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files) return;

      const toBase64 = (file: File) =>
        new Promise<string>((resolve, reject) => {
          if (!file.type.startsWith("image/")) {
            console.error(`Invalid file type: ${file.name}`);
            return;
          }
          const reader = new FileReader();

          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;

          reader.readAsDataURL(file);
        });

      const images = await Promise.all(
        Array.from(files).map((file) => toBase64(file)),
      );

      const current = JSON.parse(
        localStorage.getItem(LOCAL_STORAGE_STORIES_KEY) || "[]",
      );

      const updated = [...current, ...images];

      localStorage.setItem(LOCAL_STORAGE_STORIES_KEY, JSON.stringify(updated));

      setStories((prev) => [...prev, ...images]);
    },
    [],
  );
  return (
    <div className={`flex gap-4 items-center ${className}`} {...props}>
      <StoriesAddButton action={addStory} />
      {stories.length === 0 && (
        <span className="text-gray-500">No stories available.</span>
      )}
      {stories.map((story, index) => (
        <img src={story} key={index} />
      ))}
    </div>
  );
}

export default StoriesPanel;
