import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <p className="kicker">Erro 404</p>
        <h1 className="mt-4 text-[clamp(2.4rem,8vw,4.5rem)] font-bold leading-none">Página não encontrada</h1>
        <p className="mx-auto mt-5 max-w-md text-bone/60">Essa página não existe. Volte ao início para ver os serviços.</p>
        <Link href="/" className="btn btn-primary mt-8">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
