import { Hero } from "./Hero";
import { ProjectLink } from "./Portfolio";
import Link from "next/link";
import { selection, type Locale } from "./projects";

export async function Home({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const { items, slides } = await selection(locale);
  const portfolio = "/" + locale + "/projects";

  return <>
    <Hero key={locale} slides={slides} locale={locale} />
    <section id="studio" className="split">
      <h2>{fr ? "L’agence" : "The studio"}</h2>
      <div>
        <p>{fr ? "Chez Ismael Dan Lele Architectes, le projet commence par un lieu et les personnes qui l’habiteront." :
          "At Ismael Dan Lele Architectes, each project begins with a place and the people who will inhabit it."}</p>
        <Link className="action" href={"/" + locale + "/about"}>{fr ? "Découvrir l’agence" : "Meet the studio"} ↗</Link>
      </div>
    </section>
    <section className="work">
      <h2>{fr ? "Projets choisis" : "Selected projects"}</h2>
      <div className="grid gap-12 md:grid-cols-2">
        {items.length === 0 && <p>{fr ? "La sélection de projets sera publiée prochainement." :
          "Our selection of projects will be published soon."}</p>}
        {items.map(item => <ProjectLink key={item.id} item={item} locale={locale} />)}
      </div>
    </section>
    <section className="split approach">
      <h2>{fr ? "Notre approche" : "Our approach"}</h2>
      <p>{fr ? "D’où vient la lumière ? Que voit-on depuis le seuil ? Ces questions guident le dessin des ouvertures, le choix des matières et la façon de relier les espaces." :
        "Where does daylight enter? What can you see from the threshold? These questions guide the placement of openings, the choice of materials and the connections between spaces."}</p>
    </section>
    <Link className="portfolio" href={portfolio}>{fr ? "Tous les projets" : "All projects"} <span>↗</span></Link>
  </>;
}
