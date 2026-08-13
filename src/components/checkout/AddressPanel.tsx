import { ChoiceCard } from '../ui/ChoiceCard';
import { Field } from '../ui/Field';
import { DELIVERY_SLOTS } from '../../data/checkout';
import { useCheckout } from '../../state/checkout/useCheckout';
import type { FulfilmentMode } from '../../types/checkout';
import styles from './AddressPanel.module.css';

const MODES: { id: FulfilmentMode; title: string; hint: string }[] = [
  { id: 'delivery', title: 'Deliver to me', hint: 'Courier to your door' },
  { id: 'pickup', title: 'I will collect', hint: 'Ready at the counter' },
];

export function AddressPanel() {
  const { address, addressErrors, updateAddress, submitAddress } = useCheckout();
  const isDelivery = address.mode === 'delivery';

  return (
    <form
      id="checkout-address-form"
      className={styles.form}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        submitAddress();
      }}
    >
      <fieldset className={styles.group}>
        <legend className={styles.legend}>Getting it to you</legend>
        <div className={styles.modes}>
          {MODES.map((mode) => (
            <ChoiceCard
              key={mode.id}
              name="fulfilment-mode"
              value={mode.id}
              checked={address.mode === mode.id}
              title={mode.title}
              hint={mode.hint}
              onSelect={(value) =>
                updateAddress({ mode: value as FulfilmentMode })
              }
            />
          ))}
        </div>
      </fieldset>

      <div className={styles.fields}>
        <Field
          label="Full name"
          value={address.fullName}
          error={addressErrors.fullName}
          autoComplete="name"
          placeholder="Alex Moreno"
          maxLength={60}
          onValueChange={(value) => updateAddress({ fullName: value })}
        />

        <Field
          label="Phone"
          type="tel"
          inputMode="tel"
          value={address.phone}
          error={addressErrors.phone}
          autoComplete="tel"
          placeholder="+1 555 018 2245"
          maxLength={20}
          onValueChange={(value) => updateAddress({ phone: value })}
        />

        {isDelivery ? (
          <>
            <Field
              label="Street and number"
              value={address.street}
              error={addressErrors.street}
              autoComplete="address-line1"
              placeholder="18 Rockwell Lane"
              maxLength={80}
              onValueChange={(value) => updateAddress({ street: value })}
            />

            <Field
              label="Apartment"
              value={address.apartment}
              autoComplete="address-line2"
              placeholder="Optional"
              maxLength={40}
              onValueChange={(value) => updateAddress({ apartment: value })}
            />

            <Field
              label="City"
              value={address.city}
              error={addressErrors.city}
              autoComplete="address-level2"
              placeholder="Portland"
              maxLength={40}
              onValueChange={(value) => updateAddress({ city: value })}
            />

            <Field
              label="Postcode"
              value={address.postcode}
              error={addressErrors.postcode}
              autoComplete="postal-code"
              placeholder="97205"
              maxLength={10}
              onValueChange={(value) => updateAddress({ postcode: value })}
            />
          </>
        ) : null}

        <Field
          label={isDelivery ? 'Note for the courier' : 'Note for the kitchen'}
          span={2}
          value={address.note}
          placeholder={
            isDelivery ? 'Ring the bell twice' : 'Collecting around 7 pm'
          }
          maxLength={80}
          onValueChange={(value) => updateAddress({ note: value })}
        />
      </div>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>
          {isDelivery ? 'When should it arrive?' : 'When are you collecting?'}
        </legend>
        <div className={styles.slots}>
          {DELIVERY_SLOTS.map((slot) => (
            <ChoiceCard
              key={slot.id}
              name="delivery-slot"
              value={slot.id}
              checked={address.slotId === slot.id}
              title={slot.label}
              onSelect={(value) => updateAddress({ slotId: value })}
            />
          ))}
        </div>
      </fieldset>
    </form>
  );
}
