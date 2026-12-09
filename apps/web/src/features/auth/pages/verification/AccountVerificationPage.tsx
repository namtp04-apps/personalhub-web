import { useResendAccountVerification, useVerifyAccountByOtp } from '@repo/api';
import { Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import type { AccountVerificationSchemaValues } from '../../schemas';
import { AppLink } from '@/components/navigation';
import { AccountVerificationFormInline } from '../../components';
import { useNavigate } from '@tanstack/react-router';
import { useAuthFlowStore } from '@/stores/auth';

export const AccountVerificationPage = () => {
  const navigate = useNavigate();
  const authFlowStore = useAuthFlowStore();

  const resendVerification = useResendAccountVerification({
    mutation: {
      onSuccess: (data) => {
        toast.success(data.message);
      },
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
    },
  });
  const command = useVerifyAccountByOtp({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);
        authFlowStore.clear();
        navigate({
          to: '/',
        });
      },
    },
  });

  const handleSubmit = async (data: AccountVerificationSchemaValues) => {
    await command.mutateAsync({
      data: {
        otp: data.otp,
      },
    });
  };

  const handleResendVerification = async () => {
    await resendVerification.mutateAsync({
      data: {
        email: authFlowStore.email || undefined,
      },
    });
  };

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
          <Description className="form-heading__description">We have sent a code to {authFlowStore.email}</Description>
          <Fieldset.Group>
            <AccountVerificationFormInline onSubmit={handleSubmit} />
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
            <button type="button" onClick={handleResendVerification} className="link">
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
