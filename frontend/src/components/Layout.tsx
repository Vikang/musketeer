import { useState, type ReactNode } from "react"
import { Sidebar } from "./Sidebar"

interface LayoutProps {
  children: (activeTab: string) => ReactNode
}

export function Layout({ children }: LayoutProps) {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="ml-64 flex-1 p-8">
        {children(activeTab)}
      </main>
    </div>
  )
}
