import { useState } from "react"
import { Mail, Hash, Bell, CheckCircle, XCircle, Clock, Send, ShieldAlert, TrendingDown, Eye, FileText, Radio } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  notificationChannels as initialChannels,
  notificationPreferences as initialPrefs,
  notificationHistory,
  type NotificationChannel,
  type NotificationPreference,
} from "@/data/mock"

function getEventIcon(event: string) {
  switch (event) {
    case "Transaction Blocked": return <ShieldAlert className="h-4 w-4 text-red-400" />
    case "Vendor Flagged": return <Eye className="h-4 w-4 text-amber-400" />
    case "Trust Score Drop": return <TrendingDown className="h-4 w-4 text-amber-400" />
    case "New Vendor Detected": return <Radio className="h-4 w-4 text-blue-400" />
    case "Weekly Security Digest": return <FileText className="h-4 w-4 text-primary" />
    case "BGP/DNS Anomaly": return <ShieldAlert className="h-4 w-4 text-red-400" />
    default: return <Bell className="h-4 w-4 text-muted-foreground" />
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "sent": return <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
    case "failed": return <XCircle className="h-3.5 w-3.5 text-red-400" />
    case "pending": return <Clock className="h-3.5 w-3.5 text-amber-400" />
    default: return null
  }
}

function getStatusBadge(status: string) {
  switch (status) {
    case "sent": return <Badge variant="success">Sent</Badge>
    case "failed": return <Badge variant="danger">Failed</Badge>
    case "pending": return <Badge variant="warning">Pending</Badge>
    default: return null
  }
}

