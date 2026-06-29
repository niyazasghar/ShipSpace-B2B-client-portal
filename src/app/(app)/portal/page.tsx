"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import { 
  FolderLock, 
  Briefcase, 
  CheckCircle2, 
  CreditCard,
  MessageSquare,
  Activity,
  ArrowUpRight,
  MoreVertical,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";

const KPI = ({ title, value, icon: Icon, trend, trendUp = true }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
    <div className="flex justify-between items-start mb-4">
      <div className="size-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
        <Icon className="size-5 text-slate-600" />
      </div>
      {trend && (
        <span className={`inline-flex items-center text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
          {trendUp ? '+' : '-'}{trend}
          <ArrowUpRight className={`ml-1 size-3 ${!trendUp && 'rotate-90'}`} />
        </span>
      )}
    </div>
    <h3 className="text-sm font-medium text-slate-500 mb-1">{title}</h3>
    <div className="text-3xl font-bold text-slate-900">{value}</div>
  </div>
);

export default function PortalOverviewPage() {
  const trpc = useTRPC();
  const { data: session } = useQuery(trpc.auth.session.queryOptions());
  const isAdmin = session?.user?.roles?.includes("super-admin");

  // In a real app, we'd fetch this data from TRPC
  // Here we use realistic mock data for the UI
  const recentActivity = [
    { id: 1, text: "Invoice INV-24092 paid", time: "2 hours ago", icon: CreditCard, color: "text-emerald-600 bg-emerald-50" },
    { id: 2, text: "Homepage Wireframe approved", time: "4 hours ago", icon: CheckCircle2, color: "text-blue-600 bg-blue-50" },
    { id: 3, text: "New comment on API Architecture", time: "5 hours ago", icon: MessageSquare, color: "text-slate-600 bg-slate-100" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isAdmin ? "Agency Overview" : "Workspace Overview"}
          </h1>
          <p className="text-slate-500 text-sm mt-1">Here is what's happening across your projects today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-10 border-slate-200">
            Download Report
          </Button>
          <Button className="h-10 bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-200">
            <Plus className="size-4 mr-2" />
            {isAdmin ? "New Client" : "New Request"}
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {isAdmin ? (
          <>
            <KPI title="Active Clients" value="12" icon={FolderLock} trend="15%" />
            <KPI title="Open Projects" value="24" icon={Briefcase} trend="8%" />
            <KPI title="Pending Approvals" value="8" icon={CheckCircle2} trend="12%" trendUp={false} />
            <KPI title="Unpaid Invoices" value="$42,500" icon={CreditCard} trend="5%" />
          </>
        ) : (
          <>
            <KPI title="Active Projects" value="3" icon={Briefcase} />
            <KPI title="Completed Deliverables" value="14" icon={CheckCircle2} />
            <KPI title="Open Requests" value="2" icon={MessageSquare} />
            <KPI title="Total Paid" value="$28,000" icon={CreditCard} />
          </>
        )}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Projects Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-semibold text-slate-900 text-lg">Active Projects</h2>
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">View all</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-500 uppercase font-medium text-xs tracking-wider">
                <tr>
                  <th className="px-6 py-4">Project Name</th>
                  {isAdmin && <th className="px-6 py-4">Client</th>}
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Progress</th>
                  <th className="px-6 py-4 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: "Website Redesign", client: "Northline Ventures", status: "In Progress", progress: 65, color: "text-blue-700 bg-blue-50" },
                  { name: "Inventory Dashboard", client: "UrbanMart Retail", status: "Review", progress: 90, color: "text-amber-700 bg-amber-50" },
                  { name: "CRM Automation", client: "PrimeCare Clinics", status: "Planning", progress: 10, color: "text-slate-700 bg-slate-100" }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.name}</td>
                    {isAdmin && <td className="px-6 py-4 text-slate-500">{row.client}</td>}
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border border-white/0 shadow-sm ${row.color}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 w-48">
                       <div className="flex items-center gap-3">
                         <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600 rounded-full" style={{ width: `${row.progress}%` }} />
                         </div>
                         <span className="text-xs text-slate-500 font-medium">{row.progress}%</span>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100"><MoreVertical className="size-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
           <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-semibold text-slate-900 text-lg">Recent Activity</h2>
          </div>
          <div className="p-6 flex-1">
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border border-white bg-slate-50 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                     <activity.icon className={`size-4 ${activity.color.split(' ')[0]}`} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                    <p className="text-sm font-medium text-slate-900">{activity.text}</p>
                    <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button variant="outline" className="w-full mt-8 border-slate-200 text-slate-600">
              View All Activity
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
