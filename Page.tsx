export default function HomePage() {
  const stats = [
    { number: "100+", label: "Free Tools" },
    { number: "500+", label: "Businesses Helped" },
    { number: "50K+", label: "Monthly Users" },
    { number: "98%", label: "Client Satisfaction" },
  ];

  const services = [
    {
      title: "SEO Services",
      desc: "AI-powered SEO strategies to dominate search engines.",
    },
    {
      title: "AI Solutions",
      desc: "Automation, content generation, and business intelligence.",
    },
    {
      title: "Web Development",
      desc: "High-performance websites and SaaS applications.",
    },
    {
      title: "Meta Ads",
      desc: "Conversion-focused Facebook & Instagram advertising.",
    },
    {
      title: "Free Tools",
      desc: "100+ free tools for marketers, creators, and businesses.",
    },
    {
      title: "Growth Strategy",
      desc: "Data-driven systems to scale your business.",
    },
  ];

  return (
    <main className="relative overflow-hidden bg-[#050816] text-white">

      {/* Background */}
      <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-orange-500/20 blur-[180px]" />
      <div className="absolute right-0 top-40 h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[180px]" />

      {/* HERO */}
      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">

        <div className="mb-6 rounded-full border border-orange-500/30 bg-white/5 px-5 py-2 backdrop-blur-md">
          🚀 Welcome to MonkeyMind Innovations
        </div>

        <h1 className="max-w-5xl bg-gradient-to-r from-white via-orange-300 to-orange-500 bg-clip-text text-5xl font-black text-transparent md:text-7xl">
          Build. Automate. Grow.
        </h1>

        <h2 className="mt-4 max-w-4xl text-2xl font-semibold text-zinc-300 md:text-4xl">
          The Future of Digital Innovation Starts Here.
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400 md:text-xl">
          MonkeyMind Innovations helps businesses grow through SEO,
          AI-powered tools, web development, automation, and
          next-generation digital experiences.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <button className="rounded-full bg-orange-500 px-8 py-4 font-bold transition hover:scale-105 hover:bg-orange-600">
            Explore Free Tools
          </button>

          <button className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold backdrop-blur-lg transition hover:scale-105">
            Book Strategy Call
          </button>
        </div>

        {/* Dashboard Card */}
        <div className="mt-20 w-full max-w-5xl rounded-[35px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
              <h3 className="text-lg font-semibold text-zinc-400">
                SEO Score
              </h3>
              <p className="mt-4 text-5xl font-black text-orange-400">
                98%
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
              <h3 className="text-lg font-semibold text-zinc-400">
                AI Insights
              </h3>
              <p className="mt-4 text-5xl font-black text-purple-400">
                150+
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
              <h3 className="text-lg font-semibold text-zinc-400">
                Active Tools
              </h3>
              <p className="mt-4 text-5xl font-black text-green-400">
                100+
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-8 md:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition hover:-translate-y-2 hover:border-orange-500/40"
            >
              <h3 className="text-5xl font-black text-orange-400">
                {item.number}
              </h3>
              <p className="mt-4 text-zinc-400">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <h2 className="text-5xl font-black">
            What We Build
          </h2>

          <p className="mt-5 text-zinc-400">
            Powerful solutions for businesses and creators.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-3 hover:border-orange-500"
            >
              <div className="mb-6 h-14 w-14 rounded-2xl bg-orange-500/20" />

              <h3 className="text-2xl font-bold group-hover:text-orange-400">
                {service.title}
              </h3>

              <p className="mt-4 leading-8 text-zinc-400">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-6xl rounded-[40px] border border-white/10 bg-gradient-to-r from-orange-500/20 to-purple-500/20 p-12 text-center backdrop-blur-xl">

          <h2 className="text-5xl font-black">
            Ready to Build the Future?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-300">
            Explore our free tools, discover AI-powered solutions,
            and grow your business with MonkeyMind Innovations.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <button className="rounded-full bg-orange-500 px-8 py-4 font-bold transition hover:scale-105">
              Explore Tools
            </button>

            <button className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold backdrop-blur-lg transition hover:scale-105">
              Contact Us
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
