import {
  useImperativeHandle,
  useState,
  type HTMLAttributes,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

export type ModalHandle = {
  open: () => void;
  close: () => void;
};

interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  ref: RefObject<ModalHandle | null>;
}

const Modal = ({ children, className, ref, ...rest }: ModalProps) => {
  const [opened, setOpened] = useState<boolean>(false);
  useImperativeHandle(ref, () => ({
    open: () => setOpened(true),
    close: () => setOpened(false),
  }));

  if (!opened) return null;
  return createPortal(
    <div
      className="fixed inset-0 bg-black/10 flex items-center justify-center"
      onMouseUp={() => setOpened(false)}
    >
      <div
        className={`${className}`}
        onMouseUp={(e) => e.stopPropagation()}
        {...rest}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
