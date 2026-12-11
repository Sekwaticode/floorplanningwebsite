"use client";

import { ChangeEvent, useId, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { MEDIA_BUCKET } from "@/lib/supabase/env";
import { inputClass, labelClass, ghostButtonClass } from "./styles";

type ImageFieldProps = {
  name: string;
  label: string;
  folder: string;
  defaultValue: string;
  required?: boolean;
  help?: string;
};

/**
 * Image picker: uploads straight from the browser to the Supabase `media`
 * bucket (allowed for admins by storage policies) and stores the public URL.
 * A path to a file in /public (e.g. /images/photo.jpg) can also be typed.
 */
export function ImageField({ name, label, folder, defaultValue, required, help }: ImageFieldProps) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);
  const [status, setStatus] = useState<{ busy: boolean; error?: string }>({ busy: false });

  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setStatus({ busy: false, error: "Images must be under 10 MB." });
      return;
    }

    setStatus({ busy: true });
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${folder}/${crypto.randomUUID()}.${ext}`;
    const supabase = createBrowserSupabase();
    const { error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, file, { contentType: file.type, cacheControl: "31536000" });

    if (error) {
      setStatus({ busy: false, error: error.message });
      return;
    }
    setValue(supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl);
    setStatus({ busy: false });
  }

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && " *"}
      </label>
      <div className="mt-1.5 flex gap-4 items-start">
        <div className="size-24 shrink-0 overflow-hidden rounded-lg border border-stone-300 bg-stone-100">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element -- admin preview of arbitrary URLs
            <img src={value} alt="" className="size-full object-cover" />
          ) : (
            <span className="flex size-full items-center justify-center text-xs text-stone-400">
              No image
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            id={id}
            name={name}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required={required}
            placeholder="Upload, or a path like /images/photo.jpg"
            className={`${inputClass} mt-0`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <label className={`${ghostButtonClass} cursor-pointer`}>
              {status.busy ? "Uploading…" : "Upload image"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                onChange={upload}
                disabled={status.busy}
                className="sr-only"
              />
            </label>
            {value && (
              <button type="button" onClick={() => setValue("")} className={ghostButtonClass}>
                Remove
              </button>
            )}
          </div>
          {status.error && <p className="text-xs text-red-600">{status.error}</p>}
          {help && <p className="text-xs text-stone-500">{help}</p>}
        </div>
      </div>
    </div>
  );
}
