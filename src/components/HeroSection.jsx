"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { IoSearch } from "react-icons/io5";
import { useRouter } from "next/navigation";
import LocationSelector from "./location/LocationSelector";
import { surgeryData } from "@/components/data/surgeryData";

const HeroSection = ({ onBookClick }) => {
  const router = useRouter();
  const [city, setCity] = useState("Jaipur");
  const [query, setQuery] = useState("");
  const [showSuggest, setShowSuggest] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [isFocused, setIsFocused] = useState(false);
  const selectingRef = useRef(false); // avoid closing on blur while tapping a suggestion

  // debounce query
  const [debouncedQ, setDebouncedQ] = useState("");
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQ(query), 250);
    return () => clearTimeout(id);
  }, [query]);

  // Build maps for quick lookup like header
  const titleToSlug = useMemo(
    () =>
      new Map(
        surgeryData.map((s) => [s.conditionTitle || s.key || s.title, s.slug])
      ),
    []
  );
  const titleToKey = useMemo(
    () =>
      new Map(
        surgeryData.map((s) => [s.conditionTitle || s.key || s.title, s.key])
      ),
    []
  );
  const searchItems = useMemo(
    () =>
      surgeryData.map((s) => ({
        display: s.conditionTitle || s.key || s.title,
        slug: s.slug,
        keyVal: s.key,
      })),
    []
  );
  const topSearches = useMemo(
    () => searchItems.slice(0, 3),
    [searchItems.length]
  );

  useEffect(() => {
    const q = (debouncedQ || "").trim().toLowerCase();
    if (!q) {
      if (isFocused) {
        setSuggestions(topSearches);
        setShowSuggest(true);
      } else {
        setSuggestions([]);
        setShowSuggest(false);
      }
      setHighlightIdx(-1);
      return;
    }
    const filtered = searchItems
      .filter(
        (it) =>
          (it.display || "").toLowerCase().includes(q) ||
          (it.keyVal || "").toLowerCase().includes(q)
      )
      .slice(0, 8);
    setSuggestions(filtered);
    setShowSuggest(true);
    setHighlightIdx(-1);
  }, [debouncedQ, isFocused, topSearches, searchItems]);

  const getSuggestionHref = (item) => {
    const c = (city || "").toString().trim().toLowerCase() || "jaipur";
    const name = (item?.display || "").toString();
    const resolvedSlug = item?.slug || titleToSlug.get(name) || "";
    const resolvedKey = item?.keyVal || titleToKey.get(name) || "";
    if (resolvedSlug) return `/${resolvedSlug}/${encodeURIComponent(c)}`;
    if (resolvedKey)
      return `/doctors/${encodeURIComponent(resolvedKey)}/${encodeURIComponent(
        c
      )}`;
    const q = name || query || "";
    return q
      ? `/doctors/${encodeURIComponent(q)}/${encodeURIComponent(c)}`
      : `/doctors/city/${encodeURIComponent(c)}`;
  };

  const selectSuggestion = (item) => {
    // preserve keyboard Enter behavior
    const href = getSuggestionHref(item);
    try {
      const name = (item?.display || "").toString();
      const resolvedSlug = item?.slug || titleToSlug.get(name) || "";
      const resolvedKey = item?.keyVal || titleToKey.get(name) || "";
      if (resolvedSlug || resolvedKey) {
        localStorage.setItem(
          "lastSurgery",
          JSON.stringify({
            slug: resolvedSlug || undefined,
            key: resolvedKey || "",
          })
        );
      }
    } catch {}
    router.push(href);
    setShowSuggest(false);
  };

  const renderHighlight = (text, q) => {
    const str = (text || "").toString();
    const queryStr = (q || "").trim();
    if (!queryStr) return str;
    const idx = str.toLowerCase().indexOf(queryStr.toLowerCase());
    if (idx === -1) return str;
    const before = str.slice(0, idx);
    const match = str.slice(idx, idx + queryStr.length);
    const after = str.slice(idx + queryStr.length);
    return (
      <>
        {before}
        <mark className="bg-yellow-200 text-black rounded px-0.5">{match}</mark>
        {after}
      </>
    );
  };

  // Recent searches helpers (optional but keeps parity)
  const saveRecent = (q) => {
    const key = (q || "").toString().trim();
    if (!key) return;
    try {
      const arr = JSON.parse(localStorage.getItem("recentSearches") || "[]");
      const next = [key, ...arr.filter((x) => x !== key)].slice(0, 6);
      localStorage.setItem("recentSearches", JSON.stringify(next));
    } catch {}
  };

  const onLocationSelect = (loc) => {
    const nextCity = (loc?.city || loc?.label || city || "Jaipur").toString();
    setCity(nextCity);
  };

  const goSearch = () => {
    const c = (city || "").toString().trim().toLowerCase();
    const q = (query || "").toString().trim();
    if (!c) return;

    if (q) {
      try {
        saveRecent(q);
      } catch {}
    }

    // Try to match against known treatments to mirror header behavior
    const lcQ = q.toLowerCase();
    let matchedSlug = null;
    let matchedKey = null;
    for (const s of surgeryData) {
      const title = (s.conditionTitle || s.key || s.title || "").toString();
      const key = (s.key || "").toString();
      const slug = (s.slug || "").toString();
      if (
        title.toLowerCase() === lcQ ||
        key.toLowerCase() === lcQ ||
        slug.toLowerCase() === lcQ
      ) {
        matchedSlug = slug || null;
        matchedKey = key || null;
        break;
      }
    }

    if (matchedSlug) {
      try {
        localStorage.setItem(
          "lastSurgery",
          JSON.stringify({ slug: matchedSlug, key: matchedKey || "" })
        );
      } catch {}
      router.push(`/${matchedSlug}/${encodeURIComponent(c)}`);
      return;
    }
    if (matchedKey) {
      try {
        localStorage.setItem(
          "lastSurgery",
          JSON.stringify({ key: matchedKey })
        );
      } catch {}
      router.push(
        `/doctors/${encodeURIComponent(matchedKey)}/${encodeURIComponent(c)}`
      );
      return;
    }

    // Fallback: free-text treatment
    const url = q
      ? `/doctors/${encodeURIComponent(q)}/${encodeURIComponent(c)}`
      : `/doctors/city/${encodeURIComponent(c)}`;
    router.push(url);
  };
  return (
    <section className="relative w-full min-h-screen pt-2 md:pt-2">
      <div
        className="relative -mt-5 m-4 min-h-[calc(100vh-42px-2rem)] md:min-h-[calc(100vh-76px-2rem)] bg-white rounded-2xl border border-gray-200 overflow-hidden"
        style={{
          backgroundImage: "radial-gradient(#e5e5e5 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        {/* Mobile: Location + Search block with suggestions */}
        <div className="mt-6 w-full max-w-md mx-auto sm:hidden p-2">
          <div className="relative flex items-center border border-purple-300 rounded-[32px] h-[44px] px-2 bg-white">
            <LocationSelector
              value={{ city, label: city }}
              onSelect={onLocationSelect}
              className="h-full flex items-center shrink-0"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => {
                setIsFocused(true);
                if (!(query || "").trim()) {
                  setSuggestions(topSearches);
                  setShowSuggest(true);
                }
              }}
              placeholder="Search doctors, treatments, etc."
              className="flex-1 min-w-0 pl-2 text-sm bg-transparent text-black placeholder-gray-500 focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setHighlightIdx((idx) =>
                    Math.min(
                      (idx < 0 ? -1 : idx) + 1,
                      Math.max(0, suggestions.length - 1)
                    )
                  );
                  return;
                }
                if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setHighlightIdx((idx) =>
                    Math.max((idx < 0 ? 0 : idx) - 1, -1)
                  );
                  return;
                }
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (highlightIdx >= 0 && suggestions[highlightIdx]) {
                    selectSuggestion(suggestions[highlightIdx]);
                  } else {
                    goSearch();
                  }
                  return;
                }
                if (e.key === "Escape") {
                  setShowSuggest(false);
                  return;
                }
              }}
              onBlur={() =>
                setTimeout(() => {
                  if (selectingRef.current) {
                    // a suggestion is being tapped; don't close yet
                    return;
                  }
                  setShowSuggest(false);
                  setIsFocused(false);
                }, 120)
              }
            />
            <button
              type="button"
              onClick={goSearch}
              className="flex items-center justify-center w-9 h-9 rounded-full text-[#8F6CB4] hover:bg-purple-50 shrink-0"
              aria-label="Search"
            >
              <IoSearch size={18} />
            </button>

            {showSuggest && (
              <div className="absolute left-2 right-2 top-[110%] bg-white border border-gray-200 shadow-lg rounded-lg z-50 py-1">
                <div className="px-3 py-2 text-[12px] text-gray-500">
                  {(debouncedQ || "").trim()
                    ? "Suggested treatments"
                    : "Top searches"}
                </div>
                {suggestions.length > 0 && (
                  <ul className="max-h-64 overflow-auto">
                    {suggestions.map((it, i) => {
                      const href = getSuggestionHref(it);
                      const go = (e, doPrevent = true) => {
                        selectingRef.current = true;
                        if (doPrevent) e.preventDefault();
                        try {
                          const name = (it?.display || "").toString();
                          const resolvedSlug =
                            it?.slug || titleToSlug.get(name) || "";
                          const resolvedKey =
                            it?.keyVal || titleToKey.get(name) || "";
                          if (resolvedSlug || resolvedKey) {
                            localStorage.setItem(
                              "lastSurgery",
                              JSON.stringify({
                                slug: resolvedSlug || undefined,
                                key: resolvedKey || "",
                              })
                            );
                          }
                        } catch {}
                        setShowSuggest(false);
                        router.push(href);
                      };
                      return (
                        <li key={`${it.slug || it.keyVal}-hs-${i}`}>
                          <Link
                            prefetch
                            href={href}
                            onMouseDown={(e) => go(e, true)}
                            onPointerDown={(e) => go(e, true)}
                            onTouchStart={(e) => go(e, true)}
                            onClick={(e) => go(e, false)}
                            className={`block w-full text-left px-3 py-2 text-sm ${
                              i === highlightIdx
                                ? "bg-purple-50 text-purple-700"
                                : "hover:bg-gray-50"
                            }`}
                          >
                            {renderHighlight(it.display, debouncedQ)}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Centered Content */}
        <div className="relative z-20 h-full min-h-[520px] flex flex-col items-center justify-center text-center px-4 py-12">
          {/* Small centered logo card */}
          <div className="bg-white/90 p-3 rounded-2xl shadow-lg ring-1 ring-black/5 w-fit">
            <Image src="/logo2.png" alt="Logo" width={56} height={56} />
          </div>

          {/* Headings */}
          <h1 className="mt-6 text-[clamp(2rem,6vw,4.5rem)] font-semibold text-black leading-[1.1] tracking-tight relative z-[2] max-w-[90vw] mx-auto">
            Search, book, and cure
          </h1>
          <p className="text-[clamp(1.75rem,5.5vw,4.5rem)] text-gray-400/70 font-semibold mt-3 md:-mt-3 lg:-mt-4 leading-[1.1] tracking-tight max-w-[90vw] mx-auto">
            all in one place
          </p>

          {/* CTA Button */}
          <button
            onClick={onBookClick}
            aria-label="Book a free appointment"
            className="mt-10 md:mt-10 text-white px-10 md:px-10 py-4 md:py-5 rounded-full font-medium bg-[#8F6CB4] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            Book a free appointment
          </button>
        </div>

        {/* Floating Card 1 - Top Left banner */}
        <div className="hidden md:flex" aria-hidden="true">
          <motion.div
            className="absolute p-1 top-22 -left-2 w-60 h-80 rounded-2xl overflow-hidden rotate-[-8deg] pointer-events-none select-none z-[1]"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/banners/hero-1.png"
                alt="Hero Banner 1"
                fill
                className="object-contain"
              />
            </div>
            {/* No foreground content to match design */}
          </motion.div>

          {/* Floating Card 2 - Just an image */}

          <motion.div
            className="absolute bottom-0 left-12 translate-x-[12px] translate-y-[0px] w-[300px] rounded-2xl overflow-hidden rotate-[0deg] pointer-events-none select-none z-[1]"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
          >
            <Image
              src="/banners/hero-3.png"
              alt="Hero Banner 3"
              width={380}
              height={232}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Floating Card 3b - Top right main banner */}
          <motion.div
            className="absolute top-22 right-[0.1%] w-[300px] rounded-2xl overflow-hidden rotate-[1deg] pointer-events-none select-none z-[1]"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
          >
            <Image
              src="/banners/hero-2.png"
              alt="Hero Banner 2"
              width={300}
              height={186}
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Floating Card 4 - Bottom right image */}
          <motion.div
            className="absolute bottom-0 right-29 translate-x-[18px] translate-y-[16px] w-[320px] rounded-2xl overflow-hidden rotate-[0deg] pointer-events-none select-none z-[1]"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
          >
            <Image
              src="/banners/hero-4.png"
              alt="Hero Banner 4"
              width={320}
              height={198}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
