"use client";

import { useEffect, useRef, useState } from "react";
import Crescent from "./Crescent";
import { imageMeta, imageSrc } from "@/lib/images";

/**
 * Shows /public/images/<name>.jpg. If the file has not been added yet, a branded placeholder
 * is shown instead, so the site always looks finished while photos are being collected.
 */
export default function Photo({
  name,
  alt,
  className = "",
  priority = false,
  rounded = "",
}: {
  name: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  rounded?: string;
}) {
  const meta = imageMeta(name);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  const label = alt ?? meta.alt;

  return (
    <div className={`relative overflow-hidden bg-maroon-deep ${rounded} ${className}`}>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={imageSrc(name)}
          alt={label}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          style={{ objectPosition: meta.pos ?? "50% 50%" }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}
      {failed && (
        <div role="img" aria-label={label} className="absolute inset-0 bg-gradient-to-br from-maroon-rich via-maroon to-maroon-deep">
          <Crescent id={name} className="absolute -right-10 -top-10 h-3/4 w-3/4 text-white/[0.07]" />
          {meta.kind === "person" && (
            <svg viewBox="0 0 200 240" className="absolute bottom-0 left-1/2 h-[78%] -translate-x-1/2 text-white/[0.16]" aria-hidden="true">
              <circle cx="100" cy="78" r="38" fill="currentColor" />
              <path d="M18 240c0-52 36-88 82-88s82 36 82 88z" fill="currentColor" />
            </svg>
          )}
          <p className="absolute inset-x-3 bottom-3 text-[11px] leading-tight text-white/55">
            Photo to add: <span className="font-semibold">images/{name}.jpg</span>
          </p>
        </div>
      )}
    </div>
  );
}
