import { Link, useParams } from "react-router-dom";
import { Async } from "../components/Async";
import { Icon } from "../components/icons";
import { ScreenshotGallery } from "../components/ScreenshotGallery";
import { isPlaceholder, SectionHead, Tags, Txt } from "../components/ui";
import type { Project } from "../types";

function NextSteps({ slug }: { slug: string }) {
  return (
    <Async<Project[]> path="/api/projects">
      {(projects) => {
        const index = projects.findIndex((pr) => pr.slug === slug);
        if (index === -1) throw new Error(`NextSteps: "${slug}" is not in /api/projects`);
        const next = projects[(index + 1) % projects.length];
        return (
          <nav className="btn-row section" style={{ paddingBottom: 0 }} aria-label="Next steps">
            <Link to={`/projects/${next.slug}`} className="btn btn-primary">Next project: {next.title}<Icon name="arrow-right" size={18} /></Link>
            <Link to="/contact" className="btn btn-ghost"><Icon name="mail" size={18} />Get in touch</Link>
          </nav>
        );
      }}
    </Async>
  );
}

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  if (!slug) throw new Error("ProjectDetail rendered without a :slug route param");

  return (
    <Async<Project> path={`/api/projects/${encodeURIComponent(slug)}`}>
      {(p) => (
        <article className="container section" style={{ paddingTop: "var(--space-8)" }}>
          <Link to="/projects" className="back">← All projects</Link>
          <h1 className="display-md">{p.title}</h1>
          <dl className="glance">
            <div><dt className="label">Role</dt><dd>{p.role}</dd></div>
            <div><dt className="label">Team</dt><dd>{p.team}</dd></div>
            <div><dt className="label">Period</dt><dd>{p.period}</dd></div>
          </dl>

          <div className="btn-row" style={{ margin: "var(--space-5) 0 var(--space-6)" }}>
            <a className="btn btn-primary" href={p.repoUrl} target="_blank" rel="noreferrer"><Icon name="code" size={18} />Source code</a>
            {isPlaceholder(p.liveUrl) ? (
              <span className="btn btn-ghost ph"><Txt>{p.liveUrl}</Txt></span>
            ) : (
              <a className="btn btn-ghost" href={p.liveUrl} target="_blank" rel="noreferrer"><Icon name="play" size={18} />Live demo</a>
            )}
          </div>

          <ScreenshotGallery images={p.images} title={p.title} />

          <section className="section" style={{ paddingBottom: 0 }}>
            <SectionHead title="Overview" />
            <p style={{ maxWidth: 680 }}>{p.summary}</p>
          </section>

          <section className="section" style={{ paddingBottom: 0 }}>
            <SectionHead title="Tech stack" />
            <Tags items={p.stack} />
          </section>

          <section className="section" style={{ paddingBottom: 0 }}>
            <SectionHead title="What I did" />
            <ul className="bullets" style={{ maxWidth: 680 }}>
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </section>

          <section className="section" style={{ paddingBottom: 0 }}>
            <SectionHead title="Reflection" />
            <p style={{ maxWidth: 680 }}><Txt>{p.reflection}</Txt></p>
          </section>

          <NextSteps slug={p.slug} />
        </article>
      )}
    </Async>
  );
}
