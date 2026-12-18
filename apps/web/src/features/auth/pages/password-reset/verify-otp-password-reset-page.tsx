import { Button, Description, Fieldset, Surface } from '@repo/ui';
import { RhfOtpField } from '@/shared/components/form';
import { useVerifyOtpPasswordReset } from '../../hooks/password-reset/use-verify-otp-password-reset';
import { FormProvider } from '@repo/form';
import { AppLink } from '@/shared/components/navigation';
export const VerifyOtpPasswordResetPage = () => {
  const { form, onResend, onSubmit, forgotEmail } = useVerifyOtpPasswordReset();

  return (
    <div className="max-w-sm mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 w-full max-sm:px-3">
        <div className="flex gap-2 justify-end mb-8">
          <Description className="text-sm">Continute with differrent account?</Description>
          <AppLink href="/login" className="link text-sm">
            Sign In
          </AppLink>
        </div>
        <Fieldset className="mb-6">
          <Fieldset.Legend className="mb-2 form-heading__title">Confirm your email address</Fieldset.Legend>
          <Description className="form-heading__description">We have sent a code to {forgotEmail}</Description>
          <Fieldset.Group>
            <FormProvider {...form}>
              <form id="otp-password-reset-form" className="gap-4 flex flex-col" onSubmit={onSubmit}>
                <RhfOtpField mode="numeric" control={form.control} label="Enter code" name="otp" />
              </form>
            </FormProvider>
          </Fieldset.Group>
          <Fieldset.Actions>
            <Button fullWidth form="otp-password-reset-form" type="submit">
              Continue
            </Button>
          </Fieldset.Actions>
        </Fieldset>
        <span className="space-x-1 text-base text-gray-600">
          <span>Didn't get your email?</span>
          <button type="button" onClick={onResend} className="link">
            Resend the code
          </button>
        </span>
      </Surface>
    </div>
  );
};
