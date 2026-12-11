"use client";

import { useState, useTransition } from "react";
import { deleteItem, moveItem, type ActionState } from "@/app/admin/actions";
import { ghostButtonClass } from "./styles";

type ItemControlsProps = {
  collectionKey: string;
  id: number;
  title: string;
  isFirst: boolean;
  isLast: boolean;
};

/** Reorder and delete buttons shown beside each list item. */
export function ItemControls({ collectionKey, id, title, isFirst, isLast }: ItemControlsProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const run = (action: () => Promise<ActionState>) =>
    startTransition(async () => {
      const result = await action();
      setError(result && !result.ok ? result.message : null);
    });

  return (
    <div className="flex items-center gap-1.5">
      {error && <span className="mr-2 text-xs text-red-600">{error}</span>}
      <button
        type="button"
        onClick={() => run(() => moveItem(collectionKey, id, "up"))}
        disabled={pending || isFirst}
        className={ghostButtonClass}
        aria-label={`Move "${title}" up`}
      >
        ↑
      </button>
      <button
        type="button"
        onClick={() => run(() => moveItem(collectionKey, id, "down"))}
        disabled={pending || isLast}
        className={ghostButtonClass}
        aria-label={`Move "${title}" down`}
      >
        ↓
      </button>
      <button
        type="button"
        onClick={() => {
          if (window.confirm(`Delete "${title}"? This can't be undone.`)) {
            run(() => deleteItem(collectionKey, id));
          }
        }}
        disabled={pending}
        className={`${ghostButtonClass} hover:border-red-600 hover:text-red-600`}
      >
        Delete
      </button>
    </div>
  );
}
