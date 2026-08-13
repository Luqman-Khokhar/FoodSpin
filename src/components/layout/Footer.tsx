import { Container } from './Container';
import { SITE } from '../../data/site';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <a
          className={styles.videoLink}
          href={SITE.videoUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          <span className={styles.label}>{SITE.videoLabel}</span>
          <span className="visually-hidden">(opens in a new tab)</span>
        </a>
      </Container>
    </footer>
  );
}
