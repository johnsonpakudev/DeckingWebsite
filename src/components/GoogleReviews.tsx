"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  getReviewInitial,
  googleReviews,
  type GoogleReview,
} from "@/lib/reviews";

const SCROLL_SPEED = 28;
const READ_MORE_LENGTH = 180;

export function GoogleReviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const didDragRef = useRef(false);

  const [selectedReview, setSelectedReview] = useState<GoogleReview | null>(
    null,
  );

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const loopWidth = track.scrollWidth / 2;
    if (loopWidth <= 0) return;
    let next = offsetRef.current % loopWidth;
    if (next < 0) next += loopWidth;
    offsetRef.current = next;
    track.style.transform = `translate3d(-${next}px, 0, 0)`;
  }, []);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    const card = track?.querySelector("[data-review-card]");
    if (!track || !(card instanceof HTMLElement)) return 336;
    const gap = Number.parseFloat(getComputedStyle(track).gap) || 16;
    return card.offsetWidth + gap;
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();

    function tick(now: number) {
      const delta = now - last;
      last = now;
      const hidden = document.visibilityState === "hidden";
      if (!media.matches && !pausedRef.current && !draggingRef.current && !hidden) {
        offsetRef.current += (SCROLL_SPEED * delta) / 1000;
        applyTransform();
      }
      frame = window.requestAnimationFrame(tick);
    }

    frame = window.requestAnimationFrame(tick);
    applyTransform();

    return () => window.cancelAnimationFrame(frame);
  }, [applyTransform]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedReview) {
      pausedRef.current = true;
      if (!dialog.open) dialog.showModal();
      return;
    }

    if (dialog.open) dialog.close();
  }, [selectedReview]);

  function setPaused(paused: boolean) {
    if (selectedReview) {
      pausedRef.current = true;
      return;
    }
    pausedRef.current = paused;
  }

  function step(direction: 1 | -1) {
    offsetRef.current += direction * getStep();
    applyTransform();
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    draggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = event.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const delta = event.clientX - dragStartXRef.current;
    if (Math.abs(delta) > 6) didDragRef.current = true;
    offsetRef.current = dragStartOffsetRef.current - delta;
    applyTransform();
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function openReview(review: GoogleReview) {
    if (didDragRef.current) return;
    setSelectedReview(review);
  }

  const loopedReviews = [...googleReviews, ...googleReviews];

  return (
    <section
      aria-label="Google reviews"
      className="overflow-x-hidden bg-background py-12 sm:py-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && event.currentTarget.contains(next)) return;
        setPaused(false);
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-10">
        <div className="flex w-full shrink-0 flex-col items-center text-center lg:w-52">
          <h2 className="sr-only">Google reviews</h2>
          <p className="text-[22px] font-bold uppercase tracking-wide text-[#222]">
            Excellent
          </p>
          <Stars size={28} className="mt-2" />
          <p className="mt-3 text-sm text-[#555]">
            Based on <span className="font-semibold">{googleReviews.length} reviews</span>
          </p>
          <GoogleWordmark className="mt-5 h-8 w-auto" />
        </div>

        <div className="relative min-w-0 w-full flex-1">
          <div
            className="cursor-grab overflow-hidden py-2 touch-pan-y select-none active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div
              ref={trackRef}
              className="flex w-max gap-4 will-change-transform"
              style={{ transform: "translate3d(0, 0, 0)" }}
            >
              {loopedReviews.map((review, index) => {
                const isClone = index >= googleReviews.length;
                return (
                  <ReviewCard
                    key={`${review.id}-${index}`}
                    review={review}
                    isClone={isClone}
                    onReadMore={() => openReview(review)}
                  />
                );
              })}
            </div>
          </div>

          <NavButton
            direction="prev"
            onClick={() => step(-1)}
            className="absolute top-1/2 left-2 z-10 -translate-y-1/2"
          />
          <NavButton
            direction="next"
            onClick={() => step(1)}
            className="absolute top-1/2 right-2 z-10 -translate-y-1/2"
          />
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="google-review-dialog w-[min(36rem,calc(100vw-2rem))] rounded-xl border-0 bg-white p-0 shadow-xl"
        onClose={() => {
          setSelectedReview(null);
          pausedRef.current = false;
        }}
      >
        {selectedReview ? (
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar review={selectedReview} />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#222]">
                    {selectedReview.name}
                  </p>
                  <p className="text-sm text-[#777]">{selectedReview.date}</p>
                </div>
              </div>
              <button
                type="button"
                className="rounded-full p-1 text-[#777] hover:bg-black/5 hover:text-[#222]"
                aria-label="Close review"
                onClick={() => setSelectedReview(null)}
              >
                <CloseIcon />
              </button>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Stars size={18} />
              <VerifiedBadge />
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#333]">
              {selectedReview.text}
            </p>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

interface ReviewCardProps {
  review: GoogleReview;
  isClone: boolean;
  onReadMore: () => void;
}

function ReviewCard({ review, isClone, onReadMore }: ReviewCardProps) {
  const isLong = review.text.length > READ_MORE_LENGTH;

  return (
    <article
      data-review-card
      aria-hidden={isClone || undefined}
      inert={isClone}
      className="flex h-[248px] w-[min(320px,calc(100vw-6rem))] shrink-0 flex-col rounded-lg bg-[#f6f6f6] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar review={review} />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold text-[#222]">
              {review.name}
            </p>
            <p className="text-[13px] text-[#777]">{review.date}</p>
          </div>
        </div>
        <GoogleG className="mt-0.5 h-5 w-5 shrink-0" />
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <Stars size={16} />
        <VerifiedBadge />
      </div>

      <p className="mt-3 line-clamp-4 flex-1 text-[13px] leading-5 text-[#444]">
        {review.text}
      </p>

      {isLong ? (
        <button
          type="button"
          className="mt-2 self-start text-[13px] text-[#888] hover:text-[#555] hover:underline"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={onReadMore}
        >
          Read more
        </button>
      ) : null}
    </article>
  );
}

function Avatar({ review }: { review: GoogleReview }) {
  return (
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
      style={{ backgroundColor: review.avatarColor }}
      aria-hidden
    >
      {getReviewInitial(review.name)}
    </span>
  );
}

function Stars({ size, className = "" }: { size: number; className?: string }) {
  return (
    <div
      className={`flex items-center gap-0.5 ${className}`}
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} size={size} />
      ))}
    </div>
  );
}

