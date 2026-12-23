/**
 * E-mails da segunda marca (D68, Apostila Certa). Layout próprio, na paleta da marca (D69), com o
 * logo e a raposa servidos por `<site>/email/` (apps/apostila/public/email). Remetente próprio
 * (APOSTILA_EMAIL_FROM): nada aqui pode citar o Fuse Aprova.
 */
import { diaSP, EMPRESA, escHtml as esc, formatarDataBR, formatarReais, horaMinutoSP, primeiroNome } from '@fuse/shared';
import type { Config } from '../config.js';
import type { MensagemEmail } from './email.js';

const COR = {
  marinho: '#10192D',
  laranja: '#FC7319',
  laranjaSuave: '#FFF1E6',
  azul: '#0AB2D0',
  azulSuave: '#E2F7FB',
  azulTexto: '#07788C',
  amarelo: '#FBCC1A',
  fundo: '#F4F7FB',
  superficie: '#F4F7FB',
  texto: '#10192D',
  apagado: '#4A5568',
  linha: '#DFE5EE',
} as const;
const FONTE = `'Segoe UI',Roboto,Arial,Helvetica,sans-serif`;

/** Atendimento da Fuse Agência, a empresa por trás da marca (pedido do dono, 15/12/2026). */
const CONTATO = { email: 'contato@fuseagencia.com.br', whatsapp: '5542999292274', whatsappTexto: '(42) 99929-2274' };

type Mascote = 'mascote' | 'mascote-estudando';

function layout(site: string, titulo: string, corpo: string, previa: string, mascote: Mascote = 'mascote'): string {
  const img = `${site}/email`;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(titulo)}</title>
<style>body{margin:0;padding:0;-webkit-text-size-adjust:100%}a{color:${COR.azulTexto}}@media (max-width:600px){.ac-pad{padding-left:22px!important;padding-right:22px!important}.ac-titulo{font-size:24px!important}}</style></head>
<body style="margin:0;padding:0;background:${COR.fundo};font-family:${FONTE};color:${COR.texto}">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all">${esc(previa)}&#8202;${'&#847;&#8203; '.repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COR.fundo}">
<tr><td align="center" style="padding:28px 12px 32px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%">
<tr><td align="center" style="padding:0 0 20px"><a href="${esc(site)}" style="text-decoration:none"><img src="${img}/logo.png" width="200" height="45" alt="Apostila Certa" style="display:block;border:0;outline:none;width:200px;height:auto"></a></td></tr>
<tr><td style="background:#ffffff;border:1px solid ${COR.linha};border-bottom:5px solid ${COR.linha};border-radius:24px;overflow:hidden">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td style="font-size:0;line-height:0;border-radius:24px 24px 0 0;overflow:hidden"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td height="6" width="25%" style="height:6px;background:${COR.marinho}"></td><td width="25%" style="background:${COR.laranja}"></td><td width="25%" style="background:${COR.azul}"></td><td width="25%" style="background:${COR.amarelo}"></td>
</tr></table></td></tr>
<tr><td align="center" style="background:${COR.azulSuave};padding:24px 24px 0"><img src="${img}/${mascote}.png" width="130" alt="" style="display:block;border:0;outline:none;width:130px;height:auto"></td></tr>
<tr><td class="ac-pad" style="padding:30px 36px 34px;font-family:${FONTE};font-size:16px;line-height:1.6;color:${COR.texto}">
<h1 class="ac-titulo" style="margin:0 0 18px;font-size:27px;line-height:1.2;font-weight:800;color:${COR.marinho};text-align:center">${esc(titulo)}</h1>
${corpo}
<p style="margin:28px 0 0;font-size:16px;line-height:1.5">Bons estudos!<br><b style="color:${COR.marinho}">Equipe Apostila Certa</b></p>
</td></tr></table>
</td></tr>
<tr><td align="center" style="padding:24px 20px 0;font-family:${FONTE};font-size:12px;line-height:1.6;color:${COR.apagado}">
<p style="margin:0 0 10px"><a href="${esc(site)}" style="color:${COR.azulTexto};font-weight:800;text-decoration:none">apostilacerta.com</a></p>
<p style="margin:0 0 10px">Dúvidas? <a href="mailto:${CONTATO.email}" style="color:${COR.azulTexto}">${CONTATO.email}</a> · WhatsApp <a href="https://wa.me/${CONTATO.whatsapp}" style="color:${COR.azulTexto}">${CONTATO.whatsappTexto}</a></p>
Apostila Certa é um produto da Fuse Agência, privado e independente. Não representa nenhuma entidade governamental, órgão público ou banca organizadora.<br>${esc(`${EMPRESA.razaoSocial} · CNPJ ${EMPRESA.cnpj}`)}</td></tr>
</table></td></tr></table></body></html>`;
}

function p(html: string): string {
  return `<p style="margin:0 0 14px">${html}</p>`;
}

/** Botão laranja com texto marinho e "sombra" 3D (contraste AA, como no site). */
function botao(url: string, texto: string): string {
  return `<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:28px auto">
