"use client"
import { checkAICapabilities } from "@/lib/chrome-ai";

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2, Sparkles, FileText, Languages, PenTool, Wand2 } from "lucide-react"

export function DemoSection() {
  const [promptInput, setPromptInput] = useState("")
  const [promptOutput, setPromptOutput] = useState("")
  const [isPromptLoading, setIsPromptLoading] = useState(false)

  // Built-in AI helpers (constructor + window.ai fallback)
  const hasLM = !!(window as any).LanguageModel || !!((window as any).ai?.languageModel);
  const hasSummarizer = !!(window as any).Summarizer || !!((window as any).ai?.summarizer);
  const hasWriter = !!(window as any).Writer || !!((window as any).ai?.writer);
  async function createLM() {
    if ((window as any).LanguageModel?.create) return (window as any).LanguageModel.create({ outputLanguage: 'en' });
    return (window as any).ai.languageModel.create({ outputLanguage: 'en' });
  }
  async function createSummarizer() {
    if ((window as any).Summarizer?.create) return (window as any).Summarizer.create();
    return (window as any).ai.summarizer.create();
  }
  async function createWriter(opts: any = { tone: "neutral", length: "medium" }) {
    if ((window as any).Writer?.create) return (window as any).Writer.create(opts);
    return (window as any).ai.writer.create(opts);
  }


  const [summarizerInput, setSummarizerInput] = useState("")
  const [summarizerOutput, setSummarizerOutput] = useState("")
  const [isSummarizerLoading, setIsSummarizerLoading] = useState(false)

  const [writerPrompt, setWriterPrompt] = useState("")
  const [writerOutput, setWriterOutput] = useState("")
  const [isWriterLoading, setIsWriterLoading] = useState(false)

  const handlePromptAPI = async () => {
    if (!promptInput.trim()) return

    setIsPromptLoading(true)
    setPromptOutput("")

    try {
      // Check if Chrome AI is available
      if (!hasLM) {
        setPromptOutput("Chrome AI is not available. Please use Chrome Canary with AI features enabled.")
        return
      }

      // @ts-ignore - Chrome AI API
      const session = await createLM()
      const result = await session.prompt(promptInput)
      setPromptOutput(result)
    } catch (error) {
      setPromptOutput(`Error: ${error instanceof Error ? error.message : "Failed to generate response"}`)
    } finally {
      setIsPromptLoading(false)
    }
  }

  const handleSummarizer = async () => {
    if (!summarizerInput.trim()) return

    setIsSummarizerLoading(true)
    setSummarizerOutput("")

    try {
      // Check if Chrome AI is available
      if (!hasLM) {
        setSummarizerOutput("Chrome AI is not available. Please use Chrome Canary with AI features enabled.")
        return
      }

      // @ts-ignore - Chrome AI API
      const summarizer = await createSummarizer()
      const result = await summarizer.summarize(summarizerInput)
      setSummarizerOutput(result)
    } catch (error) {
      setSummarizerOutput(`Error: ${error instanceof Error ? error.message : "Failed to summarize"}`)
    } finally {
      setIsSummarizerLoading(false)
    }
  }

  const handleWriter = async () => {
    if (!writerPrompt.trim()) return

    setIsWriterLoading(true)
    setWriterOutput("")

    try {
      // Check if Chrome AI is available
      if (!hasLM) {
        setWriterOutput("Chrome AI is not available. Please use Chrome Canary with AI features enabled.")
        return
      }

      // @ts-ignore - Chrome AI API
      const writer = await createWriter()
      const result = await writer.write(writerPrompt)
      setWriterOutput(result)
    } catch (error) {
      setWriterOutput(`Error: ${error instanceof Error ? error.message : "Failed to write"}`)
    } finally {
      setIsWriterLoading(false)
    }
  }

  return (
    <section className="py-24 container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Interactive AI Demos</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
          Try Chrome's built-in AI capabilities right in your browser
        </p>
      </div>

      <Tabs defaultValue="prompt" className="max-w-4xl mx-auto">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-5 mb-8">
          <TabsTrigger value="prompt" className="gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Prompt</span>
          </TabsTrigger>
          <TabsTrigger value="summarizer" className="gap-2">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Summarizer</span>
          </TabsTrigger>
          <TabsTrigger value="writer" className="gap-2">
            <PenTool className="w-4 h-4" />
            <span className="hidden sm:inline">Writer</span>
          </TabsTrigger>
          <TabsTrigger value="translator" className="gap-2">
            <Languages className="w-4 h-4" />
            <span className="hidden sm:inline">Translator</span>
          </TabsTrigger>
          <TabsTrigger value="rewriter" className="gap-2">
            <Wand2 className="w-4 h-4" />
            <span className="hidden sm:inline">Rewriter</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="prompt">
          <Card className="p-6 bg-card border-border">
            <div className="space-y-4">
              <div>
                <Label htmlFor="prompt-input" className="text-base mb-2 block">
                  Enter your prompt
                </Label>
                <Textarea
                  id="prompt-input"
                  placeholder="Ask me anything... (e.g., 'Explain quantum computing in simple terms')"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  className="min-h-32 bg-background"
                />
              </div>

              <Button onClick={handlePromptAPI} disabled={isPromptLoading || !promptInput.trim()} className="w-full">
                {isPromptLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Response
                  </>
                )}
              </Button>

              {promptOutput && (
                <div className="mt-6">
                  <Label className="text-base mb-2 block">Response</Label>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{promptOutput}</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="summarizer">
          <Card className="p-6 bg-card border-border">
            <div className="space-y-4">
              <div>
                <Label htmlFor="summarizer-input" className="text-base mb-2 block">
                  Enter text to summarize
                </Label>
                <Textarea
                  id="summarizer-input"
                  placeholder="Paste a long article or text here..."
                  value={summarizerInput}
                  onChange={(e) => setSummarizerInput(e.target.value)}
                  className="min-h-48 bg-background"
                />
              </div>

              <Button
                onClick={handleSummarizer}
                disabled={isSummarizerLoading || !summarizerInput.trim()}
                className="w-full"
              >
                {isSummarizerLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Summarizing...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4 mr-2" />
                    Summarize Text
                  </>
                )}
              </Button>

              {summarizerOutput && (
                <div className="mt-6">
                  <Label className="text-base mb-2 block">Summary</Label>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{summarizerOutput}</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="writer">
          <Card className="p-6 bg-card border-border">
            <div className="space-y-4">
              <div>
                <Label htmlFor="writer-input" className="text-base mb-2 block">
                  What would you like to write?
                </Label>
                <Textarea
                  id="writer-input"
                  placeholder="e.g., 'Write a professional email about project updates'"
                  value={writerPrompt}
                  onChange={(e) => setWriterPrompt(e.target.value)}
                  className="min-h-32 bg-background"
                />
              </div>

              <Button onClick={handleWriter} disabled={isWriterLoading || !writerPrompt.trim()} className="w-full">
                {isWriterLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Writing...
                  </>
                ) : (
                  <>
                    <PenTool className="w-4 h-4 mr-2" />
                    Generate Content
                  </>
                )}
              </Button>

              {writerOutput && (
                <div className="mt-6">
                  <Label className="text-base mb-2 block">Generated Content</Label>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{writerOutput}</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="translator">
          <Card className="p-6 bg-card border-border">
            <div className="p-8 text-center">
              <Languages className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Translator API</h3>
              <p className="text-muted-foreground">
                Translation demo coming soon. This will showcase real-time language translation powered by Chrome AI.
              </p>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="rewriter">
          <Card className="p-6 bg-card border-border">
            <div className="p-8 text-center">
              <Wand2 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Rewriter API</h3>
              <p className="text-muted-foreground">
                Rewriter demo coming soon. This will showcase content improvement and alternative phrasing suggestions.
              </p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-12 max-w-4xl mx-auto">
        <Card className="p-6 bg-primary/5 border-primary/20">
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold mb-2">Note: Chrome AI Requirements</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                These demos require Chrome Canary with built-in AI features enabled. Visit{" "}
                <span className="text-primary font-mono">chrome://flags/#optimization-guide-on-device-model</span> to
                enable the feature. The AI models run entirely on your device for maximum privacy and speed.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
