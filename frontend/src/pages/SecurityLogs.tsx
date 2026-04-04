import { Shield, ExternalLink, Info } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { securityLogs } from "@/data/mock"

function getRadarBadge(status: string) {
  switch (status) {
    case "legit": return <Badge variant="success">Legit</Badge>
    case "fraudulent": return <Badge variant="danger">Fraudulent</Badge>
    case "suspicious": return <Badge variant="warning">Suspicious</Badge>
    default: return null
  }
}

function getTrustColor(score: number) {
  if (score >= 80) return "text-emerald-400"
  if (score >= 50) return "text-amber-400"
  return "text-red-400"
}

export function SecurityLogs() {
  const legitCount = securityLogs.filter((l) => l.radarStatus === "legit").length
  const fraudCount = securityLogs.filter((l) => l.radarStatus === "fraudulent").length
  const suspCount = securityLogs.filter((l) => l.radarStatus === "suspicious").length

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Security Logs</h2>
        <p className="text-muted-foreground text-sm mt-1">Real-time Cloudflare Radar API scan results</p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-emerald-500/5 border-emerald-500/20">
          <CardContent className="p-4 flex items-center gap-3">
            <Shield className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-2xl font-bold text-emerald-400">{legitCount}</p>
              <p className="text-xs text-muted-foreground">Verified Legit</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-red-500/5 border-red-500/20">
          <CardContent className="p-4 flex items-center gap-3">
            <Shield className="h-5 w-5 text-red-400" />
            <div>
              <p className="text-2xl font-bold text-red-400">{fraudCount}</p>
              <p className="text-xs text-muted-foreground">Fraudulent Detected</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-amber-500/5 border-amber-500/20">
          <CardContent className="p-4 flex items-center gap-3">
            <Shield className="h-5 w-5 text-amber-400" />
            <div>
              <p className="text-2xl font-bold text-amber-400">{suspCount}</p>
              <p className="text-xs text-muted-foreground">Suspicious Flagged</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Logs Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-foreground">API Scan Feed</CardTitle>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-muted-foreground">Live</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[520px]">
            <TooltipProvider delayDuration={200}>
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-card z-10">
                  <tr className="border-b text-muted-foreground">
                    <th className="text-left py-3 px-2 font-medium">Timestamp</th>
                    <th className="text-left py-3 px-2 font-medium">Domain</th>
                    <th className="text-center py-3 px-2 font-medium">Action</th>
                    <th className="text-left py-3 px-2 font-medium">Radar Endpoint</th>
                    <th className="text-center py-3 px-2 font-medium">Trust</th>
                    <th className="text-center py-3 px-2 font-medium">Radar Status</th>
                    <th className="text-center py-3 px-2 font-medium">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {securityLogs.map((log) => (
                    <tr key={log.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-2 font-mono text-xs text-muted-foreground whitespace-nowrap">{log.timestamp}</td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-1.5">
                          <span className="font-medium">{log.domain}</span>
                          <ExternalLink className="h-3 w-3 text-muted-foreground" />
                        </div>
                      </td>
                      <td className="py-3 px-2 text-center">
                        <Badge variant="outline" className="font-mono text-xs">{log.action}</Badge>
                      </td>
                      <td className="py-3 px-2 font-mono text-xs text-muted-foreground max-w-[200px] truncate">{log.endpoint}</td>
                      <td className="py-3 px-2 text-center">
                        <span className={`font-bold ${getTrustColor(log.trustScore)}`}>{log.trustScore}</span>
                      </td>
                      <td className="py-3 px-2 text-center">{getRadarBadge(log.radarStatus)}</td>
                      <td className="py-3 px-2 text-center">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button className="inline-flex items-center justify-center h-7 w-7 rounded-md hover:bg-muted transition-colors cursor-pointer">
                              <Info className="h-4 w-4 text-muted-foreground" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent side="left" className="max-w-xs">
                            <p className="text-xs leading-relaxed">{log.detail}</p>
                          </TooltipContent>
                        </Tooltip>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TooltipProvider>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
