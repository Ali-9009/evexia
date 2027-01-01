"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Truck, Plane } from "lucide-react";
import usMapData from "@/data/us-map-data.json";

interface UsMapState {
  id: string;
  d: string;
  name?: string;
}

interface UsMapData {
  width: number;
  height: number;
  outline: string;
  states: UsMapState[];
  cities: Record<string, number[]>;
}

interface MapPoint {
  x: number;
  y: number;
}

interface Destination extends MapPoint {
  name: string;
}

const usa: UsMapData = usMapData;

const hub: MapPoint = { x: 445.7, y: 379.2 };

const destinations: Destination[] = [
  { name: "Seattle", x: 124.3, y: 51.6 },
  { name: "Los Angeles", x: 115.5, y: 314.8 },
  { name: "Denver", x: 328.9, y: 240.9 },
  { name: "Minneapolis", x: 546, y: 163 },
  { name: "Chicago", x: 575.2, y: 201.2 },
  { name: "Nashville", x: 614, y: 321 },
  { name: "New York", x: 768.3, y: 192.4 },
];

const stateNames: Record<string, string> = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
  DC: "District of Columbia",
};

const highlighted = new Set(["TX", "OK", "NM", "AR", "LA", "IA"]);

function curvedRoute(city: MapPoint, reverse = false) {
  const dx = city.x - hub.x;
  const dy = city.y - hub.y;

  const distance = Math.hypot(dx, dy);

  if (!distance) return `M ${hub.x} ${hub.y}`;

  const bend = Math.min(85, distance * 0.22);

  const mx = (hub.x + city.x) / 2;
  const my = (hub.y + city.y) / 2;

  const controlX = mx - (dy / distance) * bend;
  const controlY = my + (dx / distance) * bend;

  const start = reverse ? city : hub;
  const end = reverse ? hub : city;

  return `
    M ${start.x} ${start.y}
    Q ${controlX} ${controlY}
    ${end.x} ${end.y}
  `;
}

