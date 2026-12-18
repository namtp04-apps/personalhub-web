import { AppIcon, Description, InputGroup, Label, type IconName } from '@repo/ui';
import { FieldController, type FieldControl, type FormFieldPath, type FormValues } from '@repo/form';

type PrefixProps =
  | {
      type: 'icon';
      value: IconName;
    }
  | {
      type: 'text';
      value: string;
    };

interface Props<TFieldValues extends FormValues> {
  control: FieldControl<TFieldValues>;
  name: FormFieldPath<TFieldValues>;
  type?: 'tel' | 'password' | 'email' | 'url' | 'text' | 'search';
  required?: boolean;
  label: string;
  description?: string;
  placeholder?: string;
  autoComplete?: string;

  prefix?: PrefixProps;
  suffix?: PrefixProps;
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
    prefix,
    suffix,
  } = props;

  return (
    <FieldController
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div className="grid w-full">
          {label && (
            <div className="flex items-center gap-1 mb-1">
              <Label htmlFor={name}>{label}</Label>
              {required && <span className="text-red-600">*</span>}
            </div>
          )}
          <InputGroup>
            {prefix && (
              <InputGroup.Prefix>
                {prefix?.type === 'icon' ? <AppIcon name={prefix.value} /> : prefix?.value}
              </InputGroup.Prefix>
            )}
            <InputGroup.Input
              id={name}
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
            {suffix && (
              <InputGroup.Suffix>
                {suffix?.type === 'icon' ? <AppIcon name={suffix.value} /> : suffix?.value}
              </InputGroup.Suffix>
            )}
          </InputGroup>

          {description && <Description>{description}</Description>}
          {fieldState.error?.message && (
            <Description className="text-red-500 mt-1.5">{fieldState.error?.message}</Description>
          )}
        </div>
      )}
    />
  );
};
