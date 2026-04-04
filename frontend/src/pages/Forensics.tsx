import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { X, ExternalLink, AlertTriangle, Globe, Server, Lock, Code, Eye, Shield } from "lucide-react"

interface PhishingLog {
  id: string
  timestamp: string
  domain: string
  originalTarget: string
  maliciousnessScore: number
  category: string
  status: "blocked" | "flagged"
  ipAddress: string
  asn: string
  registrar: string
  domainAge: string
  tlsVersion: string
  technologies: string[]
  domStructure: string[]
  screenshotPlaceholder: string
  indicators: string[]
  radarEndpoint: string
}

const phishingLogs: PhishingLog[] = [
  {
    id: "p1",
    timestamp: "2026-04-04 14:31:55",
    domain: "amaz0n-deals.net",
    originalTarget: "amazon.com",
    maliciousnessScore: 97,
    category: "Credential Harvesting",
    status: "blocked",
    ipAddress: "185.234.72.91",
    asn: "AS209588 (Flyservers S.A.)",
    registrar: "NameSilo LLC",
    domainAge: "12 hours",
    tlsVersion: "None (HTTP only)",
    technologies: ["PHP 7.4", "Apache 2.4", "jQuery 3.3.1", "Bootstrap 4"],
    domStructure: [
      '<form action="/capture.php" method="POST">',
      '  <input name="email" placeholder="Email">',
      '  <input name="password" type="password">',
      '  <input name="cc_number" placeholder="Card Number">',
      '  <button type="submit">Sign In</button>',
      '</form>',
      '<img src="/amazon-logo-fake.png" />',
      '<script src="/keylogger.min.js"></script>',
    ],
    screenshotPlaceholder: "Fake Amazon login page with credential form and hidden keylogger script",
    indicators: [
      "Typosquat of amazon.com (0→O substitution)",
      "Domain registered 12 hours ago via NameSilo",
      "Hosted on bulletproof ASN (AS209588)",
      "No TLS certificate — HTTP only",
      "Hidden keylogger.min.js script detected",
      "Form POSTs to /capture.php (credential harvester)",
      "DMARC/SPF/DKIM: None configured",
      "92% bot traffic ratio",
    ],
    radarEndpoint: "/radar/url_scanner/scan",
  },
  {
    id: "p2",
    timestamp: "2026-04-04 14:20:05",
    domain: "cr1pto-swap.ru",
    originalTarget: "N/A (novel scam)",
    maliciousnessScore: 99,
    category: "Crypto Investment Scam",
    status: "blocked",
    ipAddress: "91.243.44.17",
    asn: "AS48693 (Rinet LLC)",
    registrar: "REG.RU LLC",
    domainAge: "6 hours",
    tlsVersion: "None",
    technologies: ["Node.js", "React", "Web3.js"],
    domStructure: [
      '<div id="wallet-connect">',
      '  <button onclick="drainWallet()">Connect Wallet</button>',
      '  <span>Earn 500% APY!</span>',
      '</div>',
      '<script src="/web3-drain.js"></script>',
      '<meta name="description" content="Best crypto swap rates">',
    ],
    screenshotPlaceholder: "Fake crypto exchange with wallet drain functionality",
    indicators: [
      "Domain on .ru TLD, registered 6 hours ago",
      "ASN linked to 147 DDoS attacks in past 30 days",
      "web3-drain.js detected (wallet drainer)",
      "drainWallet() function in button onclick",
      "Promises unrealistic 500% APY",
      "No legal disclaimers or company info",
      "No TLS — all data transmitted in cleartext",
    ],
    radarEndpoint: "/radar/url_scanner/scan",
  },
  {
    id: "p3",
    timestamp: "2026-04-04 14:25:44",
    domain: "newvendor-pro.io",
    originalTarget: "N/A (suspicious)",
    maliciousnessScore: 46,
    category: "Suspicious SaaS",
    status: "flagged",
    ipAddress: "104.21.67.142",
    asn: "AS13335 (Cloudflare)",
    registrar: "Namecheap",
    domainAge: "4 months",
    tlsVersion: "TLS 1.2",
    technologies: ["Next.js", "Stripe", "Intercom"],
    domStructure: [
      '<main>',
      '  <h1>NewVendor Pro - Project Management</h1>',
      '  <form action="/api/subscribe">',
      '    <input name="email" />',
      '    <select name="plan">...</select>',
      '  </form>',
      '</main>',
    ],
    screenshotPlaceholder: "Generic SaaS landing page with subscription form — appears legitimate but low trust signals",
    indicators: [
      "Domain age: 4 months (relatively new)",
      "DMARC policy set to 'none' (not enforced)",
      "Mixed bot traffic (45%)",
      "TLS 1.2 only (not 1.3)",
      "Low global ranking (outside top 500K)",
      "Legitimate tech stack but no established reputation",
    ],
    radarEndpoint: "/radar/url_scanner/scan",
  },
  {
    id: "p4",
    timestamp: "2026-04-04 13:55:10",
    domain: "paypa1-verify.com",
    originalTarget: "paypal.com",
    maliciousnessScore: 95,
    category: "Account Takeover",
    status: "blocked",
    ipAddress: "172.67.182.33",
    asn: "AS398101 (GoDaddy.com)",
    registrar: "GoDaddy",
    domainAge: "2 days",
    tlsVersion: "TLS 1.2 (Let's Encrypt)",
    technologies: ["PHP", "cPanel", "MySQL"],
    domStructure: [
      '<div class="paypal-login">',
      '  <img src="/pp-logo.svg" />',
      '  <form action="/auth/capture">',
      '    <input name="login_email" />',
      '    <input name="login_password" type="password" />',
      '    <input name="ssn" placeholder="SSN for verification" />',
      '  </form>',
      '</div>',
    ],
    screenshotPlaceholder: "Fake PayPal verification page requesting SSN",
    indicators: [
      "Typosquat of paypal.com (l→1 substitution)",
      "Requests SSN — PayPal never does this",
      "Domain registered 2 days ago",
      "Form POSTs to /auth/capture",
      "Uses Let's Encrypt (common in phishing)",
      "DMARC absent, no SPF record",
    ],
    radarEndpoint: "/radar/url_scanner/scan",
  },
]

