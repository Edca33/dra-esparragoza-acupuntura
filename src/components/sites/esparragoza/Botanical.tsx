/** Ilustración de rama en línea fina (sustituye la foto mientras no exista). */
export function Botanical({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 150"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M50,150 C50,100 40,60 20,30" />
      <path d="M50,120 C60,110 75,100 85,85 C70,90 60,105 50,120 Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M43,90 C30,85 15,80 5,60 C20,70 35,80 43,90 Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M35,60 C25,50 15,35 10,15 C20,30 30,45 35,60 Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M50,45 C65,35 75,20 80,5 C70,15 60,30 50,45 Z" fill="currentColor" fillOpacity="0.1" />
      <circle cx="85" cy="85" r="1.5" fill="#ffd873" stroke="none" />
      <circle cx="5" cy="60" r="1" fill="#860d0d" stroke="none" />
      <circle cx="80" cy="5" r="2" fill="#ffd873" stroke="none" />
    </svg>
  );
}
