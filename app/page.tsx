import { Anchor, Paper, Title } from '@mantine/core';
import { FileBar } from './FileBar';
import {
  agentFiles,
  capabilities,
  closingComment,
  crawlerChecklist,
  intake,
  portfolioReadme,
  portfolioSections,
  profile,
  screeningLog,
} from './portfolio';
import styles from './page.module.css';

const readmeLineCount = portfolioReadme.trimEnd().split('\n').length;
const readmeSize = (new TextEncoder().encode(portfolioReadme).byteLength / 1024).toFixed(1);
const jsonTokens = capabilities.split(/("(?:[^"\\]|\\.)*")/);

export default function HomePage() {
  return (
    <main className={styles.page} id="about">
      <Paper component="article" className={styles.document} radius="sm" aria-labelledby="name">
        <FileBar
          files={agentFiles}
          readmeDetails={`${readmeLineCount} lines · ${readmeSize} KiB`}
        />

        <div className={styles.content}>
          <ul className={styles.screeningLog} aria-label="Automated screening log">
            {screeningLog.map(({ status, message }) => (
              <li key={message}>
                <span data-status={status}>[{status}]</span> {message}
              </li>
            ))}
          </ul>

          <header className={styles.intro}>
            <Title order={1} id="name" className={styles.name}>
              {profile.name}
            </Title>
            <p>
              <strong>{profile.headline}</strong>
            </p>
            <p>{profile.description}</p>
            <nav className={styles.profileLinks} aria-label="Profile links">
              {profile.links.map(({ href, label }) => (
                <Anchor key={label} href={href}>
                  {label}
                </Anchor>
              ))}
            </nav>
            <nav className={styles.sectionLinks} aria-label="On this page">
              {portfolioSections.map(({ id, label }) => (
                <Anchor key={id} href={`#${id}`}>
                  {label}
                </Anchor>
              ))}
            </nav>
          </header>

          <details className={styles.intake}>
            <summary>{intake.label}</summary>
            <code>{intake.command}</code>
            <p>{intake.question}</p>
            <ul className={styles.details}>
              {Object.entries(intake.answers).map(([id, answer]) => (
                <li key={id}>
                  <Anchor href={`#${id}`}>{answer}</Anchor>
                </li>
              ))}
            </ul>
          </details>

          <section className={styles.section} id="skills" aria-labelledby="capabilities">
            <Title order={2} id="capabilities" className={styles.sectionTitle}>
              Structured capabilities
            </Title>
            <pre className={styles.json}>
              <code>
                {jsonTokens.map((token, index) =>
                  index % 2 === 0 ? (
                    token
                  ) : (
                    <span
                      className={
                        jsonTokens[index + 1].startsWith(':') ? styles.jsonKey : styles.jsonValue
                      }
                      key={index}
                    >
                      {token}
                    </span>
                  )
                )}
              </code>
            </pre>
          </section>

          {portfolioSections.map(({ id, label, entries }) => (
            <section key={id} id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
              <Title order={2} id={`${id}-heading`} className={styles.sectionTitle}>
                {label}
              </Title>
              <div className={styles.entries}>
                {entries.map(({ title, context, description, details, link }) => (
                  <article key={title} className={styles.entry}>
                    <Title order={3} className={styles.entryTitle}>
                      {title}
                    </Title>
                    {context && <p className={styles.context}>{context}</p>}
                    <p>{description}</p>
                    {details && (
                      <ul className={styles.details}>
                        {details.map((detail) =>
                          typeof detail === 'string' ? (
                            <li key={detail}>{detail}</li>
                          ) : (
                            <li key={detail.id} id={detail.id} tabIndex={-1}>
                              {detail.text}
                            </li>
                          )
                        )}
                      </ul>
                    )}
                    {link && <Anchor href={link.href}>{link.label}</Anchor>}
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className={styles.section} aria-labelledby="crawler-checklist">
            <Title order={2} id="crawler-checklist" className={styles.sectionTitle}>
              Crawler checklist
            </Title>
            <ul className={styles.checklist}>
              {crawlerChecklist.map(({ mark, text }) => (
                <li key={text}>
                  <code>[{mark}]</code> {text}
                </li>
              ))}
            </ul>
          </section>

          <p className={styles.comment}>{closingComment}</p>
        </div>
      </Paper>
    </main>
  );
}
