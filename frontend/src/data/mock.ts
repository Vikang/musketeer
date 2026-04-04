export interface Transaction {
  id: string
  vendor: string
  domain: string
  amount: number
  date: string
  category: string
  trustScore: number
  status: "approved" | "blocked" | "flagged"
}

export interface Card {
  id: string
  brand: "Visa" | "Mastercard" | "Amex"
  last4: string
  expiry: string
  name: string
  active: boolean
}

export interface WhitelistRule {
  id: string
  category: string
  icon: string
  description: string
  spendLimit: number
  active: boolean
  domainsCount: number
}

export interface SecurityLog {
  id: string
  timestamp: string
  domain: string
  action: "GET" | "POST" | "SCAN"
  endpoint: string
  radarStatus: "legit" | "fraudulent" | "suspicious"
  trustScore: number
  detail: string
}

export interface FraudStat {
  label: string
  value: number
  change: number
}

export const spendingData = [
  { month: "Jul", amount: 2400, blocked: 320 },
  { month: "Aug", amount: 3100, blocked: 580 },
  { month: "Sep", amount: 2800, blocked: 410 },
  { month: "Oct", amount: 3500, blocked: 720 },
  { month: "Nov", amount: 3200, blocked: 890 },
  { month: "Dec", amount: 4100, blocked: 1240 },
  { month: "Jan", amount: 3800, blocked: 650 },
  { month: "Feb", amount: 3400, blocked: 480 },
  { month: "Mar", amount: 4200, blocked: 930 },
]

export const transactions: Transaction[] = [
  { id: "t1", vendor: "Amazon", domain: "amazon.com", amount: 89.99, date: "2026-04-04", category: "Online Shopping", trustScore: 96, status: "approved" },
  { id: "t2", vendor: "DoorDash", domain: "doordash.com", amount: 34.50, date: "2026-04-04", category: "Food Delivery", trustScore: 91, status: "approved" },
  { id: "t3", vendor: "Sketchy Deals", domain: "sketchy-deals.xyz", amount: 299.00, date: "2026-04-03", category: "Unknown", trustScore: 8, status: "blocked" },
  { id: "t4", vendor: "Netflix", domain: "netflix.com", amount: 15.99, date: "2026-04-03", category: "Streaming", trustScore: 97, status: "approved" },
  { id: "t5", vendor: "NewVendor Pro", domain: "newvendor-pro.io", amount: 149.00, date: "2026-04-03", category: "SaaS", trustScore: 54, status: "flagged" },
  { id: "t6", vendor: "Uber Eats", domain: "ubereats.com", amount: 28.75, date: "2026-04-02", category: "Food Delivery", trustScore: 93, status: "approved" },
  { id: "t7", vendor: "PhishBait Store", domain: "amaz0n-deals.net", amount: 199.99, date: "2026-04-02", category: "Phishing", trustScore: 3, status: "blocked" },
  { id: "t8", vendor: "Spotify", domain: "spotify.com", amount: 9.99, date: "2026-04-02", category: "Streaming", trustScore: 98, status: "approved" },
  { id: "t9", vendor: "GitHub", domain: "github.com", amount: 4.00, date: "2026-04-01", category: "SaaS", trustScore: 99, status: "approved" },
  { id: "t10", vendor: "Fake Crypto Swap", domain: "cr1pto-swap.ru", amount: 500.00, date: "2026-04-01", category: "Crypto Scam", trustScore: 2, status: "blocked" },
  { id: "t11", vendor: "Stripe", domain: "stripe.com", amount: 0.50, date: "2026-04-01", category: "Payment Processing", trustScore: 99, status: "approved" },
  { id: "t12", vendor: "Grubhub", domain: "grubhub.com", amount: 42.30, date: "2026-03-31", category: "Food Delivery", trustScore: 90, status: "approved" },
]

export const cards: Card[] = [
  { id: "c1", brand: "Visa", last4: "4829", expiry: "09/28", name: "Victoria K.", active: true },
  { id: "c2", brand: "Mastercard", last4: "7153", expiry: "03/27", name: "Victoria K.", active: true },
  { id: "c3", brand: "Amex", last4: "0042", expiry: "12/26", name: "Victoria K.", active: false },
]

