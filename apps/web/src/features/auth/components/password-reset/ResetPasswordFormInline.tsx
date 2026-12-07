import { resetPasswordDefaultValues, type ResetPasswordSchemaValues } from '../../schemas';
import { useResetPasswordForm } from '../../hooks';
import { FormProvider } from '@repo/form';
import { RhfInputField } from '@/components/form';
interface Props {
  onSubmit: (data: ResetPasswordSchemaValues) => Promise<void>;
}

export const ResetPasswordFormInline = (props: Props) => {
  const { onSubmit } = props;

  const form = useResetPasswordForm();

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSubmit(data);
    form.reset(resetPasswordDefaultValues);
  });

  return (
    <FormProvider {...form}>
      <form id="reset-password-form" className="gap-4 flex flex-col" onSubmit={handleSubmit}>
        <RhfInputField
          control={form.control}
          label="New password"
          required
          name="password"
          type="password"
          placeholder="••••••••"
        />
        <RhfInputField
          control={form.control}
          label="Confirm password"
          required
          name="confirmPassword"
          type="password"
          placeholder="••••••••"
        />
      </form>
    </FormProvider>
  );
};
