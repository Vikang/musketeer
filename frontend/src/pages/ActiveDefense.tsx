import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/toast"
import { ShieldAlert, ShieldCheck, Shield, AlertTriangle, Lock, Unlock, Zap } from "lucide-react"

interface DefenseRule {
  id: string
  theme: string
  defconLevel: 1 | 2 | 3 | 4 | 5
  activeShield: boolean
  blockedASNs: number
  blockedCountries: string[]
  wafRulesActive: number
  lastTriggered: string
}

const defconDescriptions: Record<number, { label: string; color: string; bg: string; description: string }> = {
  1: { label: "DEFCON 1", color: "text-red-400", bg: "bg-red-500/20", description: "Maximum readiness — all traffic filtered, only verified domains allowed" },
  2: { label: "DEFCON 2", color: "text-orange-400", bg: "bg-orange-500/20", description: "High alert — enhanced WAF rules, block high-risk ASNs and countries" },
  3: { label: "DEFCON 3", color: "text-amber-400", bg: "bg-amber-500/20", description: "Elevated — stricter verification, reduced spend limits, monitoring" },
  4: { label: "DEFCON 4", color: "text-blue-400", bg: "bg-blue-500/20", description: "Above normal — enhanced logging, verify new domains" },
  5: { label: "DEFCON 5", color: "text-emerald-400", bg: "bg-emerald-500/20", description: "Normal operations — standard trust verification" },
}

const initialRules: DefenseRule[] = [
  { id: "d1", theme: "Online Banking", defconLevel: 2, activeShield: true, blockedASNs: 47, blockedCountries: ["RU", "CN", "KP"], wafRulesActive: 12, lastTriggered: "2 min ago" },
  { id: "d2", theme: "E-Commerce", defconLevel: 3, activeShield: true, blockedASNs: 23, blockedCountries: ["RU", "NG"], wafRulesActive: 8, lastTriggered: "15 min ago" },
  { id: "d3", theme: "Food Delivery", defconLevel: 5, activeShield: false, blockedASNs: 0, blockedCountries: [], wafRulesActive: 3, lastTriggered: "3 days ago" },
  { id: "d4", theme: "SaaS & Subscriptions", defconLevel: 4, activeShield: true, blockedASNs: 11, blockedCountries: ["KP"], wafRulesActive: 5, lastTriggered: "1 hour ago" },
  { id: "d5", theme: "Healthcare", defconLevel: 3, activeShield: true, blockedASNs: 34, blockedCountries: ["RU", "CN"], wafRulesActive: 9, lastTriggered: "30 min ago" },
  { id: "d6", theme: "Transportation", defconLevel: 5, activeShield: false, blockedASNs: 0, blockedCountries: [], wafRulesActive: 2, lastTriggered: "1 week ago" },
]

export function ActiveDefense() {
  const [rules, setRules] = useState<DefenseRule[]>(initialRules)
  const [globalDefcon, setGlobalDefcon] = useState(3)
  const { toast } = useToast()

  function toggleShield(id: string) {
    setRules((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r
        const newActive = !r.activeShield
        toast({
          title: newActive ? "Active Shield Engaged" : "Active Shield Disengaged",
          description: `${r.theme} — WAF rules ${newActive ? "deployed" : "withdrawn"} globally`,
          variant: newActive ? "success" : "default",
        })
        return { ...r, activeShield: newActive }
      })
    )
  }

  function setDefcon(id: string, level: 1 | 2 | 3 | 4 | 5) {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, defconLevel: level } : r))
    )
  }

  function setGlobalLevel(level: number) {
    setGlobalDefcon(level)
    setRules((prev) => prev.map((r) => ({ ...r, defconLevel: level as 1 | 2 | 3 | 4 | 5, activeShield: level <= 3 })))
    toast({
      title: `Global DEFCON ${level} Activated`,
      description: `All themes set to ${defconDescriptions[level].label}. WAF rules ${level <= 3 ? "deployed" : "on standby"}.`,
      variant: level <= 2 ? "destructive" : "success",
    })
  }

  const totalBlocked = rules.reduce((s, r) => s + r.blockedASNs, 0)
  const totalWAF = rules.reduce((s, r) => s + r.wafRulesActive, 0)
  const activeShields = rules.filter((r) => r.activeShield).length

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Active Defense</h2>
        <p className="text-muted-foreground text-sm mt-1">Closed-loop security — detect, decide, deploy in real-time</p>
      </div>

      {/* Global DEFCON Control */}
      <Card className="bg-gradient-to-r from-red-500/5 via-card to-emerald-500/5">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="h-6 w-6 text-foreground" />
              <div>
                <h3 className="font-semibold">Global Defense Posture</h3>
                <p className="text-xs text-muted-foreground">Set enterprise-wide security level</p>
              </div>
            </div>
            <div className={`text-2xl font-bold ${defconDescriptions[globalDefcon].color}`}>
              DEFCON {globalDefcon}
            </div>
          </div>
          <div className="flex gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((level) => (
              <Button
                key={level}
                variant={globalDefcon === level ? "default" : "outline"}
                size="sm"
                onClick={() => setGlobalLevel(level)}
                className={globalDefcon === level ? defconDescriptions[level].bg + " border " + defconDescriptions[level].color : ""}
              >
                <span className={globalDefcon === level ? defconDescriptions[level].color : ""}>{level}</span>
              </Button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">{defconDescriptions[globalDefcon].description}</p>
        </CardContent>
      </Card>

      {/* Stats Strip */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Lock className="h-5 w-5 text-red-400" />
            <div>
              <p className="text-2xl font-bold">{totalBlocked}</p>
              <p className="text-xs text-muted-foreground">ASNs Blocked</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Zap className="h-5 w-5 text-primary" />
            <div>
              <p className="text-2xl font-bold">{totalWAF}</p>
              <p className="text-xs text-muted-foreground">WAF Rules Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-2xl font-bold">{activeShields}/{rules.length}</p>
              <p className="text-xs text-muted-foreground">Shields Engaged</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Theme Defense Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Theme Defense Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {rules.map((rule) => {
              const dc = defconDescriptions[rule.defconLevel]
              return (
                <div key={rule.id} className="rounded-lg border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {rule.activeShield ? (
                        <Shield className="h-5 w-5 text-primary" />
                      ) : (
                        <Unlock className="h-5 w-5 text-muted-foreground" />
                      )}
                      <div>
                        <span className="font-semibold">{rule.theme}</span>
                        <p className="text-xs text-muted-foreground">Last triggered: {rule.lastTriggered}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={`${dc.bg} ${dc.color} border-transparent`}>{dc.label}</Badge>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Active Shield</span>
                        <Switch checked={rule.activeShield} onCheckedChange={() => toggleShield(rule.id)} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <button
                        key={level}
                        onClick={() => setDefcon(rule.id, level as 1 | 2 | 3 | 4 | 5)}
                        className={`h-2 flex-1 rounded-full transition-all cursor-pointer ${
                          level <= rule.defconLevel
                            ? rule.defconLevel <= 2 ? "bg-red-400" : rule.defconLevel <= 3 ? "bg-amber-400" : "bg-emerald-400"
                            : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                  {rule.activeShield && (
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{rule.blockedASNs} ASNs blocked</span>
                      <span>{rule.wafRulesActive} WAF rules</span>
                      {rule.blockedCountries.length > 0 && (
                        <span>Countries: {rule.blockedCountries.map((c) => (
                          <Badge key={c} variant="outline" className="ml-1 text-[10px] px-1.5 py-0">{c}</Badge>
                        ))}</span>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
