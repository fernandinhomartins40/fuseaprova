/**
 * /super/precos (D23): o superadmin muda os preços e cria cupons de desconto. O Asaas não guarda
 * preço: cada Pix é criado pela API com o valor daqui. Ao salvar, os Pix pendentes com o valor
 * antigo são cancelados no Asaas e o aluno gera outro, já com o valor novo.
 */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { DESCONTO_MAXIMO_PERCENTUAL, formatarReais, reaisParaCentavos, type TipoCupom } from '@fuse/shared';
import type { CupomItem, CupomSalvarEntrada, PrecoConcursoItem } from '@fuse/shared/api';
import { api, camposDoErro } from '../../admin/api';
import { textoDoErro } from '../acoes';
import { Alerta, Botao, Cartao, CampoArea, CampoSelecao, CampoTexto, Consulta, Marcar, Modal, Selo, Tabela, Vazio, estilos as a } from '../../admin/componentes/ui';
import { dataHora } from '../../admin/util';
import { BotaoAtualizar, CartaoLinha, Cartoes, Kpi, Pagina, estilosSuper as s, useCelular, useReconfirmacao } from '../componentes';
import { caminho } from '../util';

/** 19700 → "197,00" (para o campo). */
const paraCampo = (centavos: number | null) => (centavos === null ? '' : (centavos / 100).toFixed(2).replace('.', ','));

function Precos() {
  const consulta = useQuery({ queryKey: ['super', 'precos'], queryFn: () => api('superPrecos') });
  const [campos, setCampos] = useState<{ cheio: string; adicional: string; de: string } | null>(null);
  const [motivo, setMotivo] = useState('');
  const recon = useReconfirmacao();
  useEffect(() => {
    if (consulta.data && !campos) {
      const v = consulta.data.valores;
      setCampos({ cheio: paraCampo(v.precoCentavos), adicional: paraCampo(v.precoAdicionalCentavos), de: paraCampo(v.precoDeCentavos) });
    }
  }, [consulta.data, campos]);
  const salvar = useMutation({
    mutationFn: () =>
      api('superPrecosSalvar', {
        corpo: {
          precoCentavos: reaisParaCentavos(campos!.cheio) ?? Number.NaN,
          precoAdicionalCentavos: reaisParaCentavos(campos!.adicional) ?? Number.NaN,
          precoDeCentavos: campos!.de.trim() ? (reaisParaCentavos(campos!.de) ?? Number.NaN) : null,
          motivo: motivo.trim(),
          confirmacao: recon.confirmacao ?? {},
        },
      }),
    onSuccess: () => {
      setMotivo('');
      recon.limpar();
      void consulta.refetch();
    },
  });
  const erros = camposDoErro(salvar.error);
  const invalido = (t: string) => (t.trim() && reaisParaCentavos(t) === null ? 'Use um valor como 197,00.' : undefined);
  return (
    <Cartao>
      <h2 className={a.secaoTitulo}>Preços</h2>
      <Consulta consulta={consulta}>
        {(d) => (
          <>
            <section className={s.kpis} aria-label="Preços vigentes">
              <Kpi rotulo="1º concurso" valor={formatarReais(d.valores.precoCentavos)} detalhe={d.valores.precoDeCentavos ? `de ${formatarReais(d.valores.precoDeCentavos)}` : 'sem preço riscado'} />
              <Kpi rotulo="Concurso adicional" valor={formatarReais(d.valores.precoAdicionalCentavos)} detalhe="para quem já pagou um" />
              <Kpi rotulo="Pix pendentes" valor={d.pixPendentes} detalhe="refeitos se o valor mudar" />
            </section>
            {campos ? (
              <form
                className={a.formulario}
                aria-label="Preços"
                onSubmit={(e) => {
                  e.preventDefault();
                  salvar.mutate();
                }}
              >
                <p className={a.suave}>
                  O Asaas não guarda preço: cada Pix é criado com o valor daqui. Ao salvar, os Pix ainda não pagos com o valor antigo são
                  cancelados no Asaas e o aluno gera outro com o valor novo. A landing e a tela de pagamento mudam na hora.
                  {d.atualizadoEm
                    ? ` Última alteração ${dataHora(d.atualizadoEm)} por ${d.atualizadoPor?.nome ?? '—'}.`
                    : ` Ainda valem os do .env (${formatarReais(d.padrao.precoCentavos)} e ${formatarReais(d.padrao.precoAdicionalCentavos)}).`}
                </p>
                <CampoTexto rotulo="Preço do 1º concurso (R$)" inputMode="decimal" value={campos.cheio} onChange={(e) => setCampos({ ...campos, cheio: e.target.value })} erro={invalido(campos.cheio) ?? erros.precoCentavos} />
                <CampoTexto
                  rotulo="Preço de cada concurso adicional (R$)"
                  inputMode="decimal"
                  value={campos.adicional}
                  onChange={(e) => setCampos({ ...campos, adicional: e.target.value })}
                  erro={invalido(campos.adicional) ?? erros.precoAdicionalCentavos}
                  ajuda="Para quem já pagou outro concurso."
                />
                <CampoTexto
                  rotulo='Preço "de", riscado (R$, opcional)'
                  inputMode="decimal"
                  value={campos.de}
                  onChange={(e) => setCampos({ ...campos, de: e.target.value })}
                  erro={invalido(campos.de) ?? erros.precoDeCentavos}
                  ajuda="Aparece riscado na landing e no pagamento. Deixe vazio para não mostrar."
                />
                <CampoArea rotulo="Motivo da alteração (fica na auditoria)" rows={2} maxLength={500} value={motivo} onChange={(e) => setMotivo(e.target.value)} erro={erros.motivo} />
                {recon.campo}
                {salvar.isError && !Object.keys(erros).length ? <Alerta tom="erro">{textoDoErro(salvar.error)}</Alerta> : null}
                {salvar.isSuccess ? (
                  <Alerta tom="sucesso">
                    Preços salvos.{' '}
                    {salvar.data.cobrancasCanceladas
                      ? `${salvar.data.cobrancasCanceladas} Pix com o valor antigo foram cancelados no Asaas.`
                      : 'Nenhum Pix pendente precisou ser refeito.'}
                  </Alerta>
                ) : null}
                <div className={a.acoes}>
                  <Botao type="submit" variante="primario" disabled={motivo.trim().length < 5 || !recon.confirmacao} carregando={salvar.isPending}>
                    Salvar preços
                  </Botao>
                </div>
              </form>
            ) : null}
          </>
        )}
      </Consulta>
    </Cartao>
  );
}

