import { Button, Description, Fieldset, Surface } from '@repo/ui';
import { FormProvider } from '@repo/form';
import { useRegisterForm } from '../hooks/use-register';
import { RhfInputField } from '@/shared/components/form';
import { AppLink } from '@/shared/components/navigation';
export const RegisterPage = () => {
  const { form, isPending, onSubmit } = useRegisterForm();

  return (
    <div className="max-w-md mx-auto h-full grid place-items-center items-center">
      <Surface className="grid gap-2 w-full max-sm:px-3">
        <Fieldset className="mb-2">
          <Fieldset.Legend className="mb-2 form-heading__title">Create your free account</Fieldset.Legend>
          <Description className="form-heading__description">
            Explore All Feature from Personal Hub to manage expense and more.
          </Description>
          <FormProvider {...form}>
            <form id="register-form" className="gap-4 flex flex-col" onSubmit={onSubmit}>
              <div className="flex gap-3">
                <RhfInputField
                  control={form.control}
                  label="First Name"
                  name="firstName"
                  placeholder="VD: Trần Phương"
                />
                <RhfInputField control={form.control} label="Last Name" name="lastName" placeholder="VD: Nam" />
              </div>
              <RhfInputField
                control={form.control}
                label="Email"
                required
                name="email"
                type="email"
                placeholder="VD: yourmail@gmail.com"
              />
              <RhfInputField
                control={form.control}
                label="Password"
                required
                name="password"
                type="password"
                placeholder="••••••••"
              />
              <RhfInputField
                control={form.control}
                label="Confirm Password"
                required
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
              />
            </form>
          </FormProvider>
          <Fieldset.Actions>
            <Button isDisabled={isPending} isPending={isPending} fullWidth form="register-form" type="submit">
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
