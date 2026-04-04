const API_BASE = import.meta.env.VITE_API_URL || "https://prodistribution-galvanic-coy.ngrok-free.dev"

export interface PurchaseRequest {
  target_url: string
  amount: number
}

export interface PurchaseResponse {
  ok: boolean
  reason?: string
  errors?: Record<string, string[]>
  trust_score?: number
  radar_status?: string
  domain_info?: Record<string, unknown>
}

export async function submitPurchase(data: PurchaseRequest): Promise<PurchaseResponse> {
  const res = await fetch(`${API_BASE}/api/v1/agent/purchase`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true",
    },
    body: JSON.stringify(data),
  })
  return res.json()
}
