import { AppIcon, Description, InputGroup, Label } from '@repo/ui';
import { FieldController, type FieldControl, type FormFieldPath, type FormValues } from '@repo/form';
import { useState } from 'react';

interface Props<TFieldValues extends FormValues> {
  control: FieldControl<TFieldValues>;
  name: FormFieldPath<TFieldValues>;
  required?: boolean;
  label: string;
  description?: string;
}

export const RhfPasswordField = <TFieldValues extends FormValues>(props: Props<TFieldValues>) => {
  const { name, required = true, label = 'Password', description, control } = props;

  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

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
          <InputGroup fullWidth>
            <InputGroup.Input
              id={name}
              type={showPassword ? 'text' : 'password'}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              autoFocus={fieldState.invalid}
              placeholder="••••••••"
              required={required}
              className={'min-w-full'}
            />
            <InputGroup.Suffix className="cursor-pointer" onClick={toggleShowPassword}>
              {showPassword ? <AppIcon name="eye-off" /> : <AppIcon name="eye" />}
            </InputGroup.Suffix>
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
