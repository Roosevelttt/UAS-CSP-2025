import { LogoutButton } from "@/components/logout-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Suspense, cache } from "react";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
});

const announcementDateFormat = (date: string) =>
  dateFormatter.format(new Date(date));

type Announcement = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

const getSessionUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
});

const getAnnouncements = cache(async () => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("announcements")
    .select("id, title, content, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to load announcements", error);
    return [] as Announcement[];
  }

  return (data || []) as Announcement[];
});

function AnnouncementsSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-xl border border-white/10 bg-white/5 p-6"
        >
          <div className="mb-3 h-3 w-32 rounded bg-white/30" />
          <div className="mb-2 h-4 w-3/4 rounded bg-white/50" />
          <div className="h-4 w-full rounded bg-white/30" />
        </div>
      ))}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="h-5 w-32 animate-pulse rounded bg-white/10" />
          <div className="h-7 w-48 animate-pulse rounded bg-white/10" />
        </CardHeader>
        <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="h-5 w-48 animate-pulse rounded bg-white/10" />
          <div className="h-10 w-32 animate-pulse rounded bg-white/10" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="h-6 w-40 animate-pulse rounded bg-white/10" />
        </CardHeader>
        <CardContent>
          <AnnouncementsSkeleton />
        </CardContent>
      </Card>
    </div>
  );
}

async function DashboardContent() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  const announcements = await getAnnouncements();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Dashboard</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Email</p>
            <p className="text-lg font-semibold">{user.email}</p>
          </div>
          <LogoutButton label="Logout" variant="secondary" size="default" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Announcements</CardTitle>
        </CardHeader>
        <CardContent>
          {announcements.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Belum ada pengumuman yang dipublikasikan.
            </p>
          ) : (
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <Card key={announcement.id} className="border border-white/10 bg-white/5 text-white">
                  <CardHeader>
                    <p className="text-xs text-muted-foreground">
                      {announcementDateFormat(announcement.created_at)}
                    </p>
                    <CardTitle className="text-xl font-semibold text-white">
                      {announcement.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {announcement.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 text-foreground md:p-10">
      <div className="w-full max-w-4xl">
        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardContent />
        </Suspense>
      </div>
    </div>
  );
}
