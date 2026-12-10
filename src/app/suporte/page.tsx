"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, HelpCircle, Mail, MessageSquare, Send } from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";

export default function SupportPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      toast.error("Preencha o assunto e a mensagem.");
      return;
    }
    toast.success("Chamado enviado! Nossa equipe responderá em breve.");
    setSubject("");
    setMessage("");
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[960px] flex-1 px-4 py-12">
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
        </div>

        <div className="mb-8 flex items-center gap-3">
          <HelpCircle size={32} className="text-[#eab308]" />
          <div>
            <h1 className="text-3xl font-extrabold">Central de Suporte</h1>
            <p className="text-sm text-white/90">
              Precisa de ajuda com um pedido, código de ativação ou sua conta?
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-[1fr_320px]">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl bg-[#0f2927] p-6 shadow-xl"
          >
            <h2 className="text-xl font-bold text-[#eab308]">
              Enviar mensagem
            </h2>
            <input
              placeholder="Assunto (ex: Dúvida sobre chave Steam)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="h-12 w-full rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
            />
            <textarea
              rows={5}
              placeholder="Descreva como podemos ajudar..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-md bg-[#071615] p-4 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
            />
            <button
              type="submit"
              className="flex h-12 items-center justify-center gap-2 rounded-md bg-[#eab308] px-6 font-extrabold text-[#071615] transition hover:brightness-110"
            >
              <Send size={16} />
              Enviar chamado
            </button>
          </form>

          <aside className="space-y-4 rounded-xl bg-[#0f2927] p-6 shadow-xl">
            <h2 className="text-lg font-bold text-[#eab308]">
              Canais de atendimento
            </h2>
            <div className="flex items-start gap-3 text-sm">
              <Mail size={18} className="mt-0.5 text-[#eab308]" />
              <div>
                <p className="font-bold">E-mail</p>
                <p className="text-white/90">suporte@mejorgames.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MessageSquare size={18} className="mt-0.5 text-[#eab308]" />
              <div>
                <p className="font-bold">Horário</p>
                <p className="text-white/90">Seg a Sáb, 09h às 21h</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