export default function USShippingCoverage() {
  const [activeState, setActiveState] = useState<string>("IA");
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  const selectedState = hoveredState || activeState;
  const selectedCity = hoveredCity || activeCity;
  const currentName = stateNames[selectedState] || selectedState;

  return (
    <section
      aria-labelledby="shipping-coverage-title"
      className="w-full px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADER */}
        <header
          data-aos="fade-up"
          className="mx-auto mb-8 max-w-3xl text-center lg:mb-10"
        >
          <h2 id="shipping-coverage-title" className="section-heading">
            Nationwide Shipping
          </h2>

          <p className="mx-auto mt-3 font-sans text-md text-muted sm:text-base md:text-xl">
            Secure packaging and reliable delivery across the United States.
          </p>
        </header>

        {/* MAIN SHIPPING CONTAINER */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="overflow-hidden rounded-[22px] border border-primary/15 bg-linear-to-br from-white via-accent-light to-accent shadow-sm sm:rounded-[28px]"
        >
          <div className="grid min-w-0 gap-5 p-3 sm:p-5 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-stretch lg:gap-6 lg:p-7">
            {/* =====================================
                INTERACTIVE SHIPPING MAP
            ===================================== */}

            <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-primary/10 bg-white/80 sm:rounded-[22px]">
              {/* MAP HEADER */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
                <div className="flex items-center gap-2">
                  <MapPin
                    size={16}
                    strokeWidth={1.8}
                    className="text-primary-dark"
                  />

                  <span className="text-[12px] font-semibold text-dark sm:text-[13px]">
                    United States
                  </span>
                </div>

                <span className="rounded-full border border-primary/15 bg-accent-light px-3 py-1.5 text-[10px] font-medium text-primary-dark">
                  Interactive Map
                </span>
              </div>

              {/* =====================================
                  SVG UNITED STATES MAP
              ===================================== */}

              <div className="relative flex min-h-[220px] w-full flex-1 items-center justify-center overflow-hidden sm:min-h-40">
                <svg
                  viewBox="0 0 900 540"
                  role="group"
                  aria-label="Interactive United States shipping map with illustrative routes from Dallas"
                  preserveAspectRatio="xMidYMid meet"
                  className="block h-auto w-full max-w-[800px]"
                >
                  {/* MAP GRADIENT */}
                  <defs>
                    <linearGradient
                      id="shipping-land"
                      x1="0"
                      x2="1"
                      y1="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="var(--color-primary)"
                        stopOpacity="0.25"
                      />

                      <stop
                        offset="100%"
                        stopColor="var(--color-primary)"
                        stopOpacity="0.08"
                      />
                    </linearGradient>
                  </defs>

                  {/* USA OUTLINE */}
                  <path d={usa.outline} fill="url(#shipping-land)" />

                  {/* INDIVIDUAL STATES */}
                  {usa.states.map((state) => {
                    const selected = selectedState === state.id;

                    const name = stateNames[state.id] || state.name || state.id;

                    return (
                      <path
                        key={state.id}
                        d={state.d}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${name}`}
                        aria-pressed={activeState === state.id}
                        fill={
                          selected
                            ? "var(--color-primary-dark)"
                            : highlighted.has(state.id)
                              ? "color-mix(in srgb, var(--color-primary) 65%, white)"
                              : "color-mix(in srgb, var(--color-primary) 28%, white)"
                        }
                        stroke="white"
                        strokeWidth={selected ? 2 : 1.25}
                        strokeLinejoin="round"
                        className="cursor-pointer transition-colors duration-300 outline-none focus-visible:stroke-primary-dark"
                        onMouseEnter={() => setHoveredState(state.id)}
                        onMouseLeave={() => setHoveredState(null)}
                        onFocus={() => setHoveredState(state.id)}
                        onBlur={() => setHoveredState(null)}
                        onClick={() => {
                          setActiveState(state.id);
                          setActiveCity(null);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setActiveState(state.id);
                            setActiveCity(null);
                          }
                        }}
                      >
                        <title>{name}</title>
                      </path>
                    );
                  })}

                  {/* ==========================================
    ANIMATED FLIGHT ROUTES
========================================== */}

                  {destinations.map((city, index) => {
                    const active = selectedCity === city.name;

                    // Alternate incoming and outgoing flights
                    const incoming = index % 2 !== 0;

                    const route = curvedRoute(city, incoming);

                    // Different flight speeds
                    const duration = 8 + (index % 4) * 1.8;

                    // Staggered starting positions
                    const delay = -(index * 2.35 + 1.5);

                    // Plane size
                    const planeSize = active ? 32 : 25;

                    return (
                      <g key={city.name}>
                        {/* ==========================================
          SOFT ROUTE UNDERLAY
      ========================================== */}

                        <path
                          d={route}
                          fill="none"
                          stroke="white"
                          strokeWidth={active ? 6 : 4}
                          strokeLinecap="round"
                          opacity={selectedCity && !active ? 0.15 : 0.55}
                          className="pointer-events-none"
                        />

                        {/* ==========================================
          DASHED FLIGHT ROUTE
      ========================================== */}

                        <path
                          d={route}
                          fill="none"
                          stroke={
                            active
                              ? "var(--color-primary-dark)"
                              : "var(--color-secondary-dark)"
                          }
                          strokeWidth={active ? 2.4 : 1.5}
                          strokeDasharray="5 7"
                          strokeLinecap="round"
                          opacity={selectedCity && !active ? 0.18 : 0.75}
                          className="shipping-route pointer-events-none transition-opacity duration-300"
                        />

                        {/* ==========================================
          ANIMATED AIRPLANE
      ========================================== */}

                        <g
                          aria-hidden="true"
                          pointerEvents="none"
                          opacity={selectedCity && !active ? 0.18 : 1}
                          className="shipping-plane transition-opacity duration-300 motion-reduce:hidden"
                        >
                          {/* Follow SVG Route */}
                          <animateMotion
                            dur={`${duration}s`}
                            begin={`${delay}s`}
                            path={route}
                            rotate="auto"
                            calcMode="paced"
                            repeatCount="indefinite"
                          />

                          {/* Correct Lucide Plane Orientation */}
                          <g transform="rotate(45)">
                            {/* Plane Shadow */}
                            <g transform="translate(1.5 2.5)" opacity="0.15">
                              <Plane
                                x={-planeSize / 2}
                                y={-planeSize / 2}
                                width={planeSize}
                                height={planeSize}
                                strokeWidth={2}
                                stroke="#181818"
                                fill="#181818"
                              />
                            </g>

                            {/* White Outline */}
                            <Plane
                              x={-planeSize / 2}
                              y={-planeSize / 2}
                              width={planeSize}
                              height={planeSize}
                              strokeWidth={4.5}
                              stroke="#ffffff"
                              fill="#ffffff"
                            />

                            {/* Main Plane */}
                            <Plane
                              x={-planeSize / 2}
                              y={-planeSize / 2}
                              width={planeSize}
                              height={planeSize}
                              strokeWidth={1.5}
                              stroke="var(--color-primary-dark)"
                              fill={
                                incoming
                                  ? "var(--color-secondary)"
                                  : "var(--color-primary)"
                              }
                              strokeLinejoin="round"
                              strokeLinecap="round"
                            />
                          </g>

                          {/* Smooth Takeoff & Landing */}
                          <animate
                            attributeName="fill-opacity"
                            values="0;1;1;0"
                            keyTimes="0;0.08;0.92;1"
                            dur={`${duration}s`}
                            begin={`${delay}s`}
                            repeatCount="indefinite"
                          />

                          <animate
                            attributeName="stroke-opacity"
                            values="0;1;1;0"
                            keyTimes="0;0.08;0.92;1"
                            dur={`${duration}s`}
                            begin={`${delay}s`}
                            repeatCount="indefinite"
                          />
                        </g>

                        {/* ==========================================
          INTERACTIVE DESTINATION
      ========================================== */}

                        <g
                          role="button"
                          tabIndex={0}
                          aria-label={`Highlight route for ${city.name}`}
                          aria-pressed={activeCity === city.name}
                          className="group cursor-pointer outline-none"
                          onMouseEnter={() => setHoveredCity(city.name)}
                          onMouseLeave={() => setHoveredCity(null)}
                          onFocus={() => setHoveredCity(city.name)}
                          onBlur={() => setHoveredCity(null)}
                          onClick={() => setActiveCity(city.name)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setActiveCity(city.name);
                            }
                          }}
                        >
                          {/* Larger Clickable Area */}
                          <circle
                            cx={city.x}
                            cy={city.y}
                            r="18"
                            fill="transparent"
                          />

                          {/* Active Destination Pulse */}
                          {active && (
                            <circle
                              cx={city.x}
                              cy={city.y}
                              r="11"
                              fill="var(--color-primary)"
                              opacity="0.15"
                              className="motion-safe:animate-pulse"
                            />
                          )}

                          {/* Destination Marker */}
                          <circle
                            cx={city.x}
                            cy={city.y}
                            r={active ? 6 : 4.5}
                            fill="var(--color-primary)"
                            stroke="white"
                            strokeWidth="2"
                            className="transition-all duration-300 group-focus-visible:stroke-primary-dark"
                          />

                          {/* City Label */}
                          <text
                            x={city.x + 10}
                            y={city.y - 10}
                            fontSize={active ? 14 : 12}
                            fontWeight={active ? 700 : 600}
                            fill="var(--color-primary-dark)"
                            stroke="white"
                            strokeWidth="4"
                            paintOrder="stroke"
                            className="pointer-events-none font-sans transition-all duration-300"
                          >
                            {city.name}
                          </text>
                        </g>
                      </g>
                    );
                  })}

                  {/* =====================================
                      DALLAS SHIPPING HUB
                  ===================================== */}

                  {/* HUB PULSE */}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="18"
                    fill="var(--color-primary)"
                    opacity="0.2"
                    className="motion-safe:animate-pulse"
                  />

                  {/* HUB MARKER */}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r="9"
                    fill="var(--color-primary-dark)"
                    stroke="white"
                    strokeWidth="3"
                  />

                  {/* HUB LABEL */}
                  <text
                    x={hub.x + 15}
                    y={hub.y + 7}
                    fontSize="15"
                    fontWeight="700"
                    fill="var(--color-primary-dark)"
                    stroke="white"
                    strokeWidth="4"
                    paintOrder="stroke"
                    className="font-heading pointer-events-none"
                  >
                    Dallas
                  </text>
                </svg>
              </div>

              {/* =====================================
                  MAP LEGEND
              ===================================== */}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-primary-dark" />

                  <span className="text-[11px] font-medium text-muted">
                    Shipping Hub
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-primary" />

                  <span className="text-[11px] font-medium text-muted">
                    Destinations
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-6 border-t-2 border-dashed border-primary-dark" />

                  <span className="text-[11px] font-medium text-muted">
                    Shipping Routes
                  </span>
                </div>
              </div>
            </div>

            {/* =====================================
                SHIPPING INFORMATION SIDEBAR
            ===================================== */}

            <aside
              aria-label="Shipping information"
              className="flex min-w-0 flex-col rounded-[18px] border border-primary/15 bg-white p-4 shadow-sm sm:rounded-[22px] sm:p-6"
            >
              {/* OVERVIEW HEADER */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold tracking-[0.14em] text-primary-dark uppercase">
                  Shipping Overview
                </span>

                <span className="flex size-8 sm:size-10 items-center justify-center rounded-xl border border-primary/10 bg-accent-light text-primary-dark">
                  <Truck size={20} strokeWidth={1.8} />
                </span>
              </div>

              {/* DOMESTIC DELIVERY */}
              <div className="mt-3 sm:mt-6">
                <div className="flex items-end gap-3">
                  <span className="font-heading text-[34px] sm:text-[42px] leading-none font-bold tracking-[-0.06em] text-primary-dark">
                    US
                  </span>

                  <span className="pb-1 text-[12px] font-semibold text-muted">
                    Domestic Delivery
                  </span>
                </div>

                <p className="mt-2 text-[13px] leading-5 sm:mt-3 sm:leading-6 text-muted">
                  Explore available shipping information across the United
                  States.
                </p>
              </div>

              {/* SELECTED LOCATION */}
              <div className="mt-3 sm:mt-6 border-t border-border pt-3 sm:pt-6">
                <p className="text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                  Selected Location
                </p>

                <div className="mt-2 flex items-center sm:mt-3 gap-2.5">
                  <MapPin
                    size={19}
                    strokeWidth={1.8}
                    className="shrink-0 text-primary"
                  />

                  <h3 className="font-heading min-w-0 text-[21px] font-bold tracking-[-0.03em] text-dark">
                    {selectedCity || currentName}
                  </h3>
                </div>

                <p className="mt-2 text-[13px] leading-5 sm:mt-3 sm:leading-6 text-muted">
                  {selectedCity
                    ? `Illustrative shipping route from Dallas to ${selectedCity}. Actual routes and delivery times depend on the carrier.`
                    : `Explore shipping information for ${currentName}. Availability and delivery estimates are confirmed at checkout.`}
                </p>
              </div>

              {/* SHIPPING DETAILS */}
              <div className="mt-3 sm:mt-6 space-y-2 sm:space-y-4 border-t border-border pt-3 sm:pt-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12px] text-muted">
                    Shipping Service
                  </span>

                  <span className="text-right text-[12px] font-semibold text-primary-dark">
                    Tracked Shipping*
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12px] text-muted">Coverage</span>

                  <span className="text-right text-[12px] font-semibold text-primary-dark">
                    United States
                  </span>
                </div>
              </div>

              {/* RESET ROUTES BUTTON */}
              {activeCity && (
                <button
                  type="button"
                  onClick={() => setActiveCity(null)}
                  className="group mt-3 sm:mt-6 inline-flex w-fit items-center gap-2 text-[12px] font-semibold text-primary-dark transition-colors duration-300 hover:text-primary"
                >
                  Show All Routes
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              )}
            </aside>
          </div>

          {/* =====================================
              SHIPPING DISCLAIMER
          ===================================== */}

          <div className="flex items-start gap-3 border-t border-primary/10 bg-white/75 px-4 py-3 sm:px-6 sm:py-4">
            <MapPin
              size={16}
              strokeWidth={1.8}
              className="mt-0.5 shrink-0 text-primary-dark"
            />

            <p className="text-xs leading-5 sm:leading-6 text-muted sm:text-[13px]">
              This map is for illustration purposes only. Shipping routes are
              not live tracking information. Actual carrier availability,
              routes, and delivery estimates may vary.
            </p>
          </div>
        </div>
      </div>

      {/* CONTINUOUS ROUTE ANIMATION */}
      <style jsx>{`
        .shipping-route {
          animation: shipping-flow 18s linear infinite;
        }

        .shipping-plane {
          pointer-events: none;
        }

        @keyframes shipping-flow {
          from {
            stroke-dashoffset: 0;
          }

          to {
            stroke-dashoffset: -144;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .shipping-route {
            animation: none;
          }

          .shipping-plane {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
