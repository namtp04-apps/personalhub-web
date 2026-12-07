import { AppLink } from '@/components/navigation';
import { RegisterFormInline } from '../components';
import { Button, Description, Fieldset, Surface, toast } from '@repo/ui';
import type { RegisterSchemaValues } from '../schemas';
import { useRegister } from '@repo/api';
import { registerMapper } from '../mappers';
import { useNavigate } from '@tanstack/react-router';

export const RegisterPage = () => {
  const navigate = useNavigate();

  const register = useRegister({
    mutation: {
      onError: (error) => {
        toast.error(error.response?.data.message);
      },
      onSuccess: (data) => {
        toast.success(data.message);

        navigate({
          to: '/account-verifications',
        });
      },
    },
  });

  const handleSubmit = async (data: RegisterSchemaValues) => {
    await register.mutateAsync({
      data: registerMapper.toRequest(data),
    });
  };

  return (
    <div className="max-w-md mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 w-full max-sm:px-3">
        <Fieldset className="mb-2">
          <Fieldset.Legend className="mb-2 form-heading__title">Create your free account</Fieldset.Legend>
          <Description className="form-heading__description">
            Explore All Feature from Personal Hub to manage expense and more.
          </Description>
          <RegisterFormInline onSubmit={handleSubmit} />
          <Fieldset.Actions>
            <Button fullWidth form="register-form" type="submit">
              Register
            </Button>
          </Fieldset.Actions>
        </Fieldset>
        <div className="flex items-center gap-2 justify-center">
          <Description className="text-sm">Already have an account?</Description>
          <AppLink href="/login" className="link text-sm">
            Login
          </AppLink>
        </div>
      </Surface>
    </div>
  );
};
