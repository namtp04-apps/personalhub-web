import { loginDefaultValues, type LoginSchemaValues } from '../../schemas';
import { useLoginForm } from '../../hooks';
import { RhfInputField, RhfPasswordField } from '@/components/form';
import { FormProvider } from '@repo/form';
interface Props {
  onSubmit: (data: LoginSchemaValues) => Promise<void>;
}

export const LoginFormInline = (props: Props) => {
  const { onSubmit } = props;

  const form = useLoginForm();

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSubmit(data);
    form.reset(loginDefaultValues);
  });

  return (
    <FormProvider {...form}>
      <form id="login-form" className="gap-4 flex flex-col" onSubmit={handleSubmit}>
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
  );
};
