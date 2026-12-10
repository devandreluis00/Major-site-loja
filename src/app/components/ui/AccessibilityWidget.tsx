"use client";

import { useEffect, useState } from "react";
import { Accessibility, RotateCcw, Volume2, VolumeX, X } from "lucide-react";

interface A11yPrefs {
  fontScale: number;
  highContrast: boolean;
  grayscale: boolean;
  highlightLinks: boolean;
  reduceMotion: boolean;
}

const DEFAULT_PREFS: A11yPrefs = {
  fontScale: 100,
  highContrast: false,
  grayscale: false,
  highlightLinks: false,
  reduceMotion: false,
};

export function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(DEFAULT_PREFS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mejor_a11y");
      if (saved) {
        setPrefs({ ...DEFAULT_PREFS, ...JSON.parse(saved) });
      }
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.style.fontSize = `${prefs.fontScale}%`;
    html.classList.toggle("a11y-high-contrast", prefs.highContrast);
    html.classList.toggle("a11y-grayscale", prefs.grayscale);
    html.classList.toggle("a11y-highlight-links", prefs.highlightLinks);
    html.classList.toggle("a11y-reduce-motion", prefs.reduceMotion);

    try {
      localStorage.setItem("mejor_a11y", JSON.stringify(prefs));
    } catch {
      // Ignore
    }
  }, [prefs]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const mainEl = document.getElementById("conteudo-principal");
    const text = (mainEl?.innerText || document.body.innerText || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1500);

    if (!text) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 1;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const changeFont = (delta: number) => {
    setPrefs((p) => ({
      ...p,
      fontScale: Math.min(130, Math.max(85, p.fontScale + delta)),
    }));
  };

  return (
    <div className="fixed right-3 top-[38%] z-50 flex flex-col items-end">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Abrir painel de acessibilidade"
        aria-expanded={open}
        title="Acessibilidade"
        className="grid size-12 place-items-center rounded-full bg-[#0284c7] text-white shadow-xl ring-2 ring-white/85 transition hover:scale-110 hover:bg-[#0369a1]"
      >
        <Accessibility size={26} />
      </button>

      {open && (
        <aside
          aria-label="Opções de acessibilidade"
          className="mt-2.5 max-h-[65vh] w-72 overflow-y-auto rounded-2xl border border-[#ffbc11]/50 bg-[#002c2b] p-4 text-white shadow-2xl"
        >
          <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-2.5">
            <div className="flex items-center gap-2 font-extrabold text-[#ffbc11]">
              <Accessibility size={18} />
              <span>Acessibilidade</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar painel de acessibilidade"
              className="rounded p-1 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            {/* Tamanho da fonte */}
            <div>
              <p className="mb-1.5 font-bold text-white/85">
                Tamanho da fonte ({prefs.fontScale}%)
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => changeFont(-10)}
                  className="rounded-md bg-[#076461] py-2 font-extrabold hover:bg-[#ffbc11] hover:text-[#002c2b]"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => setPrefs((p) => ({ ...p, fontScale: 100 }))}
                  className="rounded-md bg-[#076461] py-2 font-extrabold hover:bg-[#ffbc11] hover:text-[#002c2b]"
                >
                  100%
                </button>
                <button
                  type="button"
                  onClick={() => changeFont(10)}
                  className="rounded-md bg-[#076461] py-2 font-extrabold hover:bg-[#ffbc11] hover:text-[#002c2b]"
                >
                  A+
                </button>
              </div>
            </div>

            {/* Toggles */}
            {(
              [
                ["highContrast", "Alto Contraste"],
                ["grayscale", "Escala de Cinza"],
                ["highlightLinks", "Destacar Links"],
                ["reduceMotion", "Reduzir Animações"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 font-bold transition ${
                  prefs[key]
                    ? "bg-[#ffbc11] text-[#002c2b]"
                    : "bg-[#076461] text-white hover:bg-[#0a837f]"
                }`}
              >
                <span>{label}</span>
                <span>{prefs[key] ? "ON" : "OFF"}</span>
              </button>
            ))}

            {/* Leitor de voz (embaixo de Reduzir Animações) */}
            <button
              type="button"
              onClick={toggleSpeech}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 font-bold transition ${
                speaking
                  ? "bg-[#4ade80] text-[#002c2b]"
                  : "bg-[#076461] text-white hover:bg-[#0a837f]"
              }`}
            >
              <span className="flex items-center gap-1.5">
                {speaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
                {speaking ? "Parar leitura" : "Ouvir página (Voz)"}
              </span>
              <span>{speaking ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && "speechSynthesis" in window) {
                  window.speechSynthesis.cancel();
                }
                setSpeaking(false);
                setPrefs(DEFAULT_PREFS);
              }}
              className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-md border border-white/20 py-2 font-bold text-white/80 transition hover:border-[#ffbc11] hover:text-[#ffbc11]"
            >
              <RotateCcw size={13} /> Restaurar padrão
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
