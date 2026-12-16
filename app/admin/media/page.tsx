import Link from "next/link";
import { redirect } from "next/navigation";
import { Image as ImageIcon, Video, ArrowUpRight } from "lucide-react";

import { createClient } from "@/lib/supabase/server";

export default async function AdminMediaPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!admin) {
    redirect("/");
  }

  const { data: media, error } = await supabase
    .from("project_media")
    .select("id, project_id, type, url, title, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const mediaWithUrls = await Promise.all(
    (media ?? []).map(async (item) => {
      const { data } = await supabase.storage
        .from("portfolio-media")
        .createSignedUrl(item.url, 3600);

      return {
        ...item,
        signedUrl: data?.signedUrl ?? null,
      };
    })
  );

  return (
    <div className="min-h-screen bg-[#1c1c1c] px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-[#ff5a1f]">
              Admin Panel
            </p>

            <h1 className="text-4xl font-bold">Media Library</h1>

            <p className="mt-3 text-white/50">
              View uploaded images and videos across your portfolio projects.
            </p>
          </div>

          <Link
            href="/admin/projects"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff5a1f] px-5 py-3 font-semibold text-black transition hover:bg-[#ff713d]"
          >
            Manage Projects
          </Link>
        </div>

        {/* Media Grid */}
        {mediaWithUrls.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mediaWithUrls.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <div className="relative aspect-video bg-black/40">
                  {item.signedUrl ? (
                    item.type === "video" ? (
                      <video
                        src={item.signedUrl}
                        controls
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={item.signedUrl}
                        alt={item.title ?? "Project media"}
                        className="h-full w-full object-cover"
                      />
                    )
                  ) : (
                    <div className="flex h-full items-center justify-center text-white/30">
                      {item.type === "video" ? (
                        <Video size={28} />
                      ) : (
                        <ImageIcon size={28} />
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {item.title ?? "Untitled media"}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-white/40">
                      {item.type}
                    </p>
                  </div>

                  <Link
                    href={`/admin/projects/${item.project_id}/edit`}
                    className="inline-flex shrink-0 items-center gap-1 text-xs text-white/60 transition hover:text-[#ff5a1f]"
                  >
                    Project
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/15 px-6 py-20 text-center">
            <ImageIcon size={40} className="mx-auto mb-5 text-white/30" />

            <h2 className="text-xl font-semibold">No media uploaded yet</h2>

            <p className="mt-2 text-sm text-white/50">
              Upload images or videos from any project&apos;s edit page.
            </p>

            <Link
              href="/admin/projects"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#ff5a1f] px-5 py-3 font-semibold text-black"
            >
              Go to Projects
            </Link>
          </div>
        )}

        {/* Back */}
        <Link
          href="/protected"
          className="mt-8 inline-block text-sm text-white/50 transition hover:text-white"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
