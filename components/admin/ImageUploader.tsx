"use client";

import { useRef, useState } from "react";
import type { PropertyImage } from "@/lib/content";

type Item = PropertyImage & { key: string; uploading?: boolean; progress?: number; error?: string };

const MAX_MB = 20;

/**
 * Multi-photo uploader. Photos go straight from the browser to ImageKit using a
 * one-time signature from /api/imagekit-auth; only the resulting URLs are saved
 * with the property. First photo = cover. Reorder with the arrows.
 */
export default function ImageUploader({
  initial,
  folder,
  onRemoveSaved,
  onChange,
}: {
  initial: PropertyImage[];
  folder: string;
  onRemoveSaved: (fileId: string) => void;
  onChange: (images: PropertyImage[], busy: boolean) => void;
}) {
  const [items, setItems] = useState<Item[]>(() => initial.map((i, n) => ({ ...i, key: `saved-${n}-${i.url}` })));
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const savedIds = useRef(new Set(initial.map((i) => i.fileId).filter(Boolean) as string[]));

  const commit = (next: Item[]) => {
    setItems(next);
    onChange(
      next.filter((i) => !i.uploading && !i.error).map(({ url, fileId }) => ({ url, ...(fileId && { fileId }) })),
      next.some((i) => i.uploading)
    );
  };

  async function upload(files: FileList | File[]) {
    setError("");
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const tooBig = list.filter((f) => f.size > MAX_MB * 1024 * 1024);
    if (tooBig.length) setError(`${tooBig.length} photo(s) skipped: larger than ${MAX_MB} MB.`);
    const ok = list.filter((f) => f.size <= MAX_MB * 1024 * 1024);
    if (!ok.length) return;

    const pending: Item[] = ok.map((f) => ({ key: `up-${crypto.randomUUID()}`, url: URL.createObjectURL(f), uploading: true, progress: 0 }));
    let current = [...items, ...pending];
    commit(current);

    const update = (key: string, patch: Partial<Item>) => {
      current = current.map((i) => (i.key === key ? { ...i, ...patch } : i));
      commit(current);
    };

    await Promise.all(
      ok.map(async (file, n) => {
        const key = pending[n].key;
        try {
          const auth = await fetch("/api/imagekit-auth", { cache: "no-store" }).then((r) => r.json());
          if (auth.error) throw new Error(auth.error);
          const form = new FormData();
          form.append("file", file);
          form.append("fileName", file.name.replace(/[^\w.-]+/g, "-"));
          form.append("folder", folder);
          form.append("useUniqueFileName", "true");
          form.append("publicKey", auth.publicKey);
          form.append("signature", auth.signature);
          form.append("expire", String(auth.expire));
          form.append("token", auth.token);

          const res = await new Promise<{ url: string; fileId: string }>((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open("POST", "https://upload.imagekit.io/api/v1/files/upload");
            xhr.upload.onprogress = (e) => e.lengthComputable && update(key, { progress: Math.round((e.loaded / e.total) * 100) });
            xhr.onload = () => {
              const body = JSON.parse(xhr.responseText || "{}");
              if (xhr.status >= 200 && xhr.status < 300 && body.url) resolve(body);
              else reject(new Error(body.message ?? `Upload failed (${xhr.status})`));
            };
            xhr.onerror = () => reject(new Error("Network error"));
            xhr.send(form);
          });
          URL.revokeObjectURL(pending[n].url);
          update(key, { url: res.url, fileId: res.fileId, uploading: false, progress: 100 });
        } catch (e) {
          update(key, { uploading: false, error: e instanceof Error ? e.message : "Upload failed" });
        }
      })
    );
  }

  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    commit(next);
  };

  const remove = (i: number) => {
    const it = items[i];
    if (it.fileId) {
      // photos already saved are deleted from ImageKit when the form is saved;
      // fresh uploads that are removed are cleaned up the same way
      onRemoveSaved(it.fileId);
      savedIds.current.delete(it.fileId);
    }
    commit(items.filter((_, n) => n !== i));
  };

  return (
    <div className="adm-upload">
      <div
        className={`adm-drop${drag ? " is-drag" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          upload(e.dataTransfer.files);
        }}
        onClick={() => input.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current?.click()}
      >
        <strong>Drop photos here or click to choose</strong>
        <span>JPG, PNG or WebP, up to {MAX_MB} MB each. Select several at once. The first photo is the cover.</span>
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            if (e.target.files) upload(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      {error && <p className="adm-error">{error}</p>}

      {!!items.length && (
        <ul className="adm-photos">
          {items.map((it, i) => (
            <li key={it.key} className={`adm-photo${it.error ? " has-error" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- local previews and ImageKit thumbnails */}
              <img src={it.url.includes("imagekit.io") ? `${it.url}?tr=w-360,h-270,fo-auto` : it.url} alt={`Photo ${i + 1}`} />
              {i === 0 && !it.error && <span className="adm-photo__cover">Cover</span>}
              {it.uploading && (
                <span className="adm-photo__progress">
                  <span style={{ width: `${it.progress ?? 0}%` }} />
                </span>
              )}
              {it.error && <span className="adm-photo__error">{it.error}</span>}
              <div className="adm-photo__tools">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier">
                  ←
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move later">
                  →
                </button>
                <button type="button" onClick={() => remove(i)} aria-label="Remove photo" className="danger">
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
