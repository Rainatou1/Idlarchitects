"use client";

import { useState, type ReactNode } from "react";

type Entry = { id: number; category: string; content: ReactNode };

export function ProjectFilter({ entries, fr }: { entries: Entry[]; fr: boolean }) {
  const [selected, select] = useState("");
  const filters = ["", ...new Set(entries.map(item => item.category).filter(Boolean))];
  const visible = entries.filter(item => !selected || item.category === selected);
  return <>
    <div className="filters" role="group" aria-label={fr ? "Filtrer par catégorie" : "Filter by category"}>
      {filters.map(filter => (
        <button key={filter} type="button" aria-pressed={selected === filter}
          onClick={() => select(filter)}>{filter || (fr ? "Tous" : "All")}</button>
      ))}
      <span role="status">{visible.length} {fr ? "projet" : "project"}{visible.length > 1 && "s"}</span>
    </div>
    <div className="project-grid">
      {visible.map(item => <div key={item.id}>{item.content}</div>)}
    </div>
  </>;
}
