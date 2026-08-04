import * as React from 'react';
import { X } from 'lucide-react';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({ open, onOpenChange, children }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div
        className="fixed inset-0"
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden transition-all duration-300 transform scale-100 opacity-100">
        {children}
      </div>
    </div>
  );
};

export const DialogContent: React.FC<{ className?: string; children: React.ReactNode; onClose?: () => void }> = ({
  className = '',
  children,
  onClose,
}) => (
  <div className={`glass-panel border border-[rgba(255,255,255,0.12)] p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto ${className}`}>
    {onClose && (
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-lg hover:bg-[rgba(255,255,255,0.08)]"
      >
        <X className="h-4 w-4" />
      </button>
    )}
    {children}
  </div>
);

export const DialogHeader: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div className={`flex flex-col space-y-1.5 text-left mb-4 ${className}`}>{children}</div>
);

export const DialogTitle: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <h2 className={`font-montserrat text-xl font-bold tracking-tight text-white ${className}`}>{children}</h2>
);
