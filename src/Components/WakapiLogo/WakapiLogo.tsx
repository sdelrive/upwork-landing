// src/components/WakapiLogoSvg.tsx
import React from "react";

type Props = {
  height?: number;
  brandColor?: string;   // color de "wakapi"
  taglineColor?: string; // color del texto chico
  className?: string;
};

const WakapiLogoSvg: React.FC<Props> = ({
  height = 40,
  brandColor = "#0ECB6A",     // ajustá al verde exacto si tenés su código
  taglineColor = "#0ECB6A",
  className,
}) => {
  // relación aproximada del arte
  const viewBoxWidth = 600;
  const viewBoxHeight = 120;

  return (
    <svg
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      height={height}
      className={className}
      role="img"
      aria-label="wakapi — Software Services & Solutions"
    >
      {/* Marca principal (texto grueso en minúsculas) */}
      <text
        x="100"
        y="78"
        fontFamily="Inter, Poppins, Segoe UI, Roboto, Arial, sans-serif"
        fontWeight={900}
        fontSize="84"
        fill={brandColor}
        letterSpacing="-1"
      >
        wakapi
      </text>

      {/* Tagline a la derecha, en 3 líneas */}
      <g transform="translate(430, 30)">
        <text
          x="0"
          y="0"
          fontFamily="Inter, Poppins, Segoe UI, Roboto, Arial, sans-serif"
          fontWeight={600}
          fontSize="20"
          fill={taglineColor}
        >
          Software
        </text>
        <text
          x="0"
          y="28"
          fontFamily="Inter, Poppins, Segoe UI, Roboto, Arial, sans-serif"
          fontWeight={600}
          fontSize="20"
          fill={taglineColor}
        >
          Services &
        </text>
        <text
          x="0"
          y="56"
          fontFamily="Inter, Poppins, Segoe UI, Roboto, Arial, sans-serif"
          fontWeight={600}
          fontSize="20"
          fill={taglineColor}
        >
          Solutions
        </text>
      </g>
    </svg>
  );
};

export default WakapiLogoSvg;
