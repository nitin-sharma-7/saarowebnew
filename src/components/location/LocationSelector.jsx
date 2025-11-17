"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { IoLocationOutline, IoClose } from "react-icons/io5";
import {
  SUPPORTED_CITIES,
  isSupportedCity,
  getSupportedCityMatch,
} from "@/constants/cities";

// Simple debounce
function useDebounced(value, delay = 300) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setV(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return v;
}

// Convert OSM address object to a concise Indian city/area string
function labelFromOsm(addr = {}) {
  const area =
    addr.suburb ||
    addr.neighbourhood ||
    addr.hamlet ||
    addr.village ||
    addr.town ||
    "";
  const city =
    addr.city ||
    addr.town ||
    addr.village ||
    addr.municipality ||
    addr.county ||
    "";
  const state = addr.state || "";
  const parts = [area, city].filter(Boolean);
  const tail = state ? `, ${state}` : "";
  return parts.length ? parts.join(", ") + tail : city || state || "";
}

// Parse Google address_components into area/city/state
function parseGoogleAddressComponents(components = []) {
  const byType = (type) =>
    components.find((c) => (c.types || []).includes(type))?.long_name || "";
  const area =
    byType("sublocality") || byType("neighborhood") || byType("locality");
  const city =
    byType("locality") ||
    byType("administrative_area_level_2") ||
    byType("administrative_area_level_1");
  const state = byType("administrative_area_level_1");
  const label = [area || city, state].filter(Boolean).join(", ");
  return { area, city, state, label };
}

function persistLocation(loc) {
  try {
    localStorage.setItem("userLocation", JSON.stringify(loc));
  } catch {}
}

