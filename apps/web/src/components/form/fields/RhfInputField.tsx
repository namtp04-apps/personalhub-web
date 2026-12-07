import { Description, Input, Label } from '@repo/ui';
import { FieldController, type FieldControl, type FormFieldPath, type FormValues } from '@repo/form';

interface Props<TFieldValues extends FormValues> {
  control: FieldControl<TFieldValues>;
  name: FormFieldPath<TFieldValues>;
  type?: 'tel' | 'password' | 'email' | 'url' | 'text' | 'search';
  required?: boolean;
  label: string;
  description?: string;
  placeholder?: string;
  autoComplete?: string;
}

export const RhfInputField = <TFieldValues extends FormValues>(props: Props<TFieldValues>) => {
  const {
    name,
    required = false,
    type = 'text',
    label = 'Input',
    description,
    placeholder,
    control,
    autoComplete,
  } = props;

  return (
    <FieldController
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div className="grid w-full">
          {label && (
            <div className="flex items-center gap-1 mb-1">
              <Label>{label}</Label>
              {required && <span className="text-red-600">*</span>}
            </div>
          )}
          <Input
            type={type}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            autoComplete={autoComplete}
            autoFocus={fieldState.invalid}
            placeholder={placeholder}
            required={required}
            className={'min-w-full'}
          />
          {description && <Description>{description}</Description>}
          {fieldState.error?.message && (
            <Description className="text-red-500 mt-1.5">{fieldState.error?.message}</Description>
          )}
        </div>
      )}
    />
  );
};
