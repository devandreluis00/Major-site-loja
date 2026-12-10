import { NextResponse } from "next/server";

export interface ShippingOption {
  id: string;
  carrier: string;
  name: string;
  price: number;
  days: string;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const cep = String(body.cep ?? "").replace(/\D/g, "");
    const hasPhysical = Boolean(body.hasPhysical);

    if (!hasPhysical) {
      return NextResponse.json({
        requiresShipping: false,
        options: [
          {
            id: "digital",
            carrier: "MEJOR Digital",
            name: "Entrega Digital Imediata",
            price: 0,
            days: "Imediato",
          },
        ] satisfies ShippingOption[],
      });
    }

    if (cep.length !== 8) {
      return NextResponse.json(
        { error: "Informe um CEP válido com 8 dígitos para calcular o frete." },
        { status: 400 }
      );
    }

    // Cálculo baseado na região do CEP (pronto para plugar API Melhor Envio / Correios)
    const regionDigit = Number(cep.charAt(0));
    const basePac = regionDigit <= 3 ? 18.9 : regionDigit <= 7 ? 24.9 : 31.9;
    const baseSedex = Number((basePac * 1.75).toFixed(2));
    const baseJadlog = Number((basePac * 1.25).toFixed(2));

    const options: ShippingOption[] = [
      {
        id: "pac",
        carrier: "Correios",
        name: "Correios PAC",
        price: basePac,
        days: "6 a 9 dias úteis",
      },
      {
        id: "jadlog",
        carrier: "Jadlog",
        name: "Jadlog .Package",
        price: baseJadlog,
        days: "4 a 6 dias úteis",
      },
      {
        id: "sedex",
        carrier: "Correios",
        name: "Correios SEDEX",
        price: baseSedex,
        days: "2 a 3 dias úteis",
      },
    ];

    return NextResponse.json({
      requiresShipping: true,
      cep,
      options,
    });
  } catch (error) {
    console.error("POST /api/shipping error:", error);
    return NextResponse.json(
      { error: "Erro ao calcular frete." },
      { status: 500 }
    );
  }
}
