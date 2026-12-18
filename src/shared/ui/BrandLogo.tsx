import React, { useState } from 'react';

/**
 * Set to true if public/brand/swiggy-mark.svg already includes the orange rounded tile.
 */
export const USE_FULL_TILE = false;

export interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'onLight' | 'onDark' | 'onOrange';
  showMark?: boolean;
  className?: string;
}

const TILE_SIZES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-8 w-8 rounded-control',
  md: 'h-10 w-10 rounded-control',
  lg: 'h-14 w-14 rounded-control',
};

const TEXT_SIZES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'text-[16px]',
  md: 'text-[20px]',
  lg: 'text-[28px]',
};

const TONE_CLASSES: Record<NonNullable<BrandLogoProps['tone']>, string> = {
  onLight: 'text-ink',
  onDark: 'text-surface',
  onOrange: 'text-ink',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  tone = 'onLight',
  showMark = true,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const handleImgError = () => {
    if (!imgFailed) {
      console.warn('BrandLogo: /brand/swiggy-mark.svg not found, falling back to CP badge.');
      setImgFailed(true);
    }
  };

  return (
    <span
      aria-label="Campus Plate"
      className={`inline-flex items-center gap-[10px] select-text ${className}`}
    >
      {showMark &&
        (USE_FULL_TILE && !imgFailed ? (
          <img
            src="/brand/swiggy-mark.svg"
            alt=""
            onError={handleImgError}
            className={`${TILE_SIZES[size]} object-contain shrink-0`}
          />
        ) : (
          <span
            className={`${TILE_SIZES[size]} bg-brand-orange flex items-center justify-center shrink-0`}
          >
            {imgFailed ? (
              <span className="font-display font-extrabold text-ink text-xs">CP</span>
            ) : (
              <img
                src="/brand/swiggy-mark.svg"
                alt=""
                onError={handleImgError}
                className="w-[60%] h-[60%] object-contain"
              />
            )}
          </span>
        ))}

      <span
        className={`hidden min-[360px]:flex flex-col font-display font-extrabold lowercase tracking-[-0.03em] leading-[0.95] ${TEXT_SIZES[size]} ${TONE_CLASSES[tone]}`}
      >
        <span>campus</span>
        <span>plate</span>
      </span>
    </span>
  );
};
