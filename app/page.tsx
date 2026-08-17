"use client";

import { useMemo, useState } from "react";
import Diagrama from "@/components/diagrama";
import { Alerta, Cadeado, Camadas, Confere, Lupa, Malha, Nuvem, Olho, Rastro, Seta } from "@/components/icones";
import {
  CLIENTES,
  ETAPAS,
  NOME_FAMILIA,
  PARCEIROS,
  PRODUTOS,
  PROPOSTAS,
  type Politica,
  type Proposta,
  clientePor,
  formatarCpf,
  mascararCpf,
  moeda,
  parceiroPor,
  produtoPor,
  scoreInterno,
  soDigitos,
} from "@/lib/dados";

type Retorno =
  | { tipo: "livre"; proposta: Proposta }
  | { tipo: "interna"; achada: Proposta }
  | { tipo: "cega"; achada: Proposta }
  | { tipo: "exposta"; achada: Proposta }
  | { tipo: "invisivel"; achada: Proposta; proposta: Proposta };

const POLITICAS: { id: Politica; nome: string; resumo: string; ganha: string; perde: string }[] = [
  {
    id: "silos",
    nome: "Silos totais",
    resumo: "Cada parceiro tem a própria base e nenhuma consulta atravessa a fronteira. É o multi-tenant do manual.",
    ganha: "Nenhum parceiro alcança o dado do outro, e o isolamento é fácil de auditar.",
    perde: "O CPF repetido só aparece quando o banco recusa, com a proposta já digitada e o parceiro já tendo trabalhado.",
  },
  {
    id: "indice",
    nome: "Índice cego",
    resumo: "As bases seguem isoladas e um índice acima delas guarda o CPF em hash, com a família do produto e a data.",
    ganha: "A duplicidade aparece na hora da captura, e a resposta não carrega nome, carteira nem parceiro.",
    perde: "Exige a decisão de quem libera a segunda proposta, e isso é regra de negócio antes de ser código.",
  },
  {
    id: "aberta",
    nome: "Base compartilhada",
    resumo: "Uma tabela de clientes só, comum a todos, e cada parceiro consulta a base inteira.",
    ganha: "A duplicidade aparece com tudo que ela tem, sem nenhum trabalho extra de modelagem.",
    perde: "Um parceiro passa a ler o cliente e a carteira do outro, sem base legal para isso e sem nada que o impeça.",
  },
];

