import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'ghost' | 'whatsapp' | 'gold';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', size = 'default', children, disabled, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center font-montserrat font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46210] disabled:pointer-events-none disabled:opacity-50 active:scale-95 cursor-pointer rounded-xl';

    const variants = {
      default: 'bg-[#C46210] text-white hover:bg-[#A8550E] shadow-md shadow-[#C46210]/20',
      destructive: 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/20',
      outline: 'border border-[rgba(255,255,255,0.15)] bg-transparent text-white hover:bg-[rgba(255,255,255,0.08)]',
      ghost: 'text-gray-300 hover:bg-[rgba(255,255,255,0.08)] hover:text-white',
      whatsapp: 'bg-[#25D366] text-white hover:bg-[#1DA851] shadow-md shadow-[#25D366]/20 font-bold',
      gold: 'bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold shadow-md shadow-amber-500/20',
    };

    const sizes = {
      default: 'h-11 px-5 py-2 text-sm',
      sm: 'h-9 px-3 text-xs',
      lg: 'h-13 px-7 text-base',
      icon: 'h-10 w-10 p-0',
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
