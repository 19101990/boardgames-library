'use client';

import {
  MY_RATING_MAX,
  MY_RATING_MIN,
  MY_RATING_STEP,
  formatMyRating,
  myRatingLabel,
} from '@/lib/myRating';

interface MyRatingEditorProps {
  /** The value being edited (controlled, so the mobile and desktop copies stay in step). */
  rating: number;
  onRatingChange: (rating: number) => void;
  /** Whether the game already has a saved rating (shows "Remove my rating"). */
  hasSavedRating: boolean;
  isSaving: boolean;
  disabled: boolean;
  onSave: (rating: number) => void;
  onRemove: () => void;
  onCancel: () => void;
}

/** Inline panel for giving or adjusting the owner's own 1–10 rating of a game. */
export function MyRatingEditor({
  rating,
  onRatingChange,
  hasSavedRating,
  isSaving,
  disabled,
  onSave,
  onRemove,
  onCancel,
}: MyRatingEditorProps) {
  const isLocked = disabled || isSaving;

  return (
    <div
      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-surface)' }}
      className="scroll-mt-4 p-4 rounded-2xl border space-y-3.5 shadow-md animate-in fade-in duration-150"
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold text-[#536482] dark:text-[#8ba2c4]">My rating</p>
          <p className="text-xs font-medium text-[#536482] dark:text-[#8ba2c4] mt-0.5" aria-live="polite">
            {myRatingLabel(rating)}
          </p>
        </div>
        <div className="font-display text-3xl font-black leading-none text-[#0e8396] dark:text-[#38e1ff]">
          {formatMyRating(rating)}
          <span className="text-xs font-normal text-[#6e82a3]"> / 10</span>
        </div>
      </div>

      <div>
        <input
          type="range"
          min={MY_RATING_MIN}
          max={MY_RATING_MAX}
          step={MY_RATING_STEP}
          value={rating}
          disabled={isLocked}
          onChange={(event) => onRatingChange(Number(event.target.value))}
          aria-label="My rating, 1 to 10"
          aria-valuetext={`${formatMyRating(rating)} out of 10 – ${myRatingLabel(rating)}`}
          className="w-full h-2 cursor-pointer accent-[#0e8396] dark:accent-[#38e1ff] disabled:cursor-not-allowed disabled:opacity-50"
        />
        <div className="flex justify-between text-[10px] font-semibold text-[#8b9bb5] dark:text-[#55698a] mt-1 px-0.5">
          <span>{MY_RATING_MIN}</span>
          <span>{MY_RATING_MAX}</span>
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          style={{
            backgroundColor: 'var(--bg-surface-elevated)',
            borderColor: 'var(--border-surface-elevated)',
          }}
          className="flex-1 py-2.5 rounded-xl text-xs font-bold text-[#536482] dark:text-[#8ba2c4] border disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onSave(rating)}
          disabled={isLocked}
          className="flex-1 py-2.5 rounded-xl bg-[#0e8396] text-white dark:bg-[#38e1ff] dark:text-black text-xs font-bold shadow-md active:scale-95 transition-transform disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save rating'}
        </button>
      </div>

      {hasSavedRating && (
        <button
          type="button"
          onClick={onRemove}
          disabled={isLocked}
          className="w-full py-1 text-center text-xs font-bold text-[#ff336d] hover:underline disabled:opacity-50 disabled:no-underline"
        >
          Remove my rating
        </button>
      )}
    </div>
  );
}
