
"use client"

import * as React from "react"
import { Sparkles, Send, Loader2, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { generateSecretMessage } from "@/ai/flows/generate-secret-message"
import { useToast } from "@/hooks/use-toast"

export function SecretComposer() {
  const [theme, setTheme] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<string | null>(null)
  const [copied, setCopied] = React.useState(false)
  const { toast } = useToast()

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!theme.trim()) return

    setLoading(true)
    setResult(null)
    try {
      const output = await generateSecretMessage({ contentTheme: theme })
      setResult(output.messageOrTitle)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro ao gerar mensagem",
        description: "Tente novamente em instantes."
      })
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Card className="glass-card border-none shadow-2xl w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary font-headline">
          <Sparkles className="w-5 h-5 text-accent" />
          Gerador de Conteúdo
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Crie títulos e mensagens exclusivas para o seu cantinho.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleGenerate} className="space-y-3">
          <div className="flex gap-2">
            <Input
              placeholder="Ex: Treino na piscina, Festa VIP..."
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="bg-background/50 border-white/10 focus:ring-accent"
              disabled={loading}
            />
            <Button 
              type="submit" 
              disabled={loading || !theme.trim()}
              className="bg-accent hover:bg-accent/80 text-accent-foreground"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </Button>
          </div>
        </form>

        {result && (
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 animate-in fade-in slide-in-from-top-2">
            <p className="text-foreground font-medium italic mb-2">"{result}"</p>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={copyToClipboard}
              className="w-full flex items-center justify-center gap-2 hover:bg-primary/20"
            >
              {copied ? (
                <><Check className="w-4 h-4 text-green-400" /> Copiado!</>
              ) : (
                <><Copy className="w-4 h-4" /> Copiar para usar</>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
