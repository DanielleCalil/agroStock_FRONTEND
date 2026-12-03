/** Número no formato brasileiro, com até 3 casas decimais. */
export function formatarNumero(n: number): string {
  return n.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
}

/** Data local no formato AAAA-MM-DD. */
export function dataISO(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// Os horários do sistema são gravados em hora de Brasília; o "hoje" segue o
// mesmo fuso, mesmo para quem acessa de MT, RO, AM, AC etc.
const diaEmBrasilia = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Sao_Paulo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Hoje em Brasília (como meia-noite local) somado de `dias`. */
export function diaRelativo(dias: number): Date {
  const [a, m, d] = diaEmBrasilia.format(new Date()).split("-").map(Number);
  return new Date(a, m - 1, d + dias);
}

/** Dias de hoje até a data AAAA-MM-DD (negativo = já passou). */
export function diasAte(dataAAAAMMDD: string): number {
  const [a, m, d] = dataAAAAMMDD.split("-").map(Number);
  return Math.round((new Date(a, m - 1, d).getTime() - diaRelativo(0).getTime()) / 86_400_000);
}
