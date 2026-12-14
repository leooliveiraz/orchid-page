import { Link } from "react-router-dom";
import Page from "../components/Page";

export default function NotFound() {
  return (
    <Page
      title="Página não encontrada"
      section="404"
      subtitle="O caminho que você tentou acessar não existe."
    >
      <Link
        to="/"
        data-analytics="notfound_home"
        className="inline-flex h-11 items-center rounded-[6px] bg-accent px-5 text-sm font-medium !text-accent-ink !no-underline transition-colors hover:bg-accent-strong"
      >
        Voltar para o início
      </Link>
    </Page>
  );
}
