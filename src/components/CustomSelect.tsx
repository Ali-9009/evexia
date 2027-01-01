"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = "Select option",
  className = "",
  disabled = false,
  compact = false,
  triggerClassName = "",
  dropdownClassName = "",
  openUp = false,
}: {
  id?: string;
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
  options?: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  compact?: boolean;
  triggerClassName?: string;
  dropdownClassName?: string;
  openUp?: boolean;
}) {
  const generatedId = useId();
  const selectId = id || generatedId;

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClick = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleSelect = (option: SelectOption) => {
    onChange?.({ target: { value: option.value } });
    setOpen(false);
    triggerRef.current?.focus();
  };

return (
  <div
    ref={wrapperRef}
    className={`relative min-w-0 ${open ? "z-50" : ""} ${className}`}
  >
    {/* ==========================================
        SELECT TRIGGER
    ========================================== */}

    <button
      ref={triggerRef}
      id={selectId}
      type="button"
      disabled={disabled}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={open ? `${selectId}-options` : undefined}
      onClick={() => setOpen((previous) => !previous)}
      className={`group/select relative flex w-full cursor-pointer items-center justify-between border bg-white text-left font-heading font-medium tracking-[-0.015em] text-primary outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 ${
        compact
          ? "min-h-9 gap-2 rounded-[11px] py-1 pr-1.5 pl-3 text-xs"
          : "h-12 gap-3 rounded-[15px] pr-2 pl-4 text-[13px] sm:text-sm"
      } ${
        open
          ? "border-primary/50 shadow-[0_0_0_3px_rgba(0,0,0,0.04)]"
          : "border-black/12 shadow-[0_2px_5px_rgba(0,0,0,0.025)] hover:border-black/30"
      } ${triggerClassName}`}
    >
      {/* Selected Value */}
      <span
        className={`min-w-0 flex-1 truncate ${
          selected ? "text-primary" : "text-muted"
        }`}
      >
        {selected?.label || placeholder}
      </span>

      {/* Chevron Surface */}
      <span
        className={`relative grid shrink-0 place-items-center rounded-full border transition-all duration-300 ${
          compact ? "size-6" : "size-8"
        } ${
          open
            ? "border-primary bg-linear-to-br from-[#444444] via-primary to-black text-white shadow-sm"
            : "border-black/[0.055] bg-linear-to-br from-white via-[#f7f7f7] to-[#eaeaea] text-primary group-hover/select:border-black/15"
        }`}
      >
        <ChevronDown
          size={compact ? 14 : 17}
          strokeWidth={1.7}
          aria-hidden="true"
          className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </span>
    </button>

    {/* ==========================================
        FLOATING DROPDOWN
    ========================================== */}

    {open && (
      <div
        id={`${selectId}-options`}
        role="listbox"
        aria-label={placeholder}
        className={`evexia-dropdown absolute right-0 z-50 max-h-60 overflow-x-hidden overflow-y-auto overscroll-contain rounded-[18px] border border-black/[0.09] bg-white p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.10),0_3px_8px_rgba(0,0,0,0.035)] ${
          openUp
            ? "dropdown-up bottom-full mb-2 origin-bottom"
            : "dropdown-down top-full mt-2 origin-top"
        } ${compact ? "w-48 max-w-[90vw]" : "left-0"} ${dropdownClassName}`}
      >
        {/* Dropdown Options */}
        {options.map((option, index) => {
          const active = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => handleSelect(option)}
              style={{
                animationDelay: `${Math.min(index, 6) * 35}ms`,
              }}
              className={`evexia-option group/option relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] text-left font-heading font-medium tracking-[-0.015em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary/40 ${
                compact
                  ? "min-h-9 px-3 py-2 text-xs"
                  : "min-h-11 px-3.5 py-3 text-[13px] sm:text-sm"
              } ${
                active
                  ? "bg-linear-to-br from-[#393939] via-[#222222] to-[#151515] text-white shadow-[0_3px_8px_rgba(0,0,0,0.10)]"
                  : "bg-white text-primary hover:bg-[#f3f3f3]"
              }`}
            >
              {/* Option Label */}
              <span
                className={`min-w-0 flex-1 transition-transform duration-300 ${
                  !active ? "motion-safe:group-hover/option:translate-x-1" : ""
                }`}
              >
                {option.label}
              </span>

              {/* Selection Indicator */}
              {active ? (
                <span
                  aria-hidden="true"
                  className="grid size-5 shrink-0 place-items-center rounded-full bg-linear-to-br from-white via-[#eeeeee] to-[#c9c9c9] text-primary shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]"
                >
                  <Check size={13} strokeWidth={2.2} />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="mr-1.5 size-1.5 shrink-0 scale-0 rounded-full bg-primary/40 opacity-0 transition-all duration-300 group-hover/option:scale-100 group-hover/option:opacity-100 motion-reduce:transition-none"
                />
              )}
            </button>
          );
        })}
      </div>
    )}

    {/* ==========================================
        ANIMATIONS & SCROLLBAR
    ========================================== */}

    <style jsx>{`
      .evexia-dropdown {
        scrollbar-width: thin;
        scrollbar-color: #cccccc transparent;
      }

      .evexia-dropdown::-webkit-scrollbar {
        width: 5px;
      }

      .evexia-dropdown::-webkit-scrollbar-track {
        background: transparent;
      }

      .evexia-dropdown::-webkit-scrollbar-thumb {
        background: #cccccc;
        border-radius: 100px;
      }

      .evexia-dropdown::-webkit-scrollbar-thumb:hover {
        background: #999999;
      }

      .dropdown-down {
        animation: dropdownDown 350ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .dropdown-up {
        animation: dropdownUp 350ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .evexia-option {
        animation: optionReveal 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .evexia-option + .evexia-option {
        margin-top: 3px;
      }

      @keyframes dropdownDown {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(0.975);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @keyframes dropdownUp {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.975);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @keyframes optionReveal {
        from {
          opacity: 0;
          transform: translateY(5px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .evexia-dropdown,
        .evexia-option {
          animation: none;
        }
      }
    `}</style>
  </div>
);
}
