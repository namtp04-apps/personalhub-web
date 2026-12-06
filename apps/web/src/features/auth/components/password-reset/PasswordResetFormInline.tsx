import { passwordResetDefaultValues, type PasswordResetSchemaValues } from '../../schemas';
import { usePasswordResetForm } from '../../hooks';
import { FormProvider } from '@repo/form';
import { RhfInputField } from '@/components/form';
interface Props {
  onSubmit: (data: PasswordResetSchemaValues) => Promise<void>;
}

export const PasswordResetFormInline = (props: Props) => {
  const { onSubmit } = props;

  const form = usePasswordResetForm();

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSubmit(data);
    form.reset(passwordResetDefaultValues);
  });

  return (
    <FormProvider {...form}>
      <form id="password-reset-form" className="gap-4 flex flex-col" onSubmit={handleSubmit}>
        <RhfInputField
          control={form.control}
          label="Email"
          required
          name="email"
          type="email"
          placeholder="VD: yourmail@gmail.com"
        />
      </form>
    </FormProvider>
  );
};
