import { X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';

export interface LightboxPhoto {
  src: string;
  caption: string;
}

export interface PhotoLightboxProps {
  photo: LightboxPhoto | null;
  onClose: () => void;
}

// the native <dialog> moves focus in, closes on Escape and returns focus to the photo that opened it
export default function PhotoLightbox({ photo, onClose }: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (photo && !dialog.open) dialog.showModal();
    if (!photo && dialog.open) dialog.close();
  }, [photo]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      aria-label={photo ? photo.caption : 'Photo'}
      className="m-auto max-h-none max-w-none bg-transparent p-4 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {photo && (
        <motion.figure
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative m-0 flex flex-col gap-3"
        >
          <img
            src={photo.src}
            alt={photo.caption}
            className="mono-img block max-h-[78dvh] w-auto max-w-[min(90vw,1120px)] rounded-sm object-contain"
          />
          <figcaption className="text-center text-sm text-white/80">{photo.caption}</figcaption>
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close photo"
            className="absolute top-3 right-3 grid size-9 place-items-center rounded-sm bg-black/60 text-white transition-colors hover:bg-black/80"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </motion.figure>
      )}
    </dialog>
  );
}
