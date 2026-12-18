import { AppIcon, Button, Description, Fieldset, Surface } from '@repo/ui';
import { useRequestPasswordReset } from '../../hooks/password-reset/use-request-password-reset';
import { FormProvider } from '@repo/form';
import { RhfInputField } from '@/shared/components/form';
import { AppLink } from '@/shared/components/navigation';

export const PasswordResetPage = () => {
  const { form, isPending, onSubmit } = useRequestPasswordReset();

  return (
    <div className="max-w-sm mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 max-sm:px-3 w-full">
        <AppLink href="/login" className="link text-sm mb-8 space-x-1.5">
          <AppIcon name="back" />
          <span>Sign in</span>
        </AppLink>
        <Fieldset>
          <Fieldset.Legend className="mx-auto form-heading__title mb-2">Reset your password</Fieldset.Legend>
          <Description className="form-heading__description">
            Enter your user account's verified email address and we will send you a password reset link.
          </Description>
          <Fieldset.Group>
            <FormProvider {...form}>
              <form id="password-reset-form" className="gap-4 flex flex-col" onSubmit={onSubmit}>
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
          </Fieldset.Group>
          <Fieldset.Actions>
            <Button fullWidth form="password-reset-form" type="submit">
              Send password reset email
            </Button>
          </Fieldset.Actions>
        </Fieldset>
      </Surface>
    </div>
  );
};
