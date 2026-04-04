import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { AlertTriangle, TrendingUp, Shield, Zap } from "lucide-react"

interface StormFront {
  id: string
  region: string
  sector: string
  attackType: string
  intensity: number
  change: number
  predictedSpread: string[]
  eta: string
  status: "active" | "approaching" | "dissipating"
}

const stormFronts: StormFront[] = [
  { id: "sf1", region: "Europe", sector: "Financial Services", attackType: "DDoS L7", intensity: 87, change: 312, predictedSpread: ["North America", "Asia Pacific"], eta: "~2-4 hours", status: "active" },
  { id: "sf2", region: "Asia Pacific", sector: "E-Commerce", attackType: "Phishing Campaign", intensity: 72, change: 245, predictedSpread: ["Europe", "South America"], eta: "~6-8 hours", status: "approaching" },
  { id: "sf3", region: "North America", sector: "Healthcare", attackType: "Credential Stuffing", intensity: 54, change: 128, predictedSpread: ["Europe"], eta: "~12 hours", status: "approaching" },
  { id: "sf4", region: "South America", sector: "Government", attackType: "BGP Hijack", intensity: 41, change: -15, predictedSpread: [], eta: "N/A", status: "dissipating" },
]

const regionAttackData = [
  { region: "N. America", financial: 245, ecommerce: 189, healthcare: 312, saas: 167 },
  { region: "Europe", financial: 890, ecommerce: 234, healthcare: 145, saas: 198 },
  { region: "Asia Pac", financial: 356, ecommerce: 567, healthcare: 89, saas: 234 },
  { region: "S. America", financial: 123, ecommerce: 167, healthcare: 78, saas: 56 },
  { region: "Africa", financial: 67, ecommerce: 89, healthcare: 34, saas: 23 },
  { region: "Middle East", financial: 178, ecommerce: 145, healthcare: 67, saas: 89 },
]

const globalGrid = [
  ["N. America", "Atlantic", "Europe", "E. Europe", "Russia"],
  ["Caribbean", "W. Africa", "C. Africa", "Middle East", "C. Asia"],
  ["S. America", "S. Africa", "E. Africa", "India", "SE Asia"],
  ["Antarctica", "S. Ocean", "Australia", "Pacific", "E. Asia"],
]

const heatValues: Record<string, number> = {
  "N. America": 54, "Atlantic": 12, "Europe": 87, "E. Europe": 45, "Russia": 38,
  "Caribbean": 22, "W. Africa": 15, "C. Africa": 8, "Middle East": 61, "C. Asia": 29,
  "S. America": 41, "S. Africa": 18, "E. Africa": 11, "India": 47, "SE Asia": 35,
  "Antarctica": 0, "S. Ocean": 3, "Australia": 28, "Pacific": 7, "E. Asia": 72,
}

function getHeatColor(value: number) {
  if (value >= 70) return "bg-red-500/80 text-white"
  if (value >= 50) return "bg-orange-500/60 text-white"
  if (value >= 30) return "bg-amber-500/40 text-foreground"
  if (value >= 10) return "bg-emerald-500/20 text-foreground"
  return "bg-muted/30 text-muted-foreground"
}

function getStatusBadge(status: string) {
  switch (status) {
    case "active": return <Badge variant="danger">ACTIVE STORM</Badge>
    case "approaching": return <Badge variant="warning">APPROACHING</Badge>
    case "dissipating": return <Badge variant="success">DISSIPATING</Badge>
    default: return null
  }
}

