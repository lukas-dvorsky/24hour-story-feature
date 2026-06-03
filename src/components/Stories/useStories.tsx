const LOCAL_STORAGE_STORIES_KEY = "stories";
const EXPIRATION_TIME = 1000 * 60 * 60 * 24 * 3;
const STORIES_REFRESH_INTERVAL = 1000 * 60;

export type Story = {
  id: string;
  data: string;
  expiresAt: number;
  seen: boolean;
};

import { useCallback, useEffect, useState } from "react";

function useStories() {
  const [stories, setStories] = useState<Story[]>(() => {
    const stored: Story[] = JSON.parse(
      localStorage.getItem(LOCAL_STORAGE_STORIES_KEY) || "[]",
    );
    const filtered = stored.filter((story) => story.expiresAt > Date.now());

    localStorage.setItem(LOCAL_STORAGE_STORIES_KEY, JSON.stringify(filtered));
    return filtered;
  });

  /**
   * Checking for updated/expired stories, updating state, no need to refresh
   */
  useEffect(() => {
    const refresh = setInterval(() => {
      const stored: Story[] = JSON.parse(
        localStorage.getItem(LOCAL_STORAGE_STORIES_KEY) || "[]",
      );
      const filtered = stored.filter((story) => story.expiresAt > Date.now());

      _setStoriesStateAndStorage(filtered);
    }, STORIES_REFRESH_INTERVAL);

    return () => clearInterval(refresh);
  }, []);

  const _getStoriesFromStorage = (): Story[] => {
    return JSON.parse(localStorage.getItem(LOCAL_STORAGE_STORIES_KEY) || "[]");
  };

  const _setStoriesStateAndStorage = (stories: Story[]) => {
    localStorage.setItem(LOCAL_STORAGE_STORIES_KEY, JSON.stringify(stories));
    setStories(stories);
  };

  const addStories = useCallback(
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
        id: crypto.randomUUID(),
        data: img,
        expiresAt: Date.now() + EXPIRATION_TIME,
        seen: false,
      }));

      const current = _getStoriesFromStorage();

      const updated = [...current, ...newStories];

      _setStoriesStateAndStorage(updated);
    },
    [],
  );

  const removeStory = useCallback((story: Story) => {
    const stored = _getStoriesFromStorage();
    if (stored.length === 0) return;

    const filtered = stored.filter(
      (storedStory) => storedStory.id !== story.id,
    );

    localStorage.setItem(LOCAL_STORAGE_STORIES_KEY, JSON.stringify(filtered));
    setStories((prev) => [...prev, ...filtered]);
  }, []);

  const setSeen = useCallback((story: Story, seen: boolean = true) => {
    const stored = _getStoriesFromStorage();

    const updated = stored.map((s) => (s.id === story.id ? { ...s, seen } : s));

    _setStoriesStateAndStorage(updated);
  }, []);

  return { stories, addStories, removeStory, setSeen };
}

export default useStories;
