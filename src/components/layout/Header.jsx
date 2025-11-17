"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import {
  IoLocationOutline,
  IoSearch,
  IoMenu,
  IoClose,
  IoNewspaperOutline,
  IoCallOutline,
  IoCalendarOutline,
} from "react-icons/io5";
import AppointmentModal from "../AppointmentModal";
import CustomDropdown from "../ui/CustomDropdown";
import SpecialtiesDropdown from "../ui/SpecialtiesDropdown";
import LocationSelector from "../location/LocationSelector";
import { surgeryData } from "@/components/data/surgeryData";
import { specialtiesData, titleToSlug as specTitleToSlug } from "@/components/data/specialtiesData";

function capitalize(s) {
  const str = (s || '').toString();
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // controls which dropdown is open (mutual exclusivity)
  const [openMenu, setOpenMenu] = useState(null); // 'surgeries' | 'specialties' | null
  const [headerCity, setHeaderCity] = useState(() => {
    const qCity = (searchParams.get('city') || '').toString();
    return qCity ? capitalize(qCity) : 'Jaipur';
  });
  const [headerQuery, setHeaderQuery] = useState("");
  const [selectedLoc, setSelectedLoc] = useState(null); // {city, area, lat, lon, label}
  const [showSuggest, setShowSuggest] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [isFocused, setIsFocused] = useState(false);
  const [isMobileFocused, setIsMobileFocused] = useState(false);
  const desktopBoxRef = useRef(null);
  const mobileBoxRef = useRef(null);
  // PWA install prompt handling
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [canInstall, setCanInstall] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  // Debounce helper
  function useDebounced(val, delay = 250) {
    const [v, setV] = useState(val);
    useEffect(() => {
      const id = setTimeout(() => setV(val), delay);
      return () => clearTimeout(id);
    }, [val, delay]);
    return v;
  }
  const debouncedQuery = useDebounced(headerQuery, 250);

  // Recent searches helpers (max 6)
  const loadRecents = () => {
    try { return JSON.parse(localStorage.getItem('recentSearches') || '[]'); } catch { return []; }
  };
  const saveRecent = (q) => {
    const key = (q || '').toString().trim();
    if (!key) return;
    try {
      const arr = loadRecents();
      const next = [key, ...arr.filter(x => x !== key)].slice(0, 6);
      localStorage.setItem('recentSearches', JSON.stringify(next));
      setRecentSearches(next);
    } catch {}
  };

  useEffect(() => {
    // Load on mount
    try { setRecentSearches(loadRecents()); } catch {}
  }, []);

  // Listen for A2HS install prompt (Chrome on Android)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onBIP = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstall(true);
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      setCanInstall(false);
    };
    window.addEventListener('beforeinstallprompt', onBIP);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBIP);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const triggerInstall = async () => {
    try {
      const p = deferredPrompt;
      if (!p) return;
      p.prompt();
      const choice = await p.userChoice;
      // After choice, clear prompt
      setDeferredPrompt(null);
      setCanInstall(false);
      // eslint-disable-next-line no-console
      console.log('A2HS choice', choice?.outcome);
    } catch {}
  };

  // Build dropdown data from surgeryData (use concise names)
  const surgeryTitles = surgeryData.map(s => s.conditionTitle || s.key || s.title);
  const titleToSlug = new Map(surgeryData.map(s => [(s.conditionTitle || s.key || s.title), s.slug]));
  const titleToKey = new Map(surgeryData.map(s => [(s.conditionTitle || s.key || s.title), s.key]));
  const searchItems = surgeryData.map(s => ({
    display: s.conditionTitle || s.key || s.title,
    slug: s.slug,
    keyVal: s.key,
  }));
  const topSearches = useMemo(() => searchItems.slice(0, 8), [searchItems.length]);

  // Debug: Log surgery titles to console
  useEffect(() => {
    console.log('Surgery Titles:', surgeryTitles);
    console.log('Title to Slug Map:', titleToSlug);
  }, [surgeryTitles]);

  // Specialties for dropdown - sourced from centralized data for consistency and SEO routing
  const specialties = useMemo(() => (specialtiesData || []).map(s => s.title), []);

  // Highlight matched text utility
  const renderHighlight = (text, q) => {
    const str = (text || '').toString();
    const query = (q || '').trim();
    if (!query) return str;
    const idx = str.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return str;
    const before = str.slice(0, idx);
    const match = str.slice(idx, idx + query.length);
    const after = str.slice(idx + query.length);
    return (
      <>
        {before}
        <mark className="bg-yellow-200 text-black rounded px-0.5">{match}</mark>
        {after}
      </>
    );
  };

  // Initialize from localStorage if no query city
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const qCity = (searchParams.get('city') || '').toString();
    if (!qCity) {
      try {
        const lsCity = (localStorage.getItem('selectedCity') || '').toString();
        if (lsCity) setHeaderCity(capitalize(lsCity));
      } catch {}
    }
  // run once on mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const qCity = (searchParams.get('city') || '').toString();
    if (qCity) {
      setHeaderCity(capitalize(qCity));
      try { localStorage.setItem('selectedCity', qCity.toLowerCase()); } catch {}
    }
  }, [searchParams.get('city')]);

  // When a location is selected from LocationSelector, only update UI state (no routing)
  const onLocationSelect = (loc) => {
    setSelectedLoc(loc);
    const nextCity = capitalize(loc?.city || loc?.label || headerCity || 'Jaipur');
    setHeaderCity(nextCity);
    try { localStorage.setItem('selectedCity', nextCity.toLowerCase()); } catch {}
    // If currently on a surgery page, doctors page, or specialties page, reflect city change in URL to auto-update content
    try {
      const isSurgeryRoute = pathname.startsWith('/surgery/');
      const isDoctorsRoute = pathname.startsWith('/doctors/');
      const isSpecialtyRoute = pathname.startsWith('/specialties/');
      if (isSurgeryRoute || isDoctorsRoute || isSpecialtyRoute) {
        const city = nextCity.toLowerCase();
        // For surgery routes: /surgery/[slug]/[city]
        if (isSurgeryRoute) {
          const parts = pathname.split('/').filter(Boolean);
          // Handle surgery routes: /surgery/[slug]
          if (parts.length === 2) {
            const slug = parts[1];
            router.push(`/surgery/${slug}/${city}`);
            return;
          }
          // For surgery routes with existing city: /surgery/[slug]/[oldCity]
          if (parts.length === 3) {
            const slug = parts[1];
            router.push(`/surgery/${slug}/${city}`);
            return;
          }
        }
        // For specialty routes: /specialties/[slug]/[city]
        if (isSpecialtyRoute) {
          const parts = pathname.split('/').filter(Boolean);
          // Handle specialty routes: /specialties/[slug]
          if (parts.length === 2) {
            const slug = parts[1];
            router.push(`/specialties/${slug}/${city}`);
            return;
          }
          // For specialty routes with existing city: /specialties/[slug]/[oldCity]
          if (parts.length === 3) {
            const slug = parts[1];
            router.push(`/specialties/${slug}/${city}`);
            return;
          }
        }
        // For doctors routes with specialty: /doctors/[specialty]/[city]
        if (isDoctorsRoute) {
          const parts = pathname.split('/').filter(Boolean);
          // Handle doctors specialty routes: /doctors/[specialty]
          if (parts.length === 2) {
            const specialty = parts[1];
            router.push(`/doctors/${specialty}/${city}`);
            return;
          }
          // For doctors routes with existing city: /doctors/[specialty]/[oldCity]
          if (parts.length === 3) {
            const specialty = parts[1];
            router.push(`/doctors/${specialty}/${city}`);
            return;
          }
        }
        // For other routes that might have a city parameter, update it
        // But don't add city parameter to routes that don't already have it
        if (searchParams.has('city')) {
          const newParams = new URLSearchParams(searchParams);
          newParams.set('city', city);
          router.push(`${pathname}?${newParams.toString()}`);
        }
      }
    } catch {}
  };

  const goCitySearch = () => {
    const city = (headerCity || "").toString().trim().toLowerCase();
    const q = (headerQuery || "").toString().trim();
    if (!city) return;
    if (q) { try { saveRecent(q); } catch {} }
    const isSurgeryRoute = pathname.startsWith('/surgery/');
    const isDoctorsRoute = pathname.startsWith('/doctors/');
    const isSpecialtyRoute = pathname.startsWith('/specialties/');
    if (isSurgeryRoute) {
      const parts = pathname.split('/').filter(Boolean);
      if (parts.length === 2) { // /surgery/slug
        const slug = parts[1];
        router.push(`/surgery/${slug}/${city}`);
        return;
      }
      // For surgery routes with existing city: /surgery/[slug]/[oldCity]
      if (parts.length === 3) {
        const slug = parts[1];
        router.push(`/surgery/${slug}/${city}`);
        return;
      }
      // For other surgery routes, keep existing behavior
      const newParams = new URLSearchParams(searchParams);
      newParams.set('city', city);
      if (q) newParams.set('treatment', q);
      router.push(`${pathname}?${newParams.toString()}`);
    } else if (isSpecialtyRoute) {
      const parts = pathname.split('/').filter(Boolean);
      if (parts.length === 2) { // /specialties/slug
        const slug = parts[1];
        router.push(`/specialties/${slug}/${city}`);
        return;
      }
      // For specialty routes with existing city: /specialties/[slug]/[oldCity]
      if (parts.length === 3) {
        const slug = parts[1];
        router.push(`/specialties/${slug}/${city}`);
        return;
      }
      // For other specialty routes, keep existing behavior
      const newParams = new URLSearchParams(searchParams);
      newParams.set('city', city);
      router.push(`${pathname}?${newParams.toString()}`);
    } else if (isDoctorsRoute) {
      const parts = pathname.split('/').filter(Boolean);
      // Handle doctors specialty routes: /doctors/[specialty]
      if (parts.length === 2) {
        const specialty = parts[1];
        router.push(`/doctors/${specialty}/${city}`);
        return;
      }
      // For doctors routes with existing city: /doctors/[specialty]/[oldCity]
      if (parts.length === 3) {
        const specialty = parts[1];
        router.push(`/doctors/${specialty}/${city}`);
        return;
      }
      // Default doctors route with treatment filter
      const url = q ? `/doctors/city/${city}?treatment=${encodeURIComponent(q)}` : `/doctors/city/${city}`;
      router.push(url);
    } else {
      const url = q ? `/doctors/city/${city}?treatment=${encodeURIComponent(q)}` : `/doctors/city/${city}`;
      router.push(url);
    }
    setHeaderQuery("");
    setShowSuggest(false);
  };

  // Update suggestions as user types (debounced)
  useEffect(() => {
    const q = (debouncedQuery || '').trim().toLowerCase();
    if (!q) {
      if (isFocused || isMobileFocused) {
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
      .filter(it => (it.display || '').toLowerCase().includes(q) || (it.keyVal || '').toLowerCase().includes(q))
      .slice(0, 8);
    setSuggestions(filtered);
    setShowSuggest(true);
    setHighlightIdx(-1);
  }, [debouncedQuery, isFocused, isMobileFocused]);

  const selectSuggestion = (item) => {
    const city = (headerCity || '').toString().trim().toLowerCase() || 'jaipur';
    if (item?.slug) {
      try { localStorage.setItem('lastSurgery', JSON.stringify({ slug: item.slug, key: item.keyVal || '' })); } catch {}
      router.push(`/${item.slug}/${encodeURIComponent(city)}`);
    } else if (item?.keyVal) {
      try { localStorage.setItem('lastSurgery', JSON.stringify({ key: item.keyVal })); } catch {}
      router.push(`/doctors/city/${encodeURIComponent(city)}?treatment=${encodeURIComponent(item.keyVal)}`);
    }
    setShowSuggest(false);
    setHeaderQuery("");
  };

  return (
    <>
      {/* Skip to content link for keyboard users */}
      <a href="#main" className="sr-only focus:not-sr-only fixed top-2 left-2 z-[100] bg-white text-black px-3 py-2 rounded shadow">
        Skip to content
      </a>
      <header className="w-full fixed top-1 z-50">
        <div className="relative max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link href="/" aria-label="Saaro Health Home">
              <Image src="/logo.png" alt="Saaro Health" width={130} height={40} className="cursor-pointer" />
            </Link>
          </div>

          <div className="flex">
            {/* Search Bar */}
            <div className="flex-1 mx-4 hidden md:flex">
              <div ref={desktopBoxRef} className="relative flex items-center border border-purple-300 rounded-[32px] h-[42px] px-2 w-full max-w-[330px] min-w-0 bg-white">
                <LocationSelector
                  value={selectedLoc || { city: headerCity, label: headerCity }}
                  onSelect={onLocationSelect}
                  className="h-full flex items-center shrink-0"
                />
                <input
                  type="text"
                  placeholder="Search Piles Treatment"
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  onFocus={() => { setIsFocused(true); setShowSuggest(true); if (!(headerQuery || '').trim()) setSuggestions(topSearches); }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setHighlightIdx((idx) => Math.min((idx < 0 ? -1 : idx) + 1, Math.max(0, suggestions.length - 1)));
                      return;
                    }
                    if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      setHighlightIdx((idx) => Math.max((idx < 0 ? 0 : idx) - 1, -1));
                      return;
                    }
                    if (e.key === 'Enter') {
                      if (highlightIdx >= 0 && suggestions[highlightIdx]) {
                        selectSuggestion(suggestions[highlightIdx]);
                      } else {
                        goCitySearch();
                      }
                      return;
                    }
                    if (e.key === 'Escape') {
                      setShowSuggest(false);
                      return;
                    }
                  }}
                  className="flex-1 min-w-0 pl-2 text-sm bg-transparent text-black placeholder-gray-500 focus:outline-none"
                  onBlur={() => setTimeout(() => { setShowSuggest(false); setIsFocused(false); }, 120)}
                />
                <button
                  type="button"
                  onClick={goCitySearch}
                  className="flex items-center justify-center w-8 h-8 rounded-full text-[#8F6CB4] hover:bg-purple-50 shrink-0"
                  aria-label="Search"
                >
                  <IoSearch size={18} />
                </button>
                {showSuggest && (
                  <div className="absolute left-2 right-2 top-[110%] bg-white border border-gray-200 shadow-lg rounded-lg z-50 py-1">
                    <div className="px-3 py-2 text-[12px] text-gray-500">{(debouncedQuery || '').trim() ? 'Suggested treatments' : 'Top searches'}</div>
                    {suggestions.length > 0 && (
                      <ul className="max-h-64 overflow-auto">
                        {suggestions.map((it, i) => (
                          <li key={`${it.slug || it.keyVal}-${i}`}>
                            <button
                              type="button"
                              onMouseEnter={() => setHighlightIdx(i)}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => selectSuggestion(it)}
                              className={`w-full text-left px-3 py-2 text-sm ${i === highlightIdx ? 'bg-purple-50 text-purple-700' : 'hover:bg-gray-50'}`}
                            >
                              {renderHighlight(it.display, debouncedQuery)}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                    {!debouncedQuery && recentSearches.length > 0 && (
                      <div className="border-t mt-1 pt-1">
                        <div className="px-3 py-2 text-[12px] text-gray-500">Recent searches</div>
                        <div className="px-3 pb-2 flex flex-wrap gap-2">
                          {recentSearches.map((q, i) => (
                            <button key={`r-${i}`} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setHeaderQuery(q); setShowSuggest(true); }} className="px-3 py-1.5 text-xs rounded-full border border-gray-300 hover:border-purple-400 hover:text-purple-700">
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              <CustomDropdown
                label="Surgeries"
                options={surgeryTitles}
               
                onClick={(next) => setOpenMenu(next ? 'surgeries' : null)}
                onSelect={(title) => {
                  const slug = titleToSlug.get(title);
                  const city = (headerCity || '').toString().trim().toLowerCase() || 'jaipur';
                  if (slug) {
                    try { localStorage.setItem('lastSurgery', JSON.stringify({ slug, key: titleToKey.get(title) || '' })); } catch {}
                    router.push(`/${slug}/${encodeURIComponent(city)}`);
                    setHeaderQuery("");
                  }
                }}
                className="text-black text-sm font-medium"
              />

              <SpecialtiesDropdown
                label="Specialties"
                options={specialties}
              
                onClick={(next) => setOpenMenu(next ? 'specialties' : null)}
                onSelect={(title) => {
                  const city = (headerCity || '').toString().trim().toLowerCase() || 'jaipur';
                  const slug = specTitleToSlug.get((title || '').toString());
                  if (slug) {
                    router.push(`/specialties/${slug}/${encodeURIComponent(city)}`);
                    setHeaderQuery("");
                  }
                }}
                className="text-black text-sm font-medium"
              />

              <a href="/blog" className="text-black text-sm font-medium hover:text-purple-600 transition hidden lg:inline">Blog</a>
              <a href="/blog" className="text-black text-sm font-medium hover:text-purple-600 transition inline lg:hidden">
                <IoNewspaperOutline size={20} />
              </a>

              <a href="/contact" className="text-black text-sm font-medium hover:text-purple-600 transition hidden lg:inline">Contact us</a>
              <a href="/contact" className="text-black text-sm font-medium hover:text-purple-600 transition inline lg:hidden">
                <IoCallOutline size={20} />
              </a>

              <button onClick={() => setIsModalOpen(true)} className="h-[42px] border border-[#8F6CB4] rounded-[32px] px-4 text-sm text-black font-medium hover:bg-purple-50 transition hidden lg:flex items-center">
                <IoCalendarOutline className="mr-2" size={18} />
                Book Free Appointment
              </button>
              <button onClick={() => setIsModalOpen(true)} className="text-black text-sm font-medium hover:text-purple-600 transition inline lg:hidden">
                <IoCalendarOutline size={20} />
              </button>
            </div>
          </div>

          {/* Mobile: Auth button then Hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <Link
            href="/signin"
            className="border border-[#8F6CB4] rounded-[20px] px-3 py-1 text-xs font-medium text-black hover:bg-purple-50"
          >
            Sign In/Up
          </Link>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Menu">
            {isMobileMenuOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
          {/* Drawer */}
          <div className="fixed inset-y-0 left-0 w-[300px] bg-white z-50 md:hidden shadow-xl p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-base font-semibold">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close"><IoClose size={22} /></button>
            </div>

            <div className="space-y-3">
              {/* Mobile: simple expandable lists for reliability */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === 'surgeries' ? null : 'surgeries')}
                  className="w-full flex items-center justify-between text-left px-3 py-2 border border-gray-300 rounded-md text-sm font-medium"
                  aria-expanded={openMenu === 'surgeries'}
                >
                  Surgeries
                  <span className="ml-2">{openMenu === 'surgeries' ? '−' : '+'}</span>
                </button>
                {openMenu === 'surgeries' && (
                  <div className="mt-2 max-h-72 overflow-auto border border-gray-200 rounded-md divide-y">
                    {surgeryTitles.map((title) => (
                      <button
                        key={title}
                        type="button"
                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                        onClick={() => {
                          const slug = titleToSlug.get(title);
                          const city = (headerCity || '').toString().trim().toLowerCase() || 'jaipur';
                          if (slug) {
                            try { localStorage.setItem('lastSurgery', JSON.stringify({ slug, key: titleToKey.get(title) || '' })); } catch {}
                            router.push(`/${slug}/${encodeURIComponent(city)}`);
                            setIsMobileMenuOpen(false);
                            setHeaderQuery("");
                          }
                        }}
                      >
                        {title}
                      </button>
                    ))}
                    <Link href={`/surgery`} className="block px-3 py-2 text-sm text-[#2F5AE0] hover:underline">View all surgeries</Link>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === 'specialties' ? null : 'specialties')}
                  className="w-full flex items-center justify-between text-left px-3 py-2 border border-gray-300 rounded-md text-sm font-medium"
                  aria-expanded={openMenu === 'specialties'}
                >
                  Specialties
                  <span className="ml-2">{openMenu === 'specialties' ? '−' : '+'}</span>
                </button>
                {openMenu === 'specialties' && (
                  <div className="mt-2 max-h-72 overflow-auto border border-gray-200 rounded-md divide-y">
                    {specialties.map((title) => (
                      <button
                        key={title}
                        type="button"
                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                        onClick={() => {
                          const city = (headerCity || '').toString().trim().toLowerCase() || 'jaipur';
                          const slug = specTitleToSlug.get((title || '').toString());
                          if (slug) {
                            router.push(`/specialties/${slug}/${encodeURIComponent(city)}`);
                            setIsMobileMenuOpen(false);
                            setHeaderQuery("");
                          }
                        }}
                      >
                        {title}
                      </button>
                    ))}
                    <Link href={`/specialties`} className="block px-3 py-2 text-sm text-[#2F5AE0] hover:underline">View all specialties</Link>
                  </div>
                )}
              </div>

              {/* Auth Links */}
              <Link href="/signin" className="flex items-center gap-2 text-sm font-medium text-black">
                Sign In/Up
              </Link>


              {/* Links with icons */}
              <a href="/blog" className="flex items-center gap-2 text-sm font-medium text-black">
                <IoNewspaperOutline size={18} /> Blog
              </a>
              <a href="/contact" className="flex items-center gap-2 text-sm font-medium text-black">
                <IoCallOutline size={18} /> Contact us
              </a>

              <button onClick={() => setIsModalOpen(true)} className="h-[42px] border border-[#8F6CB4] rounded-[32px] px-4 text-sm text-black font-medium hover:bg-purple-50 transition flex items-center">
                Book Free Appointment
              </button>
              </div>
            </div>
          </>
        )}
      </header>

      {/* Modal */}
      {isModalOpen && <AppointmentModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
};

export default Header;