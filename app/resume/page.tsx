import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { academic, cases, certificates, education, experience, profile, skillGroups, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume | Saiprranav Segar",
  alternates: { canonical: "/resume" },
};

export default function Resume() {
  return (
    <main className="cv">
      <div className="cv-tools">
        <Link className="btn" href="/">
          Back to portfolio
        </Link>
        <PrintButton />
      </div>
      <header>
        <h1>{profile.name}</h1>
        <p>
          {profile.location} | <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <p>
          {profile.links.map((l, i) => (
            <span key={l.name}>
              {i > 0 && " | "}
              <a href={l.url}>{l.url.replace(/^https:\/\/(www\.)?|\/$/g, "")}</a>
            </span>
          ))}
        </p>
      </header>

      <h2>Summary</h2>
      <p>{profile.summary}</p>

      <h2>Experience</h2>
      {experience.map((job) =>
        job.roles.map((r) => (
          <section key={job.company + r.title}>
            <h3>
              {job.company}, {job.place} <span>{r.period}</span>
            </h3>
            <p>{r.title}</p>
            <ul>
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        )),
      )}

      <h2>Key projects at Zinnov</h2>
      {cases.map((c) => (
        <section key={c.id}>
          <h3>
            {c.title} <span>{c.period}</span>
          </h3>
          <ul>
            {c.approach.map((a) => (
              <li key={a}>{a}</li>
            ))}
            <li>
              Result: {c.headline} {c.headlineNote}.
            </li>
          </ul>
        </section>
      ))}

      <h2>Skills</h2>
      {skillGroups.map((g) => (
        <p key={g.id}>
          <b>{g.name}:</b>{" "}
          {skills
            .filter((s) => s.group === g.id)
            .map((s) => s.name)
            .join(", ")}
        </p>
      ))}

      <h2>Education</h2>
      <h3>
        {education.school} <span>{education.period}</span>
      </h3>
      <p>
        {education.degree}, CGPA {education.cgpa}
      </p>

      <h2>Certifications</h2>
      <ul>
        {certificates.map((c) => (
          <li key={c.url}>
            <a href={c.url}>{c.title}</a>, {c.issuer}. {c.detail}
          </li>
        ))}
      </ul>

      <h2>Academic projects</h2>
      <ul>
        {academic.map((a) => (
          <li key={a.title}>
            {a.title}: {a.text} ({a.period})
          </li>
        ))}
      </ul>
    </main>
  );
}
