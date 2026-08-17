export type Politica = "silos" | "indice" | "aberta";

export type Parceiro = {
  id: string;
  nome: string;
  praca: string;
  cor: string;
  sigla: string;
};

export type Familia = "consignado" | "pessoal" | "garantia";

export type Produto = {
  id: string;
  nome: string;
  familia: Familia;
  prazo: string;
  taxa: string;
};

export type Proposta = {
  id: string;
  cpf: string;
  cliente: string;
  parceiro: string;
  produto: string;
  valor: number;
  etapa: Etapa;
  dias: number;
  nova?: boolean;
};

export type Etapa = "captura" | "analise" | "banco" | "pago";

export type Cliente = {
  cpf: string;
  nome: string;
  ocupacao: string;
  renda: number;
  score: number;
};

export const PARCEIROS: Parceiro[] = [
  { id: "mrd", nome: "Meridiano Promotora", praca: "Belo Horizonte", cor: "#1B5E4B", sigla: "MP" },
  { id: "pnt", nome: "Ponte Crédito", praca: "Recife", cor: "#23477F", sigla: "PC" },
  { id: "aur", nome: "Aurora Correspondente", praca: "Goiânia", cor: "#6B3FA0", sigla: "AC" },
];

export const PRODUTOS: Produto[] = [
  { id: "cg-inss", nome: "Consignado INSS", familia: "consignado", prazo: "84 meses", taxa: "1,66% a.m." },
  { id: "cg-serv", nome: "Consignado Servidor Público", familia: "consignado", prazo: "96 meses", taxa: "1,49% a.m." },
  { id: "cg-mil", nome: "Consignado Militar", familia: "consignado", prazo: "120 meses", taxa: "1,37% a.m." },
  { id: "cg-cart", nome: "Cartão Consignado de Benefício", familia: "consignado", prazo: "rotativo", taxa: "2,46% a.m." },
  { id: "cg-port", nome: "Portabilidade de Consignado", familia: "consignado", prazo: "saldo devedor", taxa: "1,52% a.m." },
  { id: "cg-refin", nome: "Refinanciamento de Consignado", familia: "consignado", prazo: "84 meses", taxa: "1,71% a.m." },
  { id: "pf-fgts", nome: "Antecipação de FGTS", familia: "pessoal", prazo: "10 saques", taxa: "1,79% a.m." },
  { id: "pf-pess", nome: "Crédito Pessoal", familia: "pessoal", prazo: "48 meses", taxa: "3,92% a.m." },
  { id: "gr-imov", nome: "Crédito com Garantia de Imóvel", familia: "garantia", prazo: "180 meses", taxa: "1,19% a.m." },
  { id: "gr-veic", nome: "Crédito com Garantia de Veículo", familia: "garantia", prazo: "60 meses", taxa: "1,68% a.m." },
  { id: "gr-finv", nome: "Financiamento de Veículo", familia: "garantia", prazo: "60 meses", taxa: "1,84% a.m." },
];

export const NOME_FAMILIA: Record<Familia, string> = {
  consignado: "consignado",
  pessoal: "crédito pessoal",
  garantia: "crédito com garantia",
};

export const CLIENTES: Cliente[] = [
  { cpf: "38422190755", nome: "Marcelo Tavares Pinho", ocupacao: "Aposentado INSS", renda: 3180, score: 684 },
  { cpf: "51248033608", nome: "Rosângela Bezerra Lima", ocupacao: "Servidora estadual", renda: 6420, score: 771 },
  { cpf: "29766314071", nome: "Edvaldo Nunes Cardoso", ocupacao: "Pensionista INSS", renda: 2540, score: 592 },
  { cpf: "70391822546", nome: "Cleide Marta Fontes", ocupacao: "Servidora municipal", renda: 8900, score: 812 },
];

export const PROPOSTAS: Proposta[] = [
  { id: "P-4417", cpf: "38422190755", cliente: "Marcelo Tavares Pinho", parceiro: "pnt", produto: "cg-inss", valor: 14200, etapa: "banco", dias: 6 },
  { id: "P-4402", cpf: "29766314071", cliente: "Edvaldo Nunes Cardoso", parceiro: "mrd", produto: "cg-cart", valor: 3400, etapa: "analise", dias: 9 },
  { id: "P-4438", cpf: "88120455931", cliente: "Sandra Regina Vilela", parceiro: "mrd", produto: "cg-serv", valor: 22800, etapa: "captura", dias: 1 },
  { id: "P-4390", cpf: "40977231688", cliente: "Joaquim Peres da Mata", parceiro: "mrd", produto: "pf-fgts", valor: 2170, etapa: "pago", dias: 21 },
  { id: "P-4425", cpf: "63104882270", cliente: "Núbia Andrade Serra", parceiro: "mrd", produto: "gr-veic", valor: 31500, etapa: "banco", dias: 4 },
  { id: "P-4411", cpf: "71563029914", cliente: "Otávio Brandão Reis", parceiro: "pnt", produto: "cg-refin", valor: 9800, etapa: "analise", dias: 7 },
  { id: "P-4433", cpf: "52788610403", cliente: "Elisabete Coutinho Sá", parceiro: "aur", produto: "cg-port", valor: 17650, etapa: "captura", dias: 2 },
  { id: "P-4386", cpf: "19045773852", cliente: "Wanderley Gomes Prado", parceiro: "aur", produto: "gr-imov", valor: 96000, etapa: "banco", dias: 24 },
];

export const ETAPAS: { id: Etapa; nome: string }[] = [
  { id: "captura", nome: "Captura" },
  { id: "analise", nome: "Análise interna" },
  { id: "banco", nome: "Enviada ao banco" },
  { id: "pago", nome: "Paga" },
];

export function soDigitos(v: string) {
  return v.replace(/\D/g, "");
}

export function formatarCpf(v: string) {
  const d = soDigitos(v).slice(0, 11);
  const p = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9), d.slice(9, 11)].filter(Boolean);
  let s = p[0] ?? "";
  if (p[1]) s += "." + p[1];
  if (p[2]) s += "." + p[2];
  if (p[3]) s += "-" + p[3];
  return s;
}

export function mascararCpf(cpf: string) {
  const d = soDigitos(cpf);
  return "***." + d.slice(3, 6) + ".***-**";
}

export function moeda(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

export function parceiroPor(id: string) {
  return PARCEIROS.find((p) => p.id === id)!;
}

export function produtoPor(id: string) {
  return PRODUTOS.find((p) => p.id === id)!;
}

export function clientePor(cpf: string) {
  return CLIENTES.find((c) => c.cpf === soDigitos(cpf));
}

export type Achado = {
  proposta: Proposta;
  mesmoParceiro: boolean;
};

/**
 * A consulta que a plataforma consegue fazer depende de onde o índice vive.
 * Com a base isolada por parceiro, a busca nunca sai do próprio inquilino.
 */
export function consultar(cpf: string, parceiroAtual: string, base: Proposta[]): Achado | null {
  const d = soDigitos(cpf);
  const ativa = base.find((p) => p.cpf === d && p.etapa !== "pago");
  if (!ativa) return null;
  return { proposta: ativa, mesmoParceiro: ativa.parceiro === parceiroAtual };
}

export function scoreInterno(c: Cliente | undefined, valor: number) {
  if (!c) return null;
  const comprometimento = Math.min(99, Math.round((valor / 60 / c.renda) * 100));
  const margem = Math.round(c.renda * 0.35);
  return { comprometimento, margem, score: c.score };
}
