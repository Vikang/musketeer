import { useState } from "react"
import { Plus, ShieldAlert, ShieldCheck, UtensilsCrossed, ShoppingCart, Cloud, Tv, Car, Heart } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/components/ui/toast"
import { whitelistRules as initialRules, fraudStats, type WhitelistRule } from "@/data/mock"

const iconMap: Record<string, typeof UtensilsCrossed> = {
  UtensilsCrossed, ShoppingCart, Cloud, Tv, Car, Heart,
}

export function WhitelistPage() {
  const [rules, setRules] = useState<WhitelistRule[]>(initialRules)
  const [open, setOpen] = useState(false)
  const [formCategory, setFormCategory] = useState("")
  const [formDesc, setFormDesc] = useState("")
  const [formLimit, setFormLimit] = useState("")
  const { toast } = useToast()

  function toggleRule(id: string) {
    setRules((prev) => prev.map((r) => r.id === id ? { ...r, active: !r.active } : r))
  }

  function handleAddRule() {
    if (!formCategory || !formLimit) return
    const newRule: WhitelistRule = {
      id: `w${Date.now()}`,
      category: formCategory,
      icon: "ShieldCheck",
      description: formDesc || "Custom category",
      spendLimit: Number(formLimit),
      active: true,
      domainsCount: 0,
    }
    setRules((prev) => [...prev, newRule])
    setOpen(false)
    setFormCategory("")
    setFormDesc("")
    setFormLimit("")
    toast({ title: "Whitelist rule added", description: `${formCategory} category now protected`, variant: "success" })
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Whitelist Engine</h2>
          <p className="text-muted-foreground text-sm mt-1">Category-based vendor permissions and fraud prevention</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Add Rule</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Whitelist Rule</DialogTitle>
              <DialogDescription>Create a new spending category with automatic vendor verification.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Category Name</label>
                <Input placeholder="e.g., Groceries" value={formCategory} onChange={(e) => setFormCategory(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <Input placeholder="Describe the vendors in this category" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Monthly Spend Limit ($)</label>
                <Input type="number" placeholder="250" value={formLimit} onChange={(e) => setFormLimit(e.target.value)} />
              </div>
              <Button onClick={handleAddRule} className="w-full">Create Rule</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Fraud Prevention Banner */}
      <Card className="bg-gradient-to-r from-primary/5 via-card to-red-500/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <ShieldAlert className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Fraud Prevention Dashboard</h3>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {fraudStats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold">
                  {stat.label.includes("Prevented") ? `$${stat.value.toLocaleString()}` : stat.value.toLocaleString()}
                </p>
                <p className={`text-xs font-medium ${stat.change > 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {stat.change > 0 ? "+" : ""}{stat.change}% vs last month
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Category Rules Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Whitelisted Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="text-left py-3 px-2 font-medium">Category</th>
                  <th className="text-left py-3 px-2 font-medium">Description</th>
                  <th className="text-center py-3 px-2 font-medium">Domains</th>
                  <th className="text-right py-3 px-2 font-medium">Spend Limit</th>
                  <th className="text-center py-3 px-2 font-medium">Active</th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule) => {
                  const Icon = iconMap[rule.icon] || ShieldCheck
                  return (
                    <tr key={rule.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                            <Icon className="h-4 w-4 text-primary" />
                          </div>
                          <span className="font-medium">{rule.category}</span>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-muted-foreground max-w-xs truncate">{rule.description}</td>
                      <td className="py-3 px-2 text-center">
                        <Badge variant="secondary">{rule.domainsCount} domains</Badge>
                      </td>
                      <td className="py-3 px-2 text-right font-mono">${rule.spendLimit.toLocaleString()}</td>
                      <td className="py-3 px-2">
                        <div className="flex justify-center">
                          <Switch checked={rule.active} onCheckedChange={() => toggleRule(rule.id)} />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
