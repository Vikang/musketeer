import { Layout } from "@/components/Layout"
import { ToastProvider } from "@/components/ui/toast"
import { Overview } from "@/pages/Overview"
import { WalletPage } from "@/pages/WalletPage"
import { WhitelistPage } from "@/pages/WhitelistPage"
import { SecurityLogs } from "@/pages/SecurityLogs"

function App() {
  return (
    <ToastProvider>
      <Layout>
        {(activeTab) => {
          switch (activeTab) {
            case "overview": return <Overview />
            case "wallet": return <WalletPage />
            case "whitelist": return <WhitelistPage />
            case "logs": return <SecurityLogs />
            default: return <Overview />
          }
        }}
      </Layout>
    </ToastProvider>
  )
}

export default App
