'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  History, 
  Lightbulb, 
  Settings, 
  LogOut, 
  ChevronDown,
  Plus
} from 'lucide-react';
import { useProject } from '@/lib/context/ProjectContext';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'History', href: '/dashboard/history', icon: History },
  { name: 'Advice', href: '/dashboard/advice', icon: Lightbulb },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { projects, activeProject, setActiveProject } = useProject();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
      <div className="p-4 border-b border-slate-200">
        <Link href="/dashboard" className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">FitHub</span>
        </Link>

        {/* New Commit Button */}
        <Link href="/commit" className="mb-6 block">
          <Button className="w-full justify-start gap-2 bg-black text-white hover:bg-slate-800">
            <Plus className="w-4 h-4" />
            New Commit
          </Button>
        </Link>

        {/* Project Switcher */}
        <div className="relative group">
          <button className="w-full flex items-center justify-between p-2 rounded-md border border-slate-200 hover:bg-slate-50 transition-colors bg-white">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-5 h-5 bg-slate-100 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-[10px] font-bold text-slate-600">
                  {activeProject?.name?.charAt(0) || 'P'}
                </span>
              </div>
              <span className="text-sm font-medium truncate">
                {activeProject?.name || 'Select Project'}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>
          
          <div className="absolute top-full left-0 w-full mt-1 bg-white border border-slate-200 rounded-md shadow-lg hidden group-hover:block z-20">
            <div className="py-1">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className={cn(
                    "w-full text-left px-3 py-2 text-sm hover:bg-slate-50 transition-colors",
                    activeProject?.id === project.id ? "font-bold text-slate-900 bg-slate-50" : "text-slate-700"
                  )}
                >
                  {project.name}
                </button>
              ))}
              <div className="border-t border-slate-100 mt-1 pt-1">
                <Link 
                  href="/projects/new"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-slate-500 hover:bg-slate-50 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                isActive 
                  ? "bg-slate-100 text-slate-900 font-medium" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className={cn("w-4 h-4", isActive ? "text-slate-900" : "text-slate-500")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
