'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './page.module.css';

type Destination = { id: string; label: string };

export function CommandBar({ sections }: { sections: Destination[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState('about');
  const [query, setQuery] = useState('');
  const matches = sections.filter(({ id, label }) =>
    `${id} ${label}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  function open() {
    dialog.current?.showModal();
    search.current?.focus();
  }

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)!);
    function trackSection() {
      const edge = Math.max(bar.current!.offsetHeight + 20, 72);
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const destination = targets.find((el) => `#${el.id}` === window.location.hash);
      const active = atEnd
        ? destination && destination.getBoundingClientRect().top >= 0
          ? destination
          : targets.at(-1)
        : targets.findLast((el) => el.getBoundingClientRect().top <= edge);
      setCurrent(active?.id ?? 'about');
    }

    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open();
      }
    }

    trackSection();
    const resize = new ResizeObserver(trackSection);
    resize.observe(document.body);
    window.addEventListener('scroll', trackSection);
    window.addEventListener('hashchange', trackSection);
    window.addEventListener('keydown', shortcut);
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', trackSection);
      window.removeEventListener('hashchange', trackSection);
      window.removeEventListener('keydown', shortcut);
    };
  }, [sections]);

  return (
    <nav className={styles.commandBar} ref={bar} aria-label="Document navigation">
      <span>
        <a href="#about">README.md</a> / <strong>#{current}</strong>
      </span>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
      >
        Commands <span className={styles.shortcut}>⌘/Ctrl K</span>
      </button>
      <dialog
        ref={dialog}
        className={styles.palette}
        aria-label="Jump to section"
        onClose={() => setQuery('')}
        onKeyDown={(event) => {
          const items: HTMLElement[] = [
            search.current!,
            ...event.currentTarget.querySelectorAll('a'),
          ];
          const index = items.indexOf(event.target as HTMLElement);
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const step = event.key === 'ArrowDown' ? 1 : -1;
            items[(index + step + items.length) % items.length].focus();
          }
          if (event.key === 'Enter' && index === 0 && !event.nativeEvent.isComposing) {
            items[1]?.click();
          }
        }}
      >
        <div className={styles.prompt}>
          <span aria-hidden="true">$</span>
          <input
            ref={search}
            aria-label="Find a section"
            placeholder="Jump to section…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        {matches.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={() => dialog.current?.close()}>
            <strong>{id}</strong> {label}
          </a>
        ))}
        {!matches.length && <p>No matching section</p>}
      </dialog>
    </nav>
  );
}
