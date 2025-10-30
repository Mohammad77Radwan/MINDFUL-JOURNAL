declare global {
  interface Window {
    ai?: {
      languageModel: {
        create(options?: any): Promise<{
          prompt(text: string): Promise<string>
          destroy(): void
        }>
        capabilities(): Promise<{ available: string }>
      }
      summarizer: {
        create(options?: { type?: string; format?: string; length?: string }): Promise<{
          summarize(text: string): Promise<string>
          destroy(): void
        }>
        capabilities(): Promise<{ available: string }>
      }
      writer: {
        create(options?: { tone?: string; length?: string }): Promise<{
          write(prompt: string): Promise<string>
          destroy(): void
        }>
        capabilities(): Promise<{ available: string }>
      }
      rewriter: {
        create(options?: { tone?: string; length?: string }): Promise<{
          rewrite(text: string): Promise<string>
          destroy(): void
        }>
        capabilities(): Promise<{ available: string }>
      }
      translator: {
        create(options?: { sourceLanguage?: string; targetLanguage?: string }): Promise<{
          translate(text: string): Promise<string>
          destroy(): void
        }>
        capabilities(): Promise<{ available: string }>
      }
      languageDetector: {
        create(): Promise<{
          detect(text: string): Promise<Array<{ detectedLanguage: string; confidence: number }>>
          destroy(): void
        }>
        capabilities(): Promise<{ available: string }>
      }
    }
  }
}

export {}
