export default function BrandLogo({ light = false }) {
  return (
    <span className={light ? 'brand-mark brand-mark-light' : 'brand-mark'} aria-hidden="true">
      <svg viewBox="0 0 48 48" role="img">
        <path d="M24 5.5c-7.9 0-14.3 6.4-14.3 14.3 0 9.8 14.3 22.7 14.3 22.7S38.3 29.6 38.3 19.8C38.3 11.9 31.9 5.5 24 5.5Z" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M24 13.2v13.2M17.4 19.8h13.2" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M28.8 27.7c3.4-1.1 5.8-3.5 7.1-7.2-3.8.3-6.5 1.8-8.1 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
