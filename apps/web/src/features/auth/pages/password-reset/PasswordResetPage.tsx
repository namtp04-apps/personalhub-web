import { AppLink } from '@/components/navigation';
import { Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import { PasswordResetFormInline } from '../../components';
import { useRequestForgotPassword } from '@repo/api';
import type { PasswordResetSchemaValues } from '../../schemas';

export const PasswordResetPage = () => {
  const command = useRequestForgotPassword({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);
      },
    },
  });

  const handleSubmit = async (data: PasswordResetSchemaValues) => {
    await command.mutateAsync({
      data: {
        email: data.email,
      },
    });
  };

  return (
    <div className="max-w-sm mx-auto h-full grid place-items-center items-center">
      <Surface className="min-w-sm">
        <AppLink href="/login" className="link text-sm mb-8">
          Sign in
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
