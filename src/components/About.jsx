import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Code2,
  Server,
  Database,
  Layers,
  Rocket,
  ShieldCheck,
} from "lucide-react";

/* ===================== SEO ===================== */
export const metadata: Metadata = {
  title: "MG Tech Studio | About Founders",
  description:
    "MG Tech Studio founded by Mukesh Lilawat and Gaurav Kumawat building scalable production ready software.",
};

export default function AboutPage() {
  return (
    <main className="bg-gradient-to-b from-[#0f172a] via-[#111827] to-black text-gray-200 font-[Poppins]">

      {/* ================= HERO ================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid gap-20 lg:grid-cols-2">

          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-pink-400 font-semibold">
              About RK Tech Hub

            <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight">
              We build software
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-400">
                that scales in production
              </span>
            </h1>

            <p className="mt-8 text-lg text-gray-400 max-w-xl">
              RK TECH HUB focuses on scalable systems, modern frontend
              engineering and enterprise backend architecture.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-xl">
            <h2 className="text-3xl font-semibold text-white">
              Engineers first.
            </h2>

            <p className="mt-6 text-gray-400">
              Built by engineers, not marketers. We focus on clean code,
              scalable architecture and real production performance.
            </p>

            <p className="mt-4 text-gray-400">
              Our stack includes Spring Boot, Node.js, React and Next.js.
            </p>
          </div>

        </div>
      </section>


      {/* ================= FOUNDERS ================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 space-y-28">

         

          {/* Rohit */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>
              <h3 className="text-3xl font-semibold text-white">
               Rohit Yadav
              </h3>

              <p className="text-pink-400 uppercase text-sm tracking-widest mt-2">
               java Full Stack Developer
              </p>

              <p className="mt-6 text-gray-400 text-lg">
                Rohitv focuses on Backend architecture, performance,features
                optimization and end-to-end system delivery.
              </p>

              <div className="mt-6 flex gap-6 text-sm font-medium">
                <Link
                  href="https://github.com/rohit0109"
                  className="text-pink-400 hover:text-white"
                >
                  GitHub →
                </Link>

                <Link
                  href="https://rohitkumaryadav.online/"
                  className="text-pink-400 hover:text-white"
                >
                  Portfolio →
                </Link>
              </div>
            </div>

            <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/rohit.png"
                alt="Rohit Yadav"
                fill
                className="object-cover"
              />
            </div>

          </div>

        </div>
      </section>


      {/* ================= CAPABILITIES ================= */}
      <section className="py-32 bg-gradient-to-b from-black to-[#0f172a]">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-white">
            What we build
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-16">

            {[
              { icon: Code2, title: "Frontend Engineering" },
              { icon: Server, title: "Backend Systems" },
              { icon: Database, title: "Database Design" },
              { icon: Layers, title: "Architecture" },
              { icon: Rocket, title: "Performance Optimization" },
              { icon: ShieldCheck, title: "Security Systems" },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl hover:scale-105 transition"
              >
                <div className="text-pink-400 mb-4">
                  <item.icon size={28} />
                </div>

                <p className="text-lg font-medium text-white">
                  {item.title}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>
    </main>
  );
}