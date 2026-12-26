import { notFound } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { Header } from "../../Header";
import { Home } from "../../Home";
import { projectRoute } from "../../projects";
import { Portfolio, ProjectDetail } from "../../Portfolio";

export default async function Page({ params }: PageProps<"/[locale]/[[...path]]">) {
  await connection();
  const { locale, path = [] } = await params;
  if (locale !== "fr" && locale !== "en") notFound();
  const fr = locale === "fr";
  const other = fr ? "en" : "fr";
  const [section = "", slug] = path;
  if (!["", "projects", "about", "contact"].includes(section) ||
      path.length > 2 || (slug && section !== "projects")) notFound();

  const title = section === "about" ? (fr ? "Agence" : "Studio") : "Contact";
  let project;
  let alternate = "/" + other + (section ? "/" + section : "");
  if (slug) {
    project = await projectRoute(locale, other, slug);
    if (!project) notFound();
    if (project.translatedSlug) alternate += "/" + encodeURIComponent(project.translatedSlug);
  }

  return (
    <div className={section ? "preview" : "home"}>
      <a href="#main" className="skip">{fr ? "Aller au contenu" : "Skip to content"}</a>
      <Header key={locale + path.join("/")} locale={locale} alternate={alternate} section={section} />
      <main id="main">
        {project ? <ProjectDetail locale={locale} {...project} /> :
          section === "projects" ? <Portfolio locale={locale} /> :
          section ? <section className="pending">
          <h1>{title}</h1>
          <p>{fr ? "Page en préparation." : "Page coming soon."}</p>
          <Link className="action" href={"/" + locale}>← {fr ? "Retour à l’accueil" : "Back home"}</Link>
        </section> : <Home locale={locale} />}
      </main>
      <footer>
        <Link href={"/" + locale}>Ismael Dan Lele Architectes</Link>
        <Link className="action" href={"/" + locale + "/contact"}>Contact ↗</Link>
      </footer>
    </div>
  );
}