/* ------------------------------------------- preço próprio por concurso (D85) */

const NOMES_VENDA: Record<PrecoConcursoItem['venda'], string> = {
  vendendo: 'Vendendo',
  em_preparacao: 'Em preparação',
  vendas_encerradas: 'Encerrado',
};

/** "R$ 197,00 até 21/12" ou "R$ 297,00". */
function textoVigente(c: PrecoConcursoItem): string {
  const v = c.vigente;
  const ate = v.promoAte ? ` até ${v.promoAte.slice(8, 10)}/${v.promoAte.slice(5, 7)}` : '';
  const cartao = v.cartaoCentavos > v.centavos ? ` no Pix, ${formatarReais(v.cartaoCentavos)} em até ${v.parcelasMax}x no cartão` : '';
  return `${formatarReais(v.centavos)}${ate}${v.deCentavos ? ` (de ${formatarReais(v.deCentavos)})` : ''}${cartao}`;
}

function PrecosConcursos() {
  const celular = useCelular();
  const consulta = useQuery({ queryKey: ['super', 'concursos-precos'], queryFn: () => api('superConcursosPrecos') });
  const [editando, setEditando] = useState<PrecoConcursoItem | null>(null);
  const proprio = (c: PrecoConcursoItem) =>
    c.precoCentavos === null && c.promoCentavos === null && c.precoDeCentavos === null ? 'Preço geral' : 'Preço próprio';
  return (
    <Cartao>
      <h2 className={a.secaoTitulo}>Preço de cada concurso</h2>
      <p className={a.suave}>
        Cada concurso pode ter o próprio preço cheio, preço riscado e promoção com data: a promoção vale até 23:59 do último dia (horário de
        Brasília) e depois volta sozinha ao preço cheio. Campo vazio = vale o preço geral acima. Quem já pagou outro concurso paga o menor entre
        o preço adicional e o do concurso.
      </p>
      <Consulta consulta={consulta}>
        {(d) =>
          !d.itens.length ? (
            <Vazio>Nenhum concurso vendendo ou em preparação.</Vazio>
          ) : celular ? (
            <Cartoes rotulo="Preço de cada concurso">
              {d.itens.map((c) => (
                <CartaoLinha
                  key={c.id}
                  titulo={c.nome}
                  sub={`${NOMES_VENDA[c.venda]} · ${textoVigente(c)} · ${proprio(c)}`}
                  extra={<Botao onClick={() => setEditando(c)}>Editar</Botao>}
                />
              ))}
            </Cartoes>
          ) : (
            <Tabela rotulo="Preço de cada concurso">
              <thead>
                <tr>
                  <th>Concurso</th>
                  <th>Venda</th>
                  <th>Vale agora</th>
                  <th className={a.direita}>Cheio</th>
                  <th className={a.direita}>Riscado</th>
                  <th className={a.direita}>Promoção</th>
                  <th>Promoção até</th>
                  <th className={a.direita}>Pix pendentes</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {d.itens.map((c) => (
                  <tr key={c.id}>
                    <td>
                      {c.nome}
                      <br />
                      <span className={a.suave}>{c.slug}</span>
                    </td>
                    <td>
                      <Selo tom={c.venda === 'vendendo' ? 'sucesso' : 'neutro'}>{NOMES_VENDA[c.venda]}</Selo>
                    </td>
                    <td>{textoVigente(c)}</td>
                    <td className={a.direita}>{c.precoCentavos === null ? 'Geral' : formatarReais(c.precoCentavos)}</td>
                    <td className={a.direita}>{c.precoDeCentavos === null ? '—' : formatarReais(c.precoDeCentavos)}</td>
                    <td className={a.direita}>{c.promoCentavos === null ? '—' : formatarReais(c.promoCentavos)}</td>
                    <td>{c.promoAte ? `${c.promoAte.slice(8, 10)}/${c.promoAte.slice(5, 7)}/${c.promoAte.slice(0, 4)}` : '—'}</td>
                    <td className={a.direita}>{c.pixPendentes}</td>
                    <td>
                      <Botao onClick={() => setEditando(c)}>Editar</Botao>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tabela>
          )
        }
      </Consulta>
      {editando ? <EditorPrecoConcurso concurso={editando} aoFechar={() => setEditando(null)} /> : null}
    </Cartao>
  );
}

function EditorPrecoConcurso({ concurso, aoFechar }: { concurso: PrecoConcursoItem; aoFechar: () => void }) {
  const qc = useQueryClient();
  const [f, setF] = useState({
    cheio: paraCampo(concurso.precoCentavos),
    de: paraCampo(concurso.precoDeCentavos),
    promo: paraCampo(concurso.promoCentavos),
    promoAte: concurso.promoAte ?? '',
    cartao: paraCampo(concurso.cartaoCentavos),
    parcelas: concurso.cartaoParcelas ? String(concurso.cartaoParcelas) : '',
    motivo: '',
  });
  const recon = useReconfirmacao();
  const centavos = (t: string) => (t.trim() ? (reaisParaCentavos(t) ?? Number.NaN) : null);
  const salvar = useMutation({
    mutationFn: () =>
      api('superConcursoPrecoSalvar', {
        params: { slug: concurso.slug },
        corpo: {
          precoCentavos: centavos(f.cheio),
          precoDeCentavos: centavos(f.de),
          promoCentavos: centavos(f.promo),
          promoAte: f.promoAte || null,
          cartaoCentavos: centavos(f.cartao),
          cartaoParcelas: f.parcelas.trim() ? Number(f.parcelas) : null,
          motivo: f.motivo.trim(),
          confirmacao: recon.confirmacao ?? {},
        },
      }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['super', 'concursos-precos'] }),
  });
  const erros = camposDoErro(salvar.error);
  const invalido = (t: string) => (t.trim() && reaisParaCentavos(t) === null ? 'Use um valor como 197,00.' : undefined);
  return (
    <Modal
      titulo={`Preço: ${concurso.nome}`}
      aberto
      aoFechar={aoFechar}
      rodape={
        salvar.isSuccess ? (
          <Botao variante="primario" onClick={aoFechar}>
            Fechar
          </Botao>
        ) : (
          <>
            <Botao onClick={aoFechar}>Cancelar</Botao>
            <Botao type="submit" form="form-preco-concurso" variante="primario" disabled={f.motivo.trim().length < 5 || !recon.confirmacao} carregando={salvar.isPending}>
              Salvar preço
            </Botao>
          </>
        )
      }
    >
      {salvar.isSuccess ? (
        <Alerta tom="sucesso">
          Preço salvo. Agora vale {textoVigente(salvar.data.item)}.{' '}
          {salvar.data.cobrancasCanceladas
            ? `${salvar.data.cobrancasCanceladas} Pix com o valor antigo foram cancelados no Asaas.`
            : 'Nenhum Pix pendente precisou ser refeito.'}
        </Alerta>
      ) : (
        <form
          id="form-preco-concurso"
          className={a.formulario}
          aria-label={`Preço de ${concurso.nome}`}
          onSubmit={(e) => {
            e.preventDefault();
            salvar.mutate();
          }}
        >
          <CampoTexto rotulo="Preço cheio (R$, vazio = preço geral)" inputMode="decimal" value={f.cheio} onChange={(e) => setF({ ...f, cheio: e.target.value })} erro={invalido(f.cheio) ?? erros.precoCentavos} />
          <CampoTexto
            rotulo='Preço "de", riscado (R$, opcional)'
            inputMode="decimal"
            value={f.de}
            onChange={(e) => setF({ ...f, de: e.target.value })}
            erro={invalido(f.de) ?? erros.precoDeCentavos}
            ajuda="Vazio: na promoção, o riscado é o preço cheio."
          />
          <CampoTexto rotulo="Preço da promoção (R$, opcional)" inputMode="decimal" value={f.promo} onChange={(e) => setF({ ...f, promo: e.target.value })} erro={invalido(f.promo) ?? erros.promoCentavos} />
          <CampoTexto
            rotulo="Promoção até"
            type="date"
            value={f.promoAte}
            onChange={(e) => setF({ ...f, promoAte: e.target.value })}
            erro={erros.promoAte}
            ajuda="Vale até 23:59 deste dia (horário de Brasília) e depois volta sozinha ao preço cheio."
          />
          <CampoTexto
            rotulo="Preço cheio no cartão (R$, opcional)"
            inputMode="decimal"
            value={f.cartao}
            onChange={(e) => setF({ ...f, cartao: e.target.value })}
            erro={invalido(f.cartao) ?? erros.cartaoCentavos}
            ajuda="Vazio: o mesmo do Pix. Na promoção, o cartão acompanha o Pix."
          />
          <CampoTexto
            rotulo="Máximo de parcelas (opcional)"
            inputMode="numeric"
            value={f.parcelas}
            onChange={(e) => setF({ ...f, parcelas: e.target.value })}
            erro={erros.cartaoParcelas}
            ajuda="Até 10. Vazio: 6x."
          />
          <CampoArea rotulo="Motivo da alteração (fica na auditoria)" rows={2} maxLength={500} value={f.motivo} onChange={(e) => setF({ ...f, motivo: e.target.value })} erro={erros.motivo} />
          {recon.campo}
          {salvar.isError && !Object.keys(erros).length ? <Alerta tom="erro">{textoDoErro(salvar.error)}</Alerta> : null}
        </form>
      )}
    </Modal>
  );
}

/* ------------------------------------------------------------------ cupons */

interface FormCupom {
  codigo: string;
  descricao: string;
  tipo: TipoCupom;
  valor: string;
  /** AAAA-MM-DD (vale a partir do começo do dia, horário de Brasília). */
  validoDe: string;
  /** AAAA-MM-DD (vale até o fim do dia, horário de Brasília). */
  validoAte: string;
  limiteUsos: string;
  umPorAluno: boolean;
  valePix: boolean;
  valeCartao: boolean;
  /** Vazio = o mesmo desconto do Pix. */
  valorCartao: string;
  /** Um e-mail por linha; vazio = qualquer aluno. */
  emails: string;
  /** D96: convite pessoal (criado pela campanha): a tela não edita, só preserva ao salvar. */
  pessoal: Pick<CupomSalvarEntrada, 'celular' | 'cpf' | 'parcelasMax'>;
  concursoId: string;
  ativo: boolean;
  motivo: string;
}

const VAZIO: FormCupom = {
  codigo: '',
  descricao: '',
  tipo: 'percentual',
  valor: '',
  validoDe: '',
  validoAte: '',
  limiteUsos: '',
  umPorAluno: false,
  valePix: true,
  valeCartao: true,
  valorCartao: '',
  emails: '',
  pessoal: {},
  concursoId: '',
  ativo: true,
  motivo: '',
};

const diaSP = (iso: string) => new Date(iso).toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
const descontoDoCampo = (tipo: TipoCupom, v: string) => (tipo === 'percentual' ? Number(v.replace(',', '.')) : (reaisParaCentavos(v) ?? Number.NaN));

function formDe(c: CupomItem): FormCupom {
  return {
    codigo: c.codigo,
    descricao: c.descricao,
    tipo: c.tipo,
    valor: c.tipo === 'percentual' ? String(c.valor) : paraCampo(c.valor),
    validoDe: c.validoDe ? diaSP(c.validoDe) : '',
    validoAte: c.validoAte ? diaSP(c.validoAte) : '',
    limiteUsos: c.limiteUsos ? String(c.limiteUsos) : '',
    umPorAluno: c.umPorAluno,
    valePix: c.valePix,
    valeCartao: c.valeCartao,
    valorCartao: c.valorCartao === null ? '' : c.tipo === 'percentual' ? String(c.valorCartao) : paraCampo(c.valorCartao),
    emails: (c.emails ?? []).join('\n'),
    pessoal: { celular: c.celular, cpf: c.cpf, parcelasMax: c.parcelasMax },
    concursoId: c.concursoId ?? '',
    ativo: c.ativo,
    motivo: '',
  };
}

function entradaDe(f: FormCupom, confirmacao: CupomSalvarEntrada['confirmacao']): CupomSalvarEntrada {
  const emails = f.emails.split(/[\s,;]+/).filter(Boolean);
  return {
    codigo: f.codigo,
    descricao: f.descricao.trim(),
    tipo: f.tipo,
    valor: descontoDoCampo(f.tipo, f.valor),
    validoDe: f.validoDe ? `${f.validoDe}T00:00:00-03:00` : null,
    validoAte: f.validoAte ? `${f.validoAte}T23:59:59-03:00` : null,
    limiteUsos: f.limiteUsos.trim() ? Number(f.limiteUsos) : null,
    umPorAluno: f.umPorAluno,
    valePix: f.valePix,
    valeCartao: f.valeCartao,
    valorCartao: f.valeCartao && f.valorCartao.trim() ? descontoDoCampo(f.tipo, f.valorCartao) : null,
    emails: emails.length ? emails : null,
    ...f.pessoal,
    concursoId: f.concursoId || null,
    ativo: f.ativo,
    motivo: f.motivo.trim(),
    confirmacao,
  };
}

/** Link que abre o pagamento com o cupom aplicado, com botão de copiar. */
function LinkCupom({ link }: { link: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <p className={a.suave}>
      Link para mandar ao aluno: <span className={a.mono}>{link}</span>{' '}
      <Botao
        onClick={() =>
          void navigator.clipboard.writeText(link).then(
            () => setCopiado(true),
            () => setCopiado(false),
          )
        }
      >
        {copiado ? 'Copiado' : 'Copiar link'}
      </Botao>
    </p>
  );
}

export function descontoCupom(c: Pick<CupomItem, 'tipo' | 'valor'>): string {
  return c.tipo === 'percentual' ? `${c.valor}%` : formatarReais(c.valor);
}

function situacao(c: CupomItem): { tom: 'sucesso' | 'neutro' | 'aviso'; texto: string } {
  if (!c.ativo) return { tom: 'neutro', texto: 'Desativado' };
  if (c.validoDe && new Date(c.validoDe).getTime() > Date.now()) return { tom: 'neutro', texto: 'Ainda não começou' };
  if (c.validoAte && new Date(c.validoAte).getTime() <= Date.now()) return { tom: 'aviso', texto: 'Expirado' };
  // S-12: o limite conta os reservados (pagos + Pix pendentes ainda válidos), não só os pagos.
  if (c.limiteUsos !== null && c.reservados >= c.limiteUsos) return { tom: 'aviso', texto: 'Esgotado' };
  return { tom: 'sucesso', texto: 'Ativo' };
}

function EditorCupom({ cupom, aoFechar }: { cupom: CupomItem | null; aoFechar: () => void }) {
  const qc = useQueryClient();
  const [f, setF] = useState<FormCupom>(cupom ? formDe(cupom) : VAZIO);
  // S-12: criar ou editar cupom pede a mesma reconfirmação do preço.
  const recon = useReconfirmacao();
  const concursos = useQuery({ queryKey: ['super', 'concursos'], queryFn: () => api('adminConcursosListar') });
  const salvar = useMutation({
    mutationFn: () =>
      cupom
        ? api('superCupomAtualizar', { params: { id: cupom.id }, corpo: entradaDe(f, recon.confirmacao ?? {}) })
        : api('superCupomCriar', { corpo: entradaDe(f, recon.confirmacao ?? {}) }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['super', 'cupons'] });
      void qc.invalidateQueries({ queryKey: ['super', 'precos'] });
    },
  });
  const erros = camposDoErro(salvar.error);
  const feito = salvar.isSuccess;
  return (
    <Modal
      titulo={cupom ? `Cupom ${cupom.codigo}` : 'Novo cupom'}
      aberto
      aoFechar={aoFechar}
      rodape={
        feito ? (
          <Botao variante="primario" onClick={aoFechar}>
            Fechar
          </Botao>
        ) : (
          <>
            <Botao onClick={aoFechar}>Cancelar</Botao>
            <Botao type="submit" form="form-cupom" variante="primario" disabled={f.motivo.trim().length < 5 || !f.codigo.trim() || !f.valor.trim()} carregando={salvar.isPending}>
              {cupom ? 'Salvar cupom' : 'Criar cupom'}
            </Botao>
          </>
        )
      }
    >
      {feito ? (
        <>
          <Alerta tom="sucesso">
            Cupom {salvar.data.cupom.codigo} salvo.
            {salvar.data.cobrancasCanceladas ? ` ${salvar.data.cobrancasCanceladas} Pix feitos com o valor antigo foram cancelados no Asaas.` : ''}
          </Alerta>
          <LinkCupom link={salvar.data.cupom.link} />
        </>
      ) : (
        <form
          id="form-cupom"
          className={a.formulario}
          aria-label={cupom ? `Editar cupom ${cupom.codigo}` : 'Novo cupom'}
          onSubmit={(e) => {
            e.preventDefault();
            salvar.mutate();
          }}
        >
          {cupom ? (
            <>
              <LinkCupom link={cupom.link} />
              <p className={a.suave}>
                {cupom.usadoPor.length
                  ? `Pagaram com ele: ${cupom.usadoPor.map((u) => `${u.nome} (${u.email}, ${formatarReais(u.valorCentavos)}${u.cartao ? ' no cartão' : ' no Pix'})`).join('; ')}`
                  : 'Ninguém pagou com ele ainda.'}
              </p>
            </>
          ) : null}
          <CampoTexto
            rotulo="Código"
            value={f.codigo}
            maxLength={30}
            autoComplete="off"
            onChange={(e) => setF({ ...f, codigo: e.target.value.toUpperCase().replace(/\s+/g, '') })}
            erro={erros.codigo}
            ajuda="O que o aluno digita no pagamento. Letras, números, - ou _."
          />
          <CampoSelecao
            rotulo="Tipo de desconto"
            value={f.tipo}
            opcoes={[
              { valor: 'percentual', rotulo: 'Percentual (%)' },
              { valor: 'fixo', rotulo: 'Valor fixo (R$)' },
            ]}
            onChange={(e) => setF({ ...f, tipo: e.target.value as TipoCupom, valor: '' })}
          />
          <CampoTexto
            rotulo={f.tipo === 'percentual' ? 'Desconto (%)' : 'Desconto (R$)'}
            inputMode="decimal"
            value={f.valor}
            onChange={(e) => setF({ ...f, valor: e.target.value })}
            erro={erros.valor}
            ajuda={f.tipo === 'percentual' ? `De 1% a ${DESCONTO_MAXIMO_PERCENTUAL}%. O Pix nunca fica abaixo de R$ 5,00.` : 'O Pix nunca fica abaixo de R$ 5,00.'}
          />
          <fieldset className={a.formulario}>
            <legend>Formas de pagamento</legend>
            <Marcar rotulo="Vale no Pix" checked={f.valePix} onChange={(e) => setF({ ...f, valePix: e.target.checked })} />
            <Marcar rotulo="Vale no cartão (libera o cartão para quem tem o cupom, mesmo fora da campanha)" checked={f.valeCartao} onChange={(e) => setF({ ...f, valeCartao: e.target.checked })} />
            {erros.valePix ? <Alerta tom="erro">{erros.valePix}</Alerta> : null}
            {f.valeCartao ? (
              <CampoTexto
                rotulo={f.tipo === 'percentual' ? 'Desconto no cartão (%, opcional)' : 'Desconto no cartão (R$, opcional)'}
                inputMode="decimal"
                value={f.valorCartao}
                onChange={(e) => setF({ ...f, valorCartao: e.target.value })}
                erro={erros.valorCartao}
                ajuda="Vazio = o mesmo desconto do Pix."
              />
            ) : null}
          </fieldset>
          <CampoTexto rotulo="Válido a partir de (opcional)" type="date" value={f.validoDe} onChange={(e) => setF({ ...f, validoDe: e.target.value })} erro={erros.validoDe} ajuda="Começa às 00:00 deste dia (horário de Brasília)." />
          <CampoTexto rotulo="Válido até (opcional)" type="date" value={f.validoAte} onChange={(e) => setF({ ...f, validoAte: e.target.value })} erro={erros.validoAte} ajuda="Vale até 23:59 deste dia (horário de Brasília)." />
          <CampoTexto rotulo="Limite de usos no total (opcional)" inputMode="numeric" value={f.limiteUsos} onChange={(e) => setF({ ...f, limiteUsos: e.target.value.replace(/\D/g, '') })} erro={erros.limiteUsos} ajuda="Pagos mais Pix pendentes (reservados)." />
          <Marcar rotulo="Cada aluno usa uma vez só" checked={f.umPorAluno} onChange={(e) => setF({ ...f, umPorAluno: e.target.checked })} />
          <CampoArea
            rotulo="Só para estes alunos (opcional)"
            rows={3}
            value={f.emails}
            onChange={(e) => setF({ ...f, emails: e.target.value })}
            erro={erros.emails}
            ajuda="Um e-mail por linha, o mesmo do cadastro. Vazio = qualquer aluno. Para eles, o cupom já aparece aplicado no pagamento."
          />
          <CampoSelecao
            rotulo="Concurso"
            value={f.concursoId}
            opcoes={[{ valor: '', rotulo: 'Qualquer concurso' }, ...(concursos.data?.itens ?? []).map((c) => ({ valor: c.id, rotulo: c.nome }))]}
            onChange={(e) => setF({ ...f, concursoId: e.target.value })}
            erro={erros.concursoId}
          />
          <CampoTexto rotulo="Descrição interna (opcional)" maxLength={200} value={f.descricao} onChange={(e) => setF({ ...f, descricao: e.target.value })} />
          <Marcar rotulo="Cupom ativo" checked={f.ativo} onChange={(e) => setF({ ...f, ativo: e.target.checked })} />
          <CampoArea rotulo="Motivo (fica na auditoria)" rows={2} maxLength={500} value={f.motivo} onChange={(e) => setF({ ...f, motivo: e.target.value })} erro={erros.motivo} />
          {recon.campo}
          {salvar.isError && !Object.keys(erros).length ? <Alerta tom="erro">{textoDoErro(salvar.error)}</Alerta> : null}
        </form>
      )}
    </Modal>
  );
}

