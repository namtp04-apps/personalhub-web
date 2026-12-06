interface Props {
  onSubmit: (data: AccountVerificationSchemaValues) => Promise<void>;
}

import { FormProvider } from 'react-hook-form';
import { accountVerificationDefaultValues, type AccountVerificationSchemaValues } from '../../schemas';
import { RhfOtpField } from '@/components/form';
import { useAccountVerificationForm } from '../../hooks';

export const AccountVerificationFormInline = (props: Props) => {
  const { onSubmit } = props;

  const form = useAccountVerificationForm();

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSubmit(data);
    form.reset(accountVerificationDefaultValues);
  });

  return (
    <FormProvider {...form}>
      <form id="account-verification-form" className="gap-4 flex flex-col" onSubmit={handleSubmit}>
        <RhfOtpField mode="numeric" control={form.control} label="Enter code" name="otp" />
      </form>
    </FormProvider>
  );
};
