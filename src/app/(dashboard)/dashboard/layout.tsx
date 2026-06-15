'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, History, Lightbulb } from 'lucide-react';

const tabs = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'History', href: '/dashboard/history', icon: History },
  { name: 'AI Advice', href: '/dashboard/advice', icon: Lightbulb },
];

export default function DashboardSubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={cn(
                  isActive
                    ? 'border-black text-black'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
                  'group inline-flex items-center border-b-2 py-4 px-1 text-sm font-medium transition-colors'
                )}
              >
                <tab.icon
                  className={cn(
                    isActive ? 'text-black' : 'text-slate-400 group-hover:text-slate-500',
                    '-ml-0.5 mr-2 h-5 w-5 transition-colors'
                  )}
                  aria-hidden="true"
                />
                <span>{tab.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div>{children}</div>
    </div>
  );
}
