import { useEffect, useRef, useState } from 'react';
import type { Gallery, Screen } from '../content';
import { Stagger, staggerIndex } from './motion';

// Phone screens ship at 360 and 720px wide, 9:16. Wide ones ship at 720px and
// at full size, which is up to 1440px and differs per screenshot.
function sources(dir: string, screen: Screen) {
  const base = `/images/${dir}/${screen.src}`;
  if (!screen.full) {
    return {
      small: `${base}-360.webp`, large: `${base}-720.webp`,
      srcSet: `${base}-360.webp 360w, ${base}-720.webp 720w`,
      width: 720, height: 1280,
    };
  }
  const [width, height] = screen.full;
  return {
    small: `${base}-720.webp`, large: `${base}-full.webp`,
    srcSet: `${base}-720.webp 720w, ${base}-full.webp ${width}w`,
    width, height,
  };
}

export function ScreenshotGallery({ gallery, title }: { gallery: Gallery; title: string }) {
  const { dir, screens, note } = gallery;
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const modal = dialog.current;
    if (!modal || !open) return;
    const previousOverflow = document.body.style.overflow;
    modal.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      modal.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus();
    };
  }, [open]);

  if (!screens.length) return null;
  const screen = screens[selected];
  const large = sources(dir, screen);
  const wide = Boolean(screens[0].full);
  // An odd number of wide screens leads with one across the full row.
  const lead = wide && screens.length % 2 === 1;

  function close() {
    setOpen(false);
  }

  return (
    <>
      <p className="gallery-hint">
        Select a screen to enlarge it.{note && ` ${note}`}
      </p>
      <Stagger className={wide ? 'shots' : 'screens'} aria-label={`${title} screenshots`}>
        {screens.map((s, i) => {
          const img = sources(dir, s);
          const isLead = lead && i === 0;
          return (
            <li key={s.src} className={`${wide ? 'shot' : 'screen'}${isLead ? ' shot-lead' : ''}`} style={staggerIndex(i)}>
              <button type="button" className="screen-zoom" aria-label={`Enlarge screenshot ${i + 1}: ${s.alt}`} aria-haspopup="dialog"
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setSelected(i);
                  setOpen(true);
                }}>
                <img src={img.small} srcSet={img.srcSet}
                  sizes={wide
                    ? (isLead ? '(min-width: 768px) 90vw, 84vw' : '(min-width: 768px) 45vw, 84vw')
                    : '(min-width: 1024px) 200px, 46vw'}
                  width={img.width} height={img.height}
                  alt={s.alt} loading="lazy" decoding="async" />
                <span className="screen-zoom-label" aria-hidden="true">{s.caption ? `${s.caption} ↗` : 'Enlarge ↗'}</span>
              </button>
            </li>
          );
        })}
      </Stagger>
      <dialog ref={dialog} className={`image-dialog${wide ? ' image-dialog-wide' : ''}`} aria-label={`${title} screenshot viewer`}
        onCancel={(event) => { event.preventDefault(); close(); }}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') { event.preventDefault(); setSelected((i) => (i + 1) % screens.length); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); setSelected((i) => (i - 1 + screens.length) % screens.length); }
        }}>
        {open && <div className="image-dialog-content">
          <div className="image-dialog-toolbar">
            <span className="mono" aria-live="polite">Screen {selected + 1} of {screens.length}</span>
            <button type="button" className="gallery-control" onClick={close}>Close <span aria-hidden="true">×</span></button>
          </div>
          <figure>
            <img src={large.large} width={large.width} height={large.height} alt={screen.alt} />
            <figcaption>{screen.alt}</figcaption>
          </figure>
          {screens.length > 1 && <div className="image-dialog-nav">
            <button type="button" className="gallery-control" onClick={() => setSelected((i) => (i - 1 + screens.length) % screens.length)}>← Previous</button>
            <button type="button" className="gallery-control" onClick={() => setSelected((i) => (i + 1) % screens.length)}>Next →</button>
          </div>}
        </div>}
      </dialog>
    </>
  );
}
