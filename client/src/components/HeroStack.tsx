import { useApi } from "../hooks/useApi";
import { isPlaceholder } from "./ui";
import type { Project } from "../types";

// Up to 3 real screenshots, taking one from each project in turn
function pickShots(projects: Project[]): string[] {
  const lists = projects.map((p) => p.images.filter((i) => !isPlaceholder(i)));
  const shots: string[] = [];
  for (let round = 0; shots.length < 3 && round < 3; round++) {
    for (const list of lists) if (list[round] && shots.length < 3) shots.push(list[round]);
  }
  return shots;
}

export function HeroStack() {
  const state = useApi<Project[]>("/api/projects");
  if (state.status !== "ready") return null;
  const shots = pickShots(state.data);
  if (shots.length === 0) return null;
  return (
    <div className="hero-stack" aria-hidden="true">
      {shots.map((src) => <img key={src} src={src} alt="" className="hero-shot" decoding="async" />)}
    </div>
  );
}
