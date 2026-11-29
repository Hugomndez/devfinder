import Link from 'next/link';

import ThemeToggle from './theme-toggle.component';

import styles from './Header.module.css';

const Header = () => (
  <header className={styles.header}>
    <Link href="/">
      <h1 aria-label="devFinder Home">devFinder</h1>
    </Link>
    <ThemeToggle />
  </header>
);

export default Header;
