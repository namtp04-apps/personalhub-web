import { Button, Description, Fieldset, Surface } from '@repo/ui';
import { FormProvider } from '@repo/form';
import { useAccountVerification } from '../../hooks/account-verification/use-account-verification';
import { AppLink } from '@/shared/components/navigation';
import { RhfOtpField } from '@/shared/components/form';

export const AccountVerificationPage = () => {
  const { form, isPending, onResend, onSubmit, registerEmail } = useAccountVerification();

  return (
    <div className="max-w-sm mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 w-full max-sm:px-3">
        <div className="flex gap-2 justify-end mb-8">
          <Description className="text-sm">Already have an account?</Description>
          <AppLink href="/login" className="link text-sm">
            Sign In
          </AppLink>
        </div>
        <Fieldset className="mb-6">
          <Fieldset.Legend className="mb-2 form-heading__title">Confirm your email address</Fieldset.Legend>
          <Description className="form-heading__description">We have sent a code to {registerEmail}</Description>
          <Fieldset.Group>
            <FormProvider {...form}>
              <form id="account-verification-form" className="gap-4 flex flex-col" onSubmit={onSubmit}>
                <RhfOtpField mode="numeric" control={form.control} label="Enter code" name="otp" />
              </form>
            </FormProvider>
          </Fieldset.Group>
          <Fieldset.Actions>
            <Button fullWidth form="account-verification-form" type="submit">
              Continue
            </Button>
          </Fieldset.Actions>
        </Fieldset>
        <div className="gap-1.5">
          <span className="space-x-1 text-base text-gray-600">
            <span>Didn't get your email?</span>
            <button type="button" onClick={onResend} className="link">
              Resend the code
            </button>
            <span>or</span>
            <AppLink href="/signup" className="link">
              update your email address.
            </AppLink>
          </span>
        </div>
      </Surface>
    </div>
  );
};