export function ThreatMap() {
  const [selectedStorm, setSelectedStorm] = useState<StormFront | null>(stormFronts[0])

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Threat Storm Map</h2>
        <p className="text-muted-foreground text-sm mt-1">Predictive attack intelligence — see threats before they hit</p>
      </div>

      {/* Active Prediction Banner */}
      <Card className="bg-gradient-to-r from-red-500/10 via-card to-amber-500/10 border-red-500/20">
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20 shrink-0">
              <Zap className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <h3 className="font-semibold text-red-400 mb-1">Predictive Alert: Financial Services Under Attack</h3>
              <p className="text-sm text-muted-foreground">
                <span className="text-red-400 font-bold">+312%</span> spike in Layer 7 attacks targeting Financial Services in Europe.
                Based on historical propagation patterns, ShieldPay has <span className="text-primary font-semibold">proactively hardened</span> the
                "Online Banking" and "Payment Processing" themes for US-based employees. Estimated wave arrival: <span className="font-semibold text-foreground">2-4 hours</span>.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Global Heatmap Grid */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-foreground">Global Threat Heatmap</CardTitle>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-red-500/80" /> Critical</span>
              <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-orange-500/60" /> High</span>
              <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-amber-500/40" /> Medium</span>
              <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-emerald-500/20" /> Low</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-1">
            {globalGrid.flat().map((cell) => (
              <div
                key={cell}
                className={`rounded-md p-3 text-center text-xs font-medium transition-all hover:ring-1 hover:ring-primary cursor-default ${getHeatColor(heatValues[cell] ?? 0)}`}
              >
                <div>{cell}</div>
                <div className="text-[10px] opacity-70 mt-0.5">{heatValues[cell] ?? 0}%</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Storm Fronts List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-foreground">Active Storm Fronts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stormFronts.map((storm) => (
              <div
                key={storm.id}
                onClick={() => setSelectedStorm(storm)}
                className={`rounded-lg border p-4 cursor-pointer transition-all ${
                  selectedStorm?.id === storm.id ? "border-primary bg-primary/5" : "hover:bg-muted/30"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className={`h-4 w-4 ${storm.intensity >= 70 ? "text-red-400" : storm.intensity >= 50 ? "text-amber-400" : "text-muted-foreground"}`} />
                    <span className="font-medium text-sm">{storm.region} — {storm.sector}</span>
                  </div>
                  {getStatusBadge(storm.status)}
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Type: <span className="text-foreground">{storm.attackType}</span></span>
                  <span>Intensity: <span className={`font-bold ${storm.intensity >= 70 ? "text-red-400" : "text-amber-400"}`}>{storm.intensity}%</span></span>
                  <span className="flex items-center gap-0.5">
                    <TrendingUp className="h-3 w-3 text-red-400" />
                    <span className="text-red-400">+{storm.change}%</span>
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Storm Detail */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-foreground">Storm Intelligence</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedStorm ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-muted/30 p-3">
                    <p className="text-xs text-muted-foreground">Origin Region</p>
                    <p className="text-lg font-bold">{selectedStorm.region}</p>
                  </div>
                  <div className="rounded-lg bg-muted/30 p-3">
                    <p className="text-xs text-muted-foreground">Target Sector</p>
                    <p className="text-lg font-bold">{selectedStorm.sector}</p>
                  </div>
                  <div className="rounded-lg bg-muted/30 p-3">
                    <p className="text-xs text-muted-foreground">Attack Vector</p>
                    <p className="text-lg font-bold">{selectedStorm.attackType}</p>
                  </div>
                  <div className="rounded-lg bg-muted/30 p-3">
                    <p className="text-xs text-muted-foreground">ETA to US</p>
                    <p className="text-lg font-bold text-amber-400">{selectedStorm.eta}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Predicted Propagation Path</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="danger">{selectedStorm.region}</Badge>
                    {selectedStorm.predictedSpread.map((r) => (
                      <span key={r} className="flex items-center gap-1">
                        <span className="text-muted-foreground">→</span>
                        <Badge variant="warning">{r}</Badge>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg bg-primary/5 border border-primary/20 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="h-4 w-4 text-primary" />
                    <span className="text-xs font-semibold text-primary">ShieldPay Auto-Response</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Proactively hardened related spend themes. Lowered limits for "{selectedStorm.sector}" by 40% and enabled enhanced verification for associated domains.
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Select a storm front to view details</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Regional Attack Breakdown Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Regional Attack Volume by Sector</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionAttackData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0 0)" />
                <XAxis dataKey="region" stroke="oklch(0.45 0 0)" fontSize={12} />
                <YAxis stroke="oklch(0.45 0 0)" fontSize={12} />
                <Tooltip contentStyle={{ background: "oklch(0.16 0.005 270)", border: "1px solid oklch(0.25 0 0)", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="financial" name="Financial" stackId="a" fill="oklch(0.6 0.22 25)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="ecommerce" name="E-Commerce" stackId="a" fill="oklch(0.75 0.15 85)" />
                <Bar dataKey="healthcare" name="Healthcare" stackId="a" fill="oklch(0.72 0.19 165)" />
                <Bar dataKey="saas" name="SaaS" stackId="a" fill="oklch(0.6 0.15 270)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
