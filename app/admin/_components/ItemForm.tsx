"use client";

import { FormEvent, startTransition, useActionState, useEffect, useState } from "react";
import { saveItem } from "@/app/admin/actions";
import { SURFACES, type Collection } from "@/lib/cms/schema";
import { ImageField } from "./ImageField";
import { buttonClass, inputClass, labelClass } from "./styles";

type Item = Record<string, unknown>;

type ItemFormProps = {
  collection: Pick<Collection, "key" | "fields">;
  item?: Item;
  submitLabel?: string;
  /** Called after a successful save. */
  onSaved?: () => void;
};

const asText = (v: unknown) =>
  Array.isArray(v) ? v.join(", ") : v === null || v === undefined ? "" : String(v);

/** One editable item. Fields come from the collection schema. */
export function ItemForm({ collection, item, submitLabel = "Save", onSaved }: ItemFormProps) {
  const [state, formAction, pending] = useActionState(saveItem, null);

  useEffect(() => {
    if (state?.ok) onSaved?.();
  }, [state, onSaved]);

  // Submit manually so the fields keep what was typed if saving fails
  // (a plain form action resets the form either way).
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <input type="hidden" name="_collection" value={collection.key} />
      {item?.id !== undefined && <input type="hidden" name="_id" value={String(item.id)} />}

      {collection.fields.map((field) => {
        const value = asText(item?.[field.name]);
        const id = `${collection.key}-${String(item?.id ?? "new")}-${field.name}`;
        const help = field.help && <p className="mt-1 text-xs text-stone-500">{field.help}</p>;
        const label = (
          <label htmlFor={id} className={labelClass}>
            {field.label}
            {field.required && " *"}
          </label>
        );

        switch (field.type) {
          case "image":
            return (
              <ImageField
                key={field.name}
                name={field.name}
                label={field.label}
                folder={collection.key}
                defaultValue={value}
                required={field.required}
                help={field.help}
              />
            );
          case "textarea":
            return (
              <div key={field.name}>
                {label}
                <textarea
                  id={id}
                  name={field.name}
                  defaultValue={value}
                  required={field.required}
                  rows={4}
                  className={inputClass}
                />
                {help}
              </div>
            );
          case "surface":
            return (
              <div key={field.name}>
                {label}
                <select id={id} name={field.name} defaultValue={value || "epoxy"} className={inputClass}>
                  {SURFACES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {help}
              </div>
            );
          case "toggle":
            return (
              <div key={field.name}>
                <label htmlFor={id} className="flex cursor-pointer items-center gap-3 text-sm font-medium">
                  <input
                    id={id}
                    name={field.name}
                    type="checkbox"
                    defaultChecked={item?.[field.name] !== false}
                    className="size-5 accent-stone-900"
                  />
                  {field.label}
                </label>
                {help}
              </div>
            );
          case "rating":
            return (
              <div key={field.name}>
                {label}
                <select id={id} name={field.name} defaultValue={value || "5"} className={inputClass}>
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {"★".repeat(n)} ({n})
                    </option>
                  ))}
                </select>
              </div>
            );
          default:
            return (
              <div key={field.name}>
                {label}
                <input
                  id={id}
                  name={field.name}
                  type={field.type === "email" ? "email" : "text"}
                  defaultValue={value}
                  required={field.required}
                  disabled={field.type === "readonly"}
                  className={inputClass}
                />
                {help}
              </div>
            );
        }
      })}

      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className={buttonClass}>
          {pending ? "Saving…" : submitLabel}
        </button>
        {state && !pending && (
          <p role="status" className={`text-sm ${state.ok ? "text-green-700" : "text-red-600"}`}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}

/** "Add new" form that clears itself after each successful save. */
export function NewItemForm({ collection, label }: { collection: ItemFormProps["collection"]; label: string }) {
  const [round, setRound] = useState(0);
  const [added, setAdded] = useState(false);

  return (
    <div>
      <ItemForm
        key={round}
        collection={collection}
        submitLabel={`Add ${label}`}
        onSaved={() => {
          setAdded(true);
          setRound((r) => r + 1);
        }}
      />
      {added && <p className="mt-3 text-sm text-green-700">Added. It now appears in the list above.</p>}
    </div>
  );
}
