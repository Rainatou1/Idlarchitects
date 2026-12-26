import Link from "next/link";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { cover, portfolio, type Listing, type Locale } from "./projects";
import { ProjectFilter } from "./ProjectFilter";
import { Photograph } from "./Photograph";

const labels = {
  residential: ["Logement", "Residential"],
  public: ["Équipement public", "Public buildings"],
  office: ["Bureaux", "Offices"],
  retail: ["Commerce", "Retail"],
  interior: ["Architecture intérieure", "Interiors"],
  urbanism: ["Urbanisme", "Urban planning"],
  other: ["Autre", "Other"],
};

function category(item: Listing, locale: Locale) {
  return item.category ? labels[item.category][locale === "fr" ? 0 : 1] : "";
}

export function ProjectLink({ item, locale }: { item: Listing; locale: Locale }) {
  return (
    <Link className="project-link" href={`/${locale}/projects/${encodeURIComponent(item.slug)}`}>
      <Photograph image={cover(item)} locale={locale} />
      <div className="project-caption">
        <h3>{item.title}</h3>
        <p>{[item.location, category(item, locale)].filter(Boolean).join(" · ")}</p>
      </div>
    </Link>
  );
}

export async function Portfolio({ locale }: { locale: Locale }) {
  const items = await portfolio(locale);
  const fr = locale === "fr";
  return <section className="index-page">
    <div className="index-title">
      <h1>{fr ? "Réalisations" : "Projects"}</h1>
      <p>{fr ? "Parcourir les projets de l’agence, des espaces intérieurs à l’échelle du territoire." :
        "Explore the studio’s work, from individual interiors to the scale of the landscape."}</p>
    </div>
    {items.length ? <ProjectFilter key={locale} fr={fr} entries={items.map(item => ({
      id: item.id, category: category(item, locale), content: <ProjectLink item={item} locale={locale} />,
    }))} /> : <div className="empty-index">
      <p>{fr ? "Aucun projet publié pour le moment." : "No projects have been published yet."}</p>
      <Link className="action" href={"/" + locale}>← {fr ? "Retour à l’accueil" : "Back home"}</Link>
    </div>}
  </section>;
}

export function ProjectDetail({ current, related, locale }: {
  current: Listing; related: Listing[]; locale: Locale;
}) {
  const fr = locale === "fr";
  const facts = [
    [fr ? "Lieu" : "Location", current.location],
    [fr ? "Année" : "Year", current.year],
    [fr ? "Catégorie" : "Category", category(current, locale)],
  ];
  return <article className="project-detail">
    <Link className="action" href={"/" + locale + "/projects"}>← {fr ? "Tous les projets" : "All projects"}</Link>
    <h1>{current.title}</h1>
    <Photograph image={cover(current)} locale={locale} lead />
    <div className="project-story">
      <dl>{facts.map(([key, value]) => value != null && value !== "" &&
        <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      {current.description && <RichText data={current.description} />}
    </div>
    <div className="photo-sequence">
      {current.gallery?.map((media, index) => {
        const image = cover({ coverImage: media });
        if (!image || !media || typeof media !== "object") return null;
        const portrait = (media.height ?? 0) > (media.width ?? 0);
        return <figure key={index} className={portrait ? "portrait" : "landscape"}>
          <Photograph image={image} locale={locale} ratio={media.width && media.height ?
            media.width / media.height : 1.5} />
        </figure>;
      })}
    </div>
    {related.length > 0 && <section className="related">
      <h2>{fr ? "Autres réalisations" : "Related projects"}</h2>
      <div className="project-grid">{related.map(item =>
        <ProjectLink key={item.id} item={item} locale={locale} />)}</div>
    </section>}
  </article>;
}