function NavButton({
  direction,
  onClick,
  className = "",
}: {
  direction: "prev" | "next";
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous reviews" : "Next reviews"}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-[#ddd] bg-white text-[#666] shadow-sm hover:bg-[#fafafa] hover:text-[#222] ${className}`}
      onClick={onClick}
    >
      {direction === "prev" ? <ChevronLeft /> : <ChevronRight />}
    </button>
  );
}

function StarIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden
      className="shrink-0"
    >
      <path
        fill="#fbbc04"
        d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
      />
    </svg>
  );
}

function VerifiedBadge() {
  return (
    <span
      className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#4285f4]"
      title="Google verified review"
      aria-label="Google verified review"
    >
      <svg width="8" height="8" viewBox="0 0 12 12" aria-hidden>
        <path
          fill="#fff"
          d="M10.2 2.7 4.6 8.3 1.8 5.5l-.8.8 3.6 3.6 6.4-6.4z"
        />
      </svg>
    </span>
  );
}

function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.86c2.26-2.08 3.57-5.17 3.57-8.86Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.21 7.21 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

function GoogleWordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 272 92" className={className} aria-label="Google">
      <path
        fill="#EA4335"
        d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
      />
      <path
        fill="#FBBC05"
        d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
      />
      <path
        fill="#4285F4"
        d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.33 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"
      />
      <path fill="#34A853" d="M225 3.34v65h-9.5V3.34h9.5z" />
      <path
        fill="#EA4335"
        d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-10.75 4.37-11.59 12.93z"
      />
      <path
        fill="#4285F4"
        d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65H35.29z"
      />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
      />
    </svg>
  );
}
