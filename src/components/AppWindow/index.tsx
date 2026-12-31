import type {ReactNode} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './styles.module.css';

/**
 * A picture of the desktop application, from static/img/app/<name>-<width>.webp.
 * README.md says how the pictures are taken.
 */
export default function AppWindow({
  name,
  alt,
  width,
  height,
  sizes,
  whole = false,
  eager = false,
}: {
  name: string;
  alt: string;
  /** The size of the larger file. The other one has half of it. */
  width: number;
  height: number;
  sizes: string;
  /** The whole window, with the three buttons that macOS puts in its corner. */
  whole?: boolean;
  eager?: boolean;
}): ReactNode {
  const large = useBaseUrl(`/img/app/${name}-${width}.webp`);
  const small = useBaseUrl(`/img/app/${name}-${width / 2}.webp`);

  return (
    <div className={clsx(styles.window, whole && styles.whole)}>
      <img
        src={large}
        srcSet={`${small} ${width / 2}w, ${large} ${width}w`}
        sizes={sizes}
        width={width / 2}
        height={height / 2}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      {whole && (
        <span className={styles.lights} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
    </div>
  );
}
