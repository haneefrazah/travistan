const variants = {
  primary: 'bg-karakoram text-white hover:bg-karakoram-light shadow-soft',
  secondary: 'bg-mountain text-white hover:bg-mountain-light shadow-soft',
  accent: 'bg-golden-strong text-white hover:bg-golden-strong-hover shadow-soft',
  outline: 'border-2 border-karakoram text-karakoram hover:bg-karakoram hover:text-white',
  ghost: 'text-karakoram hover:bg-karakoram/5',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#20bd5a]',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Component = 'button',
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-karakoram/30 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
