import { useEffect, useRef } from "react";

function GalleryLightbox({ photo, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (photo && !dialog.open) {
      dialog.showModal();
    } else if (!photo && dialog.open) {
      dialog.close();
    }
  }, [photo]);

  return (
    <dialog
      ref={dialogRef}
      className="wl-lightbox"
      aria-labelledby="wl-lightbox-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {photo && (
        <div className="wl-lightbox-content">
          <div className="wl-lightbox-bar">
            <div>
              <span className="wl-lightbox-phase">{photo.phase}</span>
              <h2 id="wl-lightbox-title" className="wl-lightbox-title">
                {photo.title}
              </h2>
            </div>
            <button type="button" className="wl-lightbox-close" onClick={onClose}>
              Tutup
            </button>
          </div>
          <img
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            className="wl-lightbox-img"
          />
          <p className="wl-lightbox-caption">{photo.caption}</p>
        </div>
      )}
    </dialog>
  );
}

export default GalleryLightbox;
