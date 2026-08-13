import { useCallback, useMemo, useState } from 'react';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Hero } from './sections/Hero';
import { DEFAULT_MEAL, getDishesByMeal } from './data/dishes';
import { useCart } from './state/cart/useCart';
import { useCheckout } from './state/checkout/useCheckout';
import type { Dish, MealCategory } from './types/dish';
import styles from './App.module.css';

export default function App() {
  const [meal, setMeal] = useState<MealCategory>(DEFAULT_MEAL);
  const cart = useCart();
  const checkout = useCheckout();

  const dishes = useMemo(() => getDishesByMeal(meal), [meal]);

  const handleOrder = useCallback(
    (dish: Dish) => {
      cart.add(dish);
      checkout.open('cart');
    },
    [cart, checkout],
  );

  const handleOpenCart = useCallback(() => checkout.open('cart'), [checkout]);

  return (
    <div className={styles.app}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        activeMeal={meal}
        onMealChange={setMeal}
        cartCount={cart.itemCount}
        onOpenCart={handleOpenCart}
      />

      <main id="main" className={styles.main}>
        {/* Remounting on menu change resets the orbit to the first dish. */}
        <Hero key={meal} dishes={dishes} onOrder={handleOrder} />
      </main>

      <Footer />

      <CheckoutModal />
    </div>
  );
}
