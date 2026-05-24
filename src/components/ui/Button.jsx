const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const base = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 cursor-pointer border';

  const variants = {
    primary: 'bg-[#E8197A] border-[#E8197A] text-white hover:bg-[#c0145f] hover:border-[#c0145f] hover:shadow-[0_0_20px_rgba(232,25,122,0.4)]',
    outline: 'bg-transparent border-[rgba(232,25,122,0.4)] text-[#F4F4EF] hover:border-[#E8197A] hover:bg-[rgba(232,25,122,0.08)] hover:shadow-[0_0_15px_rgba(232,25,122,0.2)]',
    ghost: 'bg-transparent border-transparent text-[#F4F4EF] hover:text-[#E8197A]',
    dark: 'bg-[#161616] border-[rgba(255,255,255,0.08)] text-[#F4F4EF] hover:border-[rgba(232,25,122,0.4)] hover:bg-[#1E1E1E]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2.5',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
