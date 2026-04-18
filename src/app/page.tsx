
import Image from "next/image"
import { Lock, Star, ChevronRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SecretComposer } from "@/components/SecretComposer"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  const bgImage = PlaceHolderImages.find(img => img.id === 'pool-background')
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-party')

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-between p-6 overflow-x-hidden">
      {/* Blurred Background */}
      <div className="bg-blur-container">
        <Image
          src={bgImage?.imageUrl || "https://picsum.photos/seed/bg/1200/800"}
          alt="Background"
          fill
          priority
          className="bg-blur-image"
          data-ai-hint={bgImage?.imageHint || "pool background"}
        />
      </div>

      {/* Main Content Area */}
      <div className="w-full max-w-md mx-auto flex flex-col items-center space-y-8 mt-12 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        
        {/* Circular Hero Image */}
        <div className="relative w-48 h-48 md:w-56 md:h-56">
          <div className="absolute inset-0 rounded-full border-4 border-accent shadow-[0_0_30px_rgba(13,219,255,0.4)] animate-pulse" />
          <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary">
            <Image
              src={heroImage?.imageUrl || "https://picsum.photos/seed/hero/400/400"}
              alt="Prof Hero"
              fill
              className="object-cover"
              data-ai-hint={heroImage?.imageHint || "party woman"}
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-accent text-accent-foreground p-2 rounded-full shadow-lg">
            <Star className="w-5 h-5 fill-current" />
          </div>
        </div>

        {/* Title and Intro */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight text-white drop-shadow-lg">
            Cantinho secreto <br />
            <span className="text-primary italic">da Prof</span>
          </h1>
          <p className="text-muted-foreground text-sm font-body max-w-[280px] mx-auto">
            Onde a exclusividade encontra a diversão. Entre para descobrir o que preparei para você.
          </p>
        </div>

        {/* Primary CTA */}
        <div className="w-full space-y-4">
          <Button 
            className="w-full h-14 text-lg font-bold bg-accent hover:bg-accent/90 text-accent-foreground rounded-2xl shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            ACESSAR CONTEÚDO VIP
            <ChevronRight className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center justify-center gap-6 py-4 text-muted-foreground">
            <div className="flex flex-col items-center gap-1">
              <Lock className="w-5 h-5" />
              <span className="text-[10px] uppercase tracking-widest font-bold">Privado</span>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="flex flex-col items-center gap-1">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-[10px] uppercase tracking-widest font-bold">Instantâneo</span>
            </div>
          </div>
        </div>

        {/* GenAI Feature Segment */}
        <div className="w-full pt-8">
          <SecretComposer />
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="w-full text-center py-6 text-white/40 text-xs font-medium tracking-widest uppercase">
        © {new Date().getFullYear()} Cantinho Secreto • Exclusivo
      </footer>

      <Toaster />
    </div>
  )
}
