"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";

import { IoMdCloseCircle } from "react-icons/io";
// import Button from "@/components/ui/Button";

export default function Modal({
  heading,
  children,
  isOpen,
  onClose,
  maxWidth = "max-w-2xl",
  position = "center",
}: {
  heading?: string;
  children?: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  maxWidth?: string;
  position?: string;
}) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
    }
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (typeof window === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="modal-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`fixed inset-0 z-50 flex items-${position} justify-center bg-black/50`}
        >
          <motion.div
            key="modal-content"
            onClick={(e: React.MouseEvent<HTMLDivElement>) =>
              e.stopPropagation()
            }
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`m-4 sm:m-8 w-full ${maxWidth} bg-background rounded-md shadow-sm p-4 flex flex-col items-start gap-4`}
          >
            <div className="w-full flex items-start justify-between gap-3">
              <h6 className="w-full text-base font-semibold">{heading}</h6>
              <IoMdCloseCircle
                size={20}
                onClick={onClose}
                className="shrink-0 text-muted hover:text-primary cursor-pointer transition-colors duration-300"
              />
            </div>
            <div className="w-full max-h-[75vh] flex flex-col gap-3 overflow-y-auto scrollbar-hidden">
              {children}
            </div>
            {/* <div className="w-full flex items-center justify-end">
              <div className="flex items-center justify-end gap-2">
                <Button label="cancel" />
                <Button label="submit" />
              </div>
            </div> */}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
