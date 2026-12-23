'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './page.module.css';

export function Checklist({ items }: { items: readonly { mark: string; text: string }[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    });
    observer.observe(list.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <ul className={styles.checklist} ref={list} data-seen={seen}>
      {items.map(({ mark, text }, index) => (
        <li key={text}>
          <code>
            [<span style={{ animationDelay: `${(index + 1) * 320}ms` }}>{mark}</span>]
          </code>{' '}
          {text}
        </li>
      ))}
    </ul>
  );
}
