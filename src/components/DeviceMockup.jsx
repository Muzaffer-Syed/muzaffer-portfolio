import React from "react";

/**
 * Renders a real project screenshot inside a laptop or phone bezel.
 * Pure CSS/Tailwind shapes — no extra image assets for the frame itself.
 */
export default function DeviceMockup({ image, alt, device = "laptop", className = "" }) {
  if (!image) return null;

  if (device === "phone") {
    return (
      <div className={`relative mx-auto w-[62%] max-w-[220px] ${className}`}>
        <div className="relative rounded-[1.8rem] border-[3px] border-white/15 bg-gray-950 p-1.5 shadow-2xl shadow-black/50">
          <div className="relative aspect-[9/19] overflow-hidden rounded-[1.4rem] bg-gray-900">
            <img
              src={image}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
            {/* notch */}
            <div className="absolute left-1/2 top-1.5 h-3.5 w-16 -translate-x-1/2 rounded-full bg-gray-950/90" />
          </div>
        </div>
      </div>
    );
  }

  // laptop
  return (
    <div className={`mx-auto w-full max-w-md ${className}`}>
      {/* screen */}
      <div className="rounded-t-lg border-[3px] border-b-0 border-white/15 bg-gray-950 p-1.5 shadow-2xl shadow-black/50">
        <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-gray-900">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
      {/* hinge / base */}
      <div className="relative h-2.5 rounded-b-md border-[3px] border-t-0 border-white/15 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="absolute left-1/2 top-0 h-1 w-14 -translate-x-1/2 rounded-b-md bg-gray-950/60" />
      </div>
    </div>
  );
}
