import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'outline' | 'gold';
}

export const Badge: React.FC<BadgeProps> = ({ className = '', variant = 'default', children, ...props }) => {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold font-montserrat uppercase tracking-wider transition-colors';
  
  const variants = {
    default: 'bg-[#C46210]/20 text-[#E8803A] border border-[#C46210]/40',
    success: 'bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40',
    warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/40',
    destructive: 'bg-red-500/20 text-red-400 border border-red-500/40',
    outline: 'border border-gray-600 text-gray-300',
    gold: 'bg-amber-400/20 text-amber-300 border border-amber-400/50',
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};