export const whitelistRules: WhitelistRule[] = [
  { id: "w1", category: "Food Delivery", icon: "UtensilsCrossed", description: "DoorDash, UberEats, Grubhub, and similar services", spendLimit: 200, active: true, domainsCount: 12 },
  { id: "w2", category: "Online Shopping", icon: "ShoppingCart", description: "Amazon, Target, Walmart, and verified retailers", spendLimit: 500, active: true, domainsCount: 28 },
  { id: "w3", category: "SaaS & Subscriptions", icon: "Cloud", description: "GitHub, Notion, Slack, and productivity tools", spendLimit: 300, active: true, domainsCount: 19 },
  { id: "w4", category: "Streaming & Entertainment", icon: "Tv", description: "Netflix, Spotify, Disney+, and media services", spendLimit: 100, active: true, domainsCount: 8 },
  { id: "w5", category: "Transportation", icon: "Car", description: "Uber, Lyft, transit passes, and fuel stations", spendLimit: 250, active: false, domainsCount: 6 },
  { id: "w6", category: "Healthcare", icon: "Heart", description: "Pharmacies, telehealth, and insurance providers", spendLimit: 1000, active: true, domainsCount: 15 },
]

export const securityLogs: SecurityLog[] = [
  { id: "s1", timestamp: "2026-04-04 14:32:07", domain: "amazon.com", action: "SCAN", endpoint: "/radar/ranking/domain/amazon.com", radarStatus: "legit", trustScore: 96, detail: "Domain ranked #5 globally. TLS 1.3, DNSSEC enabled. No active DDoS campaigns. DMARC enforced." },
  { id: "s2", timestamp: "2026-04-04 14:31:55", domain: "sketchy-deals.xyz", action: "SCAN", endpoint: "/radar/attacks/layer7/summary", radarStatus: "fraudulent", trustScore: 8, detail: "Domain registered 3 days ago. No DNSSEC. High bot traffic (92%). Originates from ASN linked to known phishing campaigns. DMARC absent." },
  { id: "s3", timestamp: "2026-04-04 14:30:22", domain: "doordash.com", action: "SCAN", endpoint: "/radar/http/summary/tls_version", radarStatus: "legit", trustScore: 91, detail: "TLS 1.3 enforced. Domain ranked #189. Normal traffic patterns. SPF and DKIM valid." },
  { id: "s4", timestamp: "2026-04-04 14:28:10", domain: "amaz0n-deals.net", action: "SCAN", endpoint: "/radar/dns/summary", radarStatus: "fraudulent", trustScore: 3, detail: "Typosquat of amazon.com detected. Domain age: 12 hours. Hosted on bulletproof ASN. No email auth. Active phishing payload detected via URL scanner." },
  { id: "s5", timestamp: "2026-04-04 14:25:44", domain: "newvendor-pro.io", action: "SCAN", endpoint: "/radar/verified_bots/top/bots", radarStatus: "suspicious", trustScore: 54, detail: "Domain age: 4 months. Low ranking. Mixed bot traffic (45%). TLS 1.2 only. DMARC policy set to 'none'. Requires manual review." },
  { id: "s6", timestamp: "2026-04-04 14:22:18", domain: "netflix.com", action: "SCAN", endpoint: "/radar/ranking/domain/netflix.com", radarStatus: "legit", trustScore: 97, detail: "Domain ranked #7 globally. Full email auth suite. No anomalies. Stable BGP routes." },
  { id: "s7", timestamp: "2026-04-04 14:20:05", domain: "cr1pto-swap.ru", action: "SCAN", endpoint: "/radar/attacks/layer3/summary/vector", radarStatus: "fraudulent", trustScore: 2, detail: "Domain on .ru TLD, registered 6 hours ago. ASN associated with 147 DDoS attacks in past 30 days. No TLS. Known crypto scam pattern." },
  { id: "s8", timestamp: "2026-04-04 14:18:33", domain: "github.com", action: "SCAN", endpoint: "/radar/http/summary/http_version", radarStatus: "legit", trustScore: 99, detail: "HTTP/3 enabled. Domain ranked #3 globally. DNSSEC enforced. Zero anomalies. Verified bot traffic only." },
  { id: "s9", timestamp: "2026-04-04 14:15:11", domain: "spotify.com", action: "GET", endpoint: "/radar/ranking/domain/spotify.com", radarStatus: "legit", trustScore: 98, detail: "Domain ranked #22 globally. TLS 1.3. All email auth protocols enforced. Clean traffic profile." },
  { id: "s10", timestamp: "2026-04-04 14:10:50", domain: "stripe.com", action: "SCAN", endpoint: "/radar/dns/summary", radarStatus: "legit", trustScore: 99, detail: "PCI DSS Level 1 compliant domain. Ranked #312. Full DNSSEC. BGP stable. Industry: Financial Services." },
]

