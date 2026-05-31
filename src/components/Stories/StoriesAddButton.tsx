import { useId } from "react";

function StoriesAddButton({
  action,
}: {
  action: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const id = useId();

  return (
    <>
      <input
        type="file"
        id={id}
        hidden
        onChange={action}
        multiple
        accept="image/*"
      />
      <label htmlFor={id}>
        <div
          className={
            "rounded-full flex justify-center items-center w-16 h-16 shadow-2xs border-2 shadow-gray-300 border-gray-400 text-gray-400 hover:text-gray-300  text-2xl hover:scale-102 active:scale-95 hover:border-gray-300 hover:cursor-pointer "
          }
        >
          +
        </div>
      </label>
    </>
  );
}

export default StoriesAddButton;
