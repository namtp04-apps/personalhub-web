import { AccountVerificationPage } from "@/features/auth";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
const searchSchema = z.object({
  token: z.string(),
});

export const Route = createFileRoute("/_auth/account-verifications")({
  component: RouteComponent,
  validateSearch: searchSchema,
});

function RouteComponent() {
  return <AccountVerificationPage />;
}
