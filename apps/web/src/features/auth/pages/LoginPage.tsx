import { AppLink } from '@/components/navigation';
import { useLogin } from '@repo/api';
import { Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import { type LoginSchemaValues } from '../schemas';
import { loginMapper } from '../mappers';
import { LoginFormInline } from '../components/login';
import { useNavigate } from '@tanstack/react-router';

export const LoginPage = () => {
  const navigate = useNavigate();

  const command = useLogin({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: () => {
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
      <Surface className="grid gap-2 min-w-sm">
        <Fieldset>
          <Fieldset.Legend className="mx-auto">Sign in to Personal Hub</Fieldset.Legend>
          <Description></Description>
          <LoginFormInline onSubmit={handleSubmit} />
          <Fieldset.Actions>
            <Button fullWidth form="login-form" type="submit">
              Login
            </Button>
          </Fieldset.Actions>
        </Fieldset>
        <div className="flex items-center gap-2 justify-center">
          <Description>Don't have an account?</Description>
          <AppLink href="/register" className="link text-sm">
            Register
          </AppLink>
        </div>
      </Surface>
    </div>
  );
};
