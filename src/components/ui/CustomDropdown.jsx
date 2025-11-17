"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IoChevronDown, IoChevronUp, IoSearch } from "react-icons/io5";
import { useRouter, usePathname } from "next/navigation";

const CustomDropdown = ({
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
  const containerRef = useRef(null);
  const listRef = useRef(null);
  const menuRef = useRef(null);
  const [menuPos, setMenuPos] = useState(null); // {top, left, width}
  const router = useRouter();
  const pathname = usePathname();
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const filteredOptions = (options || []).filter(opt =>
    (opt || "").toString().toLowerCase().includes(filter.trim().toLowerCase())
  );
  // Guard to avoid duplicate selection on touch + click
  const lastSelectTsRef = useRef(0);
  const choose = (option) => {
    const now = Date.now();
    if (now - lastSelectTsRef.current < 250) return; // debounce double fire
    lastSelectTsRef.current = now;
    setSelected(option);
    if (onSelect) onSelect(option);
    if (onToggle) { onToggle(false); } else { setInternalOpen(false); }
  };

  // Close dropdown when pathname changes (route change)
  useEffect(() => {
    if (onToggle) onToggle(false);
    else setInternalOpen(false);
  }, [pathname, onToggle]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    
    // Add a small delay to ensure the click that opened the dropdown doesn't immediately close it
    const timer = setTimeout(() => {
      function onDocClick(e) {
        // Don't close if clicking on the dropdown trigger button
        if (containerRef.current && containerRef.current.contains(e.target)) {
          return;
        }
        
        // Don't close if clicking inside the dropdown menu
        if (menuRef.current && menuRef.current.contains(e.target)) {
          return;
        }
        
        // Close dropdown if clicking outside
        if (onToggle) onToggle(false);
        else setInternalOpen(false);
        setHighlightIdx(-1);
      }
      
      document.addEventListener('mousedown', onDocClick);
      return () => document.removeEventListener('mousedown', onDocClick);
    }, 10);
    
    return () => {
      clearTimeout(timer);
    };
  }, [open, onToggle]);

  // Compute and update portal menu position relative to trigger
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

  return (
    <div ref={containerRef} className={`relative text-sm font-medium ${className}`}>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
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
          }
        }}
        className="flex items-center justify-between gap-2 w-auto px-3 py-2 bg-white text-black border border-gray-300 rounded-full hover:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
      >
        <span>{selected}</span>
        {open ? <IoChevronUp className="ml-1" /> : <IoChevronDown className="ml-1" />}

      </button>

      {open && typeof document !== 'undefined' && menuPos && (
        // Render menu in a portal to avoid clipping in mobile drawers/overlays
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
          {/* Filter input (only shows when options are many) */}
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
            {filteredOptions.map((option, index) => (
              <li key={`${option}-${index}`}>
                <button
                  type="button"
                  className={`w-full text-left px-3 py-2 text-sm ${index === highlightIdx ? 'bg-purple-50 text-purple-700' : 'hover:bg-gray-50'}`}
                  onMouseEnter={() => setHighlightIdx(index)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setHighlightIdx(index);
                  }}
                  onMouseUp={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    choose(option);
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    choose(option);
                  }}
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        </div>,
        document.body)
      )}
    </div>
  );
};
export default CustomDropdown;