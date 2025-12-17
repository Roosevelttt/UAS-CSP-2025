import { LoginForm } from "@/components/login-form";
import { loginAction } from "./actions";

export default function LoginPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 text-foreground">
      <div className="w-full max-w-md space-y-6">
        <LoginForm action={loginAction} />
      </div>
    </div>
  );
}
