import { AddressPanel } from './AddressPanel';
import { CartPanel } from './CartPanel';
import { CheckoutSteps } from './CheckoutSteps';
import { ConfirmationPanel } from './ConfirmationPanel';
import { OrderSummary } from './OrderSummary';
import { PaymentPanel } from './PaymentPanel';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { CHECKOUT_STEPS } from '../../data/checkout';
import { formatCurrency } from '../../lib/money';
import { useCart } from '../../state/cart/useCart';
import { useCheckout } from '../../state/checkout/useCheckout';
import type { AccentName } from '../../types/dish';
import styles from './CheckoutModal.module.css';

const TITLE_ID = 'checkout-title';

/**
 * Single dialog for the whole flow. Every step reuses the same header, body and
 * footer geometry, so moving between them never resizes the card.
 */
export function CheckoutModal() {
  const { lines } = useCart();
  const {
    isOpen,
    step,
    order,
    totals,
    isEmpty,
    isPlacing,
    address,
    close,
    goTo,
    back,
    startNewOrder,
  } = useCheckout();

  const meta = CHECKOUT_STEPS.find((entry) => entry.id === step) ?? CHECKOUT_STEPS[0];
  const placedOrder = step === 'confirmation' ? order : null;
  // The dialog borrows the accent of whatever is in the basket.
  const accent: AccentName =
    (placedOrder?.lines[0] ?? lines[0])?.dish.accent ?? 'orange';

  function handleClose() {
    close();
    // A finished order should not still be on screen the next time it opens.
    if (placedOrder) startNewOrder();
  }

  const header = (
    <div className={styles.header}>
      <h2 id={TITLE_ID} className={styles.title}>
        {meta.title}
      </h2>
      {placedOrder ? null : <CheckoutSteps current={step} onJump={goTo} />}
    </div>
  );

  const footer = (
    <>
      {step === 'cart' ? (
        <>
          <p className={styles.total}>
            <span className={styles.totalLabel}>Total</span>
            {formatCurrency(totals.total)}
          </p>
          <Button disabled={isEmpty} onClick={() => goTo('address')}>
            Checkout
          </Button>
        </>
      ) : null}

      {step === 'address' ? (
        <>
          <Button variant="ghost" onClick={back}>
            Back
          </Button>
          {/* Narrow screens drop the summary aside, so the total moves here. */}
          <p className={`${styles.total} ${styles.compactOnly}`}>
            <span className={styles.totalLabel}>Total</span>
            {formatCurrency(totals.total)}
          </p>
          {/* Submits the panel's form through the `form` attribute. */}
          <Button type="submit" form="checkout-address-form">
            Continue to payment
          </Button>
        </>
      ) : null}

      {step === 'payment' ? (
        <>
          <Button variant="ghost" onClick={back} disabled={isPlacing}>
            Back
          </Button>
          <Button
            type="submit"
            form="checkout-payment-form"
            disabled={isPlacing || isEmpty}
          >
            {isPlacing ? 'Placing order…' : `Pay ${formatCurrency(totals.total)}`}
          </Button>
        </>
      ) : null}

      {placedOrder ? (
        <>
          {/* Stacked, the receipt already carries the total — no need twice. */}
          <p className={`${styles.total} ${styles.roomyOnly}`}>
            <span className={styles.totalLabel}>Paid</span>
            {formatCurrency(placedOrder.totals.total)}
          </p>
          <Button onClick={handleClose}>Back to the wheel</Button>
        </>
      ) : null}
    </>
  );

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      labelledBy={TITLE_ID}
      header={header}
      footer={footer}
      className={styles.dialog}
      data-accent={accent}
    >
      <div className={styles.body}>
        {placedOrder ? (
          <ConfirmationPanel order={placedOrder} />
        ) : (
          <div className={styles.split} data-step={step}>
            <div className={styles.panel}>
              {step === 'cart' ? (
                <CartPanel lines={lines} onBrowse={close} />
              ) : null}
              {step === 'address' ? <AddressPanel /> : null}
              {step === 'payment' ? <PaymentPanel /> : null}
            </div>

            <OrderSummary
              className={styles.summary}
              totals={totals}
              showDelivery={address.mode === 'delivery'}
            />
          </div>
        )}
      </div>
    </Modal>
  );
}
