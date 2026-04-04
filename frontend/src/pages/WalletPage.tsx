import { useState } from "react"
import { CreditCard, Plus, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/components/ui/toast"
import { cards as initialCards, type Card as CardType } from "@/data/mock"

const brandColors: Record<string, string> = {
  Visa: "from-blue-600/20 to-blue-900/40",
  Mastercard: "from-orange-600/20 to-red-900/40",
  Amex: "from-slate-500/20 to-slate-800/40",
}

const brandLogos: Record<string, string> = {
  Visa: "VISA",
  Mastercard: "MC",
  Amex: "AMEX",
}

export function WalletPage() {
  const [cardList, setCardList] = useState<CardType[]>(initialCards)
  const [open, setOpen] = useState(false)
  const [formName, setFormName] = useState("")
  const [formNumber, setFormNumber] = useState("")
  const [formExpiry, setFormExpiry] = useState("")
  const [formCvv, setFormCvv] = useState("")
  const { toast } = useToast()

  function handleAddCard() {
    if (!formName || !formNumber || !formExpiry) return
    const last4 = formNumber.replace(/\s/g, "").slice(-4)
    const newCard: CardType = {
      id: `c${Date.now()}`,
      brand: formNumber.startsWith("4") ? "Visa" : formNumber.startsWith("5") ? "Mastercard" : "Amex",
      last4,
      expiry: formExpiry,
      name: formName,
      active: true,
    }
    setCardList((prev) => [...prev, newCard])
    setOpen(false)
    setFormName("")
    setFormNumber("")
    setFormExpiry("")
    setFormCvv("")
    toast({ title: "Card added successfully", description: `${newCard.brand} ending in ${last4} is now protected by Musketeer`, variant: "success" })
  }

  function handleRemove(id: string) {
    setCardList((prev) => prev.filter((c) => c.id !== id))
    toast({ title: "Card removed", variant: "default" })
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Wallet</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage your protected payment credentials</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" />Add Card</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Payment Card</DialogTitle>
              <DialogDescription>Your card details are encrypted and protected by Musketeer's zero-trust engine.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Cardholder Name</label>
                <Input placeholder="Victoria K." value={formName} onChange={(e) => setFormName(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Card Number</label>
                <Input placeholder="4242 4242 4242 4242" value={formNumber} onChange={(e) => setFormNumber(e.target.value)} maxLength={19} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Expiry</label>
                  <Input placeholder="MM/YY" value={formExpiry} onChange={(e) => setFormExpiry(e.target.value)} maxLength={5} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">CVV</label>
                  <Input type="password" placeholder="***" value={formCvv} onChange={(e) => setFormCvv(e.target.value)} maxLength={4} />
                </div>
              </div>
              <Button onClick={handleAddCard} className="w-full">
                <CreditCard className="h-4 w-4 mr-2" />Add Card
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardList.map((card) => (
          <Card key={card.id} className={`relative overflow-hidden bg-gradient-to-br ${brandColors[card.brand]} border-border/50`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-8">
                <div className="text-lg font-bold tracking-widest text-muted-foreground/80">{brandLogos[card.brand]}</div>
                <div className="flex items-center gap-2">
                  <Badge variant={card.active ? "success" : "secondary"}>
                    {card.active ? "Active" : "Inactive"}
                  </Badge>
                  <button onClick={() => handleRemove(card.id)} className="text-muted-foreground hover:text-red-400 transition-colors cursor-pointer">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="flex gap-0.5">
                        {[0, 1, 2, 3].map((j) => (
                          <div key={j} className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
                        ))}
                      </div>
                    ))}
                  </div>
                  <span className="text-lg font-mono font-bold tracking-wider">{card.last4}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Cardholder</p>
                    <p className="text-sm font-medium">{card.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Expires</p>
                    <p className="text-sm font-medium font-mono">{card.expiry}</p>
                  </div>
                </div>
              </div>
              {card.active && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/0 via-primary to-primary/0" />
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
