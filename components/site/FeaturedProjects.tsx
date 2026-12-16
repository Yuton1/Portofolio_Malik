import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { FolderProjectCard } from "@/components/site/FolderProjectCard";

type Project = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  category: string | null;
  year: number | null;
  cover_image: string | null;
};

export async function FeaturedProjects() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select(
      "id, title, slug, description, category, year, cover_image"
    )
    .eq("status", "published")
    .order("year", {
      ascending: false,
    })
    .limit(4);

  if (error) {
    console.error(
      "Featured projects fetch error:",
      error
    );

    return null;
  }

  const projects = (data ?? []) as Project[];

  if (projects.length === 0) {
    return (
      <section
        className="
          bg-white
          px-6 py-24
          text-[#1c1c1c]
          transition-colors duration-300
          dark:bg-[#1c1c1c]
          dark:text-white
          md:px-10
        "
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[#ff5a1f]">
              Selected Work
            </p>

            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
              Featured Projects
            </h2>
          </div>

          <div
            className="
              rounded-3xl
              border border-dashed
              border-black/10
              px-6 py-16
              text-center
              dark:border-white/10
            "
          >
            <p className="text-black/40 dark:text-white/40">
              No published projects yet.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const adminSupabase = createAdminClient();
  const projectIds = projects.map((p) => p.id);

  const { data: mediaRows } = await supabase
    .from("project_media")
    .select("project_id, url, display_order")
    .in("project_id", projectIds)
    .eq("type", "image")
    .order("display_order", { ascending: true });

  const mediaByProject = new Map<string, string[]>();
  for (const row of mediaRows ?? []) {
    const list = mediaByProject.get(row.project_id) ?? [];
    if (!list.includes(row.url)) list.push(row.url);
    mediaByProject.set(row.project_id, list);
  }

  const projectsWithImages = await Promise.all(
    projects.map(async (project) => {
      const paths: string[] = [];
      if (project.cover_image) paths.push(project.cover_image);
      for (const url of mediaByProject.get(project.id) ?? []) {
        if (!paths.includes(url)) paths.push(url);
      }

      const signedUrls = await Promise.all(
        paths.slice(0, 3).map(async (path) => {
          const { data: signedData } = await adminSupabase.storage
            .from("portfolio-media")
            .createSignedUrl(path, 3600);
          return signedData?.signedUrl ?? null;
        })
      );

      return {
        ...project,
        images: signedUrls.filter((u): u is string => Boolean(u)),
      };
    })
  );

  return (
    <section
      id="work"
      className="
        bg-white
        px-6 py-24
        text-[#1c1c1c]
        transition-colors duration-300
        dark:bg-[#1c1c1c]
        dark:text-white
        md:px-10 md:py-32
      "
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[#ff5a1f]">
              Selected Work
            </p>

            <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
              Featured Projects
            </h2>
          </div>

          <Link
            href="/work"
            className="
              group inline-flex w-fit
              items-center gap-2
              text-sm
              text-black/50
              transition-colors duration-300
              hover:text-black
              dark:text-white/50
              dark:hover:text-white
            "
          >
            View all projects

            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {projectsWithImages.map((project, index) => (
            <FolderProjectCard
              key={project.id}
              project={project}
              priority={index < 2}
            />
          ))}
        </div>

        {/* Mobile Link */}
        <div className="mt-12 flex justify-center md:hidden">
          <Link
            href="/work"
            className="
              inline-flex items-center gap-2
              rounded-full
              border border-black/10
              px-5 py-3
              text-sm
              text-black/70
              transition-all duration-300
              hover:border-[#ff5a1f]
              hover:text-black
              dark:border-white/10
              dark:text-white/70
              dark:hover:text-white
            "
          >
            View all projects

            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}