"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IoChevronDown, IoChevronUp, IoSearch } from "react-icons/io5";
import { useRouter, usePathname } from "next/navigation";
import { SPECIALTIES_WITH_SURGERIES, SPECIALTY_EMOJIS } from "../data/specialtiesWithSurgeries";

const SpecialtiesDropdown = ({
  label,
  options,
  open: controlledOpen,
  onToggle,
  onSelect,
  className = "",
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [selected, setSelected] = useState(label);
  const [filter, setFilter] = useState("");
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [hoveredSpecialty, setHoveredSpecialty] = useState(null);
  const [isHoveringSubmenu, setIsHoveringSubmenu] = useState(false);
  const [isHoveringMainItem, setIsHoveringMainItem] = useState(false);
  const hoverTimeoutRef = useRef(null);
  const containerRef = useRef(null);
  const listRef = useRef(null);
  const menuRef = useRef(null);
  const surgeryMenuRef = useRef(null);
  const [menuPos, setMenuPos] = useState(null);
  const [surgeryMenuPos, setSurgeryMenuPos] = useState(null);
  const router = useRouter();
  const pathname = usePathname();
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const filteredOptions = (options || []).filter(opt =>
    (opt || "").toString().toLowerCase().includes(filter.trim().toLowerCase())
  );

  const lastSelectTsRef = useRef(0);
  const choose = (option) => {
    const now = Date.now();
    if (now - lastSelectTsRef.current < 250) return;
    lastSelectTsRef.current = now;
    setSelected(option);
    if (onSelect) onSelect(option);
    if (onToggle) { onToggle(false); } else { setInternalOpen(false); }
    setHoveredSpecialty(null);
  };

  // Close dropdown when pathname changes (route change)
  useEffect(() => {
    if (onToggle) onToggle(false);
    else setInternalOpen(false);
    setHoveredSpecialty(null);
  }, [pathname, onToggle]);

  // Close on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (!containerRef.current) return;
      const target = e.target;
      const insideContainer = containerRef.current.contains(target);
      const insideMenu = menuRef.current ? menuRef.current.contains(target) : false;
      const insideSurgeryMenu = surgeryMenuRef.current ? surgeryMenuRef.current.contains(target) : false;
      if (!insideContainer && !insideMenu && !insideSurgeryMenu) {
        if (onToggle) onToggle(false);
        else setInternalOpen(false);
        setHighlightIdx(-1);
        setHoveredSpecialty(null);
        // Clear any pending hover timeout
        if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current);
          hoverTimeoutRef.current = null;
        }
      }
    }
    document.addEventListener('pointerdown', onDocClick);
    return () => document.removeEventListener('pointerdown', onDocClick);
  }, [open, onToggle]);

  // Update main menu position
  useEffect(() => {
    if (!open) return;
    if (typeof window === 'undefined') return;
    
    const updatePos = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      
      // Use fixed positioning relative to viewport instead of absolute
      const top = rect.bottom + 8;
      const left = rect.left;
      const width = Math.max(220, Math.min(320, rect.width));
      
      // Ensure dropdown doesn't go off-screen
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      
      let adjustedTop = top;
      let adjustedLeft = left;
      
      // If dropdown would go below viewport, show it above the button
      if (top + 300 > viewportHeight) {
        adjustedTop = rect.top - 8 - 300; // Show above
      }
      
      // If dropdown would go off right edge, adjust left position
      if (left + width > viewportWidth) {
        adjustedLeft = viewportWidth - width - 10;
      }
      
      setMenuPos({ top: adjustedTop, left: adjustedLeft, width });
    };
    
    updatePos();
    window.addEventListener('resize', updatePos, { passive: true });
    window.addEventListener('scroll', updatePos, { passive: true });
    return () => {
      window.removeEventListener('resize', updatePos);
      window.removeEventListener('scroll', updatePos);
    };
  }, [open]);

  // Update surgery submenu position when hovering
  useEffect(() => {
    if (!hoveredSpecialty || !menuPos) return;
    if (typeof window === 'undefined') return;
    
    const updateSurgeryPos = () => {
      const mainMenuEl = menuRef.current;
      if (!mainMenuEl) return;
      
      const rect = mainMenuEl.getBoundingClientRect();
      
      // Use fixed positioning relative to viewport
      const top = rect.top;
      const left = rect.right - 2; // Reduce gap to prevent mouse leave events
      const width = 300;
      
      // Check if submenu would go off-screen and adjust
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      
      let adjustedLeft = left;
      let adjustedTop = top;
      
      // If submenu would go off right edge, show it on the left side
      if (left + width > viewportWidth) {
        adjustedLeft = rect.left - width + 2;
      }
      
      // If submenu would go below viewport, adjust top position
      if (top + 400 > viewportHeight) {
        adjustedTop = Math.max(10, viewportHeight - 410);
      }
      
      setSurgeryMenuPos({ top: adjustedTop, left: adjustedLeft, width });
    };
    
    updateSurgeryPos();
    window.addEventListener('resize', updateSurgeryPos, { passive: true });
    window.addEventListener('scroll', updateSurgeryPos, { passive: true });
    return () => {
      window.removeEventListener('resize', updateSurgeryPos);
      window.removeEventListener('scroll', updateSurgeryPos);
    };
  }, [hoveredSpecialty, menuPos]);

  return (
    <div ref={containerRef} className={`relative text-sm font-medium ${className}`}>
      <button
        onClick={() => {
          if (onToggle) {
            onToggle(!open);
          } else {
            setInternalOpen(!open);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (!open) { onToggle ? onToggle(true) : setInternalOpen(true); return; }
            setHighlightIdx((i) => Math.min((i < 0 ? -1 : i) + 1, Math.max(0, filteredOptions.length - 1)));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightIdx((i) => Math.max((i < 0 ? 0 : i) - 1, -1));
          } else if (e.key === 'Enter') {
            if (open && highlightIdx >= 0 && filteredOptions[highlightIdx]) {
              const chosen = filteredOptions[highlightIdx];
              setSelected(chosen);
              onSelect && onSelect(chosen);
              onToggle ? onToggle(false) : setInternalOpen(false);
            } else {
              onToggle ? onToggle(!open) : setInternalOpen(!open);
            }
          } else if (e.key === 'Escape') {
            onToggle ? onToggle(false) : setInternalOpen(false);
            setHoveredSpecialty(null);
          }
        }}
        className="flex items-center justify-between gap-2 w-auto px-3 py-2 bg-white text-black border border-gray-300 rounded-full hover:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
      >
        <span>{selected}</span>
        {open ? <IoChevronUp className="ml-1" /> : <IoChevronDown className="ml-1" />}
      </button>

      {open && typeof document !== 'undefined' && menuPos && (
        createPortal(
          <div
            ref={menuRef}
            className="fixed z-[1000] max-w-[90vw] max-h-[60vh] bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden"
            style={{
              top: (menuPos?.top ?? 0) + "px",
              left: (menuPos?.left ?? 0) + "px",
              width: (menuPos?.width ?? 260) + "px",
            }}
          >
            {/* Filter input */
            }
            {(options || []).length > 8 && (
              <div className="sticky top-0 z-10 bg-white px-2 pt-2 pb-1 border-b border-gray-100">
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-md">
                  <IoSearch className="text-gray-500 flex-none" size={16} />
                  <input
                    type="text"
                    value={filter}
                    onChange={(e) => { setFilter(e.target.value); setHighlightIdx(-1); }}
                    placeholder={`Search ${label.toLowerCase()}`}
                    className="w-full text-sm bg-transparent focus:outline-none placeholder-gray-400"
                    autoFocus
                  />
                </div>
              </div>
            )}
            <ul ref={listRef} className="max-h-[50vh] overflow-auto py-1">
              {filteredOptions.length === 0 && (
                <li className="px-3 py-2 text-sm text-gray-500">No results</li>
              )}
              {filteredOptions.map((option, index) => {
                const surgeries = SPECIALTIES_WITH_SURGERIES[option] || [];
                const emoji = SPECIALTY_EMOJIS[option] || "";
                
                return (
                  <li key={`${option}-${index}`}>
                    <button
                      type="button"
                      className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between ${
                        index === highlightIdx ? 'bg-purple-50 text-purple-700' : 'hover:bg-gray-50'
                      }`}
                      onMouseEnter={() => {
                        setHighlightIdx(index);
                        if (surgeries.length > 0) {
                          setIsHoveringMainItem(true);
                          // Clear any existing timeout
                          if (hoverTimeoutRef.current) {
                            clearTimeout(hoverTimeoutRef.current);
                            hoverTimeoutRef.current = null;
                          }
                          setHoveredSpecialty(option);
                        }
                      }}
                      onMouseLeave={() => {
                        setIsHoveringMainItem(false);
                        
                        // Clear any existing timeout
                        if (hoverTimeoutRef.current) {
                          clearTimeout(hoverTimeoutRef.current);
                        }
                        
                        // Set a delay before hiding the submenu
                        hoverTimeoutRef.current = setTimeout(() => {
                          if (!isHoveringSubmenu && !isHoveringMainItem) {
                            setHoveredSpecialty(null);
                          }
                        }, 600);
                      }}
                      onPointerDown={() => setHighlightIdx(index)}
                      onPointerUp={() => choose(option)}
                      onTouchStart={() => setHighlightIdx(index)}
                      onTouchEnd={() => choose(option)}
                      onClick={() => choose(option)}
                    >
                      <span className="flex items-center gap-2">
                        {option}
                      </span>
                      {surgeries.length > 0 && (
                        <span className="text-xs text-gray-400 ml-2">
                          {surgeries.length} procedures →
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>,
          document.body
        )
      )}

      {/* Surgery Submenu */}
      {hoveredSpecialty && surgeryMenuPos && typeof document !== 'undefined' && (
        createPortal(
          <div
            ref={surgeryMenuRef}
            className="fixed z-[1001] max-w-[90vw] max-h-[60vh] bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden"
            style={{
              top: (surgeryMenuPos?.top ?? 0) + "px",
              left: (surgeryMenuPos?.left ?? 0) + "px",
              width: (surgeryMenuPos?.width ?? 300) + "px",
            }}
            onMouseEnter={() => {
              // Clear any pending timeout when mouse enters submenu
              setIsHoveringSubmenu(true);
              if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
                hoverTimeoutRef.current = null;
              }
            }}
            onMouseLeave={() => {
              // Mark that we're no longer hovering over submenu
              setIsHoveringSubmenu(false);
              // Set timeout to hide submenu when mouse leaves
              hoverTimeoutRef.current = setTimeout(() => {
                if (!isHoveringMainItem) {
                  setHoveredSpecialty(null);
                }
              }, 400);
            }}
          >
            <div className="px-3 py-2 bg-purple-50 border-b border-purple-100">
              <div className="flex items-center gap-2">
                <span className="font-medium text-purple-800">{hoveredSpecialty}</span>
              </div>
              <span className="text-xs text-purple-600">
                {SPECIALTIES_WITH_SURGERIES[hoveredSpecialty]?.length || 0} procedures available
              </span>
            </div>
            <ul className="max-h-[50vh] overflow-auto py-1">
              {(SPECIALTIES_WITH_SURGERIES[hoveredSpecialty] || []).map((surgery, idx) => (
                <li key={`${surgery}-${idx}`}>
                  <div className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-default">
                    • {surgery}
                  </div>
                </li>
              ))}
            </ul>
          </div>,
          document.body
        )
      )}
    </div>
  );
};

export default SpecialtiesDropdown;