"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { useStore } from "@/context/StoreContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Preencha seu e-mail e senha.");
      return;
    }
    const ok = await login(email.trim(), password);
    if (ok) router.push("/perfil");
  };

  return (
    <main className="min-h-screen bg-[#071615] text-white">
      <section className="mx-auto max-w-[1360px] px-4 py-10 sm:py-14">
        <div className="mx-auto mb-4 max-w-[680px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
        </div>
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-[680px] rounded-xl bg-[#0f2927] px-6 py-10 shadow-2xl sm:px-12"
        >
          <Link href="/" className="mb-8 flex items-center justify-center gap-2">
            <img src="/fortnite/f91ff.png" alt="Mejor" className="size-14 object-contain" />
            <span className="text-4xl font-extrabold tracking-wider text-[#eab308] sm:text-5xl">
              MEJOR
            </span>
          </Link>

          <h1 className="mb-8 text-center text-3xl font-bold">Entre na Mejor</h1>

          <label className="mb-5 flex h-14 items-center rounded-md bg-[#071615] px-4 ring-1 ring-white/10 focus-within:ring-[#eab308]">
            <Mail className="mr-3 text-white/80" size={20} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Endereço de e-mail"
              className="w-full bg-transparent outline-none placeholder:text-white/80"
            />
          </label>

          <label className="mb-6 flex h-14 items-center rounded-md bg-[#071615] px-4 ring-1 ring-white/10 focus-within:ring-[#eab308]">
            <LockKeyhole className="mr-3 text-white/80" size={20} />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
              className="w-full bg-transparent outline-none placeholder:text-white/80"
            />
            <button
              type="button"
              onClick={() => setShowPassword((show) => !show)}
              className="text-white/85 hover:text-[#eab308]"
              aria-label="Mostrar ou ocultar senha"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </label>

          <button
            type="submit"
            className="h-14 w-full rounded-md bg-[#071615] text-lg font-bold transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            Continuar
          </button>

          <p className="mt-5 text-center text-sm text-white/80">
            Não tem uma conta?{" "}
            <Link href="/registrar" className="font-bold text-[#eab308] underline">
              Criar conta
            </Link>
          </p>

          <p className="mt-8 text-center text-base font-bold">
            Outras maneiras de entrar
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <button
              type="button"
              aria-label="Entrar com Google"
              onClick={async () => {
                await login("google.user@gmail.com", undefined, "Usuário Google");
                router.push("/perfil");
              }}
              className="grid h-14 w-24 place-items-center rounded-md bg-white transition hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76z"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Entrar com Steam"
              onClick={async () => {
                await login("steam.user@steampowered.com", undefined, "Gamer Steam");
                router.push("/perfil");
              }}
              className="grid h-14 w-24 place-items-center rounded-md bg-[#171a21] transition hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="size-7 fill-white" aria-hidden="true">
                <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658a3.387 3.387 0 0 1 1.912-.59c.064 0 .127.003.19.008l2.861-4.142V8.91a4.528 4.528 0 0 1 4.524-4.524 4.528 4.528 0 0 1 4.524 4.524 4.528 4.528 0 0 1-4.524 4.524h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396a3.406 3.406 0 0 1-3.362-2.898L.453 15.107A11.98 11.98 0 0 0 11.979 24c6.627 0 12-5.373 12-12s-5.372-12-12-12zM7.54 18.21l-1.473-.61a2.54 2.54 0 0 0 4.803-1.158 2.54 2.54 0 0 0-2.538-2.538c-.105 0-.208.007-.31.02l1.523.63a1.868 1.868 0 1 1-1.43 3.45l-.575.206zm8.4-6.278a3.019 3.019 0 1 0 0-6.038 3.019 3.019 0 0 0 0 6.038zm0-4.528a1.509 1.509 0 1 1 0 3.019 1.509 1.509 0 0 1 0-3.019z" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Entrar com Discord"
              onClick={async () => {
                await login("discord.user@discord.gg", undefined, "Player Discord");
                router.push("/perfil");
              }}
              className="grid h-14 w-24 place-items-center rounded-md bg-[#5865f2] transition hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="size-7 fill-white" aria-hidden="true">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
