import { Button } from '../ui/Button';
import { CartIndicator } from '../ui/CartIndicator';
import { LogoMark } from '../ui/icons/LogoMark';
import { Container } from './Container';
import { MEAL_TABS } from '../../data/dishes';
import { SITE } from '../../data/site';
import type { MealCategory } from '../../types/dish';
import styles from './Header.module.css';

export interface HeaderProps {
  activeMeal: MealCategory;
  onMealChange: (meal: MealCategory) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({
  activeMeal,
  onMealChange,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <a className={styles.brand} href="/">
          <LogoMark />
          {SITE.name}
        </a>

        <nav className={styles.nav} aria-label="Menu">
          <ul className={styles.navList}>
            {MEAL_TABS.map((tab) => (
              <li key={tab.id}>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-pressed={tab.id === activeMeal}
                  onClick={() => onMealChange(tab.id)}
                >
                  {tab.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        <CartIndicator
          className={styles.cart}
          count={cartCount}
          onClick={onOpenCart}
        />
      </Container>
    </header>
  );
}
