import { AppLink } from '@/components/navigation';
import { useLogin } from '@repo/api';
import { Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import { type LoginSchemaValues } from '../schemas';
import { loginMapper } from '../mappers';
import { LoginFormInline } from '../components';
import { useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '@/stores/auth';

export const LoginPage = () => {
  const authStore = useAuthStore();
  const navigate = useNavigate();

  const command = useLogin({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        const token = data.data?.accessToken || null;
        authStore.setAccessToken(token);

        navigate({
          to: '/',
        });
      },
    },
  });

  const handleSubmit = async (data: LoginSchemaValues) => {
    await command.mutateAsync({
      data: loginMapper.toRequest(data),
    });
  };

  return (
    <div className="max-w-sm mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 w-full max-sm:px-3">
        <Fieldset className="mb-2">
          <Fieldset.Legend className="mx-auto form-heading__title">Sign in to Personal Hub</Fieldset.Legend>
          <Description></Description>
          <Fieldset.Group>
            <LoginFormInline onSubmit={handleSubmit} />
            <div className="w-full flex justify-end items-center">
              <AppLink href="/password-reset/" className="link text-sm">
                Forgot password
              </AppLink>
            </div>
          </Fieldset.Group>
          <Fieldset.Actions>
            <Button fullWidth form="login-form" type="submit">
              Login
            </Button>
          </Fieldset.Actions>
        </Fieldset>
        <div className="flex items-center gap-2 justify-center">
          <Description className="text-sm">Don't have an account?</Description>
          <AppLink href="/signup" className="link text-sm">
            Register
          </AppLink>
        </div>
      </Surface>
    </div>
  );
};
