import { Route } from "@/routes/_auth/account-verifications";
import { useVerifyRegistration } from "@repo/api";
import { toast } from "@repo/ui";
import { useEffect } from "react";
export const AccountVerificationPage = () => {
  const search = Route.useSearch();

  const verifyAccount = useVerifyRegistration({
    mutation: {
      onSuccess: (data) => {
        toast.success(data.message);
      },
      onError: (error) => {
        toast.danger(error.response?.data.message);
      },
    },
  });

  const handleVerifyAccount = () => {
    if (search.token == null) {
      return;
    }

    verifyAccount.mutate({
      data: {
        token: search.token,
      },
    });
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    handleVerifyAccount();
  }, [search.token]);

  return <div>AccountVerificationPage</div>;
};
