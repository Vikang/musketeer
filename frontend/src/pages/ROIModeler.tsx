import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { DollarSign, TrendingUp, ShieldCheck, Calculator, AlertTriangle, Scale } from "lucide-react"

const AVG_CREDENTIAL_BREACH_COST = 165
const AVG_LEGAL_RECOVERY_COST = 4200
const AVG_REGULATORY_FINE = 12500
const AVG_BRAND_DAMAGE_COST = 8500

const quarterlyData = [
  {
    quarter: "Q1 2025",
    phishingBlocked: 847,
    fraudulentTxBlocked: 23,
    fraudTxValue: 34200,
    credentialBreachCost: 847 * AVG_CREDENTIAL_BREACH_COST,
    legalCosts: 23 * AVG_LEGAL_RECOVERY_COST,
    regulatoryFines: 2 * AVG_REGULATORY_FINE,
    brandDamage: 1 * AVG_BRAND_DAMAGE_COST,
  },
  {
    quarter: "Q2 2025",
    phishingBlocked: 1124,
    fraudulentTxBlocked: 31,
    fraudTxValue: 48750,
    credentialBreachCost: 1124 * AVG_CREDENTIAL_BREACH_COST,
    legalCosts: 31 * AVG_LEGAL_RECOVERY_COST,
    regulatoryFines: 3 * AVG_REGULATORY_FINE,
    brandDamage: 2 * AVG_BRAND_DAMAGE_COST,
  },
  {
    quarter: "Q3 2025",
    phishingBlocked: 956,
    fraudulentTxBlocked: 18,
    fraudTxValue: 27300,
    credentialBreachCost: 956 * AVG_CREDENTIAL_BREACH_COST,
    legalCosts: 18 * AVG_LEGAL_RECOVERY_COST,
    regulatoryFines: 1 * AVG_REGULATORY_FINE,
    brandDamage: 1 * AVG_BRAND_DAMAGE_COST,
  },
  {
    quarter: "Q4 2025",
    phishingBlocked: 1389,
    fraudulentTxBlocked: 42,
    fraudTxValue: 67890,
    credentialBreachCost: 1389 * AVG_CREDENTIAL_BREACH_COST,
    legalCosts: 42 * AVG_LEGAL_RECOVERY_COST,
    regulatoryFines: 4 * AVG_REGULATORY_FINE,
    brandDamage: 3 * AVG_BRAND_DAMAGE_COST,
  },
]

const currentQuarter = quarterlyData[quarterlyData.length - 1]
const totalSavings = currentQuarter.credentialBreachCost + currentQuarter.legalCosts + currentQuarter.regulatoryFines + currentQuarter.brandDamage + currentQuarter.fraudTxValue
const annualSavings = quarterlyData.reduce((sum, q) => sum + q.credentialBreachCost + q.legalCosts + q.regulatoryFines + q.brandDamage + q.fraudTxValue, 0)

const breakdownData = [
  { name: "Credential Breach", value: currentQuarter.credentialBreachCost, color: "oklch(0.6 0.22 25)" },
  { name: "Fraud Tx Value", value: currentQuarter.fraudTxValue, color: "oklch(0.75 0.15 85)" },
  { name: "Legal Recovery", value: currentQuarter.legalCosts, color: "oklch(0.72 0.19 165)" },
  { name: "Regulatory Fines", value: currentQuarter.regulatoryFines, color: "oklch(0.6 0.15 270)" },
  { name: "Brand Damage", value: currentQuarter.brandDamage, color: "oklch(0.7 0.12 330)" },
]

const chartData = quarterlyData.map((q) => ({
  quarter: q.quarter,
  "Credential Breach": q.credentialBreachCost,
  "Fraud Prevented": q.fraudTxValue,
  "Legal Costs": q.legalCosts,
  "Regulatory": q.regulatoryFines,
  "Brand Damage": q.brandDamage,
}))

function formatCurrency(n: number) {
  return "$" + n.toLocaleString("en-US")
}

