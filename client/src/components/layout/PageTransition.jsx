export default function PageTransition({ children }) {
  return (
    <div className="relative">
      <div className="page-wipe" aria-hidden="true">
        <img src="/img/logo-128.png" alt="" className="w-10 h-10 object-contain" />
      </div>
      <div className="page-enter">{children}</div>
    </div>
  );
}
