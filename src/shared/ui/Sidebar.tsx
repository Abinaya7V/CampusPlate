import React from 'react';
import { NavLink } from 'react-router-dom';

export interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
  end?: boolean;
}

export interface SidebarProps {
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ items }) => {
  return (
    <>
      {/* Desktop sidebar */}
      <aside
        aria-label="Student navigation"
        className="hidden md:flex flex-col w-60 shrink-0 border-r border-border bg-surface min-h-[calc(100vh-4rem)] p-4 gap-1.5"
      >
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 min-h-[44px] rounded-control text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                isActive
                  ? 'bg-brand-orange text-ink'
                  : 'text-slate hover:bg-brand-tint hover:text-ink'
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </aside>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Student mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border flex items-center justify-around px-1 py-1"
      >
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 min-h-[44px] min-w-[56px] px-2 py-1 rounded-control text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                isActive ? 'text-brand-orange-d bg-brand-tint' : 'text-slate'
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};
