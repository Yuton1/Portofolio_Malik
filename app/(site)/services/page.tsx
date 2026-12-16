
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    "Graphic Design",
    "Motion Design",
    "Video Editing",
    "Web Development",
    "UI/UX Design",
  ];

  return (
    <main className="min-h-screen bg-[#1c1c1c] px-6 py-32 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#ff5a1f]">
          What I Do
        </p>

        <h1 className="max-w-3xl text-5xl font-semibold sm:text-7xl">
          Services & Expertise.
        </h1>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => (
            <div
              key={service}
              className="border-t border-white/20 py-6"
            >
              <p className="mb-3 text-sm text-white/40">
                0{index + 1}
              </p>
              <h2 className="text-2xl font-medium">{service}</h2>
            </div>
          ))}
        </div>

        <Link
          href="/contact"
          className="mt-12 inline-flex rounded-full bg-[#ff5a1f] px-7 py-4 font-medium text-white transition hover:bg-[#e94b12]"
        >
          Let's Work Together →
        </Link>
      </div>
    </main>
  );
}
