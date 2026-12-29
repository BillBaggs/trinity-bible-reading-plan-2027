import React from 'react';

interface TrinityLogoProps {
  className?: string;
  colorClass?: string;
  label?: string;
}

const MARK_URL = `${import.meta.env.BASE_URL}trinity-mark.svg`;
const FULL_LOGO_URL = `${import.meta.env.BASE_URL}trinity-logo-full.svg`;

/**
 * Displays the exact vector triquetra mark extracted from the
 * Trinity Cambridge Church 2027 Reading Plan PDF using CSS mask
 * so it renders crisply in any color (brand blue, white, gold).
 */
export const TrinityMark: React.FC<TrinityLogoProps> = ({
  className = 'w-8 h-8',
  colorClass = 'bg-trinity-blue',
  label = 'Trinity Cambridge Church',
}) => (
  <span
    role="img"
    aria-label={label}
    className={`inline-block shrink-0 ${className} ${colorClass}`}
    style={{
      WebkitMaskImage: `url(${MARK_URL})`,
      WebkitMaskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskImage: `url(${MARK_URL})`,
      maskSize: 'contain',
      maskRepeat: 'no-repeat',
      maskPosition: 'center',
    }}
  />
);

export const TrinityLogoFull: React.FC<TrinityLogoProps> = ({
  className = 'w-60 aspect-[711/207]',
  colorClass = 'bg-trinity-blue',
  label = 'Trinity Cambridge Church',
}) => (
  <span
    role="img"
    aria-label={label}
    className={`inline-block max-w-full ${className} ${colorClass}`}
    style={{
      WebkitMaskImage: `url(${FULL_LOGO_URL})`,
      WebkitMaskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskImage: `url(${FULL_LOGO_URL})`,
      maskSize: 'contain',
      maskRepeat: 'no-repeat',
      maskPosition: 'center',
    }}
  />
);
