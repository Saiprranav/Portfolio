import { academic, certificates, education } from "@/lib/data";
import { Reveal, StretchHeading } from "./Motion";

export function Credentials() {
  const [lead, ...rest] = certificates;
  return (
    <section id="credentials" className="section">
      <StretchHeading>Credentials</StretchHeading>
      <div className="cred">
        <Reveal className="cred-lead">
          <svg className="seal" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 2 61 13 76 8 80 23 95 28 90 43 98 54 88 65 91 80 75 83 68 97 54 91 41 98 32 86 16 86 16 70 3 61 11 48 4 34 18 27 21 12 37 14Z" />
            <path className="tick" d="M33 51 45 63 68 38" />
          </svg>
          <h3>{lead.title}</h3>
          <p>
            {lead.issuer}. {lead.detail}.
          </p>
          <a className="btn" href={lead.url} target="_blank" rel="noreferrer">
            Verify on Credly
          </a>
        </Reveal>
        <div className="cred-rest">
          {rest.map((c, i) => (
            <Reveal key={c.url} delay={i * 0.07}>
              <a className="cred-row" href={c.url} target="_blank" rel="noreferrer">
                <h3>{c.title}</h3>
                <p>
                  {c.issuer}, {c.detail}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="edu">
        <Reveal className="edu-main">
          <h3 className="sub">Education</h3>
          <p className="edu-school">{education.school}</p>
          <p>{education.degree}</p>
          <p>
            {education.period}, CGPA <b>{education.cgpa}</b>
          </p>
        </Reveal>
        <div>
          <h3 className="sub">Academic projects</h3>
          <ul className="academic">
            {academic.map((a) => (
              <li key={a.title}>
                <h4>{a.title}</h4>
                <p>{a.text}</p>
                <p className="when">{a.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
