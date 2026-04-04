import { Shield, LayoutDashboard, Wallet, ListChecks, ScrollText, Globe, ShieldAlert, DollarSign, Search, Bell } from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "whitelist", label: "Whitelist", icon: ListChecks },
  { id: "threat-map", label: "Threat Storm", icon: Globe },
  { id: "active-defense", label: "Active Defense", icon: ShieldAlert },
  { id: "roi", label: "ROI Modeler", icon: DollarSign },
  { id: "logs", label: "Security Logs", icon: ScrollText },
  { id: "forensics", label: "URL Forensics", icon: Search },
  { id: "notifications", label: "Notifications", icon: Bell },
]

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r bg-sidebar">
      <div className="flex items-center gap-3 px-6 py-5 border-b">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15">
          <Shield className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-foreground tracking-tight">SHIELDPAY</h1>
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Verified AI Wallet</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all cursor-pointer",
              activeTab === item.id
                ? "bg-primary/10 text-primary"
                : "text-sidebar-foreground hover:bg-sidebar-hover hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="border-t px-4 py-4">
        <div className="rounded-lg bg-primary/5 border border-primary/10 p-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary">AI Protection Active</span>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Cloudflare Radar scanning all transactions in real-time
          </p>
        </div>
      </div>
    </aside>
  )
}
