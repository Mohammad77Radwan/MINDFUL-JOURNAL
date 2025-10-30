"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import {
  checkAICapabilities,
  generateWritingPrompt,
  improveWriting,
  generateContent,
  proofreadText,
  translateText,
} from "@/lib/chrome-ai";

type Props =
  | { getEditorText: () => string; setEditorText: (t: string) => void; mood?: string }
  | { currentText: string; onInsertText: (t: string) => void; mood?: string };

export default function AIWritingAssistant(props: Props) {
  const getEditorText = ('getEditorText' in props) ? props.getEditorText : (() => (props.currentText ?? ''));
  const setEditorText = ('setEditorText' in props) ? props.setEditorText : ((t: string) => ('onInsertText' in props ? props.onInsertText(t) : void 0));
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [targetLang, setTargetLang] = useState("fr");
  const [aiReady, setAiReady] = useState<boolean | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>("");

  useEffect(() => {
    (async () => {
      try {
        const caps = await checkAICapabilities();
        const anyAI =
          caps.promptAPI ||
          caps.writerAPI ||
          caps.rewriterAPI ||
          caps.summarizerAPI ||
          caps.proofreaderAPI ||
          caps.translatorAPI;
        setAiReady(anyAI);
      } catch {
        setAiReady(false);
      }
    })();
  }, []);

  const report = (msg: string) => { console.log(`[AI Assistant] ${msg}`); setStatusMsg(msg); };

  const handleGeneratePrompt = async () => {
    report('Get Writing Prompt clicked');
    setIsActionLoading(true);
    try {
      const prompt = await generateWritingPrompt();
      toast({ title: "Writing prompt", description: prompt }); report("Prompt generated");
    } catch (error: any) {
      toast({
        title: "Couldn’t complete action",
        description: error?.message ?? String(error),
        variant: "destructive",
      });
      report("Action error: " + (error?.message ?? String(error)));
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleImproveWriting = async () => {
    report('Improve Writing clicked');
    const text = getEditorText();
    if (!text?.trim()) {
      toast({ title: "Nothing to improve", description: "Type some text first." }); report("No text to improve");
      return;
    }
    setIsActionLoading(true);
    try {
      const out = await improveWriting(text);
      setEditorText(out); report("Text updated");
    } catch (error: any) {
      toast({
        title: "Couldn’t complete action",
        description: error?.message ?? String(error),
        variant: "destructive",
      });
      report("Action error: " + (error?.message ?? String(error)));
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleExpandIdea = async () => {
    report('Expand Idea clicked');
    const text = getEditorText();
    if (!text?.trim()) {
      toast({ title: "Nothing to expand", description: "Type some text first." }); report("No text to expand");
      return;
    }
    setIsActionLoading(true);
    try {
      const out = await generateContent(`Expand on this idea:\n\n${text}`);
      setEditorText(out); report("Text updated");
    } catch (error: any) {
      toast({
        title: "Couldn’t complete action",
        description: error?.message ?? String(error),
        variant: "destructive",
      });
      report("Action error: " + (error?.message ?? String(error)));
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleProofread = async () => {
    report('Proofread Text clicked');
    const text = getEditorText();
    if (!text?.trim()) {
      toast({ title: "Nothing to proofread", description: "Type some text first." }); report("No text to proofread");
      return;
    }
    setIsActionLoading(true);
    try {
      const out = await proofreadText(text);
      setEditorText(out); report("Text updated");
    } catch (error: any) {
      toast({
        title: "Couldn’t complete action",
        description: error?.message ?? String(error),
        variant: "destructive",
      });
      report("Action error: " + (error?.message ?? String(error)));
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleTranslate = async () => {
    report('Translate clicked');
    const text = getEditorText();
    if (!text?.trim()) {
      toast({ title: "Nothing to translate", description: "Type some text first." }); report("No text to translate");
      return;
    }
    setIsActionLoading(true);
    try {
      const out = await translateText(text, targetLang, "en");
      setEditorText(out); report("Text updated");
    } catch (error: any) {
      toast({
        title: "Couldn’t complete action",
        description: error?.message ?? String(error),
        variant: "destructive",
      });
      report("Action error: " + (error?.message ?? String(error)));
    } finally {
      setIsActionLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Writing Assistant</CardTitle>
        <CardDescription>Powered by Chrome Built-in AI. All processing happens locally.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button onClick={handleGeneratePrompt} disabled={aiReady === false || isActionLoading} className="w-full">
          Get Writing Prompt
        </Button>
        <Button onClick={handleImproveWriting} disabled={aiReady === false || isActionLoading} className="w-full">
          Improve Writing
        </Button>
        <Button onClick={handleExpandIdea} disabled={aiReady === false || isActionLoading} className="w-full">
          Expand Idea
        </Button>
        <Button onClick={handleProofread} disabled={aiReady === false || isActionLoading} className="w-full">
          Proofread Text
        </Button>

        <div className="pt-3">
          <div className="text-sm mb-2">Translate</div>
          <Select value={targetLang} onValueChange={setTargetLang}>
            <SelectTrigger><SelectValue placeholder="Language" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="fr">French</SelectItem>
              <SelectItem value="es">Spanish</SelectItem>
              <SelectItem value="de">German</SelectItem>
              <SelectItem value="ar">Arabic</SelectItem>
              <SelectItem value="ja">Japanese</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleTranslate} disabled={aiReady === false || isActionLoading} className="w-full mt-2">
            Translate Text
          </Button>
        </div>

        {aiReady === false && (
          <p className="text-xs text-red-600 mt-2">
            Built-in AI not available. Open in Chrome Canary and click the “Warm Up Built-In AI” button once.
          </p>
        )}
      {statusMsg && <p className="text-xs text-muted-foreground mt-2">{statusMsg}</p>}
      </CardContent>
    </Card>
  );
}

// Support named import as well as default
export { AIWritingAssistant };
