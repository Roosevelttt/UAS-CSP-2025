import { RegisterForm } from "@/components/register-form";
import { registerAction } from "./actions";

export default function RegisterPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 text-foreground">
      <div className="w-full max-w-md space-y-6">
        <RegisterForm action={registerAction} />
      </div>
    </div>
  );
}
