import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#0f2927] px-6 py-10 text-white">
      <div className="mx-auto grid max-w-[1440px] gap-8 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-1.5">
            <img src="/fortnite/f91ff.png" alt="Mejor" className="size-10 object-contain" />
            <span className="text-2xl font-extrabold tracking-wider text-[#eab308]">
              MEJOR
            </span>
          </Link>
          <div className="mt-4 flex gap-3">
            {["ccd3a.svg", "b04bd.svg", "f9f71.svg", "cab77.svg"].map((icon) => (
              <span
                key={icon}
                className="grid size-8 place-items-center rounded-full bg-[#071615]/50 transition hover:bg-[#eab308]/20"
              >
                <img src={`/fortnite/${icon}`} alt="" className="size-4" />
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-[#eab308]">Deixe-nos ajudar você</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            <li><Link href="/suporte" className="hover:text-[#eab308]">Suporte</Link></li>
            <li><Link href="/formas-de-pagamento" className="hover:text-[#eab308]">Formas de pagamento</Link></li>
            <li><Link href="/moedas" className="hover:text-[#eab308]">Moedas & Gift Cards</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[#eab308]">Conheça-nos</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            <li><Link href="/sobre" className="hover:text-[#eab308]">Sobre a Mejor</Link></li>
            <li><Link href="/acessibilidade" className="hover:text-[#eab308]">Acessibilidade</Link></li>
            <li><Link href="/suporte" className="hover:text-[#eab308]">Central de Suporte</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[#eab308]">Termos</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            <li><Link href="/termos" className="hover:text-[#eab308]">Termos de uso</Link></li>
            <li><Link href="/seguranca" className="hover:text-[#eab308]">Segurança e privacidade</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-[1440px] border-t border-white/10 pt-5 text-center text-xs text-white/80">
        © 2026 MEJOR Games. Todos os direitos reservados.
      </div>
    </footer>
  );
}
