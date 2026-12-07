import { FormProvider } from '@repo/form';
import { verifyPasswordResetByOtpDefaultValues, type VerifyPasswordResetByOtpSchemaValues } from '../../schemas';
import { RhfOtpField } from '@/components/form';
import { useVerifyPasswordResetByOtp } from '../../hooks';
interface Props {
  onSubmit: (data: VerifyPasswordResetByOtpSchemaValues) => Promise<void>;
}
export const VerifyOtpPasswordResetFormInline = (props: Props) => {
  const { onSubmit } = props;

  const form = useVerifyPasswordResetByOtp();

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSubmit(data);
    form.reset(verifyPasswordResetByOtpDefaultValues);
  });

  return (
    <FormProvider {...form}>
      <form id="otp-password-reset-form" className="gap-4 flex flex-col" onSubmit={handleSubmit}>
        <RhfOtpField mode="numeric" control={form.control} label="Enter code" name="otp" />
      </form>
    </FormProvider>
  );
};
