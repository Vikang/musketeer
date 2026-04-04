import { Layout } from "@/components/Layout"
import { ToastProvider } from "@/components/ui/toast"
import { Overview } from "@/pages/Overview"
import { WalletPage } from "@/pages/WalletPage"
import { WhitelistPage } from "@/pages/WhitelistPage"
import { SecurityLogs } from "@/pages/SecurityLogs"
import { ThreatMap } from "@/pages/ThreatMap"
import { ActiveDefense } from "@/pages/ActiveDefense"
import { ROIModeler } from "@/pages/ROIModeler"
import { Forensics } from "@/pages/Forensics"
import { NotificationsPage } from "@/pages/NotificationsPage"

function App() {
  return (
    <ToastProvider>
      <Layout>
        {(activeTab) => {
          switch (activeTab) {
            case "overview": return <Overview />
            case "wallet": return <WalletPage />
            case "whitelist": return <WhitelistPage />
            case "threat-map": return <ThreatMap />
            case "active-defense": return <ActiveDefense />
            case "roi": return <ROIModeler />
            case "logs": return <SecurityLogs />
            case "forensics": return <Forensics />
            case "notifications": return <NotificationsPage />
            default: return <Overview />
          }
        }}
      </Layout>
    </ToastProvider>
  )
}

export default App
