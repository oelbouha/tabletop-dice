import React from 'react';

interface DieShapeProps {
  sides: number;
  label: string | number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'tray' | 'active' | 'result' | 'dropped' | 'nat20' | 'nat1';
  rolling?: boolean;
  className?: string;
}

export const DieShape: React.FC<DieShapeProps> = ({
  sides,
  label,
  size = 'md',
  variant = 'tray',
  rolling = false,
  className = '',
}) => {
  const dimensions =
    size === 'sm' ? 'w-10 h-10 text-xs' : size === 'lg' ? 'w-16 h-16 text-lg' : 'w-12 h-12 text-sm';

  const palette = (() => {
    switch (variant) {
      case 'active':
        return {
          fill: '#1B4D3E',
          stroke: '#143B2F',
          facet: 'rgba(250, 248, 244, 0.28)',
          text: '#FAF8F4',
        };
      case 'nat20':
        return {
          fill: '#1B4D3E',
          stroke: '#B45309',
          facet: 'rgba(250, 248, 244, 0.35)',
          text: '#FAF8F4',
        };
      case 'nat1':
        return {
          fill: '#FEF2F2',
          stroke: '#991B1B',
          facet: 'rgba(153, 27, 27, 0.22)',
          text: '#991B1B',
        };
      case 'dropped':
        return {
          fill: '#F2EFE9',
          stroke: '#D6CFC2',
          facet: 'rgba(87, 83, 78, 0.16)',
          text: '#78716C',
        };
      case 'result':
        return {
          fill: '#FFFFFF',
          stroke: '#1B4D3E',
          facet: 'rgba(27, 77, 62, 0.14)',
          text: '#1C1B18',
        };
      case 'tray':
      default:
        return {
          fill: '#FFFFFF',
          stroke: '#C9C1B2',
          facet: 'rgba(28, 27, 24, 0.11)',
          text: '#1C1B18',
        };
    }
  })();

  const labelStr = String(label);
  const compactText = labelStr.length >= 4 ? 'text-[11px]' : labelStr.length === 3 ? 'text-xs' : '';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none shrink-0 ${dimensions} ${
        rolling ? 'animate-die-tumble' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-full h-full overflow-visible" fill="none">
        {sides === 4 && (
          <g>
            <polygon
              points="32,6 58,54 6,54"
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="32" y1="6" x2="32" y2="54" stroke={palette.facet} strokeWidth="1.4" />
            <line x1="19" y1="30" x2="45" y2="30" stroke={palette.facet} strokeWidth="1.2" />
          </g>
        )}

        {sides === 6 && (
          <g>
            <rect
              x="9"
              y="9"
              width="46"
              height="46"
              rx="10"
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth="2.5"
            />
            <rect
              x="14"
              y="14"
              width="36"
              height="36"
              rx="6"
              stroke={palette.facet}
              strokeWidth="1.2"
            />
          </g>
        )}

        {sides === 8 && (
          <g>
            <polygon
              points="32,4 58,32 32,60 6,32"
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="6" y1="32" x2="58" y2="32" stroke={palette.facet} strokeWidth="1.3" />
            <line x1="32" y1="4" x2="32" y2="60" stroke={palette.facet} strokeWidth="1.1" />
          </g>
        )}

        {(sides === 10 || sides === 100) && (
          <g>
            <polygon
              points="32,4 56,26 48,48 32,60 16,48 8,26"
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polyline
              points="8,26 32,38 56,26"
              stroke={palette.facet}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <line x1="32" y1="4" x2="32" y2="38" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="32" y1="38" x2="32" y2="60" stroke={palette.facet} strokeWidth="1.2" />
            {sides === 100 && (
              <polygon
                points="32,9 51,26 32,54 13,26"
                stroke={palette.facet}
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            )}
          </g>
        )}

        {sides === 12 && (
          <g>
            <polygon
              points="32,5 57,23 48,53 16,53 7,23"
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon
              points="32,16 46,27 41,44 23,44 18,27"
              stroke={palette.facet}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <line x1="32" y1="5" x2="32" y2="16" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="57" y1="23" x2="46" y2="27" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="7" y1="23" x2="18" y2="27" stroke={palette.facet} strokeWidth="1.2" />
          </g>
        )}

        {(sides === 20 || (sides !== 4 && sides !== 6 && sides !== 8 && sides !== 10 && sides !== 12 && sides !== 100)) && (
          <g>
            <polygon
              points="32,5 56,18.5 56,45.5 32,59 8,45.5 8,18.5"
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon
              points="32,15 47,41 17,41"
              stroke={palette.facet}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <line x1="32" y1="5" x2="32" y2="15" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="8" y1="18.5" x2="32" y2="15" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="56" y1="18.5" x2="32" y2="15" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="8" y1="45.5" x2="17" y2="41" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="56" y1="45.5" x2="47" y2="41" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="32" y1="59" x2="17" y2="41" stroke={palette.facet} strokeWidth="1.2" />
            <line x1="32" y1="59" x2="47" y2="41" stroke={palette.facet} strokeWidth="1.2" />
          </g>
        )}
      </svg>

      <span
        className={`absolute inset-0 flex items-center justify-center font-mono-tabular font-bold tracking-tight ${
          sides === 4 ? 'pt-3' : ''
        } ${compactText} ${variant === 'dropped' ? 'line-through' : ''}`}
        style={{ color: palette.text }}
      >
        {label}
      </span>
    </div>
  );
};
