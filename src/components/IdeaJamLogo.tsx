import React from 'react';

interface IdeaJamLogoProps {
  variant?: 'card' | 'dark' | 'transparent' | 'compact';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  className?: string;
}

export const IdeaJamLogo: React.FC<IdeaJamLogoProps> = ({
  variant = 'card',
  size = 'lg',
  showSubtitle = true,
  className = '',
}) => {
  // Size-specific scaling classes
  const sizeConfig = {
    sm: {
      scale: 'scale-[0.55]',
      textHeight: 'h-8',
      letterSize: 'text-2xl',
      bannerText: 'text-[9px] tracking-[0.2em] py-0.5',
      subtitleText: 'text-xs',
      padding: 'p-3',
      maxWidth: 'max-w-xs',
    },
    md: {
      scale: 'scale-[0.8]',
      textHeight: 'h-12',
      letterSize: 'text-4xl sm:text-5xl',
      bannerText: 'text-[11px] sm:text-xs tracking-[0.25em] py-1',
      subtitleText: 'text-xs sm:text-sm',
      padding: 'p-5 sm:p-6',
      maxWidth: 'max-w-md',
    },
    lg: {
      scale: 'scale-100',
      textHeight: 'h-16 sm:h-20',
      letterSize: 'text-5xl sm:text-7xl md:text-8xl',
      bannerText: 'text-xs sm:text-sm md:text-base tracking-[0.28em] py-1.5 sm:py-2',
      subtitleText: 'text-sm sm:text-base md:text-lg',
      padding: 'p-6 sm:p-10 md:p-12',
      maxWidth: 'max-w-2xl',
    },
    xl: {
      scale: 'scale-110',
      textHeight: 'h-20 sm:h-24',
      letterSize: 'text-6xl sm:text-8xl md:text-9xl',
      bannerText: 'text-sm sm:text-base md:text-lg tracking-[0.3em] py-2 sm:py-2.5',
      subtitleText: 'text-base sm:text-lg md:text-xl',
      padding: 'p-8 sm:p-12 md:p-16',
      maxWidth: 'max-w-3xl',
    },
  }[size];

  // SVG Vector Logo Component for maximum mathematical precision and crispness
  const SvgLogoMark = ({ isDark }: { isDark: boolean }) => {
    const darkCharColor = isDark ? '#ffffff' : '#0a0a0a';
    const tealColor = '#0c7d75'; // Exact dark teal from the reference logo

    return (
      <svg
        viewBox="0 0 540 105"
        className="w-full h-auto drop-shadow-sm select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Letter '!': Exclamation Mark in Teal */}
        <g fill={tealColor}>
          {/* Top vertical bar with slightly rounded corners */}
          <rect x="18" y="8" width="16" height="58" rx="2" />
          {/* Bottom square dot */}
          <rect x="18" y="74" width="16" height="15" rx="2" />
        </g>

        {/* Letter 'D' in Bold */}
        <path
          d="M 52 8 L 88 8 C 114 8 132 23 132 44.5 C 132 66 114 81 88 81 L 52 81 Z M 68 23 L 68 66 L 86 66 C 104 66 115 57 115 44.5 C 115 32 104 23 86 23 Z"
          fill={darkCharColor}
        />

        {/* Letter 'E' in Bold */}
        <path
          d="M 148 8 L 202 8 L 202 23 L 165 23 L 165 37 L 198 37 L 198 52 L 165 52 L 165 66 L 202 66 L 202 81 L 148 81 Z"
          fill={darkCharColor}
        />

        {/* Letter 'Λ' (Stylized A without crossbar) */}
        <path
          d="M 246 8 L 261 8 L 292 81 L 274 81 L 253.5 32 L 233 81 L 215 81 Z"
          fill={darkCharColor}
        />

        {/* Letter 'J' in Teal */}
        <path
          d="M 345 8 L 362 8 L 362 58 C 362 73 352 81 336 81 C 322 81 313 74 310 65 L 325 58 C 327 63 331 66 337 66 C 343 66 345 62 345 56 Z"
          fill={tealColor}
        />

        {/* Letter 'Λ' (Second stylized A) */}
        <path
          d="M 402 8 L 417 8 L 448 81 L 430 81 L 409.5 32 L 389 81 L 371 81 Z"
          fill={darkCharColor}
        />

        {/* Letter 'M' in Bold */}
        <path
          d="M 458 8 L 476 8 L 496 56 L 516 8 L 534 8 L 534 81 L 518 81 L 518 34 L 502 73 L 490 73 L 474 34 L 474 81 L 458 81 Z"
          fill={darkCharColor}
        />

        {/* Teal Bar under the logo: "STUDENT INNOVATION CHALLENGE" */}
        <rect x="18" y="87" width="516" height="24" rx="2" fill={tealColor} />
        <text
          x="276"
          y="104.5"
          fill="#ffffff"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="14.5"
          letterSpacing="4"
          textAnchor="middle"
        >
          STUDENT INNOVATION CHALLENGE
        </text>
      </svg>
    );
  };

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="w-auto h-7 sm:h-9">
          <SvgLogoMark isDark={true} />
        </div>
      </div>
    );
  }

  if (variant === 'dark') {
    return (
      <div className={`flex flex-col items-center text-center ${sizeConfig.maxWidth} ${className}`}>
        <div className="w-full">
          <SvgLogoMark isDark={true} />
        </div>
        {showSubtitle && (
          <p className={`mt-4 sm:mt-5 text-gray-300 font-medium ${sizeConfig.subtitleText} leading-relaxed tracking-tight select-none`}>
            <span className="font-bold text-white">SVIET proudly presents IDEAJAM,</span> a student innovation challenge that transforms ideas into impactful solutions.
          </p>
        )}
      </div>
    );
  }

  if (variant === 'transparent') {
    return (
      <div className={`flex flex-col items-center text-center ${sizeConfig.maxWidth} ${className}`}>
        <div className="w-full">
          <SvgLogoMark isDark={false} />
        </div>
        {showSubtitle && (
          <p className={`mt-4 sm:mt-5 text-gray-800 font-medium ${sizeConfig.subtitleText} leading-relaxed tracking-tight select-none`}>
            <span className="font-bold text-black">SVIET proudly presents IDEAJAM,</span> a student innovation challenge that transforms ideas into impactful solutions.
          </p>
        )}
      </div>
    );
  }

  // Default: Pristine Luxury White Card matching the exact image provided by user
  return (
    <div
      className={`relative bg-white text-black rounded-3xl sm:rounded-[32px] shadow-[0_25px_70px_rgba(0,0,0,0.6),0_0_50px_rgba(12,125,117,0.3)] border border-white/90 ${sizeConfig.padding} ${sizeConfig.maxWidth} mx-auto flex flex-col items-center text-center select-none ${className}`}
    >
      {/* Subtle outer radiance */}
      <div className="absolute -inset-1 rounded-[34px] bg-gradient-to-r from-teal-500/20 via-emerald-400/20 to-teal-600/20 -z-10 blur-xl opacity-80" />

      {/* Vector Logo */}
      <div className="w-full">
        <SvgLogoMark isDark={false} />
      </div>

      {/* Subtitle */}
      {showSubtitle && (
        <p className={`mt-5 sm:mt-6 text-[#1a1a1a] font-normal ${sizeConfig.subtitleText} leading-relaxed tracking-tight`}>
          <strong className="font-extrabold text-black">SVIET proudly presents IDEAJAM,</strong> a student innovation challenge that transforms ideas into impactful solutions.
        </p>
      )}
    </div>
  );
};
