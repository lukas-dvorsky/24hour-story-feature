import { useCallback, useState, type HTMLAttributes } from "react";
import StoriesAddButton from "./StoriesAddButton";

const LOCAL_STORAGE_STORIES_KEY = "stories";
const EXPIRATION_TIME = 1000 * 60 * 2; //1000 * 60 * 60 * 24 * 3;

type Story = {
  data: string;
  expiresAt: number;
};

function StoriesPanel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const [stories, setStories] = useState<Story[]>(() => {
    const stored: Story[] = JSON.parse(
      localStorage.getItem(LOCAL_STORAGE_STORIES_KEY) || "[]",
    );
    const filtered = stored.filter((story) => story.expiresAt > Date.now());

    localStorage.setItem(LOCAL_STORAGE_STORIES_KEY, JSON.stringify(filtered));
    return filtered;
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

      const newStories: Story[] = images.map((img) => ({
        data: img,
        expiresAt: Date.now() + EXPIRATION_TIME,
      }));

      const current = JSON.parse(
        localStorage.getItem(LOCAL_STORAGE_STORIES_KEY) || "[]",
      );

      const updated = [...current, ...newStories];

      localStorage.setItem(LOCAL_STORAGE_STORIES_KEY, JSON.stringify(updated));

      setStories((prev) => [...prev, ...updated]);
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
        <img src={story.data} key={index} />
      ))}
    </div>
  );
}

export default StoriesPanel;
