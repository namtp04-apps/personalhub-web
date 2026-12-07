import { AppLink } from '@/components/navigation';
import { setAccessToken, useLogin } from '@repo/api';
import { Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import { type LoginSchemaValues } from '../schemas';
import { loginMapper } from '../mappers';
import { LoginFormInline } from '../components';
import { useNavigate } from '@tanstack/react-router';

export const LoginPage = () => {
  const navigate = useNavigate();

  const command = useLogin({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        const token = data.data?.accessToken || null;
        localStorage.setItem('access_token', token || '');
        setAccessToken(token);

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
            <AppLink href="/password-reset/" className="link text-sm flex justify-end w-full">
              Forgot password
            </AppLink>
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
