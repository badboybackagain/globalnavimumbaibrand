"use client";

import React from "react";

interface CropImageProps {
  src: string;
  alt: string;
  /** Exact PDF clip box in 1920x1080 coordinates */
  box: { x: number; y: number; w: number; h: number };
  /** Exact PDF placed image rect in 1920x1080 coordinates */
  imgRect: { x: number; y: number; w: number; h: number };
  /** Use clean object-cover inside adjusted readable desktop containers without aspect distortion */
  fitCover?: boolean;
  cornerClass?: string;
  mobileAspect?: string;
  mobileCornerClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  children?: React.ReactNode;
}

/**
 * Renders an image inside an exact PDF-matched clip frame on desktop (>=1280px)
 * and a clean proportional frame on mobile/tablet (<1280px).
 */
export function CropImage({
  src,
  alt,
  box,
  imgRect,
  fitCover = false,
  cornerClass = "",
  mobileAspect = "aspect-[16/10]",
  mobileCornerClass = "",
  className = "",
  imgClassName = "",
  priority = false,
  children,
}: CropImageProps) {
  const relLeftPct = ((imgRect.x - box.x) / box.w) * 100;
  const relTopPct = ((imgRect.y - box.y) / box.h) * 100;
  const relWidthPct = (imgRect.w / box.w) * 100;
  const relHeightPct = (imgRect.h / box.h) * 100;

  return (
    <div
      className={`img-frame ${cornerClass} ${mobileCornerClass} ${mobileAspect} xl:aspect-auto ${className}`}
      style={
        {
          "--bx": box.x,
          "--by": box.y,
          "--bw": box.w,
          "--bh": box.h,
        } as React.CSSProperties
      }
    >
      {/* Inner slide container + isolated parallax, ambient, and hover transform layers */}
      <div className="crop-slide-inner w-full h-full relative overflow-hidden will-change-transform">
        <div className="crop-parallax-layer w-full h-full relative will-change-transform">
          <div className="crop-ambient-layer w-full h-full relative will-change-transform">
            <div className="crop-hover-layer w-full h-full relative will-change-transform">
              {/* Desktop exact PDF crop or clean cover fit */}
              {fitCover ? (
                <img
                  src={src}
                  alt={alt}
                  loading={priority ? "eager" : "lazy"}
                  decoding={priority ? "sync" : "async"}
                  className={`hidden xl:block w-full h-full object-cover select-none will-change-transform ${imgClassName}`}
                />
              ) : (
                <img
                  src={src}
                  alt={alt}
                  loading={priority ? "eager" : "lazy"}
                  decoding={priority ? "sync" : "async"}
                  className={`hidden xl:block absolute max-w-none select-none will-change-transform ${imgClassName}`}
                  style={{
                    left: `${relLeftPct.toFixed(4)}%`,
                    top: `${relTopPct.toFixed(4)}%`,
                    width: `${relWidthPct.toFixed(4)}%`,
                    height: `${relHeightPct.toFixed(4)}%`,
                  }}
                />
              )}
              {/* Mobile/Tablet clean cover crop */}
              <img
                src={src}
                alt={alt}
                loading={priority ? "eager" : "lazy"}
                decoding={priority ? "sync" : "async"}
                className={`xl:hidden w-full h-full object-cover select-none will-change-transform ${imgClassName}`}
              />
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
