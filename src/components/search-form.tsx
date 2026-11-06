"use client";

import { useRouter } from "@/i18n/navigation";
import { track } from "@/lib/analytics";
import { useShop } from "@/components/shop-provider";
import { MicIcon, SearchIcon } from "@/components/icons";
import { transcribeSpeech } from "@/lib/transcribe-speech";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type SpeechAlternative = { transcript: string; confidence?: number };
type SpeechResultItem = ArrayLike<SpeechAlternative> & { isFinal: boolean };
type SpeechResultEvent = { resultIndex: number; results: ArrayLike<SpeechResultItem> };

type SpeechRec = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
};

function createRecognition(): SpeechRec | null {
  const win = window as Window & {
    SpeechRecognition?: new () => SpeechRec;
    webkitSpeechRecognition?: new () => SpeechRec;
  };
  const Ctor = win.SpeechRecognition ?? win.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

const PRODUCT_WORDS = new Set([
  "charger", "cable", "adapter", "phone", "iphone", "headphones", "mouse", "notebook", "pens",
  "battery", "balloons", "gift", "milk", "bread", "eggs", "water", "rice", "masks", "shampoo",
  "diapers", "football", "yoga", "travel", "شاحن", "كابل", "جوال", "دفتر", "أقلام", "هدية", "حليب",
  "bread", "juice", "snacks", "shirt", "books", "garden", "tools", "office", "خبز", "ماء", "شامبو",
  "حفاضات", "كرة", "سفر", "عصير", "كتب", "حديقة", "أدوات", "مكتب",
]);

function bestAlternative(result: SpeechResultItem): string {
  return Array.from(result)
    .map((alternative) => {
      const words = alternative.transcript.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
      const productHits = words.filter((word) => PRODUCT_WORDS.has(word)).length;
      return { text: alternative.transcript, score: productHits * 2 + (alternative.confidence ?? 0) };
    })
    .sort((a, b) => b.score - a.score)[0]?.text ?? "";
}

export function SearchForm({
  initialQuery = "",
  variant = "field",
}: {
  initialQuery?: string;
  variant?: "field" | "bar";
}) {
  const t = useTranslations("Home");
  const locale = useAppLocale();
  const router = useRouter();
  const { addSearch } = useShop();
  const [value, setValue] = useState(initialQuery);
  const [error, setError] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "listening" | "preparing">("idle");
  const [audioLevel, setAudioLevel] = useState(0);
  const fieldId = useId();
  const heard = useRef("");
  const spoke = useRef(false);
  const recognition = useRef<SpeechRec | null>(null);
  const micStream = useRef<MediaStream | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const keepListening = useRef(false);

  useEffect(() => {
    return () => {
      keepListening.current = false;
      recognition.current?.abort();
      if (recorder.current?.state === "recording") recorder.current.stop();
      micStream.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  function releaseMic() {
    micStream.current?.getTracks().forEach((track) => track.stop());
    micStream.current = null;
  }

  function go(query: string) {
    const next = query.trim();
    if (!next) {
      setError(true);
      return;
    }
    setError(false);
    setVoiceError(null);
    addSearch(next);
    track("search_started", { q: next });
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    go(value);
  }

  function stopCapture() {
    keepListening.current = false;
    recognition.current?.abort();
    recognition.current = null;
    if (recorder.current?.state === "recording") {
      recorder.current.requestData();
      recorder.current.stop();
    }
    setAudioLevel(0);
  }

  async function dictate() {
    if (phase === "preparing") return;
    if (phase === "listening") {
      stopCapture();
      return;
    }
    setVoiceError(null);
    setError(false);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setVoiceError(t("voiceUnsupported"));
      return;
    }

    let stream: MediaStream;
    try {
      releaseMic();
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStream.current = stream;
    } catch (error) {
      const name = error instanceof DOMException ? error.name : "";
      setVoiceError(name === "NotAllowedError" || name === "SecurityError" ? t("voiceDenied") : t("voiceNoMic"));
      return;
    }

    heard.current = "";
    spoke.current = false;
    keepListening.current = true;
    const chunks: Blob[] = [];
    const capture = new MediaRecorder(stream);
    recorder.current = capture;
    capture.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data);
    };
    capture.onstop = () => {
      releaseMic();
      const transcript = heard.current.trim();
      if (transcript) {
        setPhase("idle");
        go(transcript);
        return;
      }
      const blob = new Blob(chunks, { type: capture.mimeType || "audio/webm" });
      if (blob.size < 1000) {
        setPhase("idle");
        return;
      }
      setPhase("preparing");
      void transcribeSpeech(blob, locale, () => undefined)
        .then((text) => {
          if (text) go(text.slice(0, 80));
        })
        .catch(() => setVoiceError(t("voiceNetwork")))
        .finally(() => setPhase("idle"));
    };

    const context = new AudioContext();
    void context.resume();
    const source = context.createMediaStreamSource(stream);
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    source.connect(analyser);
    const samples = new Uint8Array(analyser.fftSize);
    let quietFor = 0;
    const started = Date.now();
    const watch = window.setInterval(() => {
      if (!keepListening.current) {
        window.clearInterval(watch);
        void context.close();
        return;
      }
      analyser.getByteTimeDomainData(samples);
      let energy = 0;
      for (const sample of samples) {
        const normalized = (sample - 128) / 128;
        energy += normalized * normalized;
      }
      const level = Math.sqrt(energy / samples.length);
      setAudioLevel(Math.min(1, level * 14));
      if (level > 0.02) {
        spoke.current = true;
        quietFor = 0;
      } else if (spoke.current) quietFor += 100;
      const elapsed = Date.now() - started;
      if ((spoke.current && quietFor >= 1400 && elapsed > 600) || elapsed >= 15000) {
        window.clearInterval(watch);
        void context.close();
        stopCapture();
      }
    }, 100);

    const session = createRecognition();
    if (session) {
      recognition.current = session;
      session.lang = locale === "ar" ? "ar-SA" : "en-US";
      session.interimResults = true;
      session.continuous = true;
      session.maxAlternatives = 3;
      session.onresult = (event) => {
        let finalText = "";
        let interim = "";
        for (let index = 0; index < event.results.length; index += 1) {
          const result = event.results[index];
          const transcript = result ? bestAlternative(result) : "";
          if (result?.isFinal) finalText += ` ${transcript}`;
          else interim += ` ${transcript}`;
        }
        const spoken = `${finalText} ${interim}`.replace(/\s+/g, " ").trim().slice(0, 80);
        if (spoken) {
          heard.current = spoken;
          spoke.current = true;
          setValue(spoken);
        }
      };
      session.onerror = (event) => {
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          keepListening.current = false;
          setVoiceError(t("voiceDenied"));
          stopCapture();
        } else if (event.error === "audio-capture") {
          keepListening.current = false;
          setVoiceError(t("voiceNoMic"));
          stopCapture();
        }
      };
      try {
        session.start();
      } catch {
        recognition.current = null;
      }
    }

    capture.start(250);
    setPhase("listening");
  }

  return (
    <form onSubmit={onSubmit} role="search" className="flex flex-col gap-2">
      <label htmlFor={fieldId} className="sr-only">
        {t("searchLabel")}
      </label>
      <div className="relative group">
        <input
          id={fieldId}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError(false);
          }}
          placeholder={t("placeholder")}
          maxLength={80}
          enterKeyHint="search"
          aria-invalid={error}
          aria-describedby={error ? `${fieldId}-error` : phase !== "idle" ? `${fieldId}-listening` : undefined}
          className={
            variant === "bar"
              ? "h-10.5 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 ps-10 pe-11 text-sm text-slate-900 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-200 placeholder:text-slate-400 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/15 focus:outline-none"
              : "h-14 w-full rounded-2xl border border-slate-200/80 bg-white ps-12 pe-14 text-base text-slate-900 shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-200 placeholder:text-slate-400 focus:border-accent focus:ring-4 focus:ring-accent/15 focus:outline-none"
          }
        />
        <button
          type="submit"
          aria-label={t("searchSubmit")}
          className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-accent"
        >
          <SearchIcon className={variant === "bar" ? "size-4" : "size-5"} />
        </button>
        <button
          type="button"
          aria-label={phase === "preparing" ? t("voicePreparing") : phase === "listening" ? t("voiceListening") : t("voice")}
          aria-pressed={phase !== "idle"}
          onClick={() => void dictate()}
          className={`absolute end-2 top-1/2 inline-flex size-8.5 -translate-y-1/2 items-center justify-center rounded-xl transition-all duration-200 ${
            phase !== "idle"
              ? "bg-gradient-to-tr from-accent to-[#ff7563] text-white shadow-[0_0_0_5px_rgba(255,71,66,0.2)] scale-105"
              : "text-slate-400 hover:bg-slate-100 hover:text-slate-700 active:scale-95"
          }`}
        >
          <MicIcon className="size-4" />
          {phase === "listening" ? <span className="absolute inset-0 animate-ping rounded-xl border-2 border-accent/60" aria-hidden="true" /> : null}
        </button>
      </div>
      {phase !== "idle" ? (
        <div id={`${fieldId}-listening`} className="animate-slide-down flex items-center gap-3 rounded-2xl border border-rose-100 bg-rose-50/90 px-3.5 py-2 text-sm font-semibold text-accent-text shadow-sm backdrop-blur">
          <span className="flex items-center gap-2">
            <span className="relative flex size-2 items-center justify-center">
              <span className="animate-ping absolute size-full rounded-full bg-accent opacity-75" />
              <span className="relative size-1.5 rounded-full bg-accent" />
            </span>
            <span>{phase === "preparing" ? t("voicePreparing") : t("voiceListening")}</span>
          </span>
          {phase === "listening" ? (
            <span className="ms-auto flex h-5 items-end gap-1" aria-hidden="true">
              {[0.4, 0.7, 1, 0.7, 0.4].map((weight, index) => (
                <span
                  key={index}
                  className="w-1 rounded-full bg-accent transition-[height] duration-100"
                  style={{ height: `${Math.max(4, audioLevel * weight * 22)}px` }}
                />
              ))}
            </span>
          ) : null}
        </div>
      ) : null}
      {voiceError ? <p className="text-sm text-danger">{voiceError}</p> : null}
      {error ? (
        <p id={`${fieldId}-error`} className="text-sm text-danger">
          {t("searchRequired")}
        </p>
      ) : null}
    </form>
  );
}
