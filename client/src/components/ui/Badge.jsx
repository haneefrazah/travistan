export default function Badge({ children, className = '', ...props }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full border ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
