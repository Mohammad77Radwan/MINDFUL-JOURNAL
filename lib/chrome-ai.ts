// Chrome Built-in AI API utilities

// === Added: Robust Built-in AI helpers (constructor + window.ai fallback) ===
type AnyWin = typeof window & {
  ai?: any;
  LanguageModel?: any; Summarizer?: any; Writer?: any; Rewriter?: any; Proofreader?: any; Translator?: any; LanguageDetector?: any;
};

const w = (typeof window !== 'undefined' ? window as AnyWin : ({} as AnyWin));

export async function isAvailable(name: "LanguageModel"|"Summarizer"|"Writer"|"Rewriter"|"Proofreader"|"Translator"|"LanguageDetector"): Promise<boolean> {
  try {
    const Ctor = (w as any)[name];
    if (Ctor?.availability) {
      if (name === "Translator") {
        const res = await Ctor.availability({ sourceLanguage: "en", targetLanguage: "en" });
        return res === "available";
      }
      const res = await Ctor.availability();
      return res === "available";
    }
    const aiNS = w.ai;
    if (!aiNS) return false;
    if (name === "LanguageDetector" && aiNS.languageDetector?.capabilities) {
      const cap = await aiNS.languageDetector.capabilities();
      return (cap?.available === "readily" || cap?.available === "available");
    }
    const key = name.charAt(0).toLowerCase() + name.slice(1);
    const caps = await aiNS?.[key]?.capabilities?.();
    return (caps?.available === "readily" || caps?.available === "available");
  } catch (_) { return false; }
}

export async function createSession(name: "LanguageModel"|"Summarizer"|"Writer"|"Rewriter"|"Proofreader"|"Translator"|"LanguageDetector", opts: any = {}) {
  const Ctor = (w as any)[name];
  if (Ctor?.create) {
    if (name === "LanguageModel") {
      if (!opts || typeof opts !== "object") opts = {};
      if (!opts.outputLanguage) opts.outputLanguage = "en";
    }
    if (name === "Translator") {
      if (!opts || typeof opts !== "object") opts = { sourceLanguage: "en", targetLanguage: "en" };
    }
    return await Ctor.create(opts);
  }
  const aiNS = w.ai;
  if (!aiNS) throw new Error(`${name} API not available`);
  const key = name.charAt(0).toLowerCase() + name.slice(1);
  if (!aiNS[key]?.create) throw new Error(`${name} API not available`);
  if (name === "LanguageModel") {
    if (!opts || typeof opts !== "object") opts = {};
    if (!opts.outputLanguage) opts.outputLanguage = "en";
  }
  if (name === "Translator") {
    if (!opts || typeof opts !== "object") opts = { sourceLanguage: "en", targetLanguage: "en" };
  }
  return await aiNS[key].create(opts);
}


export interface AICapabilities {
  promptAPI: boolean
  writerAPI: boolean
  rewriterAPI: boolean
  summarizerAPI: boolean
  proofreaderAPI: boolean
  translatorAPI: boolean
}

export async function checkAICapabilities(): Promise<AICapabilities> {
  const capabilities: AICapabilities = {
    promptAPI: false,
    writerAPI: false,
    rewriterAPI: false,
    summarizerAPI: false,
    proofreaderAPI: false,
    translatorAPI: false,
  };

  try {
    capabilities.promptAPI = await isAvailable("LanguageModel");
    capabilities.writerAPI = await isAvailable("Writer");
    capabilities.rewriterAPI = await isAvailable("Rewriter");
    capabilities.summarizerAPI = await isAvailable("Summarizer");
    capabilities.proofreaderAPI = await isAvailable("Proofreader");
    capabilities.translatorAPI = await isAvailable("Translator");
  } catch {}

  return capabilities;
}



export async function generateWritingPrompt(mood?: string): Promise<string> {
  try {
    const session = await createSession("LanguageModel")
    const moodContext = mood ? `The user is feeling ${mood} today.` : ""
    const prompt = `Generate a thoughtful, introspective journaling prompt that encourages self-reflection and mindfulness. ${moodContext} The prompt should be open-ended and help the user explore their thoughts and feelings. Return only the prompt, nothing else.`
    const result = await session.prompt(prompt)
    session.destroy?.()
    return result.trim()
  } catch (error) { throw error }
}

export async function improveWriting(text: string): Promise<string> {
  try {
    const rewriter = await createSession("Rewriter", { tone: "more-formal", length: "as-is" })
    const result = await rewriter.rewrite(text)
    rewriter.destroy?.()
    return result.trim()
  } catch (error) { throw error }
}

export async function generateContent(prompt: string): Promise<string> {
  try {
    const writer = await createSession("Writer", { tone: "neutral", length: "medium" })
    const result = await writer.write(prompt)
    writer.destroy?.()
    return result.trim()
  } catch (error) { throw error }
}

export async function summarizeText(text: string, type: "key-points" | "tl;dr" = "key-points"): Promise<string> {
  try {
    const summarizer = await createSession("Summarizer", { type, format: "plain-text", length: "short" })
    const result = await summarizer.summarize(text)
    summarizer.destroy?.()
    return result.trim()
  } catch (error) { throw error }
}

export async function proofreadText(text: string): Promise<string> {
  try {
    const session = await createSession("LanguageModel")
    const prompt = `Proofread and correct any grammar, spelling, or punctuation errors in the following text. Return only the corrected text without explanations:

${text}`
    const result = await session.prompt(prompt)
    session.destroy?.()
    return result.trim()
  } catch (error) { throw error }
}

export async function translateText(text: string, targetLanguage: string, sourceLanguage = "en"): Promise<string> {
  try {
    const translator = await createSession("Translator", { sourceLanguage, targetLanguage })
    const result = await translator.translate(text)
    translator.destroy?.()
    return result.trim()
  } catch (error) { throw error }
}

export async function detectLanguage(text: string): Promise<string> {
  try {
    const detector = await createSession("LanguageDetector")
    const results = await detector.detect(text)
    detector.destroy?.()
    return results[0]?.detectedLanguage || "en"
  } catch (error) { return "en" }
}
