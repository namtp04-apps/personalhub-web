import { Button, Description, Fieldset, Surface } from '@repo/ui';
import { FormProvider } from '@repo/form';
import { useLoginForm } from '../hooks/use-login';
import { RhfInputField, RhfPasswordField } from '@/shared/components/form';
import { AppLink } from '@/shared/components/navigation';
export const LoginPage = () => {
  const { form, isPending, onSubmit } = useLoginForm();

  return (
    <div className="max-w-sm mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 w-full max-sm:px-3">
        <Fieldset className="mb-2">
          <Fieldset.Legend className="mx-auto form-heading__title">Sign in to Personal Hub</Fieldset.Legend>
          <Description></Description>
          <Fieldset.Group>
            <FormProvider {...form}>
              <form id="login-form" className="gap-4 flex flex-col" onSubmit={onSubmit}>
                <RhfInputField
                  control={form.control}
                  label="Email"
                  required
                  name="email"
                  type="email"
                  placeholder="VD: yourmail@gmail.com"
                  prefix={{
                    type: 'icon',
                    value: 'email',
                  }}
                />
                <RhfPasswordField control={form.control} label="Password" required name="password" />
              </form>
            </FormProvider>
            <div className="w-full flex justify-end items-center">
              <AppLink href="/password-reset/" className="link text-sm">
                Forgot password
              </AppLink>
            </div>
          </Fieldset.Group>
          <Fieldset.Actions>
            <Button isDisabled={isPending} isPending={isPending} fullWidth form="login-form" type="submit">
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