function Cupons() {
  const celular = useCelular();
  const consulta = useQuery({ queryKey: ['super', 'cupons'], queryFn: () => api('superCupons') });
  const [editando, setEditando] = useState<CupomItem | 'novo' | null>(null);
  const formas = (c: CupomItem) =>
    c.valePix && c.valeCartao
      ? c.valorCartao !== null
        ? `Pix · cartão com ${descontoCupom({ tipo: c.tipo, valor: c.valorCartao })}`
        : 'Pix e cartão'
      : c.valePix
        ? 'Só Pix'
        : `Só cartão${c.valorCartao !== null ? ` com ${descontoCupom({ tipo: c.tipo, valor: c.valorCartao })}` : ''}`;
  const usos = (c: CupomItem) => `${c.usos} pago(s) · ${c.reservados}${c.limiteUsos !== null ? ` de ${c.limiteUsos}` : ''} reservado(s)`;
  return (
    <Cartao>
      <div className={a.acoes}>
        <h2 className={a.secaoTitulo}>Cupons de desconto</h2>
        <Botao variante="primario" onClick={() => setEditando('novo')}>
          Novo cupom
        </Botao>
      </div>
      <p className={a.suave}>Um Pix gerado com o cupom e ainda não pago reserva um uso até vencer: o limite conta pagos e reservados.</p>
      <Consulta consulta={consulta}>
        {(d) =>
          !d.itens.length ? (
            <Vazio>Nenhum cupom ainda. O aluno digita o código na tela de pagamento.</Vazio>
          ) : celular ? (
            <Cartoes rotulo="Cupons">
              {d.itens.map((c) => (
                <CartaoLinha
                  key={c.id}
                  titulo={c.codigo}
                  sub={`${descontoCupom(c)} · ${formas(c)} · ${usos(c)} · ${c.validoAte ? `até ${dataHora(c.validoAte)}` : 'sem prazo'}${c.emails ? ` · ${c.emails.length} aluno(s)` : ''}`}
                  extra={
                    <div className={a.acoes}>
                      <Selo tom={situacao(c).tom}>{situacao(c).texto}</Selo>
                      <Botao onClick={() => setEditando(c)}>Editar</Botao>
                    </div>
                  }
                />
              ))}
            </Cartoes>
          ) : (
            <Tabela rotulo="Cupons">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Desconto</th>
                  <th>Para</th>
                  <th>Concurso</th>
                  <th>Validade</th>
                  <th className={a.direita}>Usos (pagos · reservados)</th>
                  <th className={a.direita}>Pix pendentes</th>
                  <th>Situação</th>
                  <th aria-label="Ações" />
                </tr>
              </thead>
              <tbody>
                {d.itens.map((c) => (
                  <tr key={c.id}>
                    <td className={a.mono}>{c.codigo}</td>
                    <td>
                      {descontoCupom(c)}
                      <br />
                      <span className={a.suave}>{formas(c)}</span>
                    </td>
                    <td>{c.emails ? `${c.emails.length} aluno(s)` : 'Todos'}{c.umPorAluno ? ' · 1x cada' : ''}</td>
                    <td>{c.concursoNome ?? 'Qualquer'}</td>
                    <td>
                      {c.validoDe ? `de ${dataHora(c.validoDe)} ` : ''}
                      {c.validoAte ? `até ${dataHora(c.validoAte)}` : c.validoDe ? '' : 'Sem prazo'}
                    </td>
                    <td className={a.direita} title={c.usadoPor.map((u) => `${u.nome} (${u.email})`).join('\n')}>
                      {usos(c)}
                    </td>
                    <td className={a.direita}>{c.pendentes}</td>
                    <td>
                      <Selo tom={situacao(c).tom}>{situacao(c).texto}</Selo>
                    </td>
                    <td>
                      <Botao onClick={() => setEditando(c)}>Editar</Botao>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tabela>
          )
        }
      </Consulta>
      {editando ? <EditorCupom cupom={editando === 'novo' ? null : editando} aoFechar={() => setEditando(null)} /> : null}
    </Cartao>
  );
}

export default function PrecosCupons() {
  const qc = useQueryClient();
  return (
    <Pagina
      titulo="Preços e cupons"
      trilha={[{ rotulo: 'Superadmin', para: caminho() }, { rotulo: 'Preços e cupons' }]}
      acoes={<BotaoAtualizar aoClicar={() => void qc.invalidateQueries({ queryKey: ['super'] })} />}
    >
      <Precos />
      <PrecosConcursos />
      <Cupons />
    </Pagina>
  );
}
