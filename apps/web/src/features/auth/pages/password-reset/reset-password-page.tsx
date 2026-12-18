import { Button, Description, Fieldset, Surface } from '@repo/ui';
import { useResetPassword } from '../../hooks/password-reset/use-reset-password';
import { FormProvider } from '@repo/form';
import { RhfInputField } from '@/shared/components/form';
export const ResetPasswordPage = () => {
  const { form, isPending, onSubmit } = useResetPassword();

  return (
    <div className="max-w-md mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 w-full max-sm:px-3">
        <Fieldset className="mb-2">
          <Fieldset.Legend className="mb-2 form-heading__title">Update your password</Fieldset.Legend>
          <Description className="form-heading__description"></Description>
          <FormProvider {...form}>
            <form id="reset-password-form" className="gap-4 flex flex-col" onSubmit={onSubmit}>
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
          <Fieldset.Actions>
            <Button fullWidth form="reset-password-form" type="submit">
              Update password
            </Button>
          </Fieldset.Actions>
        </Fieldset>
      </Surface>
    </div>
  );
};