export function ROIModeler() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">ROI & Loss Avoidance Modeler</h2>
        <p className="text-muted-foreground text-sm mt-1">Quantified breach cost savings — prove the value of zero-trust</p>
      </div>

      {/* Hero Savings */}
      <Card className="bg-gradient-to-r from-primary/10 via-card to-emerald-500/10 border-primary/20">
        <CardContent className="p-8 text-center">
          <p className="text-sm text-muted-foreground mb-2">Total Cost of Breach Avoided — This Quarter</p>
          <p className="text-5xl font-bold text-primary mb-2">{formatCurrency(totalSavings)}</p>
          <p className="text-sm text-muted-foreground">
            Annual projected savings: <span className="text-foreground font-semibold">{formatCurrency(annualSavings)}</span>
          </p>
        </CardContent>
      </Card>

      {/* Formula */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-base font-semibold text-foreground">Savings Formula</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-muted/30 p-4 font-mono text-sm text-center">
            <span className="text-primary font-bold">Savings</span> = (<span className="text-red-400">{currentQuarter.phishingBlocked.toLocaleString()} Phishing Blocked</span> × <span className="text-amber-400">${AVG_CREDENTIAL_BREACH_COST} Avg Breach Cost</span>) + <span className="text-emerald-400">{formatCurrency(currentQuarter.fraudTxValue)} Fraud Tx Value</span> + <span className="text-blue-400">{formatCurrency(currentQuarter.legalCosts)} Legal</span> + <span className="text-purple-400">{formatCurrency(currentQuarter.regulatoryFines)} Regulatory</span> + <span className="text-pink-400">{formatCurrency(currentQuarter.brandDamage)} Brand</span>
          </div>
        </CardContent>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-red-400" />
              <span className="text-xs text-muted-foreground">Phishing Blocked</span>
            </div>
            <p className="text-2xl font-bold">{currentQuarter.phishingBlocked.toLocaleString()}</p>
            <p className="text-xs text-emerald-400 mt-1">+23% vs last quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4 text-amber-400" />
              <span className="text-xs text-muted-foreground">Fraud Tx Value</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(currentQuarter.fraudTxValue)}</p>
            <p className="text-xs text-emerald-400 mt-1">Prevented from leaving accounts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Credential Breach Savings</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(currentQuarter.credentialBreachCost)}</p>
            <p className="text-xs text-muted-foreground mt-1">@ ${AVG_CREDENTIAL_BREACH_COST}/breach</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Scale className="h-4 w-4 text-purple-400" />
              <span className="text-xs text-muted-foreground">Legal & Regulatory</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(currentQuarter.legalCosts + currentQuarter.regulatoryFines)}</p>
            <p className="text-xs text-muted-foreground mt-1">Recovery + compliance costs avoided</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Breakdown Pie */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-foreground">Savings Breakdown — Q4 2025</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={breakdownData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }: { name: string; percent: number }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {breakdownData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ background: "oklch(0.16 0.005 270)", border: "1px solid oklch(0.25 0 0)", borderRadius: "8px", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quarterly Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-foreground">Quarterly Savings Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0 0)" />
                  <XAxis dataKey="quarter" stroke="oklch(0.45 0 0)" fontSize={12} />
                  <YAxis stroke="oklch(0.45 0 0)" fontSize={12} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: "oklch(0.16 0.005 270)", border: "1px solid oklch(0.25 0 0)", borderRadius: "8px", fontSize: "12px" }} formatter={(value: number) => formatCurrency(value)} />
                  <Bar dataKey="Credential Breach" stackId="a" fill="oklch(0.6 0.22 25)" />
                  <Bar dataKey="Fraud Prevented" stackId="a" fill="oklch(0.75 0.15 85)" />
                  <Bar dataKey="Legal Costs" stackId="a" fill="oklch(0.72 0.19 165)" />
                  <Bar dataKey="Regulatory" stackId="a" fill="oklch(0.6 0.15 270)" />
                  <Bar dataKey="Brand Damage" stackId="a" fill="oklch(0.7 0.12 330)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Executive Summary */}
      <Card className="border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <CardTitle className="text-base font-semibold text-foreground">Executive Summary</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <p className="text-muted-foreground">
              This quarter, ShieldPay saved the enterprise an estimated <span className="text-primary font-bold">{formatCurrency(totalSavings)}</span> in direct fraud, legal recovery, regulatory fines, and brand damage costs.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-muted/30 p-3">
                <p className="text-xs text-muted-foreground">Cost per employee protected</p>
                <p className="font-bold">{formatCurrency(Math.round(totalSavings / 250))}<span className="text-xs text-muted-foreground font-normal">/employee</span></p>
              </div>
              <div className="rounded-lg bg-muted/30 p-3">
                <p className="text-xs text-muted-foreground">ROI on ShieldPay license</p>
                <p className="font-bold text-primary">{Math.round((totalSavings / 15000) * 100)}%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
