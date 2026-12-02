import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import { CabecalhoPagina } from "@/components/comum/cabecalho-pagina";
import { EsqueletoBloco } from "@/components/comum/esqueleto";
import { BotoesSuporte } from "@/modulos/suporte/componentes/botoes-suporte";
import { exigirContexto } from "@/server/contexto";

export const metadata: Metadata = { title: "Importar planilha" };

// Cada planilha tem colunas, abas e apelidos próprios: em vez de uma tela de "mapear colunas", quem importa
// é o suporte, que confere tudo e ajusta ao residencial. A tela só explica e abre a conversa.
export default function PaginaImportar() {
  return (
    <>
      <CabecalhoPagina
        titulo="Importar planilha"
        descricao="Cada planilha é de um jeito. O suporte traz a sua para dentro do sistema."
      />
      <Suspense fallback={<EsqueletoBloco className="h-[28rem]" />}>
        <Conteudo />
      </Suspense>
    </>
  );
}

const PASSOS = [
  {
    titulo: "Você manda a planilha",
    texto: "Do jeito que ela está: Excel, Google Planilhas ou CSV. Pode ser mais de uma.",
  },
  {
    titulo: "O suporte importa",
    texto: "Confere as colunas e coloca imóveis, inquilinos, contratos e pagamentos no lugar certo.",
  },
  {
    titulo: "Você confere",
    texto: "Avisamos quando terminar. Se algo não bater, é só falar que a gente corrige.",
  },
];

async function Conteudo() {
  const { usuario } = await exigirContexto();
  const mensagem = `Olá! Quero importar a minha planilha para o Isis-Assist. Meu nome é ${usuario.nome} e a minha conta é ${usuario.email}.`;

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-labelledby="titulo-importar" className="@container rounded-3xl border bg-card p-6 sm:p-8">
        <h2 id="titulo-importar" className="font-heading text-2xl text-balance">
          Mande a sua planilha e o suporte importa para você
        </h2>
        <ol className="mt-6 grid gap-5 @2xl:grid-cols-3">
          {PASSOS.map((passo, i) => (
            <li key={passo.titulo} className="flex gap-3 @2xl:flex-col">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-primary"
              >
                {i + 1}
              </span>
              <div>
                <p className="font-medium">{passo.titulo}</p>
                <p className="mt-1 text-sm text-muted-foreground text-pretty">{passo.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <BotoesSuporte className="mt-8" mensagem={mensagem} assunto="Importar planilha para o Isis-Assist" />
        <p className="mt-5 text-sm text-muted-foreground text-pretty">
          Quer ir começando?{" "}
          <Link href="/apartamentos" className="font-medium text-primary underline-offset-4 hover:underline">
            Dá para cadastrar à mão
          </Link>
          ; é só contar ao suporte o que já está no sistema.
        </p>
      </section>

      <aside className="grid gap-4 sm:grid-cols-2 xl:flex xl:flex-col">
        <div className="rounded-3xl border bg-card p-6">
          <Sparkles className="mb-3 size-6 text-primary" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="font-heading text-lg">Do seu jeito</h2>
          <p className="mt-1.5 text-sm text-muted-foreground text-pretty">
            Precisa de um relatório diferente, de uma informação a mais no cadastro ou de outro jeito de organizar? Fale com o
            suporte, que a gente vê com você.
          </p>
        </div>
        <div className="rounded-3xl border p-6">
          <ShieldCheck className="mb-3 size-6 text-primary" strokeWidth={1.6} aria-hidden="true" />
          <h2 className="font-heading text-lg">Seus dados</h2>
          <p className="mt-1.5 text-sm text-muted-foreground text-pretty">
            A planilha serve só para a importação. Quando ela termina, a cópia que você mandou é apagada.
          </p>
        </div>
      </aside>
    </div>
  );
}
