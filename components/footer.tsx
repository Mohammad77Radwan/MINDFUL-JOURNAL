import { Github, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-bold text-lg mb-2">Chrome AI Challenge 2025</h3>
            <p className="text-sm text-muted-foreground">Built for the Google Chrome Built-in AI Challenge</p>
          </div>

          <div className="flex gap-4">
            <Button variant="ghost" size="icon">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Twitter className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>Powered by Gemini Nano • Privacy-First • Offline-Capable • Lightning Fast</p>
        </div>
      </div>
    </footer>
  )
}
