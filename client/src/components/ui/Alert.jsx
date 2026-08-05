export default function Alert({ type = 'success', children }) {
  const styles =
    type === 'error'
      ? 'bg-red-50 text-red-700 border-red-200'
      : 'bg-mountain/10 text-mountain border-mountain/20';
  return (
    <div className={`px-4 py-3 rounded-xl border text-sm mb-4 ${styles}`} role="status">
      {children}
    </div>
  );
}