function readPersistedLocation() {
  try {
    const raw = localStorage.getItem("userLocation");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// recent locations (up to 5)
function addRecent(loc) {
  try {
    const raw = localStorage.getItem("recentLocations");
    const arr = raw ? JSON.parse(raw) : [];
    const key = `${loc.city}|${loc.area}|${loc.lat}|${loc.lon}`;
    const next = [
      loc,
      ...arr.filter((r) => `${r.city}|${r.area}|${r.lat}|${r.lon}` !== key),
    ].slice(0, 5);
    localStorage.setItem("recentLocations", JSON.stringify(next));
  } catch {}
}
function getRecents() {
  try {
    return JSON.parse(localStorage.getItem("recentLocations") || "[]");
  } catch {
    return [];
  }
}

// Map common synonyms to supported cities to keep URLs consistent
const CITY_SYNONYMS = new Map([
  ["bengaluru", "Bangalore"],
  ["bangalore", "Bangalore"],
  ["bombay", "Mumbai"],
  ["mumbai", "Mumbai"],
  ["new delhi", "Delhi"],
  ["ncr", "Delhi"],
  ["calcutta", "Kolkata"],
  ["kolkata", "Kolkata"],
  ["jaipur", "Jaipur"],
]);

function toSupportedCity(name) {
  const key = (name || "").toString().trim().toLowerCase();
  if (!key) return "";
  if (CITY_SYNONYMS.has(key)) return CITY_SYNONYMS.get(key);
  const found = (SUPPORTED_CITIES || []).find((c) => c.toLowerCase() === key);
  return found || name;
}

const N_BASE = "https://nominatim.openstreetmap.org"; // fallback only
// Use server proxy to keep GOOGLE_MAPS_API key private
const USE_PROXY = true;

export default function LocationSelector({
  value,
  onSelect,
  placeholder = "Select location",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [recents, setRecents] = useState([]);
  const debounced = useDebounced(query, 350);
  const panelRef = useRef(null);
  const sessionTokenRef = useRef(null);
  const getSessionToken = () => {
    if (!sessionTokenRef.current) {
      sessionTokenRef.current = Math.random().toString(36).slice(2);
    }
    return sessionTokenRef.current;
  };
  const [biasLoc, setBiasLoc] = useState(null); // {lat, lon}
  const [activeIndex, setActiveIndex] = useState(-1);
  const [showUnavailablePopup, setShowUnavailablePopup] = useState(false);
  const [unavailableCity, setUnavailableCity] = useState("");

  // Keyboard navigation similar to Google Maps search
  const handleKeyDown = (e) => {
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => {
        const next = i + 1;
        return next >= results.length ? 0 : next;
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => {
        const next = i - 1;
        return next < 0 ? Math.max(results.length - 1, -1) : next;
      });
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && activeIndex < results.length) {
        e.preventDefault();
        pick(results[activeIndex]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  // reset highlight when results or query changes
  useEffect(() => {
    setActiveIndex(results.length ? 0 : -1);
  }, [results]);

  const renderHighlight = (text) => {
    const t = (text || "").toString();
    const q = (query || "").toString().trim();
    if (!q) return t;
    const idx = t.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return t;
    const before = t.slice(0, idx);
    const match = t.slice(idx, idx + q.length);
    const after = t.slice(idx + q.length);
    return (
      <span>
        {before}
        <span className="bg-yellow-100">{match}</span>
        {after}
      </span>
    );
  };

  const currentLabel = useMemo(
    () => value?.label || value?.city || value || "Jaipur",
    [value]
  );

  // Close on outside click
  useEffect(() => {
    function onClick(e) {
      if (!panelRef.current) return;
      if (!panelRef.current.contains(e.target)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  // Initial: load from storage or geolocate
  useEffect(() => {
    const persisted = readPersistedLocation();
    setRecents(getRecents());
    if (
      persisted &&
      persisted.lat &&
      persisted.lon &&
      (persisted.lat !== 0 || persisted.lon !== 0)
    ) {
      setBiasLoc({ lat: persisted.lat, lon: persisted.lon });
    }
    if (persisted && onSelect) onSelect(persisted, { silent: true });
    else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const { latitude, longitude } = pos.coords;
            let loc = null;
            if (USE_PROXY) {
              const gUrl = `/api/maps/geocode?latlng=${latitude},${longitude}`;
              const gRes = await fetch(gUrl);
              const gData = await gRes.json();
              const comp = gData?.results?.[0]?.address_components || [];
              const parsed = parseGoogleAddressComponents(comp);
              loc = {
                lat: latitude,
                lon: longitude,
                city: toSupportedCity(parsed.city || ""),
                area: parsed.area || "",
                label:
                  parsed.label || gData?.results?.[0]?.formatted_address || "",
              };
            } else {
              const url = `${N_BASE}/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1`;
              const res = await fetch(url, {
                headers: { Accept: "application/json" },
              });
              const data = await res.json();
              loc = {
                lat: latitude,
                lon: longitude,
                city: toSupportedCity(
                  data?.address?.city ||
                    data?.address?.town ||
                    data?.address?.state ||
                    ""
                ),
                area:
                  data?.address?.suburb || data?.address?.neighbourhood || "",
                label: labelFromOsm(data?.address),
              };
            }
            persistLocation(loc);
            addRecent(loc);
            setRecents(getRecents());
            setBiasLoc({ lat: latitude, lon: longitude });
            onSelect && onSelect(loc, { silent: true });
          } catch {}
        },
        async () => {
          // Fallback to IP-based detection when denied or unavailable
          try {
            const res = await fetch("https://ipapi.co/json/");
            const data = await res.json();
            const cityName = toSupportedCity(data?.city || "");
            if (cityName) {
              const loc = {
                lat: 0,
                lon: 0,
                city: cityName,
                area: "",
                label: cityName,
              };
              persistLocation(loc);
              addRecent(loc);
              setRecents(getRecents());
              onSelect && onSelect(loc, { silent: true });
            }
          } catch {}
        }
      );
    } else {
      // No geolocation API, try IP-based
      (async () => {
        try {
          const res = await fetch("https://ipapi.co/json/");
          const data = await res.json();
          const cityName = toSupportedCity(data?.city || "");
          if (cityName) {
            const loc = {
              lat: 0,
              lon: 0,
              city: cityName,
              area: "",
              label: cityName,
            };
            persistLocation(loc);
            addRecent(loc);
            setRecents(getRecents());
            onSelect && onSelect(loc, { silent: true });
          }
        } catch {}
      })();
    }
    // run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Search locations
  useEffect(() => {
    async function run() {
      if (!debounced) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        if (USE_PROXY) {
          const token = getSessionToken();
          // Determine bias for this run. Prefer existing biasLoc; otherwise geocode selected city immediately and also persist to state for future runs.
          let bias =
            biasLoc && (biasLoc.lat || biasLoc.lon)
              ? { lat: biasLoc.lat, lon: biasLoc.lon }
              : null;
          if (!bias && value?.city) {
            try {
              const geoUrl = `/api/maps/geocode?address=${encodeURIComponent(
                value.city
              )}`;
              const g = await fetch(geoUrl).then((r) => r.json());
              const first = g?.results?.[0]?.geometry?.location;
              if (first) {
                bias = { lat: first.lat, lon: first.lng };
                // Persist for subsequent searches
                setBiasLoc({ lat: first.lat, lon: first.lng });
              }
            } catch {
              /* ignore */
            }
          }
          const hasBias = !!(bias && (bias.lat || bias.lon));
          const shortQuery = (debounced || "").trim();
          const lettersOnlyLen = shortQuery.replace(/\s+/g, "").length;
          const isVeryShort = lettersOnlyLen > 0 && lettersOnlyLen <= 3;

          // For 1-2 letters, mirror Google Maps: use Nearby Search around the user with the keyword
          if (hasBias && isVeryShort) {
            try {
              const nUrl = `/api/maps/nearby?location=${bias.lat},${
                bias.lon
              }&rankby=distance&keyword=${encodeURIComponent(shortQuery)}`;
              const nRes = await fetch(nUrl);
              const nData = await nRes.json();
              const items = (nData?.results || []).map((pl) => ({
                place_id: pl.place_id,
                label: [pl.name, pl.vicinity].filter(Boolean).join(", "),
                city: "",
                area: "",
                mainText: pl.name || "",
                secondaryText: pl.vicinity || "",
                lat: pl.geometry?.location?.lat,
                lon: pl.geometry?.location?.lng,
                isGoogle: true,
              }));
              // Always fetch autocomplete and merge with nearby results for short queries
              const locParamAuto = `&location=${bias.lat},${bias.lon}&radius=10000`; // 10km radius
              const aUrl = `/api/maps/autocomplete?input=${encodeURIComponent(
                debounced
              )}&components=country:in&language=en&region=IN&sessiontoken=${token}${locParamAuto}`;
              const aRes = await fetch(aUrl);
              const aData = await aRes.json();
              const predsA = (aData?.predictions || []).map((p) => ({
                place_id: p.place_id,
                label: p.description,
                city: "",
                area: "",
                mainText: p.structured_formatting?.main_text || "",
                secondaryText: p.structured_formatting?.secondary_text || "",
                isGoogle: true,
              }));
              // Also fetch establishment predictions separately (addresses vs places)
              let predsEst = [];
              try {
                const aUrlEst = `/api/maps/autocomplete?input=${encodeURIComponent(
                  debounced
                )}&components=country:in&language=en&region=IN&sessiontoken=${token}${locParamAuto}&types=establishment`;
                const aResEst = await fetch(aUrlEst);
                const aDataEst = await aResEst.json();
                predsEst = (aDataEst?.predictions || []).map((p) => ({
                  place_id: p.place_id,
                  label: p.description,
                  city: "",
                  area: "",
                  mainText: p.structured_formatting?.main_text || "",
                  secondaryText: p.structured_formatting?.secondary_text || "",
                  isGoogle: true,
                }));
              } catch {}
              // Fetch Text Search as well to better interpret spaced or fragmented inputs like "m g"
              let tsResults = [];
              try {
                const tsUrl = `/api/maps/textsearch?query=${encodeURIComponent(
                  shortQuery
                )}&location=${bias.lat},${bias.lon}&radius=10000`;
                const tsRes = await fetch(tsUrl);
                const tsData = await tsRes.json();
                const tsItems = (tsData?.results || []).map((pl) => ({
                  place_id: pl.place_id,
                  label: [pl.name, pl.formatted_address]
                    .filter(Boolean)
                    .join(", "),
                  city: "",
                  area: "",
                  mainText: pl.name || "",
                  secondaryText: pl.formatted_address || "",
                  lat: pl.geometry?.location?.lat,
                  lon: pl.geometry?.location?.lng,
                  isGoogle: true,
                }));
                tsResults = tsItems;
              } catch {}
              // Try a letters-only variant (e.g., "mg" for "m g")
              try {
                const lo = shortQuery.replace(/\s+/g, "");
                if (lo && lo !== shortQuery) {
                  const tsUrl2 = `/api/maps/textsearch?query=${encodeURIComponent(
                    lo
                  )}&location=${bias.lat},${bias.lon}&radius=10000`;
                  const tsRes2 = await fetch(tsUrl2);
                  const tsData2 = await tsRes2.json();
                  const tsItems2 = (tsData2?.results || []).map((pl) => ({
                    place_id: pl.place_id,
                    label: [pl.name, pl.formatted_address]
                      .filter(Boolean)
                      .join(", "),
                    city: "",
                    area: "",
                    mainText: pl.name || "",
                    secondaryText: pl.formatted_address || "",
                    lat: pl.geometry?.location?.lat,
                    lon: pl.geometry?.location?.lng,
                    isGoogle: true,
                  }));
                  tsResults = [...tsResults, ...tsItems2];
                }
              } catch {}
              const seen = new Set();
              let merged = [
                ...items,
                ...predsA,
                ...predsEst,
                ...tsResults,
              ].filter((it) => {
                const key = it.place_id || it.label;
                if (seen.has(key)) return false;
                seen.add(key);
                return true;
              });
              // Re-rank similar to Google: token coverage + contiguous letters-only match + proximity to bias
              try {
                const tokens = shortQuery
                  .toLowerCase()
                  .split(/\s+/)
                  .filter(Boolean);
                const lettersOnly = shortQuery
                  .replace(/\s+/g, "")
                  .toLowerCase();
                const hasBiasCoords = !!(bias && (bias.lat || bias.lon));
                const R = 6371; // km
                const toRad = (d) => (d * Math.PI) / 180;
                const distKm = (a, b) => {
                  if (!a || !b) return Infinity;
                  const dLat = toRad((b.lat || 0) - (a.lat || 0));
                  const dLon = toRad((b.lon || 0) - (a.lon || 0));
                  const la1 = toRad(a.lat || 0);
                  const la2 = toRad(b.lat || 0);
                  const x =
                    Math.sin(dLat / 2) ** 2 +
                    Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
                  return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
                };
                const score = (it) => {
                  const main = (it.mainText || it.label || "").toLowerCase();
                  const sec = (it.secondaryText || "").toLowerCase();
                  let matchScore = 0;
                  tokens.forEach((t) => {
                    if (t && (main.includes(t) || sec.includes(t)))
                      matchScore += 1;
                  });
                  const contiguous =
                    lettersOnly &&
                    (main.replace(/\s+/g, "").includes(lettersOnly) ||
                      sec.replace(/\s+/g, "").includes(lettersOnly))
                      ? 1
                      : 0;
                  let proximity = 0;
                  if (hasBiasCoords && it.lat && it.lon) {
                    const d = distKm(
                      { lat: bias.lat, lon: bias.lon },
                      { lat: it.lat, lon: it.lon }
                    );
                    proximity = Math.max(0, 200 - Math.min(200, d)); // closer is better
                  }
                  return matchScore * 50 + contiguous * 80 + proximity;
                };
                merged.sort((a, b) => score(b) - score(a));
              } catch {}
              setResults(merged.slice(0, 10));
              setLoading(false);
              return;
            } catch {}
          }

          const isShort = shortQuery.length < 3;
          // Use location bias without strict bounds so Google can surface popular localities as well
          const locParam = hasBias
            ? `&location=${bias.lat},${bias.lon}&radius=${
                isShort ? 8000 : 20000
              }`
            : "";
          // Let Google blend localities and places: do not force types filter
          const url = `/api/maps/autocomplete?input=${encodeURIComponent(
            debounced
          )}&components=country:in&language=en&region=IN&sessiontoken=${token}${locParam}`;
          const res = await fetch(url);
          const data = await res.json();
          let preds = (data?.predictions || []).map((p) => ({
            place_id: p.place_id,
            label: p.description,
            city: "",
            area: "",
            mainText: p.structured_formatting?.main_text || "",
            secondaryText: p.structured_formatting?.secondary_text || "",
            isGoogle: true,
          }));
          // Ensure at least 3-4 suggestions by augmenting with Nearby if needed
          if (
            preds.length < 4 &&
            hasBias &&
            shortQuery.length <= 2 &&
            shortQuery.length > 0
          ) {
            try {
              const nUrl2 = `/api/maps/nearby?location=${bias.lat},${
                bias.lon
              }&rankby=distance&keyword=${encodeURIComponent(shortQuery)}`;
              const nRes2 = await fetch(nUrl2);
              const nData2 = await nRes2.json();
              const items2 = (nData2?.results || []).map((pl) => ({
                place_id: pl.place_id,
                label: [pl.name, pl.vicinity].filter(Boolean).join(", "),
                city: "",
                area: "",
                mainText: pl.name || "",
                secondaryText: pl.vicinity || "",
                lat: pl.geometry?.location?.lat,
                lon: pl.geometry?.location?.lng,
                isGoogle: true,
              }));
              const seen2 = new Set(preds.map((p) => p.place_id || p.label));
              const merged2 = [
                ...preds,
                ...items2.filter((it) => !seen2.has(it.place_id || it.label)),
              ];
              preds = merged2;
            } catch {}
          }
          // For very short queries, also merge Text Search results even without bias to capture street names and landmarks
          if (lettersOnlyLen > 0 && lettersOnlyLen <= 3 && preds.length < 6) {
            try {
              const tsParams = hasBias
                ? `&location=${bias.lat},${bias.lon}&radius=10000`
                : "";
              const tsUrl3 = `/api/maps/textsearch?query=${encodeURIComponent(
                shortQuery
              )}${tsParams}`;
              const tsRes3 = await fetch(tsUrl3);
              const tsData3 = await tsRes3.json();
              const textItems = (tsData3?.results || []).map((pl) => ({
                place_id: pl.place_id,
                label: [pl.name, pl.formatted_address]
                  .filter(Boolean)
                  .join(", "),
                city: "",
                area: "",
                mainText: pl.name || "",
                secondaryText: pl.formatted_address || "",
                lat: pl.geometry?.location?.lat,
                lon: pl.geometry?.location?.lng,
                isGoogle: true,
              }));
              // letters-only variant
              const lo2 = shortQuery.replace(/\s+/g, "");
              let textItems2 = [];
              if (lo2 && lo2 !== shortQuery) {
                const tsUrl4 = `/api/maps/textsearch?query=${encodeURIComponent(
                  lo2
                )}${tsParams}`;
                const tsRes4 = await fetch(tsUrl4);
                const tsData4 = await tsRes4.json();
                textItems2 = (tsData4?.results || []).map((pl) => ({
                  place_id: pl.place_id,
                  label: [pl.name, pl.formatted_address]
                    .filter(Boolean)
                    .join(", "),
                  city: "",
                  area: "",
                  mainText: pl.name || "",
                  secondaryText: pl.formatted_address || "",
                  lat: pl.geometry?.location?.lat,
                  lon: pl.geometry?.location?.lng,
                  isGoogle: true,
                }));
              }
              const seen3 = new Set(preds.map((p) => p.place_id || p.label));
              preds = [
                ...preds,
                ...[...textItems, ...textItems2].filter(
                  (it) => !seen3.has(it.place_id || it.label)
                ),
              ];
            } catch {}
          }
          // Re-rank to prioritize typed locality over generic city names
          const typedLower = (debounced || "").trim().toLowerCase();
          const currentCityLower = (value?.city || "").toString().toLowerCase();
          preds.sort((a, b) => {
            const aMain = (a.mainText || a.label || "").toLowerCase();
            const bMain = (b.mainText || b.label || "").toLowerCase();
            const aHas = aMain.includes(typedLower) ? 1 : 0;
            const bHas = bMain.includes(typedLower) ? 1 : 0;
            if (aHas !== bHas) return bHas - aHas;
            // deprioritize items that equal the current city name
            const aCityEq = aMain === currentCityLower ? 1 : 0;
            const bCityEq = bMain === currentCityLower ? 1 : 0;
            if (aCityEq !== bCityEq) return aCityEq - bCityEq;
            return 0;
          });
          // If no meaningful locality match, try Geocoding the typed text (scoped to selected city if available)
          const typed = (debounced || "").toLowerCase();
          const hasTypedInMain = preds.some((pr) =>
            (pr.mainText || pr.label || "").toLowerCase().includes(typed)
          );
          if (!hasTypedInMain) {
            const addr = value?.city
              ? `${debounced}, ${value.city}`
              : debounced;
            const gUrl = `/api/maps/geocode?address=${encodeURIComponent(
              addr
            )}`;
            const gRes = await fetch(gUrl);
            const gData = await gRes.json();
            const first = gData?.results?.[0];
            if (first) {
              preds = [
                {
                  place_id: first.place_id || undefined,
                  label: first.formatted_address,
                  city: "",
                  area: "",
                  mainText:
                    first.address_components?.[0]?.long_name || debounced,
                  secondaryText: first.formatted_address,
                  isGoogle: true,
                  __fromGeocode: true,
                  lat: first.geometry?.location?.lat,
                  lon: first.geometry?.location?.lng,
                },
                ...preds,
              ];
            }
          }

          // If still dominated by city-names, try a bounded geocode around biasLoc
          const tooGeneric =
            preds.length > 0 &&
            preds.slice(0, 3).every((pr) => {
              const t = (pr.mainText || pr.label || "").toLowerCase();
              return t === (value?.city || "").toString().toLowerCase();
            });
          if (tooGeneric && biasLoc && (biasLoc.lat || biasLoc.lon)) {
            const delta = 0.1; // ~11km
            const sw = `${biasLoc.lat - delta},${biasLoc.lon - delta}`;
            const ne = `${biasLoc.lat + delta},${biasLoc.lon + delta}`;
            const gUrl2 = `/api/maps/geocode?address=${encodeURIComponent(
              debounced
            )}&bounds=${sw}|${ne}&region=IN`;
            try {
              const r2 = await fetch(gUrl2);
              const d2 = await r2.json();
              const first2 = d2?.results?.[0];
              if (first2) {
                preds = [
                  {
                    place_id: first2.place_id || undefined,
                    label: first2.formatted_address,
                    city: "",
                    area: "",
                    mainText:
                      first2.address_components?.[0]?.long_name || debounced,
                    secondaryText: first2.formatted_address,
                    isGoogle: true,
                    __fromGeocode: true,
                    lat: first2.geometry?.location?.lat,
                    lon: first2.geometry?.location?.lng,
                  },
                  ...preds,
                ];
              }
            } catch {}
          }
          // Filter results to only show supported cities
          const filteredPreds = preds.filter((pred) => {
            const cityName = pred.mainText || pred.label || "";
            return isSupportedCity(cityName);
          });

          // Popup logic disabled - will be implemented later with proper triggers
          // const searchedCity = (debounced || '').trim();
          // const hasUnsupportedSearch = searchedCity && !isSupportedCity(searchedCity) &&
          //   !filteredPreds.some(p => (p.mainText || p.label || '').toLowerCase().includes(searchedCity.toLowerCase()));
          //
          // if (hasUnsupportedSearch) {
          //   setUnavailableCity(searchedCity);
          //   setShowUnavailablePopup(true);
          // }

          setResults(filteredPreds.slice(0, 10));
        } else {
          let url = `${N_BASE}/search?q=${encodeURIComponent(
            debounced
          )}&format=json&addressdetails=1&limit=10&countrycodes=in`;
          if (
            biasLoc &&
            biasLoc.lat &&
            biasLoc.lon &&
            (biasLoc.lat !== 0 || biasLoc.lon !== 0)
          ) {
            // Bias with a small viewbox (~0.3 deg ~ 30km) but do not strictly bound to allow nearby matches
            const delta = 0.3;
            const left = biasLoc.lon - delta;
            const right = biasLoc.lon + delta;
            const top = biasLoc.lat + delta;
            const bottom = biasLoc.lat - delta;
            url += `&viewbox=${left},${top},${right},${bottom}`;
          }
          const res = await fetch(url, {
            headers: { Accept: "application/json" },
          });
          const json = await res.json();
          const items = (json || [])
            .map((it) => {
              const city = toSupportedCity(
                it.address?.city ||
                  it.address?.town ||
                  it.address?.village ||
                  it.address?.county ||
                  ""
              );
              const state = it.address?.state || "";
              return {
                lat: parseFloat(it.lat),
                lon: parseFloat(it.lon),
                label: it.display_name,
                city,
                area:
                  it.address?.suburb ||
                  it.address?.neighbourhood ||
                  it.address?.hamlet ||
                  "",
                state,
                mainText: city || it.display_name,
                secondaryText: state,
              };
            })
            .filter((item) => isSupportedCity(item.city || item.mainText));

          // Popup logic disabled - will be implemented later with proper triggers
          // const searchedCity = (debounced || '').trim();
          // const hasUnsupportedSearch = searchedCity && !isSupportedCity(searchedCity) &&
          //   !items.some(item => (item.mainText || item.label || '').toLowerCase().includes(searchedCity.toLowerCase()));
          //
          // if (hasUnsupportedSearch) {
          //   setUnavailableCity(searchedCity);
          //   setShowUnavailablePopup(true);
          // }

          setResults(items);
        }
      } catch (e) {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }
    run();
  }, [debounced, biasLoc]);

  // When panel opens with empty query, suggest nearby places (Google Nearby Search)
  useEffect(() => {
    async function fetchNearby() {
      if (!open) return;
      if ((query || "").trim()) return; // only when empty
      if (!biasLoc || !(biasLoc.lat || biasLoc.lon)) return;
      setLoading(true);
      try {
        const url = `/api/maps/nearby?location=${biasLoc.lat},${biasLoc.lon}&radius=3000`;
        const res = await fetch(url);
        const data = await res.json();
        const items = (data?.results || []).map((pl) => ({
          place_id: pl.place_id,
          label: [pl.name, pl.vicinity].filter(Boolean).join(", "),
          city: "",
          area: "",
          mainText: pl.name || "",
          secondaryText: pl.vicinity || "",
          lat: pl.geometry?.location?.lat,
          lon: pl.geometry?.location?.lng,
        }));
        setResults(items);
      } catch {
      } finally {
        setLoading(false);
      }
    }
    fetchNearby();
  }, [open, query, biasLoc]);

  const pick = async (loc) => {
    try {
      let finalLoc = loc;
      if (USE_PROXY && loc?.place_id) {
        const token = getSessionToken();
        const url = `/api/maps/details?place_id=${encodeURIComponent(
          loc.place_id
        )}&fields=geometry,address_component,formatted_address&sessiontoken=${token}`;
        const res = await fetch(url);
        const data = await res.json();
        const geo = data?.result?.geometry?.location;
        const comps = data?.result?.address_components || [];
        const parsed = parseGoogleAddressComponents(comps);
        finalLoc = {
          lat: geo?.lat || 0,
          lon: geo?.lng || 0,
          city: toSupportedCity(parsed.city || ""),
          area: parsed.area || "",
          label: data?.result?.formatted_address || parsed.label || loc.label,
        };
      }
      persistLocation(finalLoc);
      addRecent(finalLoc);
      setRecents(getRecents());
      if (
        finalLoc.lat &&
        finalLoc.lon &&
        (finalLoc.lat !== 0 || finalLoc.lon !== 0)
      ) {
        setBiasLoc({ lat: finalLoc.lat, lon: finalLoc.lon });
      }
      onSelect && onSelect(finalLoc);
      setOpen(false);
    } catch {
      // fallback to direct select
      persistLocation(loc);
      addRecent(loc);
      setRecents(getRecents());
      if (loc.lat && loc.lon && (loc.lat !== 0 || loc.lon !== 0)) {
        setBiasLoc({ lat: loc.lat, lon: loc.lon });
      }
      onSelect && onSelect(loc);
      setOpen(false);
    }
  };

  const useMyLocation = async () => {
    if (!navigator.geolocation) return;
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          if (USE_PROXY) {
            const gUrl = `/api/maps/geocode?latlng=${latitude},${longitude}`;
            const gRes = await fetch(gUrl);
            const gData = await gRes.json();
            const comps = gData?.results?.[0]?.address_components || [];
            const parsed = parseGoogleAddressComponents(comps);
            const loc = {
              lat: latitude,
              lon: longitude,
              city: toSupportedCity(parsed.city || ""),
              area: parsed.area || "",
              label:
                parsed.label || gData?.results?.[0]?.formatted_address || "",
            };
            pick(loc);
          } else {
            const url = `${N_BASE}/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1`;
            const res = await fetch(url, {
              headers: { Accept: "application/json" },
            });
            const data = await res.json();
            const loc = {
              lat: latitude,
              lon: longitude,
              city:
                data?.address?.city ||
                data?.address?.town ||
                data?.address?.state ||
                "",
              area: data?.address?.suburb || data?.address?.neighbourhood || "",
              label: labelFromOsm(data?.address),
            };
            pick(loc);
          }
        } catch (e) {
          setLoading(false);
        }
      },
      () => setLoading(false)
    );
  };

  return (
    <div className={`relative ${className}`} ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center text-purple-600 space-x-1 border-r border-gray-300 pr-2 cursor-pointer"
        title={`Change location from ${currentLabel}`}
      >
        <IoLocationOutline size={22} />
        <span className="text-sm font-medium text-black max-w-[120px] truncate">
          {typeof currentLabel === "object"
            ? currentLabel.label || currentLabel.city || "Jaipur"
            : currentLabel}
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-[110%] z-50 w-[360px] sm:w-[420px] bg-white shadow-xl rounded-lg border border-gray-200 p-3">
          <div className="flex items-center gap-2 border border-gray-300 rounded-md px-2 py-1">
            <IoLocationOutline className="text-purple-600" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search city, area or landmark"
              className="flex-1 outline-none text-sm"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-gray-500 hover:text-black"
              >
                <IoClose />
              </button>
            )}
          </div>

          <div className="mt-3 border-t pt-3 space-y-3 max-h-[60vh] overflow-auto">
            <button
              onClick={useMyLocation}
              className="block w-full text-left text-[#3353CC] font-medium hover:underline"
            >
              Use my location {loading ? "…" : ""}
            </button>
            {value?.city && (
              <button
                onClick={() => pick({ ...value, label: value.city })}
                className="block w-full text-left text-[#3353CC] font-medium hover:underline"
              >
                Search in entire {value.city}
              </button>
            )}
            {/* Supported Cities */}
            {!query && (
              <div>
                <div className="text-[12px] text-gray-500 mb-2">
                  Available cities
                </div>
                <div className="flex flex-wrap gap-2">
                  {(SUPPORTED_CITIES || []).map((c) => (
                    <button
                      key={c}
                      onClick={() =>
                        pick({ city: c, area: "", lat: 0, lon: 0, label: c })
                      }
                      className="px-3 py-1.5 text-xs rounded-full border border-gray-300 hover:border-purple-400 hover:text-purple-700"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Recent locations */}
            {!query && recents?.length > 0 && (
              <div>
                <div className="text-[12px] text-gray-500 mt-3 mb-2">
                  Recent
                </div>
                <div className="space-y-1">
                  {recents.map((r, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 py-2 cursor-pointer hover:bg-gray-50 rounded-md px-2"
                      onClick={() => pick(r)}
                    >
                      <div className="mt-1 text-gray-600">
                        <IoLocationOutline />
                      </div>
                      <div>
                        <div className="font-medium text-sm text-black">
                          {r.area || r.city || r.label || ""}
                        </div>
                        <div className="text-xs text-gray-500">
                          {r.city || ""}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {results.length === 0 && !query && (
              <div className="text-gray-500 text-sm">
                Start typing to search cities or areas across India.
              </div>
            )}

            {results.map((r, idx) => (
              <div
                key={`${r.place_id || `${r.lat}-${r.lon}`}-${idx}`}
                className={`flex items-start gap-3 py-2 cursor-pointer rounded-md px-2 ${
                  idx === activeIndex ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
                onClick={() => pick(r)}
                onMouseEnter={() => setActiveIndex(idx)}
                role="option"
                aria-selected={idx === activeIndex}
              >
                <div className="mt-1 text-gray-600">
                  <IoLocationOutline />
                </div>
                <div>
                  <div className="font-medium text-sm text-black">
                    {renderHighlight(
                      r.mainText || r.city || r.area || r.label || ""
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    {renderHighlight(
                      r.secondaryText || r.state || (!r.city ? r.label : "")
                    )}
                  </div>
                </div>
              </div>
            ))}
            {/* Attribution removed as requested */}
          </div>
        </div>
      )}

      {/* Unavailable City Popup */}
      {showUnavailablePopup && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]"
          onClick={() => setShowUnavailablePopup(false)}
        >
          <div
            className="bg-white rounded-lg p-6 max-w-md mx-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                <IoLocationOutline className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Service Not Available
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Currently, surgery treatments are unavailable for{" "}
                <span className="font-semibold text-gray-700">
                  {unavailableCity}
                </span>
                . Please select from our available cities below.
              </p>

              <div className="mb-4">
                <div className="text-xs text-gray-500 mb-2">
                  Available cities:
                </div>
                <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto">
                  {SUPPORTED_CITIES.slice(0, 12).map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        pick({ city, area: "", lat: 0, lon: 0, label: city });
                        setShowUnavailablePopup(false);
                      }}
                      className="px-2 py-1 text-xs rounded-full border border-gray-300 hover:border-purple-400 hover:text-purple-700 hover:bg-purple-50"
                    >
                      {city}
                    </button>
                  ))}
                </div>
                {SUPPORTED_CITIES.length > 12 && (
                  <div className="text-xs text-gray-400 mt-2">
                    +{SUPPORTED_CITIES.length - 12} more cities available
                  </div>
                )}
              </div>

              <button
                onClick={() => setShowUnavailablePopup(false)}
                className="w-full bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
