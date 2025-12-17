import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import type { ComponentProps } from "react";

async function logout() {
  "use server";

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

type LogoutButtonProps = {
  label?: string;
  size?: ComponentProps<typeof Button>["size"];
  variant?: ComponentProps<typeof Button>["variant"];
};

export function LogoutButton({
  label = "Logout",
  size = "sm",
  variant = "outline",
}: LogoutButtonProps) {
  return (
    <form action={logout}>
      <Button type="submit" size={size} variant={variant}>
        {label}
      </Button>
    </form>
  );
}
