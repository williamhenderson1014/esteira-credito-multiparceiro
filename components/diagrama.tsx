import { PARCEIROS } from "@/lib/dados";

export default function Diagrama() {
  return (
    <div className="diagrama">
      <svg viewBox="0 0 540 380" role="img" aria-label="Três parceiros enviam propostas para um índice comum, que barra o CPF repetido antes de a proposta seguir para o banco.">
        <defs>
          <clipPath id="corte-barra">
            <rect x="132" y="188" width="124" height="24" />
          </clipPath>
        </defs>

        {[61, 177, 293].map((y, i) => (
          <g key={PARCEIROS[i].id}>
            <rect x="8" y={y} width="124" height="46" rx="4" fill="#fff" stroke="rgba(18,22,28,0.14)" />
            <rect x="8" y={y} width="3" height="46" rx="1.5" fill={PARCEIROS[i].cor} />
            <text x="24" y={y + 21} className="d-nome">
              {PARCEIROS[i].nome.split(" ")[0]}
            </text>
            <text x="24" y={y + 35} className="d-praca">
              {PARCEIROS[i].praca}
            </text>
          </g>
        ))}

        <g className="d-trilhos">
          <path d="M132 84H256" />
          <path d="M132 200H256" />
          <path d="M132 316H256" />
          <path d="M288 200H360" />
        </g>

        <rect x="256" y="40" width="32" height="320" rx="4" fill="var(--tinta)" />
        <g className="d-marcas">
          {[84, 142, 200, 258, 316].map((y) => (
            <rect key={y} x="264" y={y - 1} width="16" height="2" rx="1" fill="rgba(244,241,234,0.34)" />
          ))}
        </g>

        <text x="272" y="28" className="d-rotulo-bus" textAnchor="middle">
          índice de duplicidade
        </text>
        <text x="272" y="376" className="d-praca" textAnchor="middle">
          uma consulta, nenhum nome
        </text>

        <rect x="360" y="173" width="172" height="54" rx="4" fill="#fff" stroke="rgba(18,22,28,0.14)" />
        <text x="378" y="196" className="d-nome">
          Banco parceiro
        </text>
        <text x="378" y="211" className="d-praca">
          averbação e pagamento
        </text>

        <rect className="t-entra a" x="136" y="79" width="10" height="10" rx="2" />
        <rect className="t-entra b" x="136" y="311" width="10" height="10" rx="2" />
        <rect className="t-sai" x="292" y="195" width="10" height="10" rx="2" />

        <g clipPath="url(#corte-barra)">
          <rect className="t-barrada" x="136" y="195" width="10" height="10" rx="2" fill="var(--alerta)" />
        </g>

        <g className="d-aviso">
          <rect x="142" y="222" width="112" height="22" rx="3" fill="var(--alerta)" />
          <text x="198" y="237" className="d-aviso-txt" textAnchor="middle">
            já ativo na malha
          </text>
        </g>
      </svg>
    </div>
  );
}