export function NotificationsPage() {
  const [channels, setChannels] = useState<NotificationChannel[]>(initialChannels)
  const [prefs, setPrefs] = useState<NotificationPreference[]>(initialPrefs)

  const toggleChannel = (id: string) => {
    setChannels((prev) =>
      prev.map((ch) => (ch.id === id ? { ...ch, enabled: !ch.enabled } : ch))
    )
  }

  const updateChannelConfig = (id: string, key: string, value: string) => {
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id === id ? { ...ch, config: { ...ch.config, [key]: value } } : ch
      )
    )
  }

  const togglePref = (id: string, channel: "gmail" | "slack") => {
    setPrefs((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [channel]: !p[channel] } : p))
    )
  }

  const gmailChannel = channels.find((ch) => ch.type === "gmail")!
  const slackChannel = channels.find((ch) => ch.type === "slack")!

  const sentCount = notificationHistory.filter((n) => n.status === "sent").length
  const failedCount = notificationHistory.filter((n) => n.status === "failed").length

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Notifications</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Configure Gmail and Slack alerts for security events
        </p>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4 flex items-center gap-3">
            <Bell className="h-5 w-5 text-primary" />
            <div>
              <p className="text-2xl font-bold text-primary">{notificationHistory.length}</p>
              <p className="text-xs text-muted-foreground">Total Notifications</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-emerald-500/5 border-emerald-500/20">
          <CardContent className="p-4 flex items-center gap-3">
            <Send className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-2xl font-bold text-emerald-400">{sentCount}</p>
              <p className="text-xs text-muted-foreground">Successfully Sent</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-red-500/5 border-red-500/20">
          <CardContent className="p-4 flex items-center gap-3">
            <XCircle className="h-5 w-5 text-red-400" />
            <div>
              <p className="text-2xl font-bold text-red-400">{failedCount}</p>
              <p className="text-xs text-muted-foreground">Failed Deliveries</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Channel Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gmail Config */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10">
                  <Mail className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">Gmail</CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">Email notifications</p>
                </div>
              </div>
              <Switch
                checked={gmailChannel.enabled}
                onCheckedChange={() => toggleChannel(gmailChannel.id)}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                Notification Email
              </label>
              <Input
                type="email"
                value={gmailChannel.config.email}
                onChange={(e) => updateChannelConfig(gmailChannel.id, "email", e.target.value)}
                placeholder="you@gmail.com"
                disabled={!gmailChannel.enabled}
              />
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className={`h-2 w-2 rounded-full ${gmailChannel.enabled ? "bg-emerald-400" : "bg-muted-foreground"}`} />
              <span className="text-muted-foreground">
                {gmailChannel.enabled ? "Connected and active" : "Disabled"}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Slack Config */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10">
                  <Hash className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">Slack</CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">Channel notifications</p>
                </div>
              </div>
              <Switch
                checked={slackChannel.enabled}
                onCheckedChange={() => toggleChannel(slackChannel.id)}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                Slack Channel
              </label>
              <Input
                value={slackChannel.config.channel}
                onChange={(e) => updateChannelConfig(slackChannel.id, "channel", e.target.value)}
                placeholder="#security-alerts"
                disabled={!slackChannel.enabled}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                Webhook URL
              </label>
              <Input
                type="url"
                value={slackChannel.config.webhookUrl}
                onChange={(e) => updateChannelConfig(slackChannel.id, "webhookUrl", e.target.value)}
                placeholder="https://hooks.slack.com/services/..."
                disabled={!slackChannel.enabled}
              />
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className={`h-2 w-2 rounded-full ${slackChannel.enabled ? "bg-emerald-400" : "bg-muted-foreground"}`} />
              <span className="text-muted-foreground">
                {slackChannel.enabled
                  ? slackChannel.config.webhookUrl
                    ? "Connected and active"
                    : "Enabled — webhook URL required"
                  : "Disabled"}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold text-foreground">Alert Preferences</CardTitle>
          <p className="text-xs text-muted-foreground">Choose which events trigger notifications on each channel</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="text-left py-3 px-2 font-medium">Event</th>
                  <th className="text-left py-3 px-2 font-medium max-w-xs">Description</th>
                  <th className="text-center py-3 px-2 font-medium">
                    <div className="flex items-center justify-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" /> Gmail
                    </div>
                  </th>
                  <th className="text-center py-3 px-2 font-medium">
                    <div className="flex items-center justify-center gap-1.5">
                      <Hash className="h-3.5 w-3.5" /> Slack
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {prefs.map((pref) => (
                  <tr key={pref.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        {getEventIcon(pref.event)}
                        <span className="font-medium">{pref.event}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-muted-foreground text-xs max-w-xs">{pref.description}</td>
                    <td className="py-3 px-2 text-center">
                      <div className="flex justify-center">
                        <Switch
                          checked={pref.gmail}
                          onCheckedChange={() => togglePref(pref.id, "gmail")}
                          disabled={!gmailChannel.enabled}
                        />
                      </div>
                    </td>
                    <td className="py-3 px-2 text-center">
                      <div className="flex justify-center">
                        <Switch
                          checked={pref.slack}
                          onCheckedChange={() => togglePref(pref.id, "slack")}
                          disabled={!slackChannel.enabled}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Notification History */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-foreground">Notification History</CardTitle>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-muted-foreground">Live</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            <div className="space-y-3">
              {notificationHistory.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-start gap-3 rounded-lg border border-border/50 p-3 hover:bg-muted/30 transition-colors"
                >
                  <div className="mt-0.5">
                    {entry.channel === "gmail" ? (
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-red-500/10">
                        <Mail className="h-4 w-4 text-red-400" />
                      </div>
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-purple-500/10">
                        <Hash className="h-4 w-4 text-purple-400" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      {getEventIcon(entry.event)}
                      <span className="text-sm font-medium">{entry.event}</span>
                      {getStatusBadge(entry.status)}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{entry.summary}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      {getStatusIcon(entry.status)}
                      <span className="text-[11px] text-muted-foreground font-mono">{entry.timestamp}</span>
                      <span className="text-[11px] text-muted-foreground">via {entry.channel === "gmail" ? "Gmail" : "Slack"}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
