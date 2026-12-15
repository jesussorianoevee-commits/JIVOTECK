import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light' | 'white' | 'orange';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  iconOnly?: boolean;
  className?: string;
  showSubtitle?: boolean;
}

/**
 * Vector JIVOTECK Emblem — crisp geometric SVG at any resolution:
 * - Stylized "J" radical/flag mark with curved left wing
 * - Precision slanted orange accent slice
 */
export const JivoteckEmblem: React.FC<{
  className?: string;
  color?: string;
  showAccent?: boolean;
}> = ({
  className = 'w-8 h-8',
  color = '#FFFFFF',
  showAccent = false,
}) => {
  return (
    <svg
      viewBox="0 0 150 118"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left curved wing */}
      <path
        d="M 6 42 L 34 42 C 39 51 41 62 41 75 C 31 61 17 61 6 75 Z"
        fill={color}
      />
      {/* Main slanted J stem & serif */}
      <path
        d="M 41 75 L 68 75 L 101 23 L 76 23 L 76 7 L 137 7 L 82 111 L 41 111 Z"
        fill={color}
      />
      {/* Optional slanted orange accent bar */}
      {showAccent && (
        <path
          d="M 144 17 L 144 70 L 131 70 L 131 38 Z"
          fill="#FF6B35"
        />
      )}
    </svg>
  );
};

export const JivoteckLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  iconOnly = false,
  className = '',
  showSubtitle = false,
}) => {
  const isDark = variant === 'dark' || variant === 'white';
  const emblemColor =
    variant === 'orange' ? '#FF6B35' : isDark ? '#FFFFFF' : '#16221F';
  const wordmarkColor = variant === 'white' ? '#FFFFFF' : '#FF6B35';

  const sizeHeights = {
    sm: 'h-8 sm:h-9',
    md: 'h-9 sm:h-10',
    lg: 'h-12 sm:h-14',
    xl: 'h-16 sm:h-20',
  };

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
    xl: 'w-14 h-14',
  };

  return (
    <div
      className={`inline-flex items-center select-none group ${className}`}
      role="img"
      aria-label="JIVOTECK — Casa de Innovación Tecnológica"
    >
      <span className="sr-only">JIVOTECK</span>

      {iconOnly ? (
        <div className="shrink-0 transition-transform duration-200 group-hover:scale-105">
          <JivoteckEmblem
            className={iconSizes[size]}
            color={emblemColor}
            showAccent={true}
          />
        </div>
      ) : (
        <div className="flex flex-col items-start">
          <svg
            viewBox="0 0 340 118"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`${sizeHeights[size]} w-auto transition-transform duration-200 group-hover:scale-[1.02]`}
            aria-hidden="true"
          >
            {/* Official Emblem: Left curved wing + Slanted J */}
            <path
              d="M 6 42 L 34 42 C 39 51 41 62 41 75 C 31 61 17 61 6 75 Z"
              fill={emblemColor}
            />
            <path
              d="M 41 75 L 68 75 L 101 23 L 76 23 L 76 7 L 137 7 L 82 111 L 41 111 Z"
              fill={emblemColor}
            />

            {/* Precision vertical orange slice */}
            <path
              d="M 144 17 L 144 70 L 131 70 L 131 38 Z"
              fill="#FF6B35"
            />

            <g transform="translate(8 0)">
            {/* Top Row Wordmark: JIVO (geometric vector paths) */}
            {/* J */}
            <path
              d="M 179 7 L 191 7 L 191 34 C 191 40.5 186.5 44 180 44 L 164 44 C 157.5 44 154 40 154 34 L 154 27 L 166 27 L 166 32.5 C 166 33.8 167 34.5 168.5 34.5 L 177 34.5 C 178.3 34.5 179 33.7 179 32.2 Z"
              fill={wordmarkColor}
            />
            {/* I */}
            <rect
              x="199"
              y="7"
              width="12"
              height="37"
              rx="2.5"
              fill={wordmarkColor}
            />
            {/* V */}
            <path
              d="M 218 7 L 230.5 7 L 241.5 30.5 L 252.5 7 L 265 7 L 248 44 L 235 44 Z"
              fill={wordmarkColor}
            />
            {/* O */}
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M 284 7 L 311 7 C 318.5 7 323 11.5 323 19 L 323 32 C 323 39.5 318.5 44 311 44 L 284 44 C 276.5 44 272 39.5 272 32 L 272 19 C 272 11.5 276.5 7 284 7 Z M 287 17 C 284.5 17 283 18.5 283 21 L 283 30 C 283 32.5 284.5 34 287 34 L 308 34 C 310.5 34 312 32.5 312 30 L 312 21 C 312 18.5 310.5 17 308 17 Z"
              fill={wordmarkColor}
            />

            {/* Bottom Row Wordmark: teck (geometric vector paths) */}
            {/* t */}
            <path
              d="M 161 50 L 174 50 L 174 63 L 183 63 L 183 73 L 174 73 L 174 96 C 174 99 175.8 100.5 179 100.5 L 184 100.5 L 184 111 L 176 111 C 166 111 161 105.5 161 95.5 L 161 73 L 154 73 L 154 63 L 161 63 Z"
              fill={wordmarkColor}
            />
            {/* e */}
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M 211 65 C 224.5 65 233 74 233 87 L 233 92 L 200.5 92 C 201.5 98 205.5 101.5 212 101.5 C 216.5 101.5 220 99.8 222.5 97 L 231 103.5 C 226.5 108.8 220 111.5 211.5 111.5 C 197 111.5 188 102 188 88.2 C 188 74.5 197.2 65 211 65 Z M 200.8 83.5 L 220.8 83.5 C 219.8 78 216 74.8 211 74.8 C 205.8 74.8 202 78 200.8 83.5 Z"
              fill={wordmarkColor}
            />
            {/* c */}
            <path
              d="M 262 65 C 272 65 279 69.8 282.5 77.5 L 271 82.5 C 269 78.2 266 76 261.8 76 C 255.2 76 251.2 80.8 251.2 88.2 C 251.2 95.8 255.2 100.5 261.8 100.5 C 266.2 100.5 269.5 98.2 271.5 93.8 L 282.8 98.8 C 279.2 106.8 272 111.5 261.8 111.5 C 247.5 111.5 238 102 238 88.2 C 238 74.5 247.5 65 262 65 Z"
              fill={wordmarkColor}
            />
            {/* k */}
            <path
              d="M 287 48 L 300 48 L 300 83 L 315.5 66.5 L 330 66.5 L 312.5 85 L 331 111 L 316 111 L 303.5 93 L 300 96.5 L 300 111 L 287 111 Z"
              fill={wordmarkColor}
            />
            </g>
          </svg>

          {showSubtitle && (
            <span
              className={`text-[9px] font-mono font-semibold tracking-widest uppercase pl-1 pt-0.5 ${
                isDark ? 'text-white/70' : 'text-[#16221F]/70'
              }`}
            >
              Casa de Innovación Tecnológica
            </span>
          )}
        </div>
      )}
    </div>
  );
};
