/**
 * Campos de formulário da apostila, no padrão do app principal: rótulo visível, olho para mostrar a
 * senha, máscara de CPF e celular, força da senha e confirmação ao vivo.
 */
import { useId, useState, type InputHTMLAttributes } from 'react';
import { avaliarSenha, compararSenhas, formatarCelular, formatarCpf } from '@fuse/shared';

type Feedback = { tom: 'ok' | 'erro'; texto: string } | null;

export interface CampoProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  rotulo: string;
  valor: string;
  onValor: (v: string) => void;
  erro?: string | null;
  mascara?: 'cpf' | 'celular';
  senha?: boolean;
  feedback?: Feedback;
}

function Olho({ aberto }: { aberto: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {aberto ? null : <path d="M4 20 20 4" />}
    </svg>
  );
}

export function Campo({ rotulo, valor, onValor, erro, mascara, senha, feedback = null, id, ...resto }: CampoProps) {
  const gerado = useId();
  const idCampo = id ?? `campo-${gerado}`;
  const [visivel, setVisivel] = useState(false);
  const tom = erro ? null : (feedback?.tom ?? null);
  const descritor = erro ? `${idCampo}-erro` : tom ? `${idCampo}-fb` : undefined;
  const formatar = (v: string) => (mascara === 'cpf' ? formatarCpf(v) : mascara === 'celular' ? formatarCelular(v) : v);
  return (
    <div className="campo">
      <label htmlFor={idCampo}>{rotulo}</label>
      <div className={`caixa-campo${senha ? ' com-olho' : ''}`}>
        <input
          {...resto}
          id={idCampo}
          value={valor}
          onChange={(e) => onValor(formatar(e.target.value))}
          type={senha ? (visivel ? 'text' : 'password') : resto.type}
          inputMode={mascara ? 'numeric' : resto.inputMode}
          maxLength={mascara === 'cpf' ? 14 : mascara === 'celular' ? 20 : resto.maxLength}
          aria-invalid={erro || tom === 'erro' ? true : undefined}
          aria-describedby={descritor}
          className={tom === 'ok' ? 'campo-ok' : undefined}
        />
        {senha && (
          <button
            type="button"
            className="olho"
            onClick={() => setVisivel((v) => !v)}
            aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
            aria-pressed={visivel}
          >
            <Olho aberto={!visivel} />
          </button>
        )}
      </div>
      {tom && feedback && (
        <p id={`${idCampo}-fb`} className={tom === 'ok' ? 'feedback-ok' : 'erro'} aria-live="polite">
          {tom === 'ok' ? '✓ ' : ''}
          {feedback.texto}
        </p>
      )}
      {erro && (
        <p id={`${idCampo}-erro`} className="erro" role="alert">
          {erro}
        </p>
      )}
    </div>
  );
}

export function ForcaSenha({ senha, pessoal = [] }: { senha: string; pessoal?: readonly string[] }) {
  const a = avaliarSenha(senha, pessoal);
  const cheios = senha ? a.nivel + 1 : 0;
  return (
    <div className={`forca nivel-${a.nivel}`}>
      <div className="forca-barra" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < cheios ? 'cheio' : undefined} />
        ))}
      </div>
      <p className="forca-texto" aria-live="polite">
        {senha ? (
          <>
            <b>Força da senha: {a.rotulo}.</b> {a.dica}
          </>
        ) : (
          'Use pelo menos 8 caracteres. Misture letras, números e símbolos.'
        )}
      </p>
    </div>
  );
}

export function feedbackConfirmacao(senha: string, confirma: string): Feedback {
  const s = compararSenhas(senha, confirma);
  if (s === 'coincide') return { tom: 'ok', texto: 'As senhas coincidem.' };
  if (s === 'diferente') return { tom: 'erro', texto: 'As senhas ainda não coincidem.' };
  return null;
}

/** Senha nova + confirmação, com força e coincidência ao vivo (cadastro, redefinir e conta). */
export function CamposNovaSenha(p: {
  senha: string;
  confirma: string;
  onSenha: (v: string) => void;
  onConfirma: (v: string) => void;
  erroSenha?: string | null;
  erroConfirma?: string | null;
  rotuloSenha?: string;
  pessoal?: readonly string[];
}) {
  return (
    <>
      <Campo rotulo={p.rotuloSenha ?? 'Senha'} valor={p.senha} onValor={p.onSenha} erro={p.erroSenha} senha autoComplete="new-password" />
      <ForcaSenha senha={p.senha} pessoal={p.pessoal} />
      <Campo
        rotulo="Confirmar senha"
        valor={p.confirma}
        onValor={p.onConfirma}
        erro={p.erroConfirma}
        feedback={feedbackConfirmacao(p.senha, p.confirma)}
        senha
        autoComplete="new-password"
      />
    </>
  );
}