export interface NotificationChannel {
  id: string
  type: "gmail" | "slack"
  label: string
  enabled: boolean
  config: Record<string, string>
}

export interface NotificationPreference {
  id: string
  event: string
  description: string
  gmail: boolean
  slack: boolean
}

export interface NotificationLogEntry {
  id: string
  timestamp: string
  channel: "gmail" | "slack"
  event: string
  summary: string
  status: "sent" | "failed" | "pending"
}

export const notificationChannels: NotificationChannel[] = [
  { id: "ch1", type: "gmail", label: "Gmail", enabled: true, config: { email: "victoria.k@gmail.com" } },
  { id: "ch2", type: "slack", label: "Slack", enabled: false, config: { channel: "#shieldpay-alerts", webhookUrl: "" } },
]

export const notificationPreferences: NotificationPreference[] = [
  { id: "np1", event: "Transaction Blocked", description: "When a transaction is blocked due to a low trust score", gmail: true, slack: true },
  { id: "np2", event: "Vendor Flagged", description: "When a vendor is flagged as suspicious and requires manual review", gmail: true, slack: true },
  { id: "np3", event: "Trust Score Drop", description: "When a whitelisted vendor's trust score drops below threshold", gmail: true, slack: false },
  { id: "np4", event: "New Vendor Detected", description: "When a transaction from a previously unseen vendor is detected", gmail: false, slack: true },
  { id: "np5", event: "Weekly Security Digest", description: "Summary of all security events, blocked threats, and trust score changes", gmail: true, slack: false },
  { id: "np6", event: "BGP/DNS Anomaly", description: "When Cloudflare Radar detects BGP hijack or DNS anomaly on a vendor's domain", gmail: true, slack: true },
]

export const notificationHistory: NotificationLogEntry[] = [
  { id: "nl1", timestamp: "2026-04-04 14:32:10", channel: "gmail", event: "Transaction Blocked", summary: "Blocked $299.00 transaction to sketchy-deals.xyz (Trust Score: 8)", status: "sent" },
  { id: "nl2", timestamp: "2026-04-04 14:32:10", channel: "slack", event: "Transaction Blocked", summary: "Blocked $299.00 transaction to sketchy-deals.xyz (Trust Score: 8)", status: "sent" },
  { id: "nl3", timestamp: "2026-04-04 14:28:15", channel: "gmail", event: "Transaction Blocked", summary: "Blocked $199.99 phishing attempt from amaz0n-deals.net (Trust Score: 3)", status: "sent" },
  { id: "nl4", timestamp: "2026-04-04 14:25:50", channel: "slack", event: "Vendor Flagged", summary: "newvendor-pro.io flagged as suspicious — Trust Score: 54, requires manual review", status: "sent" },
  { id: "nl5", timestamp: "2026-04-04 14:20:08", channel: "gmail", event: "Transaction Blocked", summary: "Blocked $500.00 crypto scam from cr1pto-swap.ru (Trust Score: 2)", status: "sent" },
  { id: "nl6", timestamp: "2026-04-04 14:20:08", channel: "slack", event: "Transaction Blocked", summary: "Blocked $500.00 crypto scam from cr1pto-swap.ru (Trust Score: 2)", status: "failed" },
  { id: "nl7", timestamp: "2026-04-03 09:00:00", channel: "gmail", event: "Weekly Security Digest", summary: "Weekly report: 3 threats blocked, $998.99 in fraud prevented, avg trust score: 72", status: "sent" },
  { id: "nl8", timestamp: "2026-04-02 16:45:22", channel: "gmail", event: "Trust Score Drop", summary: "newvendor-pro.io trust score dropped from 68 to 54 — now below caution threshold", status: "sent" },
  { id: "nl9", timestamp: "2026-04-02 11:30:00", channel: "slack", event: "New Vendor Detected", summary: "First transaction detected from newvendor-pro.io — $149.00 for SaaS subscription", status: "sent" },
  { id: "nl10", timestamp: "2026-04-01 08:15:33", channel: "gmail", event: "BGP/DNS Anomaly", summary: "Cloudflare Radar detected DNS anomaly on cr1pto-swap.ru — domain added to blocklist", status: "sent" },
]

export const fraudStats: FraudStat[] = [
  { label: "Phishing URLs Blocked", value: 1247, change: 23 },
  { label: "Fraudulent Domains Detected", value: 89, change: 12 },
  { label: "Suspicious Transactions Flagged", value: 34, change: -8 },
  { label: "Total Fraud Prevented", value: 48750, change: 31 },
]
