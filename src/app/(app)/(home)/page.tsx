"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  CheckCircle2,
  FolderLock,
  FileText,
  CreditCard,
  MessageSquare,
  Users,
  ShieldCheck,
  Activity,
  Loader2,
  ChevronRight,
  Menu
} from "lucide-react";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";

export default function LandingPage() {
  const trpc = useTRPC();
  const { data: session, isLoading } = useQuery(
    trpc.auth.session.queryOptions()
  );

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <FolderLock className="size-4 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">ClientSpace</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="#features" className="hover:text-blue-600 transition-colors">Features</Link>
            <Link href="#workspaces" className="hover:text-blue-600 transition-colors">Workspaces</Link>
            <Link href="#invoices" className="hover:text-blue-600 transition-colors">Invoices</Link>
            <Link href="#security" className="hover:text-blue-600 transition-colors">Security</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isLoading ? (
              <Loader2 className="size-4 animate-spin text-slate-400" />
            ) : session?.user ? (
               <Link href={session.user.roles?.includes("super-admin") ? "/admin" : "/portal"} className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                  Dashboard
               </Link>
            ) : (
              <>
                <Link href="/sign-in" className="text-sm font-medium text-slate-600 hover:text-slate-900">Login</Link>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 shadow-sm shadow-blue-200">
                  View Demo
                </Button>
              </>
            )}
          </div>
          <button className="md:hidden p-2 text-slate-600">
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-white -z-10" />
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-8">
            <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
            DevShuttle Lab Build
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.1]">
            Give every client a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">secure workspace</span> for projects, files, invoices, and updates.
          </h1>
          
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            ClientSpace helps agencies and service businesses manage client communication, deliverables, approvals, files, invoices, and project visibility from one polished portal.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200/50 text-base font-medium group">
              View Demo Portal
              <ArrowRightIcon className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 rounded-full border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 text-base font-medium">
              Explore Client Workspace
            </Button>
          </div>

          {/* Hero Visual Mockup */}
          <div className="mt-20 mx-auto max-w-5xl relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-blue-100 to-white blur-xl opacity-50" />
            <div className="relative rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col shadow-slate-200/50">
              <div className="h-12 border-b border-slate-100 bg-slate-50 flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="size-3 rounded-full bg-slate-200" />
                  <div className="size-3 rounded-full bg-slate-200" />
                  <div className="size-3 rounded-full bg-slate-200" />
                </div>
                <div className="mx-auto bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-400 w-64 text-center truncate">
                  clientspace.agency.com/workspace
                </div>
              </div>
              <div className="flex h-[400px] md:h-[600px] bg-slate-50/50">
                 <div className="w-64 border-r border-slate-100 bg-white hidden md:block p-6">
                    <div className="font-semibold text-slate-900 mb-6 flex items-center gap-2">
                      <div className="size-6 bg-indigo-100 text-indigo-700 rounded flex items-center justify-center text-xs">NL</div>
                      Northline Ventures
                    </div>
                    <div className="space-y-1">
                      {['Overview', 'Projects', 'Deliverables', 'Files', 'Invoices', 'Requests'].map((item, i) => (
                        <div key={item} className={`px-3 py-2 rounded-md text-sm font-medium ${i===0 ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                          {item}
                        </div>
                      ))}
                    </div>
                 </div>
                 <div className="flex-1 p-6 md:p-10 overflow-hidden">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 text-left">Workspace Overview</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm text-left">
                        <div className="text-sm font-medium text-slate-500 mb-1">Active Projects</div>
                        <div className="text-2xl font-bold text-slate-900">2</div>
                      </div>
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm text-left">
                        <div className="text-sm font-medium text-slate-500 mb-1">Pending Approvals</div>
                        <div className="text-2xl font-bold text-amber-600">3</div>
                      </div>
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm text-left">
                        <div className="text-sm font-medium text-slate-500 mb-1">Unpaid Invoices</div>
                        <div className="text-2xl font-bold text-slate-900">$15,000</div>
                      </div>
                    </div>
                    <div className="bg-white border border-slate-100 rounded-xl shadow-sm text-left overflow-hidden">
                       <div className="px-5 py-4 border-b border-slate-50 font-semibold text-slate-900">Recent Deliverables</div>
                       <div className="divide-y divide-slate-50">
                          {[
                            { name: "Homepage Wireframe", status: "In Review", color: "text-amber-700 bg-amber-50 border-amber-200" },
                            { name: "API Architecture Document", status: "Approved", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                            { name: "Dashboard Prototype", status: "Draft", color: "text-slate-700 bg-slate-100 border-slate-200" }
                          ].map(d => (
                             <div key={d.name} className="px-5 py-3 flex justify-between items-center text-sm">
                                <span className="font-medium text-slate-700">{d.name}</span>
                                <span className={`px-2.5 py-0.5 rounded-full border text-xs font-medium ${d.color}`}>{d.status}</span>
                             </div>
                          ))}
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-slate-50" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Client work gets messy when everything lives in email, WhatsApp, and scattered folders.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Deliverables get lost", desc: "Across endless email threads and disorganized shared drive links." },
              { title: "Constant status pings", desc: "Clients keep asking for status updates because they have no visibility." },
              { title: "Scattered files", desc: "Files are scattered across Drive, Slack, and WhatsApp." },
              { title: "Invoice confusion", desc: "Invoice and payment visibility is unclear for the client." },
              { title: "Manual approvals", desc: "Approval workflows happen manually and get delayed." },
              { title: "No central hub", desc: "Teams lack one shared client workspace to organize operations." }
            ].map((problem, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="size-10 rounded-full bg-red-50 flex items-center justify-center mb-4">
                  <div className="size-2 rounded-full bg-red-500" />
                </div>
                <h3 className="font-semibold text-lg text-slate-900 mb-2">{problem.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{problem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-white" id="workspaces">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">A single client portal for projects, deliverables, files, invoices, and approvals.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FolderLock, title: "Client Workspaces" },
              { icon: Activity, title: "Project Status Tracking" },
              { icon: CheckCircle2, title: "Deliverable Management" },
              { icon: FileText, title: "File Sharing" },
              { icon: CreditCard, title: "Invoice Visibility" },
              { icon: CheckCircle2, title: "Approval Workflows" },
              { icon: MessageSquare, title: "Client Requests" },
              { icon: Users, title: "Role-Based Access" },
            ].map((feature, i) => (
              <div key={i} className="group p-6 rounded-2xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/50 transition-all cursor-default">
                <feature.icon className="size-6 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-slate-900">{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">How it works</h2>
           <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative">
              <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-slate-800 -z-10" />
              {[
                "Create client workspace",
                "Add project and deliverables",
                "Share files and updates",
                "Client reviews and approves",
                "Team tracks invoices & activity"
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center w-full md:w-1/5 relative">
                  <div className="size-12 rounded-full bg-slate-900 border-4 border-slate-800 text-blue-400 font-bold flex items-center justify-center mb-4 z-10">
                    {i + 1}
                  </div>
                  <h3 className="font-medium text-sm md:text-base text-slate-300">{step}</h3>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Role-Based Access */}
      <section className="py-24 bg-white" id="security">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-16">Designed for every role</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
               <h3 className="font-bold text-slate-900 mb-2">Agency Admin</h3>
               <p className="text-sm text-slate-600">Full access to all clients, projects, team members, global settings, and financial overviews.</p>
             </div>
             <div className="p-8 rounded-2xl bg-blue-50 border border-blue-100">
               <h3 className="font-bold text-blue-900 mb-2">Project Manager</h3>
               <p className="text-sm text-blue-700/80">Manage specific clients, update project timelines, upload deliverables, and track approvals.</p>
             </div>
             <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-100">
               <h3 className="font-bold text-emerald-900 mb-2">Team Member</h3>
               <p className="text-sm text-emerald-700/80">Access assigned projects, resolve client requests, and collaborate on deliverables safely.</p>
             </div>
             <div className="p-8 rounded-2xl bg-indigo-50 border border-indigo-100">
               <h3 className="font-bold text-indigo-900 mb-2">Client User</h3>
               <p className="text-sm text-indigo-700/80">A clean, simplified view of their own workspace, invoices, files, and project progress.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center max-w-4xl">
          <ShieldCheck className="size-12 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Enterprise-grade Security</h2>
          <p className="text-lg text-slate-600 mb-12">
            Secure client access, strict role-based permissions, private isolated workspaces, detailed audit activity history, and granular file access controls.
          </p>
        </div>
      </section>

      {/* Demo CTA Section */}
      <section className="py-32 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">See how ClientSpace organizes real client operations.</h2>
          <p className="text-xl text-blue-100 mb-10">
            Explore the demo portal to see how projects, files, invoices, approvals, and client communication come together in one workspace.
          </p>
          <Button size="lg" className="h-14 px-8 rounded-full bg-white text-blue-600 hover:bg-slate-50 shadow-xl text-base font-bold">
            View Demo Portal
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <FolderLock className="size-5 text-slate-500" />
            <span className="font-bold text-lg tracking-tight text-slate-200">ClientSpace</span>
          </div>
          <div className="text-sm text-center md:text-left max-w-2xl bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
            <strong>ClientSpace is a DevShuttle Lab Build</strong> created to demonstrate B2B client portal development, SaaS dashboards, role-based workflows, and service-business operations software.
          </div>
        </div>
      </footer>
    </div>
  );
}
