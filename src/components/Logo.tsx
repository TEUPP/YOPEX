import React from 'react';
import { useNavigate } from 'react-router-dom';

interface LogoProps {
  size?: 'small' | 'medium' | 'large' | number;
  variant?: 'full' | 'compact' | 'monochrome';
  className?: string;
  onClick?: () => void;
  clickable?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'medium',
  variant = 'full',
  className = '',
  onClick,
  clickable = true,
}) => {
  const navigate = useNavigate();

  const getSizeValue = () => {
    if (typeof size === 'number') return size;
    switch (size) {
      case 'small': return 32;
      case 'medium': return 48;
      case 'large': return 56;
      default: return 48;
    }
  };

  const height = getSizeValue();
  const width = variant === 'compact' ? height : height * 2.8;

  const handleClick = () => {
    if (clickable) {
      if (onClick) {
        onClick();
      } else {
        navigate('/');
      }
    }
  };

  const royalBlue = variant === 'monochrome' ? 'currentColor' : '#00007E';
  const darkGreen = variant === 'monochrome' ? 'currentColor' : '#023020';
  const goldYellow = variant === 'monochrome' ? 'currentColor' : '#EFBB43';

  const YShape = () => {
    const fontSize = height * 0.7;
    const uniqueId = `logo-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <svg
        viewBox="0 0 28 48"
        width={height * 0.58}
        height={height}
        className="inline-block"
        style={{ marginRight: '-1px' }}
      >
        <defs>
          {/* Left diagonal branch - follows the actual Y contour with balanced width */}
          <clipPath id={`${uniqueId}-leftBranch`}>
            <polygon points="2,0 14,0 14,16 8,22 2,16" />
          </clipPath>

          {/* Right diagonal branch - follows the actual Y contour with balanced width */}
          <clipPath id={`${uniqueId}-rightBranch`}>
            <polygon points="14,0 26,0 26,16 20,22 14,16" />
          </clipPath>

          {/* Vertical stem - follows the actual Y stem with consistent width */}
          <clipPath id={`${uniqueId}-stem`}>
            <polygon points="8,22 20,22 20,48 8,48" />
          </clipPath>
        </defs>

        {/* Royal blue - left diagonal branch */}
        <text
          x="14"
          y="37"
          fontSize={fontSize}
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          textAnchor="middle"
          fill={royalBlue}
          clipPath={`url(#${uniqueId}-leftBranch)`}
          className="transition-all duration-300"
        >
          Y
        </text>

        {/* Dark green - right diagonal branch */}
        <text
          x="14"
          y="37"
          fontSize={fontSize}
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          textAnchor="middle"
          fill={darkGreen}
          clipPath={`url(#${uniqueId}-rightBranch)`}
          className="transition-all duration-300"
        >
          Y
        </text>

        {/* Gold yellow - vertical stem */}
        <text
          x="14"
          y="37"
          fontSize={fontSize}
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          textAnchor="middle"
          fill={goldYellow}
          clipPath={`url(#${uniqueId}-stem)`}
          className="transition-all duration-300"
        >
          Y
        </text>
      </svg>
    );
  };

  const OpexText = () => {
    const fontSize = height * 0.7;

    return (
      <svg
        viewBox="0 0 100 48"
        width={height * 2.1}
        height={height}
        className="inline-block"
        style={{ marginLeft: '-1px' }}
      >
        <text
          x="0"
          y="37"
          fill={royalBlue}
          fontSize={fontSize}
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="-0.5"
        >
          OPEX
        </text>
      </svg>
    );
  };

  return (
    <div
      className={`inline-flex items-center ${clickable ? 'cursor-pointer' : ''} ${className}`}
      onClick={handleClick}
      style={{ height: `${height}px` }}
    >
      {variant === 'compact' ? (
        <YShape />
      ) : (
        <>
          <YShape />
          <OpexText />
        </>
      )}
    </div>
  );
};