<tr><td align="center" bgcolor="${COR.laranja}" style="background:${COR.laranja};border-radius:14px;border-bottom:5px solid ${COR.marinho}">
<a href="${esc(url)}" style="display:inline-block;padding:16px 34px;font-family:${FONTE};font-size:16px;font-weight:800;letter-spacing:0.6px;line-height:1.2;color:${COR.marinho};text-decoration:none">${esc(texto)}</a>
</td></tr></table>`;
}

function aviso(html: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 0">
<tr><td style="background:${COR.laranjaSuave};border-left:4px solid ${COR.laranja};border-radius:12px;padding:14px 18px;font-size:14px;line-height:1.55;color:${COR.texto}">${html}</td></tr></table>`;
}

function nota(html: string): string {
  return `<p style="margin:16px 0 0;font-size:14px;line-height:1.55;color:${COR.apagado}">${html}</p>`;
}

function recibo(linhas: readonly (readonly [string, string])[]): string {
  const tr = linhas
    .map(
      ([r, v], i) =>
        `<tr><td style="padding:10px 0;${i ? `border-top:1px solid ${COR.linha};` : ''}font-size:14px;color:${COR.apagado};vertical-align:top">${esc(r)}</td><td align="right" style="padding:10px 0 10px 12px;${i ? `border-top:1px solid ${COR.linha};` : ''}font-size:15px;font-weight:800;color:${COR.texto};text-align:right">${esc(v)}</td></tr>`,
    )
    .join('\n');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 0;background:${COR.superficie};border-radius:16px">
<tr><td style="padding:18px 22px 8px;font-size:13px;font-weight:800;letter-spacing:1.2px;color:${COR.azulTexto}">RECIBO</td></tr>
<tr><td style="padding:0 22px 10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-family:${FONTE}">
${tr}
</table></td></tr></table>`;
}

function msg(c: Config, para: string, assunto: string, html: string, texto: string): MensagemEmail {
  return { para, assunto, html, texto, remetente: c.apostila.remetente };
}

const ARREPENDIMENTO = 'Você tem 7 dias para desistir da compra com reembolso integral (CDC, art. 49).';

export function emailApostilaBoasVindas(c: Config, d: { nome: string; email: string }): MensagemEmail {
  const nome = primeiroNome(d.nome);
  const link = `${c.apostila.url}/pagamento`;
  const html = layout(
    c.apostila.url,
    `Boas-vindas, ${nome}!`,
    `${p('Sua conta na Apostila Certa foi criada. Falta só o pagamento para liberar todas as matérias: cada assunto traz uma aula curta e uma questão comentada.')}
${botao(link, 'LIBERAR MINHA APOSTILA')}
${nota('Pague no Pix ou no cartão em até 3x sem juros. A liberação é automática.')}
${nota('Se não foi você que criou esta conta, ignore este e-mail.')}`,
    'Sua conta foi criada. Falta só o pagamento para liberar a apostila.',
  );
  const texto = `Olá, ${nome}! Sua conta na Apostila Certa foi criada. Para liberar a apostila, pague no Pix ou no cartão em até 3x sem juros em: ${link}
Se não foi você, ignore este e-mail.`;
  return msg(c, d.email, 'Sua conta na Apostila Certa foi criada', html, texto);
}

export function emailApostilaRecuperacao(c: Config, d: { nome: string; email: string; token: string }): MensagemEmail {
  const nome = primeiroNome(d.nome);
  const link = `${c.apostila.url}/redefinir/${d.token}`;
  const html = layout(
    c.apostila.url,
    'Crie uma nova senha',
    `${p(`Olá, ${esc(nome)}! Recebemos um pedido para criar uma nova senha na sua conta da Apostila Certa. É só tocar no botão abaixo.`)}
${botao(link, 'CRIAR NOVA SENHA')}
${aviso('<b>O link vale por 1 hora.</b> Ao trocar a senha, as outras sessões abertas são encerradas.')}
${nota('Se não foi você, ignore este e-mail: sua senha continua a mesma.')}`,
    'Toque no botão para criar uma nova senha. O link vale por 1 hora.',
  );
  const texto = `Olá, ${nome}. Para criar uma nova senha na Apostila Certa, abra o link (vale por 1 hora): ${link}
Se não foi você, ignore este e-mail.`;
  return msg(c, d.email, 'Apostila Certa: crie uma nova senha', html, texto);
}

export function emailApostilaLiberada(
  c: Config,
  d: { nome: string; email: string; valorCentavos: number; pagoEm: Date; cobrancaId: string; parcelas?: number | null },
): MensagemEmail {
  const nome = primeiroNome(d.nome);
  const valor = formatarReais(d.valorCentavos);
  const meio = !d.parcelas ? 'Pix, pagamento único' : d.parcelas > 1 ? `cartão em ${d.parcelas}x sem juros` : 'cartão à vista';
  const data = `${formatarDataBR(diaSP(d.pagoEm))} às ${horaMinutoSP(d.pagoEm)}`;
  const link = `${c.apostila.url}/materias`;
  const html = layout(
    c.apostila.url,
    `Pronto, ${nome}! Sua apostila está liberada.`,
    `${p('Seu pagamento foi confirmado. Todas as matérias já estão abertas: entre com o seu e-mail e a sua senha e comece pela que quiser.')}
${botao(link, 'COMEÇAR A ESTUDAR')}
${recibo([
  ['Produto', 'Apostila Certa (acesso online)'],
  ['Valor', `${valor} · ${meio}`],
  ['Data', data],
  ['Cobrança', d.cobrancaId],
])}
${aviso('O acesso é pessoal. Não compartilhe a sua senha.')}
${nota(esc(ARREPENDIMENTO))}`,
    'Pagamento confirmado. Sua apostila já está liberada.',
    'mascote-estudando',
  );
  const texto = `Olá, ${nome}! Seu pagamento foi confirmado e a Apostila Certa está liberada.
Recibo: Apostila Certa (acesso online) · ${valor} · ${meio} · ${data} · cobrança ${d.cobrancaId}.
Comece em: ${link}
${ARREPENDIMENTO}`;
  return msg(c, d.email, 'Pagamento confirmado: sua Apostila Certa está liberada', html, texto);
}

export function emailApostilaReembolso(
  c: Config,
  d: { nome: string; email: string; valorCentavos: number; cobrancaId: string; produtoNome?: string; parcelas?: number | null },
): MensagemEmail {
  const nome = primeiroNome(d.nome);
  const valor = formatarReais(d.valorCentavos);
  const volta = d.parcelas ? 'o valor volta na fatura do seu cartão' : 'o valor volta pelo Pix para a conta de origem';
  const encerrado = d.produtoNome ? `Com o estorno, ${d.produtoNome} saiu da sua conta.` : 'Com o estorno, o acesso à apostila foi encerrado.';
  const html = layout(
    c.apostila.url,
    'Reembolso confirmado',
    `${p(`Olá, ${esc(nome)}. O reembolso de <b>${esc(valor)}</b> foi confirmado e ${volta}.`)}
${recibo([
  ['Valor devolvido', valor],
  ['Cobrança', d.cobrancaId],
])}
${nota(`${esc(encerrado)} Obrigado por ter experimentado!`)}`,
    `O reembolso de ${valor} foi confirmado.`,
  );
  const texto = `Olá, ${nome}. O reembolso de ${valor} (cobrança ${d.cobrancaId}) foi confirmado. ${encerrado}`;
  return msg(c, d.email, 'Apostila Certa: reembolso confirmado', html, texto);
}

/** D72: compra de um extra (pacote de simulados, intensivão ou combo) dentro da apostila. */
export function emailApostilaExtraLiberado(
  c: Config,
  d: { nome: string; email: string; produtoNome: string; valorCentavos: number; pagoEm: Date; cobrancaId: string },
): MensagemEmail {
  const nome = primeiroNome(d.nome);
  const valor = formatarReais(d.valorCentavos);
  const data = `${formatarDataBR(diaSP(d.pagoEm))} às ${horaMinutoSP(d.pagoEm)}`;
  const link = `${c.apostila.url}/simulados`;
  const html = layout(
    c.apostila.url,
    `Pronto, ${nome}! Sua compra está liberada.`,
    `${p(`Seu Pix foi confirmado e <b>${esc(d.produtoNome)}</b> já está na sua conta.`)}
${botao(link, 'FAZER UM SIMULADO')}
${recibo([
  ['Produto', d.produtoNome],
  ['Valor', `${valor} · Pix, pagamento único`],
  ['Data', data],
  ['Cobrança', d.cobrancaId],
])}
${nota(esc(ARREPENDIMENTO))}`,
    `Pagamento confirmado: ${d.produtoNome}.`,
    'mascote-estudando',
  );
  const texto = `Olá, ${nome}! Seu Pix foi confirmado e ${d.produtoNome} já está na sua conta.
Recibo: ${d.produtoNome} · ${valor} · ${data} · cobrança ${d.cobrancaId}.
Acesse: ${link}
${ARREPENDIMENTO}`;
  return msg(c, d.email, `Pagamento confirmado: ${d.produtoNome}`, html, texto);
}
