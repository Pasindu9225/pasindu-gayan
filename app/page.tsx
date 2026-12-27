import Boot from "@/components/site/Boot";
import Clock from "@/components/site/Clock";
import ContactForm from "@/components/site/ContactForm";
import CopyEmail from "@/components/site/CopyEmail";
import Portrait from "@/components/site/Portrait";
import Typed, { TypedHeading } from "@/components/site/Typed";
import Work from "@/components/site/Work";
import { background, experience, profile, skills } from "@/content/profile";
import { loadSite, siteUrl } from "@/lib/site";

export const revalidate = 300;

export default async function Home() {
  const { projects, certificates, resume } = await loadSite();
  const count = (issuer: string) => certificates.filter((c) => c.issuer === issuer).length;
  const issuers = [...new Set(certificates.map((c) => c.issuer))].sort((a, b) => count(b) - count(a));
  const person = {
    "@context": "https://schema.org", "@type": "Person",
    name: profile.name, url: siteUrl, jobTitle: "Full-stack developer",
    address: { "@type": "PostalAddress", addressCountry: "LK" },
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Boot name={profile.name} projects={projects.length} />
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <Clock />
        <nav aria-label="Main">
          <a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main" className="page">
        <section className="hero">
          <div>
            <h1>{profile.name}</h1>
            <Typed lines={profile.typed} />
            <p>{profile.intro}</p>
            <p className="actions">
              <a className="btn" href={resume} download>Download resume</a>
              <a className="btn quiet" href="#contact">Contact me</a>
            </p>
          </div>
          <Portrait />
        </section>

        <section aria-labelledby="work">
          <TypedHeading id="work">Work</TypedHeading>
          <Work projects={projects} />
        </section>

        <section aria-labelledby="experience">
          <TypedHeading id="experience">Experience</TypedHeading>
          <div className="jobs">
            {experience.map((job) => (
              <article key={job.role}>
                <p className="when">{job.when}</p>
                <div>
                  <h3>{job.role}</h3>
                  <p className="where">{job.where}</p>
                  <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
          <h3>Education and leadership</h3>
          <dl className="background">
            {background.map((b) => (
              <div key={b.what}><dt>{b.what}</dt><dd>{b.where}</dd><dd>{b.when}</dd></div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="skills">
          <TypedHeading id="skills">Skills</TypedHeading>
          <div className="keyboard">
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul>{s.keys.map((k) => <li key={k}>{k}</li>)}</ul>
              </div>
            ))}
          </div>
          {issuers.length > 0 && <>
            <h3>Certificates</h3>
            <div className="certificates">
              {issuers.map((issuer) => (
                <div key={issuer}>
                  <h4>{issuer}</h4>
                  <ul>
                    {certificates.filter((c) => c.issuer === issuer).map((c) => {
                      const title = c.title.split(" — ")[0];
                      return <li key={c.title}>{c.link ? <a href={c.link} target="_blank" rel="noreferrer">{title}</a> : title}</li>;
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </>}
        </section>

        <section aria-labelledby="contact" className="contact">
          <div>
            <TypedHeading id="contact">Contact</TypedHeading>
            <p>Tell me what you are building or hiring for.</p>
            <ul>
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="page">
        <div className="keys">
          <a className="key" href={resume} download>Download resume</a>
          <CopyEmail email={profile.email} />
          <a className="key" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="key" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="key space" href="#top">Back to top</a>
        </div>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>IBM VGA font by <a href="https://int10h.org/oldschool-pc-fonts/">VileR</a>, CC BY-SA 4.0.</p>
      </footer>
    </>
  );
}
