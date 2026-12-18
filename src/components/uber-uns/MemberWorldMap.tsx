"use client";

import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import worldAtlas from "world-atlas/countries-110m.json";

/**
 * World map highlighting the countries of origin of our members.
 * Keys are the English names used in world-atlas, values a Tailwind fill class.
 */
export interface MemberWorldMapProps {
  /** English country name (world-atlas) → { label (German), Tailwind fill class } */
  highlighted: Record<string, { label: string; fillClass: string }>;
}

export default function MemberWorldMap({ highlighted }: MemberWorldMapProps) {
  return (
    <ComposableMap
      projection="geoEqualEarth"
      projectionConfig={{ scale: 170, center: [15, 15] }}
      width={800}
      height={420}
      className="h-auto w-full"
      role="img"
      aria-label={`Weltkarte mit den Herkunftsländern unserer Mitglieder: ${Object.values(
        highlighted,
      )
        .map((c) => c.label)
        .join(", ")}`}
    >
      <Geographies geography={worldAtlas}>
        {({ geographies }) =>
          geographies.map((geo) => {
            const match = highlighted[geo.properties.name as string];
            return (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                className={`stroke-white ${match ? match.fillClass : "fill-sand-200"}`}
                strokeWidth={0.5}
                style={{
                  default: { outline: "none" },
                  hover: {
                    outline: "none",
                    opacity: match ? 0.85 : 1,
                  },
                  pressed: { outline: "none" },
                }}
              >
                {match && <title>{match.label}</title>}
              </Geography>
            );
          })
        }
      </Geographies>
    </ComposableMap>
  );
}
