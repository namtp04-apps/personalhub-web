import { FieldController, type FieldControl, type FormFieldPath, type FormValues } from '@repo/form';
import { Description, InputOTP, Label } from '@repo/ui';

interface Props<TFieldValues extends FormValues> {
  control: FieldControl<TFieldValues>;
  name: FormFieldPath<TFieldValues>;
  required?: boolean;
  label: string;
  description?: string;
  mode?: 'numeric' | 'text' | 'decimal' | 'tel' | 'search' | 'email' | 'url';
  disabled?: boolean;
}

export const RhfOtpField = <TFieldValues extends FormValues>(props: Props<TFieldValues>) => {
  const { control, label, name, required, description, mode = 'numeric', disabled } = props;

  return (
    <FieldController
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div className="grid">
          {label && (
            <div className="flex items-center gap-1 mb-3">
              <Label htmlFor={name} className="text-base">
                {label}
              </Label>
            </div>
          )}
          <InputOTP
            id={name}
            isDisabled={disabled}
            maxLength={8}
            value={field.value}
            onChange={field.onChange}
            autoFocus={fieldState.invalid}
            onBlur={field.onBlur}
            required={required}
            isInvalid={fieldState.invalid}
            inputMode={mode}
            pattern="[0-9]+$"
            className="min-w-full"
          >
            <InputOTP.Group>
              <InputOTP.Slot index={0} />
              <InputOTP.Slot index={1} />
              <InputOTP.Slot index={2} />
              <InputOTP.Slot index={3} />
            </InputOTP.Group>
            <InputOTP.Separator />
            <InputOTP.Group>
              <InputOTP.Slot index={4} />
              <InputOTP.Slot index={5} />
              <InputOTP.Slot index={6} />
              <InputOTP.Slot index={7} />
            </InputOTP.Group>
          </InputOTP>
          {description && <Description>{description}</Description>}
          {fieldState.error?.message && (
            <Description className="text-red-500 mt-1.5">{fieldState.error?.message}</Description>
          )}
        </div>
      )}
    />
  );
};
