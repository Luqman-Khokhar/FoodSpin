import { ChoiceCard } from '../ui/ChoiceCard';
import { Field } from '../ui/Field';
import { PAYMENT_METHODS, getPaymentMethod } from '../../data/checkout';
import { useCheckout } from '../../state/checkout/useCheckout';
import { formatCardNumber, formatExpiry, digitsOnly } from '../../lib/validation';
import type { PaymentMethodId } from '../../types/checkout';
import styles from './PaymentPanel.module.css';

export function PaymentPanel() {
  const { payment, paymentErrors, updatePayment, submitPayment } = useCheckout();
  const method = getPaymentMethod(payment.methodId);

  return (
    <form
      id="checkout-payment-form"
      className={styles.form}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        submitPayment();
      }}
    >
      <fieldset className={styles.group}>
        <legend className={styles.legend}>Payment method</legend>
        <div className={styles.methods}>
          {PAYMENT_METHODS.map((option) => (
            <ChoiceCard
              key={option.id}
              name="payment-method"
              value={option.id}
              checked={payment.methodId === option.id}
              title={option.label}
              hint={option.hint}
              onSelect={(value) =>
                updatePayment({ methodId: value as PaymentMethodId })
              }
            />
          ))}
        </div>
      </fieldset>

      {method.needsCardDetails ? (
        <div className={styles.fields}>
          <Field
            label="Name on card"
            span={2}
            value={payment.cardName}
            error={paymentErrors.cardName}
            autoComplete="cc-name"
            placeholder="ALEX MORENO"
            maxLength={60}
            onValueChange={(value) => updatePayment({ cardName: value })}
          />

          <Field
            label="Card number"
            span={2}
            value={payment.cardNumber}
            error={paymentErrors.cardNumber}
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="4242 4242 4242 4242"
            onValueChange={(value) =>
              updatePayment({ cardNumber: formatCardNumber(value) })
            }
          />

          <Field
            label="Expiry"
            value={payment.expiry}
            error={paymentErrors.expiry}
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/YY"
            onValueChange={(value) =>
              updatePayment({ expiry: formatExpiry(value) })
            }
          />

          <Field
            label="CVC"
            value={payment.cvc}
            error={paymentErrors.cvc}
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder="123"
            maxLength={4}
            onValueChange={(value) =>
              updatePayment({ cvc: digitsOnly(value).slice(0, 4) })
            }
          />
        </div>
      ) : (
        <p className={styles.note}>{method.hint}. Nothing else to fill in.</p>
      )}

      <p className={styles.demo}>
        Demo checkout — no payment is processed and no card details leave this
        page.
      </p>
    </form>
  );
}
