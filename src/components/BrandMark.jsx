export default function BrandMark({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="9" height="9" rx="1.5" fill="currentColor" />
      <rect x="13" y="8" width="9" height="14" rx="1.5" fill="currentColor" opacity="0.92" />
      <rect x="2" y="13" width="9" height="9" rx="1.5" fill="currentColor" opacity="0.65" />
    </svg>
  );
}
