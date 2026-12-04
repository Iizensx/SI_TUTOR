import styles from "./legal.module.css";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
};

export function LegalPage({
  title,
  updated,
  introduction,
  sections,
}: {
  title: string;
  updated: string;
  introduction: string;
  sections: LegalSection[];
}) {
  return (
    <main className={styles.page} id="main-content" tabIndex={-1}>
      <article className={styles.article}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>SI TUTOR · LEGAL</p>
          <h1>{title}</h1>
          <p className={styles.updated}>Last updated: {updated}</p>
          <p className={styles.introduction}>{introduction}</p>
        </header>

        <div className={styles.sections}>
          {sections.map((section, index) => (
            <section className={styles.section} key={section.title}>
              <h2><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
              {section.links?.map(({ label, href }) => (
                <a className={styles.sectionLink} key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              ))}
            </section>
          ))}
        </div>

        <aside className={styles.contact}>
          <h2>Questions or requests?</h2>
          <p>Contact SI Tutor and include the page or account you are asking about.</p>
          <div>
            <a href="mailto:info@situtor.com.au">info@situtor.com.au</a>
            <a href="tel:+61433798689">0433 798 689</a>
          </div>
        </aside>
      </article>
    </main>
  );
}
