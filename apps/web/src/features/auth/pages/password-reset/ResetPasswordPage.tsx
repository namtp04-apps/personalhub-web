import { useResetPassword } from '@repo/api';
import { Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import { useNavigate } from '@tanstack/react-router';
import type { ResetPasswordSchemaValues } from '../../schemas';
import { ResetPasswordFormInline } from '../../components';
import { useAuthFlowStore } from '@/stores/auth';

export const ResetPasswordPage = () => {
  const authFlowStore = useAuthFlowStore();
  const navigate = useNavigate();

  const register = useResetPassword({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);

        navigate({
          to: '/',
        });
      },
    },
  });

  const handleSubmit = async (data: ResetPasswordSchemaValues) => {
    await register.mutateAsync({
      data: {
        confirmPassword: data.confirmPassword,
        newPassword: data.password,
      },
    });

    authFlowStore.clear();
  };

  return (
    <div className="max-w-md mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 w-full max-sm:px-3">
        <Fieldset className="mb-2">
          <Fieldset.Legend className="mb-2 form-heading__title">Update your password</Fieldset.Legend>
          <Description className="form-heading__description"></Description>
          <ResetPasswordFormInline onSubmit={handleSubmit} />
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
