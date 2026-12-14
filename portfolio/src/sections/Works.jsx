import PixelIcon from "../componenets/PixelIcons";
import projects from "../data/projects";
import { toolGroups } from "../data/skills";

export default function Works() {
  return (
    <>
      <span className="strip">PROJECTS</span>
      <p className="mute">
        Open a project to see the problem, the users and the call I made.
      </p>

      {projects.map((p) => (
        <details className="proj" key={p.id}>
          <summary>
            <span className="pi" style={{ "--c": p.color }}>
              <PixelIcon name={p.icon} size={36} />
            </span>
            <span>
              <span className="pt">{p.title}</span>
              <span className="po">{p.meta}</span>
            </span>
          </summary>
          <dl>
            <dt>Problem</dt>
            <dd>{p.problem}</dd>
            <dt>Who it’s for</dt>
            <dd>{p.who}</dd>
            <dt>The call</dt>
            <dd>{p.call}</dd>
            <dt>What I’d explore next</dt>
            <dd>{p.next}</dd>
            {p.link && (
              <dd>
                <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                  {p.link.label}
                </a>
              </dd>
            )}
          </dl>
        </details>
      ))}

      <span className="strip">TOOLS</span>
      {toolGroups.map((g) => (
        <div key={g.label}>
          <p className="grp">{g.label}</p>
          <div className="tools">
            {g.items.map(({ name, Icon, color }) => (
              <div className="tool" key={name}>
                <b>
                  <Icon color={color} size={28} aria-hidden="true" />
                </b>
                {name}
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
