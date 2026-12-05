import { FormProvider } from '@repo/form';
import { registerDefaultValues, type RegisterSchemaValues } from '../../schemas';
import { useRegisterForm } from '../../hooks';
import { RhfInputField } from '@/components/form';

interface Props {
  onSubmit: (data: RegisterSchemaValues) => Promise<void>;
}

export const RegisterFormInline = (props: Props) => {
  const { onSubmit } = props;

  const form = useRegisterForm();

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSubmit(data);
    form.reset(registerDefaultValues);
  });

  return (
    <FormProvider {...form}>
      <form id="register-form" className="gap-4 flex flex-col" onSubmit={handleSubmit}>
        <div className="flex gap-3">
          <RhfInputField control={form.control} label="First Name" name="firstName" placeholder="VD: Trần Phương" />
          <RhfInputField control={form.control} label="Last Name" name="lastName" placeholder="VD: Nam" />
        </div>
        <RhfInputField
          control={form.control}
          label="Email"
          required
          name="email"
          type="email"
          placeholder="VD: yourmail@gmail.com"
        />
        <RhfInputField
          control={form.control}
          label="Password"
          required
          name="password"
          type="password"
          placeholder="••••••••"
        />
        <RhfInputField
          control={form.control}
          label="Confirm Password"
          required
          name="confirmPassword"
          type="password"
          placeholder="••••••••"
        />
      </form>
    </FormProvider>
  );
};
