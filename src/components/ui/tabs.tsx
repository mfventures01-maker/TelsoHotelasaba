import * as React from 'react';

interface TabsContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

const TabsContext = React.createContext<TabsContextType | undefined>(undefined);

export const Tabs: React.FC<{
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}> = ({ defaultValue, value, onValueChange, children, className = '' }) => {
  const [selected, setSelected] = React.useState(defaultValue);

  const activeTab = value !== undefined ? value : selected;

  const setActiveTab = React.useCallback((val: string) => {
    if (value === undefined) setSelected(val);
    if (onValueChange) onValueChange(val);
  }, [value, onValueChange]);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={`w-full ${className}`}>{children}</div>
    </TabsContext.Provider>
  );
};

export const TabsList: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div className={`inline-flex items-center justify-center p-1.5 rounded-2xl bg-[rgba(15,23,42,0.8)] border border-[rgba(255,255,255,0.08)] glass-panel ${className}`}>
    {children}
  </div>
);

export const TabsTrigger: React.FC<{
  value: string;
  children: React.ReactNode;
  className?: string;
}> = ({ value, children, className = '' }) => {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error('TabsTrigger must be used within Tabs');

  const isActive = context.activeTab === value;

  return (
    <button
      onClick={() => context.setActiveTab(value)}
      className={`inline-flex items-center justify-center whitespace-nowrap px-4 py-2 text-xs font-montserrat font-bold uppercase tracking-wider rounded-xl transition-all duration-200 cursor-pointer ${
        isActive
          ? 'bg-[#C46210] text-white shadow-md shadow-[#C46210]/30'
          : 'text-gray-400 hover:text-white hover:bg-[rgba(255,255,255,0.05)]'
      } ${className}`}
    >
      {children}
    </button>
  );
};

export const TabsContent: React.FC<{
  value: string;
  children: React.ReactNode;
  className?: string;
}> = ({ value, children, className = '' }) => {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error('TabsContent must be used within Tabs');

  if (context.activeTab !== value) return null;

  return <div className={`mt-4 outline-none animate-fade-in ${className}`}>{children}</div>;
};
