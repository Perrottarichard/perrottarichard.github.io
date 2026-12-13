'use client';

import { useState } from 'react';
import { Anchor } from '@mantine/core';
import styles from './page.module.css';

type FileBarProps = {
  files: readonly { name: string; content: string }[];
  readmeDetails: string;
};

export function FileBar({ files, readmeDetails }: FileBarProps) {
  const [openFile, setOpenFile] = useState<string | null>(null);

  return (
    <header className={styles.filebar}>
      <nav className={styles.fileTools} aria-label="File views">
        <strong>README.md</strong>
        <Anchor href="/README.txt">Raw</Anchor>
        {files.map(({ name }) => (
          <button
            key={name}
            type="button"
            aria-expanded={openFile === name}
            aria-controls={name}
            onClick={() => setOpenFile(openFile === name ? null : name)}
          >
            {name}
          </button>
        ))}
        <span className={styles.fileDetails}>{readmeDetails}</span>
      </nav>
      <div className={styles.fileStatus}>
        <Anchor href="/robots.txt">robots.txt</Anchor>
        <code>Allow: /</code>
        <span>Parsing status: 100% indexable</span>
      </div>
      {files.map(({ name, content }) => (
        <pre key={name} id={name} hidden={openFile !== name} className={styles.filePanel}>
          <code>{content}</code>
        </pre>
      ))}
    </header>
  );
}
