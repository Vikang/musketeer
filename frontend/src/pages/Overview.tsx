import { DollarSign, ShieldCheck, ListChecks, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { spendingData, transactions, fraudStats } from "@/data/mock"

function getTrustColor(score: number) {
  if (score >= 80) return "text-emerald-400"
  if (score >= 50) return "text-amber-400"
  return "text-red-400"
}

function getStatusBadge(status: string) {
  switch (status) {
    case "approved": return <Badge variant="success">Approved</Badge>
    case "blocked": return <Badge variant="danger">Blocked</Badge>
    case "flagged": return <Badge variant="warning">Flagged</Badge>
    default: return null
  }
}

export function Overview() {
  const totalSpent = transactions.filter(t => t.status === "approved").reduce((s, t) => s + t.amount, 0)
  const blockedCount = transactions.filter(t => t.status === "blocked").length
  const avgScore = Math.round(transactions.reduce((s, t) => s + t.trustScore, 0) / transactions.length)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="text-muted-foreground text-sm mt-1">Your financial security at a glance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Total Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalSpent.toLocaleString("en-US", { minimumFractionDigits: 2 })}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-emerald-400">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Active Whitelists</CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground mt-1">88 verified domains</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Security Score</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{avgScore}/100</div>
            <p className="text-xs text-muted-foreground mt-1">Based on all vendor trust scores</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Threats Blocked</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-400">{blockedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Fraudulent transactions prevented</p>
          </CardContent>
        </Card>
      </div>

      {/* Fraud Prevention Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {fraudStats.map((stat) => (
          <Card key={stat.label} className="bg-card/50">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <div className="flex items-end gap-2">
                <span className="text-xl font-bold">
                  {stat.label.includes("Prevented") ? `$${stat.value.toLocaleString()}` : stat.value.toLocaleString()}
                </span>
                <span className={`flex items-center text-xs font-medium ${stat.change > 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {stat.change > 0 ? <TrendingUp className="h-3 w-3 mr-0.5" /> : <TrendingDown className="h-3 w-3 mr-0.5" />}
                  {Math.abs(stat.change)}%
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Spending Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Spending vs. Fraud Blocked</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendingData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="fillSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.72 0.19 165)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.72 0.19 165)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fillBlocked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.6 0.22 25)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.6 0.22 25)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0 0)" />
                <XAxis dataKey="month" stroke="oklch(0.45 0 0)" fontSize={12} />
                <YAxis stroke="oklch(0.45 0 0)" fontSize={12} tickFormatter={(v: number) => `$${v}`} />
                <Tooltip
                  contentStyle={{ background: "oklch(0.16 0.005 270)", border: "1px solid oklch(0.25 0 0)", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "oklch(0.9 0 0)" }}
                  formatter={(value: unknown) => [`$${value}`, undefined]}
                />
                <Legend />
                <Area type="monotone" dataKey="amount" name="Approved Spend" stroke="oklch(0.72 0.19 165)" fill="url(#fillSpend)" strokeWidth={2} />
                <Area type="monotone" dataKey="blocked" name="Fraud Blocked" stroke="oklch(0.6 0.22 25)" fill="url(#fillBlocked)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="text-left py-3 px-2 font-medium">Vendor</th>
                  <th className="text-left py-3 px-2 font-medium">Domain</th>
                  <th className="text-left py-3 px-2 font-medium">Category</th>
                  <th className="text-right py-3 px-2 font-medium">Amount</th>
                  <th className="text-center py-3 px-2 font-medium">Trust Score</th>
                  <th className="text-center py-3 px-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 8).map((tx) => (
                  <tr key={tx.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-2 font-medium">{tx.vendor}</td>
                    <td className="py-3 px-2 text-muted-foreground font-mono text-xs">{tx.domain}</td>
                    <td className="py-3 px-2 text-muted-foreground">{tx.category}</td>
                    <td className={`py-3 px-2 text-right font-mono ${tx.status === "blocked" ? "text-red-400 line-through" : ""}`}>
                      ${tx.amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-2 text-center">
                      <span className={`font-bold ${getTrustColor(tx.trustScore)}`}>{tx.trustScore}</span>
                    </td>
                    <td className="py-3 px-2 text-center">{getStatusBadge(tx.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
