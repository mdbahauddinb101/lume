const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};
export const ShareIcon = ({ className = "h-4 w-4" }) => (
  <svg {...base} className={className}>
    <path d="M12 15V4m0 0L8 8m4-4 4 4" />
    <path d="M5 12v7h14v-7" />
  </svg>
);
export const HeartIcon = ({ className = "h-4 w-4", filled = false }) => (
  <svg {...base} className={className} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20s-7-4.4-9-9.3C1.8 7.4 3.7 4 7 4c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.3 0 5.2 3.4 4 6.7C19 15.6 12 20 12 20Z" />
  </svg>
);
export const ZoomIcon = ({ className = "h-4 w-4" }) => (
  <svg {...base} className={className}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
  </svg>
);
export const BagIcon = ({ className = "h-4 w-4" }) => (
  <svg {...base} className={className}>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);
export const MinusIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg {...base} className={className} strokeWidth={2.2}>
    <path d="M5 12h14" />
  </svg>
);
export const PlusIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg {...base} className={className} strokeWidth={2.2}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const CheckIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg {...base} className={className} strokeWidth={2.2}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const RulerIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg {...base} className={className}>
    <path d="m3 15 12-12 6 6-12 12-6-6Z" />
    <path d="m7 11 2 2M10 8l2 2M13 5l2 2" />
  </svg>
);
export const TruckIcon = ({ className = "h-4 w-4" }) => (
  <svg {...base} className={className}>
    <path d="M2 6h11v10H2zM13 9h4l3 3v4h-7" />
    <circle cx="7" cy="17.5" r="1.7" />
    <circle cx="16.5" cy="17.5" r="1.7" />
  </svg>
);
export const ReturnIcon = ({ className = "h-4 w-4" }) => (
  <svg {...base} className={className}>
    <path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5" />
    <path d="M4 4v4.5h4.5" />
  </svg>
);
export const StarIcon = ({ className = "h-3 w-3" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.400l6.600-.8L12 2.500Z" />
  </svg>
);