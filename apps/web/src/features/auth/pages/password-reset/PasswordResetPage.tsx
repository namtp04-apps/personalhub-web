import { AppLink } from '@/components/navigation';
import { AppIcon, Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import { PasswordResetFormInline } from '../../components';
import { useRequestPasswordReset } from '@repo/api';
import type { PasswordResetSchemaValues } from '../../schemas';
import { useNavigate } from '@tanstack/react-router';
import { useAuthFlowStore } from '@/stores/auth';

export const PasswordResetPage = () => {
  const authFlowStore = useAuthFlowStore();
  const navigate = useNavigate();

  const command = useRequestPasswordReset({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);

        navigate({
          to: '/password-reset/verify-otp',
        });
      },
    },
  });

  const handleSubmit = async (data: PasswordResetSchemaValues) => {
    await command.mutateAsync({
      data: {
        email: data.email,
      },
    });
    authFlowStore.setEmail(data.email);
  };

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
            <PasswordResetFormInline onSubmit={handleSubmit} />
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
