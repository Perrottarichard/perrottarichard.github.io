'use client';

import { useState } from 'react';
import { useClipboard } from '@mantine/hooks';
import { reveal, rowTime } from './reveal';
import styles from './page.module.css';

type ProfileValue = string | string[] | Record<string, string>;

function ProfileValueText({ value }: { value: ProfileValue }) {
  if (typeof value === 'string') {
    return <span className={styles.jsonValue}>{JSON.stringify(value)}</span>;
  }

  const array = Array.isArray(value);
  return (
    <>
      {array ? '[' : '{'}
      {Object.entries(value).map(([key, item], index) => (
        <span key={key}>
          {index > 0 && ', '}
          {!array && (
            <>
              <span className={styles.jsonKey}>{JSON.stringify(key)}</span>
              {': '}
            </>
          )}
          <span className={styles.jsonValue}>{JSON.stringify(item)}</span>
        </span>
      ))}
      {array ? ']' : '}'}
    </>
  );
}

export function Capabilities({ source, start }: { source: string; start: number }) {
  const [folded, setFolded] = useState<string[]>([]);
  const clipboard = useClipboard();
  const entries = Object.entries(JSON.parse(source) as Record<string, ProfileValue>);
  const groups = entries.filter(([, value]) => typeof value !== 'string').map(([key]) => key);
  const allFolded = folded.length === groups.length;

  return (
    <div className={styles.json}>
      <div className={styles.jsonTools}>
        <button type="button" onClick={() => setFolded(allFolded ? [] : groups)}>
          {allFolded ? 'Expand all' : 'Collapse all'}
        </button>
        <button
          type="button"
          aria-live="polite"
          onClick={() => {
            clipboard.reset();
            clipboard.copy(source);
          }}
        >
          {clipboard.copied ? 'Copied' : clipboard.error ? 'Copy failed · retry' : 'Copy JSON'}
        </button>
      </div>
      <pre>
        <code>
          {'{\n'}
          {entries.map(([key, value], index) => {
            const collapsed = folded.includes(key);
            const name = JSON.stringify(key);
            return (
              <span key={key} {...reveal(start + index * rowTime, rowTime)}>
                {'  '}
                {typeof value !== 'string' ? (
                  <button
                    type="button"
                    aria-expanded={!collapsed}
                    onClick={() =>
                      setFolded(
                        collapsed ? folded.filter((item) => item !== key) : [...folded, key]
                      )
                    }
                  >
                    {name}
                  </button>
                ) : (
                  <span className={styles.jsonKey}>{name}</span>
                )}
                {': '}
                {collapsed ? (
                  Array.isArray(value) ? (
                    `[… ${value.length} items]`
                  ) : (
                    '{…}'
                  )
                ) : (
                  <ProfileValueText value={value} />
                )}
                {index === entries.length - 1 ? '\n' : ',\n'}
              </span>
            );
          })}
          <span {...reveal(start + entries.length * rowTime, rowTime)}>{'}'}</span>
        </code>
      </pre>
    </div>
  );
}
