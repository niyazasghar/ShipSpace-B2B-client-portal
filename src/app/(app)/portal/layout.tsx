"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  FolderLock, 
  LayoutDashboard, 
  Briefcase, 
  CheckCircle2, 
  FileText, 
  CreditCard, 
  MessageSquare, 
  ShieldCheck, 
  Activity,
  Settings,
  Search,
  Bell,
  LogOut
} from "lucide-react";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";

const navItems = [
  { name: "Overview", href: "/portal", icon: LayoutDashboard },
  { name: "Projects", href: "/portal/projects", icon: Briefcase },
  { name: "Deliverables", href: "/portal/deliverables", icon: CheckCircle2 },
  { name: "Files", href: "/portal/files", icon: FileText },
  { name: "Invoices", href: "/portal/invoices", icon: CreditCard },
  { name: "Requests", href: "/portal/requests", icon: MessageSquare },
  { name: "Approvals", href: "/portal/approvals", icon: ShieldCheck },
  { name: "Activity", href: "/portal/activity", icon: Activity },
];

export default function PortalLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const trpc = useTRPC();
  const { data: session } = useQuery(trpc.auth.session.queryOptions());

  const isAdmin = session?.user?.roles?.includes("super-admin");

  // Admin gets extra nav items
  const allNavItems = isAdmin 
    ? [
        { name: "Overview", href: "/portal", icon: LayoutDashboard },
        { name: "Clients", href: "/portal/clients", icon: Briefcase },
        ...navItems.filter(item => item.name !== "Overview")
      ]
    : navItems;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="size-7 bg-blue-600 rounded flex items-center justify-center">
              <FolderLock className="size-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">ClientSpace</span>
          </Link>
        </div>
        
        <div className="flex-1 py-6 px-4 overflow-y-auto space-y-1">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Workspace
          </div>
          {allNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-blue-50 text-blue-700" 
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <item.icon className={`size-4 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-100">
          <Link 
            href="/portal/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors mb-1"
          >
            <Settings className="size-4 text-slate-400" />
            Settings
          </Link>
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer">
            <LogOut className="size-4 text-red-500" />
            Logout
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20">
          <div className="flex items-center flex-1 gap-4">
            <div className="relative w-96 hidden md:block">
              <Search className="absolute left-2.5 top-2.5 size-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search projects, invoices, or files..." 
                className="w-full h-9 pl-9 pr-4 rounded-full bg-slate-100 border-transparent text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="size-5" />
              <span className="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 border-l border-slate-200 mx-2" />
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                {session?.user?.username?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className="hidden sm:block text-sm">
                <p className="font-semibold text-slate-900 leading-none">{session?.user?.username || "User"}</p>
                <p className="text-slate-500 text-xs mt-1">{isAdmin ? "Agency Admin" : "Client User"}</p>
              </div>
            </div>
          </div>
        </header>
        
        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
