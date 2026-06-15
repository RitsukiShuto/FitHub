'use client';

import React, { useEffect, useState } from 'react';
import { useProject } from '@/lib/context/ProjectContext';
import { supabase } from '@/lib/supabase';
import { User, Bell, Search, Menu, X, LayoutDashboard, History, Lightbulb, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'History', href: '/dashboard/history', icon: History },
  { name: 'Advice', href: '/dashboard/advice', icon: Lightbulb },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function Header() {
  const { activeProject } = useProject();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      setUserEmail(user?.email || null);
    }
    getUser();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="flex flex-col">
            <h2 className="text-sm font-semibold text-slate-900 leading-tight">
              {activeProject?.name || 'Loading project...'}
            </h2>
            <p className="text-[10px] text-slate-500 truncate max-w-[150px] sm:max-w-md">
              {activeProject?.goal || 'No goal set'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden sm:flex relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search logs..." 
              className="pl-9 pr-4 py-1.5 bg-slate-100 border-transparent focus:bg-white focus:border-slate-300 focus:ring-0 rounded-md text-sm w-48 md:w-64 transition-all"
            />
          </div>
          
          <button className="p-2 text-slate-500 hover:text-slate-900 transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
              <User className="w-5 h-5 text-slate-500" />
            </div>
            <span className="hidden lg:block text-xs font-medium text-slate-700 max-w-[120px] truncate">
              {userEmail}
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-20 md:hidden">
          <div className="fixed inset-0 bg-slate-600/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <nav className="fixed top-16 left-0 right-0 bg-white border-b border-slate-200 p-4 space-y-1 shadow-xl">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-md text-base transition-colors",
                    isActive 
                      ? "bg-slate-100 text-slate-900 font-medium" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive ? "text-slate-900" : "text-slate-500")} />
                  {item.name}
                </Link>
              );
            })}
            <div className="border-t border-slate-100 mt-2 pt-2">
              <button
                onClick={handleSignOut}
                className="flex items-center gap-3 px-3 py-3 w-full rounded-md text-base text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
