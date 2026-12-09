import { useRequestPasswordReset, useVerifyPasswordResetByOtp } from '@repo/api';
import { Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import type { AccountVerificationSchemaValues } from '../../schemas';
import { AppLink } from '@/components/navigation';
import { VerifyOtpPasswordResetFormInline } from '../../components';
import { useNavigate } from '@tanstack/react-router';
import { useAuthFlowStore } from '@/stores/auth';

export const VerifyOtpPasswordResetPage = () => {
  const authFlowStore = useAuthFlowStore();
  const navigate = useNavigate();

  const verify = useVerifyPasswordResetByOtp({
    mutation: {
      onSuccess: (data) => {
        toast.success(data.message);
        navigate({
          to: '/password-reset/reset',
        });
      },
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
    },
  });
  const resendPasswordReset = useRequestPasswordReset({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);
      },
    },
  });

  const handleSubmit = async (data: AccountVerificationSchemaValues) => {
    await verify.mutateAsync({
      data: {
        email: authFlowStore.email || undefined,
        otp: data.otp,
      },
    });
  };

  const handleResendPassword = async () => {
    await resendPasswordReset.mutateAsync({
      data: {
        email: authFlowStore.email || undefined,
      },
    });
  };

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
          <Description className="form-heading__description">We have sent a code to {authFlowStore.email}</Description>
          <Fieldset.Group>
            <VerifyOtpPasswordResetFormInline onSubmit={handleSubmit} />
          </Fieldset.Group>
          <Fieldset.Actions>
            <Button fullWidth form="otp-password-reset-form" type="submit">
              Continue
            </Button>
          </Fieldset.Actions>
        </Fieldset>
        <span className="space-x-1 text-base text-gray-600">
          <span>Didn't get your email?</span>
          <button type="button" onClick={handleResendPassword} className="link">
            Resend the code
          </button>
        </span>
      </Surface>
    </div>
  );
};
