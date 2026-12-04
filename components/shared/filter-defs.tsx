export function FilterDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute size-0 overflow-hidden"
    >
      <defs>
        <filter id="portfolio-sticker" colorInterpolationFilters="sRGB">
          <feMorphology
            in="SourceAlpha"
            result="dilate"
            operator="dilate"
            radius="2"
          />
          <feFlood floodColor="#e8b765" result="outlinecolor" />
          <feTurbulence
            baseFrequency="0.03"
            seed="1"
            numOctaves="3"
            type="turbulence"
            result="turb"
          />
          <feComposite in="turb" in2="dilate" operator="in" result="outline" />
          <feComposite
            in="outlinecolor"
            in2="dilate"
            operator="in"
            result="outlineflat"
          />
          <feMerge result="merged">
            <feMergeNode in="outlineflat" />
            <feMergeNode in="outline" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
          <feSpecularLighting
            result="lighting"
            in="blur"
            surfaceScale="5"
            specularConstant="0.5"
            specularExponent="120"
            lightingColor="#ffffff"
          >
            <fePointLight x="50" y="50" z="300" />
          </feSpecularLighting>
          <feComposite
            in="lighting"
            in2="SourceAlpha"
            operator="in"
            result="composite"
          />
          <feComposite
            in="merged"
            in2="composite"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="1"
            k4="0"
            result="litPaint"
          />
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="2"
            floodColor="#000000"
            floodOpacity="0.5"
          />
        </filter>
      </defs>
    </svg>
  );
}