export function Forensics() {
  const [selectedLog, setSelectedLog] = useState<PhishingLog | null>(null)

  return (
    <div className="flex h-[calc(100vh-4rem)] gap-0">
      {/* Main Table */}
      <div className={`flex-1 transition-all ${selectedLog ? "mr-[480px]" : ""}`}>
        <div className="space-y-6 pr-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">URL Forensics</h2>
            <p className="text-muted-foreground text-sm mt-1">Cloudflare URL Scanner deep-dive analysis</p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold text-foreground">Phishing Intercept Log</CardTitle>
                <Badge variant="danger">{phishingLogs.filter((l) => l.status === "blocked").length} blocked today</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-muted-foreground">
                    <th className="text-left py-3 px-2 font-medium">Timestamp</th>
                    <th className="text-left py-3 px-2 font-medium">Domain</th>
                    <th className="text-left py-3 px-2 font-medium">Category</th>
                    <th className="text-center py-3 px-2 font-medium">Maliciousness</th>
                    <th className="text-center py-3 px-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {phishingLogs.map((log) => (
                    <tr
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className={`border-b border-border/50 cursor-pointer transition-colors ${
                        selectedLog?.id === log.id ? "bg-primary/5" : "hover:bg-muted/30"
                      }`}
                    >
                      <td className="py-3 px-2 font-mono text-xs text-muted-foreground">{log.timestamp}</td>
                      <td className="py-3 px-2 font-medium">{log.domain}</td>
                      <td className="py-3 px-2 text-muted-foreground">{log.category}</td>
                      <td className="py-3 px-2 text-center">
                        <span className={`font-bold ${log.maliciousnessScore >= 80 ? "text-red-400" : log.maliciousnessScore >= 50 ? "text-amber-400" : "text-muted-foreground"}`}>
                          {log.maliciousnessScore}/100
                        </span>
                      </td>
                      <td className="py-3 px-2 text-center">
                        <Badge variant={log.status === "blocked" ? "danger" : "warning"}>
                          {log.status === "blocked" ? "BLOCKED" : "FLAGGED"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Forensic Drawer */}
      {selectedLog && (
        <div className="fixed right-0 top-0 h-screen w-[480px] border-l bg-card z-50 shadow-2xl">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="h-5 w-5 text-red-400" />
                    <h3 className="text-lg font-bold">{selectedLog.domain}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground">Cloudflare URL Scanner Forensic Report</p>
                </div>
                <button onClick={() => setSelectedLog(null)} className="rounded-md p-1.5 hover:bg-muted transition-colors cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Maliciousness Score */}
              <div className={`rounded-lg p-4 text-center ${selectedLog.maliciousnessScore >= 80 ? "bg-red-500/10 border border-red-500/20" : "bg-amber-500/10 border border-amber-500/20"}`}>
                <p className="text-xs text-muted-foreground mb-1">Maliciousness Score</p>
                <p className={`text-4xl font-bold ${selectedLog.maliciousnessScore >= 80 ? "text-red-400" : "text-amber-400"}`}>
                  {selectedLog.maliciousnessScore}<span className="text-lg text-muted-foreground">/100</span>
                </p>
                <Badge variant={selectedLog.maliciousnessScore >= 80 ? "danger" : "warning"} className="mt-2">
                  {selectedLog.category}
                </Badge>
              </div>

              {/* Safe Screenshot Preview */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Safe Sandbox Preview</span>
                </div>
                <div className="rounded-lg border-2 border-dashed border-red-500/30 bg-red-500/5 p-6 text-center">
                  <Globe className="h-8 w-8 text-red-400/50 mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">{selectedLog.screenshotPlaceholder}</p>
                  <Badge variant="danger" className="mt-2 text-[10px]">SANDBOX RENDER — NO ACTIVE CONTENT</Badge>
                </div>
              </div>

              {/* Domain Intelligence */}
              <div>
                <span className="text-sm font-medium mb-2 block">Domain Intelligence</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-md bg-muted/30 p-2.5">
                    <span className="text-muted-foreground flex items-center gap-1"><Globe className="h-3 w-3" /> Target</span>
                    <span className="font-medium block mt-0.5">{selectedLog.originalTarget}</span>
                  </div>
                  <div className="rounded-md bg-muted/30 p-2.5">
                    <span className="text-muted-foreground flex items-center gap-1"><Server className="h-3 w-3" /> IP</span>
                    <span className="font-mono font-medium block mt-0.5">{selectedLog.ipAddress}</span>
                  </div>
                  <div className="rounded-md bg-muted/30 p-2.5">
                    <span className="text-muted-foreground">ASN</span>
                    <span className="font-medium block mt-0.5">{selectedLog.asn}</span>
                  </div>
                  <div className="rounded-md bg-muted/30 p-2.5">
                    <span className="text-muted-foreground">Domain Age</span>
                    <span className="font-medium block mt-0.5 text-red-400">{selectedLog.domainAge}</span>
                  </div>
                  <div className="rounded-md bg-muted/30 p-2.5">
                    <span className="text-muted-foreground flex items-center gap-1"><Lock className="h-3 w-3" /> TLS</span>
                    <span className="font-medium block mt-0.5">{selectedLog.tlsVersion}</span>
                  </div>
                  <div className="rounded-md bg-muted/30 p-2.5">
                    <span className="text-muted-foreground">Registrar</span>
                    <span className="font-medium block mt-0.5">{selectedLog.registrar}</span>
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div>
                <span className="text-sm font-medium mb-2 block">Technologies Detected</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLog.technologies.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                  ))}
                </div>
              </div>

              {/* DOM Structure */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Code className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">DOM Structure</span>
                </div>
                <div className="rounded-lg bg-background border p-3 overflow-x-auto">
                  <pre className="text-xs font-mono text-muted-foreground leading-relaxed">
                    {selectedLog.domStructure.join("\n")}
                  </pre>
                </div>
              </div>

              {/* Threat Indicators */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-4 w-4 text-red-400" />
                  <span className="text-sm font-medium">Threat Indicators</span>
                </div>
                <div className="space-y-1.5">
                  {selectedLog.indicators.map((indicator, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs">
                      <AlertTriangle className="h-3 w-3 text-red-400 mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{indicator}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Radar Endpoint */}
              <div className="rounded-lg bg-muted/30 p-3 text-xs">
                <span className="text-muted-foreground">Cloudflare Radar API: </span>
                <code className="text-primary font-mono">{selectedLog.radarEndpoint}</code>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  )
}
