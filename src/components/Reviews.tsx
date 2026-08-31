"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { getReviewInitial, reviews, type Review } from "@/lib/reviews";

const SCROLL_SPEED = 28;
const READ_MORE_LENGTH = 180;

export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const didDragRef = useRef(false);

  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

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

  function openReview(review: Review) {
    if (didDragRef.current) return;
    setSelectedReview(review);
  }

  const loopedReviews = [...reviews, ...reviews];

  return (
    <section
      aria-labelledby="reviews-heading"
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
          <p className="font-label text-xs font-medium uppercase tracking-[0.15em] text-timber">
            Client feedback
          </p>
          <h2 id="reviews-heading" className="mt-2 text-4xl text-foreground">
            What they say
          </h2>
          <Stars size={22} className="mt-3" />
          <p className="mt-3 text-sm text-muted">
            From homeowners and builders we have worked with
          </p>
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
                const isClone = index >= reviews.length;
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
        className="review-dialog w-[min(36rem,calc(100vw-2rem))] rounded border border-border bg-card p-0 shadow-xl"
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
                  <p className="truncate font-semibold text-foreground">
                    {selectedReview.name}
                  </p>
                  <p className="text-sm text-muted">{selectedReview.date}</p>
                </div>
              </div>
              <button
                type="button"
                className="rounded p-1 text-muted hover:bg-surface/5 hover:text-foreground"
                aria-label="Close review"
                onClick={() => setSelectedReview(null)}
              >
                <CloseIcon />
              </button>
            </div>
            <div className="mt-3">
              <Stars size={18} />
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
              {selectedReview.text}
            </p>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

interface ReviewCardProps {
  review: Review;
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
      className="flex h-[248px] w-[min(320px,calc(100vw-6rem))] shrink-0 flex-col rounded border border-border bg-card p-4"
    >
      <div className="flex min-w-0 items-center gap-3">
        <Avatar review={review} />
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-foreground">
            {review.name}
          </p>
          <p className="text-[13px] text-muted">{review.date}</p>
        </div>
      </div>

      <div className="mt-3">
        <Stars size={16} />
      </div>

      <p className="mt-3 line-clamp-4 flex-1 text-[13px] leading-5 text-muted">
        {review.text}
      </p>

      {isLong ? (
        <button
          type="button"
          className="mt-2 self-start font-label text-[11px] uppercase tracking-[0.15em] text-accent hover:opacity-80"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={onReadMore}
        >
          Read more
        </button>
      ) : null}
    </article>
  );
}

function Avatar({ review }: { review: Review }) {
  return (
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-on-dark"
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
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm hover:bg-background ${className}`}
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
      className="shrink-0 text-timber"
    >
      <path
        fill="currentColor"
        d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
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
