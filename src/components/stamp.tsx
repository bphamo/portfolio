type StampProps = { children: React.ReactNode; className?: string };

export default function Stamp({ children, className = "" }: StampProps) {
  return <span className={`stamp ${className}`}>{children}</span>;
}