export default function Pagina() {
  const [parceiro, setParceiro] = useState("mrd");
  const [politica, setPolitica] = useState<Politica>("silos");
  const [menu, setMenu] = useState(false);
  const [cpf, setCpf] = useState("");
  const [produtoId, setProdutoId] = useState("cg-inss");
  const [valor, setValor] = useState(14000);
  const [retorno, setRetorno] = useState<Retorno | null>(null);
  const [base, setBase] = useState<Proposta[]>(PROPOSTAS);
  const [serie, setSerie] = useState(4440);

  const atual = parceiroPor(parceiro);
  const cliente = clientePor(cpf);
  const score = useMemo(() => scoreInterno(cliente, valor), [cliente, valor]);
  const completo = soDigitos(cpf).length === 11;

  function trocarParceiro(id: string) {
    setParceiro(id);
    setMenu(false);
    setRetorno(null);
  }

  function trocarPolitica(p: Politica) {
    setPolitica(p);
    setRetorno(null);
  }

  function abrir() {
    const d = soDigitos(cpf);
    const ativa = base.find((p) => p.cpf === d && p.etapa !== "pago");
    const nova: Proposta = {
      id: "P-" + serie,
      cpf: d,
      cliente: cliente ? cliente.nome : "Cliente sem cadastro",
      parceiro,
      produto: produtoId,
      valor,
      etapa: "captura",
      dias: 0,
      nova: true,
    };

    if (!ativa) {
      setBase((b) => [...b, nova]);
      setSerie((s) => s + 1);
      setRetorno({ tipo: "livre", proposta: nova });
      return;
    }
    if (ativa.parceiro === parceiro) {
      setRetorno({ tipo: "interna", achada: ativa });
      return;
    }
    if (politica === "silos") {
      setBase((b) => [...b, nova]);
      setSerie((s) => s + 1);
      setRetorno({ tipo: "invisivel", achada: ativa, proposta: nova });
      return;
    }
    setRetorno({ tipo: politica === "indice" ? "cega" : "exposta", achada: ativa });
  }

  const visiveis = politica === "aberta" ? base : base.filter((p) => p.parceiro === parceiro);

  return (
    <div className="raiz" style={{ "--marca": atual.cor } as React.CSSProperties}>
      <header className="cabecalho">
        <div className="faixa cabecalho-linha">
          <div className="marca-bloco">
            <Malha />
            <div>
              <div className="marca-nome">Malha</div>
              <div className="marca-sub">correspondente bancário</div>
            </div>
          </div>
          <nav className="navegacao">
            <a href="#captura">Captura</a>
            <a href="#isolamento">Isolamento</a>
            <a href="#esteira">Esteira</a>
          </nav>
          <div className="seletor">
            <button className="seletor-botao" onClick={() => setMenu(!menu)} aria-expanded={menu} data-teste="abrir-parceiros">
              <span className="sigla">{atual.sigla}</span>
              <span className="seletor-texto">
                <span className="seletor-rotulo">Parceiro</span>
                <br />
                <span className="seletor-nome">{atual.nome}</span>
              </span>
              <Seta className={"seta" + (menu ? " aberta" : "")} />
            </button>
            {menu && (
              <div className="seletor-lista">
                {PARCEIROS.map((p) => (
                  <button key={p.id} className="seletor-item" onClick={() => trocarParceiro(p.id)} data-teste={"parceiro-" + p.id}>
                    <span className="ponto-cor" style={{ background: p.cor }} />
                    <span>
                      <span className="seletor-item-nome">{p.nome}</span>
                      <br />
                      <span className="seletor-item-praca">{p.praca}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="abertura">
        <div className="faixa abertura-grade">
          <div className="abertura-texto">
            <div className="olho">Rede de correspondentes</div>
            <h1>
              A malha inteira enxerga o CPF. <em>Nenhum parceiro enxerga o do outro.</em>
            </h1>
            <p>
              Cada parceiro captura na base dele, com a marca dele e a carteira dele. A checagem de duplicidade fica uma
              camada acima e responde se aquele CPF já está em andamento, sem dizer com quem.
            </p>
            <div className="abertura-dados">
              <div>
                <div className="dado-num">11</div>
                <div className="dado-txt">produtos de crédito na mesma captura</div>
              </div>
              <div>
                <div className="dado-num">3</div>
                <div className="dado-txt">parceiros na malha, cada um com base própria</div>
              </div>
              <div>
                <div className="dado-num">0</div>
                <div className="dado-txt">registros de cliente cruzando entre eles</div>
              </div>
            </div>
          </div>
          <Diagrama />
        </div>
      </div>

      <section id="captura">
        <div className="faixa">
          <div className="cabeca-secao">
            <div className="olho">Captura de proposta</div>
            <h2 className="titulo-secao">A checagem acontece antes de a proposta existir</h2>
            <p className="intro-secao">
              Troque o parceiro no topo da página, informe o CPF e abra a proposta. A mesma tela responde de três formas
              diferentes conforme o lugar em que o índice de duplicidade estiver montado, e a escolha desse lugar fica
              logo abaixo.
            </p>
          </div>

          <div className="captura-grade">
            <div className="cartao">
              <div className="fita-marca" />
              <div className="cartao-topo">
                <span className="sigla">{atual.sigla}</span>
                <div>
                  <div className="cartao-titulo">Nova proposta</div>
                  <div className="seletor-item-praca">{atual.nome}</div>
                </div>
              </div>
              <div className="cartao-corpo">
                <div className="campo">
                  <label htmlFor="cpf">CPF do cliente</label>
                  <input
                    id="cpf"
                    className="mono"
                    value={cpf}
                    onChange={(e) => {
                      setCpf(formatarCpf(e.target.value));
                      setRetorno(null);
                    }}
                    placeholder="000.000.000-00"
                    inputMode="numeric"
                  />
                  <div className="atalhos">
                    {CLIENTES.map((c) => (
                      <button
                        key={c.cpf}
                        className="atalho"
                        data-teste={"atalho-" + c.cpf}
                        onClick={() => {
                          setCpf(formatarCpf(c.cpf));
                          setRetorno(null);
                        }}
                      >
                        {c.nome.split(" ").slice(0, 2).join(" ")}
                      </button>
                    ))}
                  </div>
                </div>

                {cliente && score && (
                  <div className="ficha-cliente">
                    <div className="ficha-nome">{cliente.nome}</div>
                    <div className="ficha-linha">
                      <span>{cliente.ocupacao}</span>
                      <span>renda {moeda(cliente.renda)}</span>
                    </div>
                    <div className="ficha-linha">
                      <span>margem estimada {moeda(score.margem)}</span>
                      <span>score interno {score.score}</span>
                    </div>
                    <div className="barra-score">
                      <span style={{ width: Math.min(100, (score.score / 1000) * 100) + "%" }} />
                    </div>
                  </div>
                )}

                <div className="campo">
                  <label htmlFor="produto">Produto</label>
                  <select
                    id="produto"
                    value={produtoId}
                    onChange={(e) => {
                      setProdutoId(e.target.value);
                      setRetorno(null);
                    }}
                  >
                    {PRODUTOS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nome}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="campo">
                  <label htmlFor="valor">Valor solicitado</label>
                  <input
                    id="valor"
                    type="number"
                    step={500}
                    value={valor}
                    onChange={(e) => {
                      setValor(Number(e.target.value) || 0);
                      setRetorno(null);
                    }}
                  />
                </div>

                <button className="botao-principal" onClick={abrir} disabled={!completo} data-teste="abrir">
                  <Lupa size={16} />
                  Consultar e abrir proposta
                </button>
              </div>
            </div>

            <div className="cartao painel-resultado" data-teste="painel">
              <div className="cartao-topo">
                <div className="cartao-titulo">Retorno da consulta</div>
              </div>
              {!retorno ? (
                <div className="vazio">
                  <div>
                    <Camadas size={30} />
                    <p>
                      Informe um CPF e abra a proposta. O retorno depende da política de isolamento escolhida na seção
                      seguinte.
                    </p>
                  </div>
                </div>
              ) : (
                <Resultado retorno={retorno} parceiro={parceiro} />
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="isolamento">
        <div className="faixa">
          <div className="cabeca-secao">
            <div className="olho">Onde o índice vive</div>
            <h2 className="titulo-secao">Três formas de montar o multi-tenant, e o que cada uma cobra</h2>
            <p className="intro-secao">
              A diferença entre elas não é de tecnologia, é de a quem pertence a informação de que aquele CPF já está na
              rede. Escolha uma e refaça a consulta acima com o mesmo CPF.
            </p>
          </div>

          <div className="trilho" role="tablist">
            {POLITICAS.map((p) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={politica === p.id}
                className={politica === p.id ? "ativo" : ""}
                onClick={() => trocarPolitica(p.id)}
                data-teste={"politica-" + p.id}
              >
                {p.nome}
              </button>
            ))}
          </div>

          <div className="comparativo">
            {POLITICAS.map((p) => (
              <div key={p.id} className={"coluna-pol" + (politica === p.id ? " ativa" : "")}>
                <h3>{p.nome}</h3>
                <p className="resumo">{p.resumo}</p>
                <div className="linha-julgamento">
                  <Confere size={15} className="bom" />
                  <span>{p.ganha}</span>
                </div>
                <div className="linha-julgamento">
                  <Alerta size={15} className="mau" />
                  <span>{p.perde}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="esteira">
        <div className="faixa">
          <div className="cabeca-secao">
            <div className="olho">Esteira</div>
            <h2 className="titulo-secao">O que {atual.nome} vê depois de entrar</h2>
            <p className="intro-secao">
              A esteira é a mesma para todo mundo e o conteúdo dela é de cada um. Com a base compartilhada, essa
              separação cai junto.
            </p>
          </div>

          {politica === "aberta" && (
            <div className="aviso-esteira" data-teste="aviso-vazamento">
              <Olho size={17} />
              <span>
                Com a base única, {atual.nome} está lendo agora as propostas capturadas pelos outros parceiros, com nome
                do cliente e valor. Nenhuma tela precisou ser aberta para isso, basta a consulta não ter fronteira.
              </span>
            </div>
          )}

          <div className="esteira">
            {ETAPAS.map((etapa) => {
              const cartoes = visiveis.filter((p) => p.etapa === etapa.id);
              return (
                <div className="coluna" key={etapa.id}>
                  <div className="coluna-topo">
                    <span className="coluna-nome">{etapa.nome}</span>
                    <span className="contador">{cartoes.length}</span>
                  </div>
                  {cartoes.map((p) => {
                    const alheia = p.parceiro !== parceiro;
                    return (
                      <div key={p.id} className={"proposta" + (p.nova ? " nova" : "") + (alheia ? " alheia" : "")}>
                        <div className="proposta-id">
                          {p.id} · {mascararCpf(p.cpf)}
                        </div>
                        <div className="proposta-cliente">{p.cliente}</div>
                        <div className="proposta-meta">
                          <span>{produtoPor(p.produto).nome}</span>
                          <span className="proposta-valor">{moeda(p.valor)}</span>
                        </div>
                        {alheia && <span className="etiqueta-alheia">de {parceiroPor(p.parceiro).nome}</span>}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="faixa">
          <div className="cabeca-secao">
            <div className="olho">O resto da fundação</div>
            <h2 className="titulo-secao">O que sustenta a esteira por baixo</h2>
          </div>
          <div className="fecho-grade">
            <div className="fecho-item">
              <div className="regua" />
              <Cadeado size={22} />
              <h3>Isolamento no banco de dados</h3>
              <p>
                A fronteira entre parceiros mora no banco, não em um filtro escrito à mão em cada consulta. Uma consulta
                que esqueça o parceiro devolve vazio, e não a base inteira.
              </p>
            </div>
            <div className="fecho-item">
              <div className="regua" />
              <Rastro size={22} />
              <h3>Trilha em cada movimento</h3>
              <p>
                Toda mudança de etapa guarda quem fez, por qual parceiro e quando. Quando alguém questiona uma comissão
                ou uma autorização, a resposta está dentro da própria proposta.
              </p>
            </div>
            <div className="fecho-item">
              <div className="regua" />
              <Nuvem size={22} />
              <h3>Homologação antes de produção</h3>
              <p>
                Dois ambientes iguais, com dados de teste no primeiro. Nenhum ajuste de esteira estreia direto em cima
                de proposta de cliente real.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="faixa">
          <div className="rodape-linha">
            <div>
              <div className="rodape-marca">Malha</div>
              <p className="rodape-texto">
                Captura, esteira e checagem de duplicidade para uma rede de correspondentes bancários, com a marca de
                cada parceiro por cima e uma base isolada por baixo.
              </p>
            </div>
            <div className="rodape-nota">
              Os dados desta página são fictícios e existem apenas para ilustrar o funcionamento. CPFs, nomes, valores,
              prazos e taxas são exemplos inventados, não representam propostas reais nem condições de crédito
              ofertadas.
            </div>
          </div>
          <div className="rodape-fim">
            <span>2026 Malha</span>
            <span>Página construída para discutir a arquitetura da esteira</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Resultado({ retorno, parceiro }: { retorno: Retorno; parceiro: string }) {
  if (retorno.tipo === "livre") {
    const p = retorno.proposta;
    return (
      <div className="resultado" data-teste="retorno-livre">
        <div className="resultado-cabeca">
          <span className="selo ok">
            <Confere size={17} />
          </span>
          <div>
            <div className="resultado-titulo">CPF livre na malha, proposta {p.id} aberta</div>
            <div className="resultado-sub">
              Nenhuma proposta ativa para este CPF em nenhum parceiro. O registro entrou na esteira abaixo, na coluna de
              captura.
            </div>
          </div>
        </div>
        <div className="grade-fatos">
          <div className="fato">
            <div className="fato-rotulo">Produto</div>
            <div className="fato-valor">{produtoPor(p.produto).nome}</div>
          </div>
          <div className="fato">
            <div className="fato-rotulo">Valor</div>
            <div className="fato-valor">{moeda(p.valor)}</div>
          </div>
          <div className="fato">
            <div className="fato-rotulo">Prazo do produto</div>
            <div className="fato-valor">{produtoPor(p.produto).prazo}</div>
          </div>
        </div>
        <p className="nota-pe">
          Experimente agora o CPF de Marcelo Tavares, que já tem proposta correndo por outro parceiro, e depois troque a
          política de isolamento.
        </p>
      </div>
    );
  }

  if (retorno.tipo === "interna") {
    const a = retorno.achada;
    return (
      <div className="resultado" data-teste="retorno-interna">
        <div className="resultado-cabeca">
          <span className="selo aviso">
            <Alerta size={17} />
          </span>
          <div>
            <div className="resultado-titulo">Este CPF já está na sua própria esteira</div>
            <div className="resultado-sub">
              A proposta {a.id} está aberta há {a.dias} dias com este mesmo cliente. Como ela é sua, o retorno mostra
              tudo: em qualquer uma das três políticas isso aparece igual, porque não atravessa fronteira nenhuma.
            </div>
          </div>
        </div>
        <div className="grade-fatos">
          <div className="fato">
            <div className="fato-rotulo">Cliente</div>
            <div className="fato-valor">{a.cliente}</div>
          </div>
          <div className="fato">
            <div className="fato-rotulo">Produto</div>
            <div className="fato-valor">{produtoPor(a.produto).nome}</div>
          </div>
          <div className="fato">
            <div className="fato-rotulo">Etapa</div>
            <div className="fato-valor">{ETAPAS.find((e) => e.id === a.etapa)!.nome}</div>
          </div>
        </div>
      </div>
    );
  }

  if (retorno.tipo === "cega") {
    const a = retorno.achada;
    return (
      <div className="resultado" data-teste="retorno-cega">
        <div className="resultado-cabeca">
          <span className="selo aviso">
            <Cadeado size={17} />
          </span>
          <div>
            <div className="resultado-titulo">CPF já ativo na malha, captura interrompida</div>
            <div className="resultado-sub">
              O índice respondeu que existe proposta em andamento para este CPF em outro parceiro. É tudo que ele
              devolve, e é o suficiente para ninguém digitar uma proposta que o banco vai recusar.
            </div>
          </div>
        </div>
        <div className="grade-fatos">
          <div className="fato">
            <div className="fato-rotulo">Família do produto</div>
            <div className="fato-valor">{NOME_FAMILIA[produtoPor(a.produto).familia]}</div>
          </div>
          <div className="fato">
            <div className="fato-rotulo">Aberta há</div>
            <div className="fato-valor">{a.dias} dias</div>
          </div>
          <div className="fato">
            <div className="fato-rotulo">Parceiro</div>
            <div className="fato-valor oculto">não informado</div>
          </div>
        </div>
        <p className="nota-pe">
          Nome do cliente, valor, carteira e parceiro continuam fora do retorno. O CPF vive no índice em hash, então nem
          a consulta nem o log guardam o número aberto.
        </p>
      </div>
    );
  }

  if (retorno.tipo === "exposta") {
    const a = retorno.achada;
    return (
      <div className="resultado" data-teste="retorno-exposta">
        <div className="resultado-cabeca">
          <span className="selo vaza">
            <Olho size={17} />
          </span>
          <div>
            <div className="resultado-titulo">CPF encontrado, e veio o registro inteiro junto</div>
            <div className="resultado-sub">
              A duplicidade foi detectada, só que {parceiroPor(parceiro).nome} acabou de ler o cliente, o valor e o nome
              do parceiro que capturou. Ninguém precisou de permissão especial para isso.
            </div>
          </div>
        </div>
        <div className="grade-fatos">
          <div className="fato">
            <div className="fato-rotulo">Cliente</div>
            <div className="fato-valor">{a.cliente}</div>
          </div>
          <div className="fato">
            <div className="fato-rotulo">Valor em análise</div>
            <div className="fato-valor">{moeda(a.valor)}</div>
          </div>
          <div className="fato">
            <div className="fato-rotulo">Capturada por</div>
            <div className="fato-valor">{parceiroPor(a.parceiro).nome}</div>
          </div>
        </div>
        <div className="consequencia">
          <div className="consequencia-quando">o que isso abre</div>
          <p>
            Um parceiro passou a enxergar a carteira do outro dentro da sua plataforma. Além de ser tratamento de dado
            pessoal sem base legal para quem consultou, é o motivo mais comum de um parceiro sair de uma rede e levar a
            base junto.
          </p>
        </div>
      </div>
    );
  }

  const a = retorno.achada;
  const p = retorno.proposta;
  return (
    <div className="resultado" data-teste="retorno-invisivel">
      <div className="resultado-cabeca">
        <span className="selo ok">
          <Confere size={17} />
        </span>
        <div>
          <div className="resultado-titulo">Nada encontrado nesta base, proposta {p.id} aberta</div>
          <div className="resultado-sub">
            A consulta olhou apenas dentro de {parceiroPor(parceiro).nome} e não achou nada. O isolamento funcionou
            exatamente como foi desenhado, e é justamente por isso que o problema passou.
          </div>
        </div>
      </div>
      <div className="grade-fatos">
        <div className="fato">
          <div className="fato-rotulo">Produto</div>
          <div className="fato-valor">{produtoPor(p.produto).nome}</div>
        </div>
        <div className="fato">
          <div className="fato-rotulo">Valor</div>
          <div className="fato-valor">{moeda(p.valor)}</div>
        </div>
        <div className="fato">
          <div className="fato-rotulo">Duplicidade na malha</div>
          <div className="fato-valor oculto">invisível daqui</div>
        </div>
      </div>
      <div className="consequencia" data-teste="consequencia">
        <div className="consequencia-quando">alguns dias depois</div>
        <p>
          O banco devolve a proposta {p.id} como CPF já em digitação, porque a {a.id} entrou antes por outro parceiro. A
          documentação já foi recolhida, a averbação não sai, e quem reclama do sistema é o parceiro que perdeu a
          corrida.
        </p>
      </div>
      <p className="nota-pe">
        Trocar a política para índice cego faz essa mesma consulta parar antes, sem entregar a ninguém de quem é a
        proposta.
      </p>
    </div>
  );
}
