'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calculator, Search, GitBranch, LayoutDashboard, Settings, Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';

const basePath = '/vetclaimiq-mvp';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/calculator/', label: 'Rating Calculator', icon: Calculator },
  { href: '/audit/', label: 'Am I Underrated?', icon: Search },
  { href: '/secondary/', label: 'Secondary Conditions', icon: GitBranch },
  { href: '/settings/', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className="lg:hidden fixed top-4 left-4 z-50 bg-navy-900 text-white p-2 rounded-lg shadow-lg" style={{backgroundColor: '#1e293b'}}>
        <Menu size={24} />
      </button>
      {open && <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setOpen(false)} />}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 transform transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="h-full flex flex-col bg-slate-900 text-white">
          <div className="p-6 border-b border-slate-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center">
                  <Shield size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold">VetClaimIQ</h1>
                  <p className="text-xs text-slate-400">VA Rating Tool</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => {
              const fullPath = basePath + item.href;
              const isActive = pathname === fullPath || pathname === fullPath.slice(0, -1);
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}>
                  <Icon size={20} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t border-slate-700">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-sm font-bold">JD</div>
              <div>
                <p className="text-sm font-medium">John Doe</p>
                <p className="text-xs text-slate-400">Veteran</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
