import { Card } from "@/components/ui/card"
import { Brain, Zap, Shield, Wifi } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Client-Side Intelligence",
    description: "Run powerful AI models directly in the browser with Gemini Nano. No server required.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Zero latency for AI operations. Instant responses without network round trips.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your data never leaves your device. Complete privacy and security by design.",
  },
  {
    icon: Wifi,
    title: "Works Offline",
    description: "Full AI capabilities even without internet connection. Always available.",
  },
]

export function Features() {
  return (
    <section className="py-24 container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Why Chrome Built-in AI?</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
          Revolutionary AI capabilities that run entirely in your browser
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <feature.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
