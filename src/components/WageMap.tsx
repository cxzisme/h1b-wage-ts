"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Map, {
  Layer,
  NavigationControl,
  Source,
  type FillLayer,
  type LineLayer,
  type MapLayerMouseEvent,
  type MapRef,
} from "react-map-gl/maplibre";
import { Loader2 } from "lucide-react";
import type { Soc } from "@/lib/socs";
import { LEVEL_COLORS, type WageLevel } from "@/lib/colors";
import { classify, padFips, type WageMap as WageMapData } from "@/lib/wageLevel";

const MAP_STYLE = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";
const COUNTIES_URL = "/counties.geo.json";

type CountyFeature = {
  type: "Feature";
  id?: string | number;
  properties?: { STATE?: string; COUNTY?: string; GEO_ID?: string; NAME?: string } & Record<string, unknown>;
  geometry: unknown;
};
type FeatureCollection = {
  type: "FeatureCollection";
  features: CountyFeature[];
};

const fillLayer: FillLayer = {
  id: "counties-fill",
  type: "fill",
  source: "counties",
  paint: {
    "fill-color": [
      "match",
      ["coalesce", ["feature-state", "level"], "NONE"],
      "L4", LEVEL_COLORS.L4,
      "L3", LEVEL_COLORS.L3,
      "L2", LEVEL_COLORS.L2,
      "L1", LEVEL_COLORS.L1,
      LEVEL_COLORS.NONE,
    ],
    "fill-opacity": [
      "case",
      ["boolean", ["feature-state", "hover"], false], 0.95,
      ["boolean", ["feature-state", "selected"], false], 0.95,
      0.78,
    ],
  },
};

const outlineLayer: LineLayer = {
  id: "counties-outline",
  type: "line",
  source: "counties",
  paint: {
    "line-color": "#0b1020",
    "line-width": 0.4,
  },
};

const selectedLayer: LineLayer = {
  id: "counties-selected",
  type: "line",
  source: "counties",
  paint: {
    "line-color": "#f8fafc",
    "line-width": [
      "case",
      ["boolean", ["feature-state", "selected"], false], 2,
      0,
    ],
  },
};

export function WageMap({
  soc,
  salary,
  selectedFips,
  onSelect,
}: {
  soc: Soc;
  salary: number;
  selectedFips: string | null;
  onSelect: (fips: string | null) => void;
}) {
  const mapRef = useRef<MapRef | null>(null);
  const [counties, setCounties] = useState<FeatureCollection | null>(null);
  const [wages, setWages] = useState<WageMapData | null>(null);
  const [loadingWages, setLoadingWages] = useState(false);
  const [hoverFips, setHoverFips] = useState<string | null>(null);

  // Load county polygons once
  useEffect(() => {
    let cancelled = false;
    fetch(COUNTIES_URL)
      .then((r) => r.json())
      .then((data: FeatureCollection) => {
        for (const f of data.features) {
          if (f.id == null) {
            const s = f.properties?.STATE ?? "";
            const c = f.properties?.COUNTY ?? "";
            if (s && c) f.id = `${s}${c}`;
            else if (f.properties?.GEO_ID) f.id = f.properties.GEO_ID.slice(-5);
          }
        }
        if (!cancelled) setCounties(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Load wage data when SOC changes
  useEffect(() => {
    let cancelled = false;
    setLoadingWages(true);
    fetch(`/jobs/${soc.base}.json`)
      .then((r) => r.json())
      .then((data: WageMapData) => {
        if (!cancelled) setWages(data);
      })
      .catch(() => {
        if (!cancelled) setWages({});
      })
      .finally(() => {
        if (!cancelled) setLoadingWages(false);
      });
    return () => {
      cancelled = true;
    };
  }, [soc.base]);

  // Push level state into MapLibre feature state whenever wages or salary change
  const fipsList = useMemo(() => {
    if (!counties) return [] as string[];
    return counties.features
      .map((f) => (f.id != null ? padFips(String(f.id)) : null))
      .filter((v): v is string => !!v);
  }, [counties]);

  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    if (!fipsList.length || !wages) return;

    const apply = () => {
      for (const fips of fipsList) {
        const w = wages[fips];
        const level: WageLevel = classify(salary, w);
        map.setFeatureState({ source: "counties", id: fips }, { level });
      }
    };

    if (map.isStyleLoaded()) apply();
    else map.once("idle", apply);
  }, [fipsList, wages, salary]);

  // Selected outline state
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    for (const fips of fipsList) {
      map.setFeatureState({ source: "counties", id: fips }, { selected: fips === selectedFips });
    }
  }, [fipsList, selectedFips]);

  const onClick = useCallback(
    (e: MapLayerMouseEvent) => {
      const f = e.features?.[0];
      if (!f || f.id == null) {
        onSelect(null);
        return;
      }
      onSelect(padFips(String(f.id)));
    },
    [onSelect],
  );

  const onMouseMove = useCallback(
    (e: MapLayerMouseEvent) => {
      const map = mapRef.current?.getMap();
      const f = e.features?.[0];
      const next = f?.id != null ? padFips(String(f.id)) : null;
      if (next === hoverFips) return;
      if (map) {
        if (hoverFips) map.setFeatureState({ source: "counties", id: hoverFips }, { hover: false });
        if (next) map.setFeatureState({ source: "counties", id: next }, { hover: true });
      }
      setHoverFips(next);
    },
    [hoverFips],
  );

  const onMouseLeave = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (map && hoverFips) {
      map.setFeatureState({ source: "counties", id: hoverFips }, { hover: false });
    }
    setHoverFips(null);
  }, [hoverFips]);

  return (
    <div className="absolute inset-0">
      <Map
        ref={mapRef}
        initialViewState={{ longitude: -96, latitude: 38.5, zoom: 3.4 }}
        mapStyle={MAP_STYLE}
        interactiveLayerIds={["counties-fill"]}
        onClick={onClick}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        cursor={hoverFips ? "pointer" : "grab"}
      >
        <NavigationControl position="top-right" showCompass={false} />
        {counties && (
          <Source id="counties" type="geojson" data={counties}>
            <Layer {...fillLayer} />
            <Layer {...outlineLayer} />
            <Layer {...selectedLayer} />
          </Source>
        )}
      </Map>
      {(loadingWages || !counties) && (
        <div className="pointer-events-none absolute inset-x-0 top-4 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-border bg-bg-surface/90 px-3 py-1.5 text-xs text-text-muted shadow backdrop-blur">
            <Loader2 size={14} className="animate-spin" />
            Loading {!counties ? "county map" : "wage data"}…
          </div>
        </div>
      )}
    </div>
  );
}
