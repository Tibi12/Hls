const services = [
  {
    icon: "🛡️",
    title: "Static Guarding",
    description:
      "Professional on-site security officers for commercial premises, offices, retail spaces, and residential developments.",
  },
  {
    icon: "🎫",
    title: "Event Security",
    description:
      "Crowd management, access control, and front-of-house support for concerts, festivals, corporate events, and private functions.",
  },
  {
    icon: "🏬",
    title: "Retail Security",
    description:
      "Loss prevention and customer-focused protection for shops, supermarkets, and hospitality businesses across Ireland.",
  },
  {
    icon: "🚧",
    title: "Construction Security",
    description:
      "Site protection, contractor access control, and perimeter monitoring for active build environments and high-risk locations.",
  },
  {
    icon: "📹",
    title: "CCTV Monitoring",
    description:
      "Smart surveillance and response support designed to improve situational awareness and deter risk before it escalates.",
  },
  {
    icon: "🚘",
    title: "Mobile Patrols",
    description:
      "Visible vehicle patrols for commercial estates, industrial zones, and property portfolios requiring regular monitoring.",
  },
] as const;

const stats = [
  { value: "24/7", label: "Monitoring & response" },
  { value: "100%", label: "Client-focused service" },
  { value: "Ireland", label: "Coverage nationwide" },
  { value: "1000+", label: "Security incidents managed" },
] as const;

const trustPoints = [
  "Fully vetted security personnel",
  "Responsive deployment across Ireland",
  "Tailored security plans for each site",
  "Clear communication and incident reporting",
] as const;

const locations = [
  "Dublin",
  "Cork",
  "Galway",
  "Limerick",
  "Waterford",
  "Kildare",
  "Kilkenny",
  "Wexford",
] as const;

const testimonials = [
  {
    quote:
      "Their team brought a calm, professional presence from day one. The site is safer, more organised, and far more secure than before.",
    name: "Operations Manager",
    company: "Commercial Property Group",
  },
  {
    quote:
      "We needed reliable event security for a high-profile festival. The team was punctual, professional, and highly attentive to every detail.",
    name: "Event Director",
    company: "Festival & Events Ireland",
  },
  {
    quote:
      "The response time, professionalism, and communication were exceptional. We would not hesitate to use them again for future projects.",
    name: "Head of Security",
    company: "Retail Group Ireland",
  },
] as const;

export default function Home() {
  return (
    <main className="bg-[#f4f6f8] text-slate-900">
      <header className="border-b border-slate-200 bg-[#0b1c2d] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <div>
            <p className="text-2xl font-black tracking-tight text-[#d8b36d]">
              HLS Security
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-300">
              Ireland
            </p>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
            <a href="#services" className="transition hover:text-[#d8b36d]">
              Services
            </a>
            <a href="#about" className="transition hover:text-[#d8b36d]">
              About
            </a>
            <a href="#coverage" className="transition hover:text-[#d8b36d]">
              Coverage
            </a>
            <a href="#testimonials" className="transition hover:text-[#d8b36d]">
              Reviews
            </a>
            <a href="#contact" className="transition hover:text-[#d8b36d]">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[#d8b36d] px-5 py-2.5 text-sm font-semibold text-[#0b1c2d] transition hover:bg-[#c79d52]"
          >
            Get a Quote
          </a>
        </div>
      </header>

      <section
        className="relative overflow-hidden text-white"
        style={{
          backgroundImage: "url('/Hls/images/security.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      >
        <div className="absolute inset-0 bg-[#0b1c2d]/75" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.25fr_0.75fr] lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f1d79a]">
              Trusted security services across Ireland
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Professional security solutions that protect people, property, and peace of mind.
            </h1>

            <p className="mt-6 max-w-xl text-lg text-slate-200">
              From static guarding to event security, we deliver reliable protection for businesses,
              public spaces, and high-risk environments with a focus on professionalism and rapid response.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-[#d8b36d] px-6 py-3.5 text-center text-sm font-bold text-[#0b1c2d] transition hover:bg-[#c79d52]"
              >
                Request a Quote
              </a>
              <a
                href="tel:+353000000000"
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-center text-sm font-bold text-white transition hover:border-[#d8b36d] hover:text-[#f1d79a]"
              >
                Call Now
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-200">
              <div>
                <span className="block text-2xl font-black text-[#f1d79a]">24/7</span>
                Emergency response
              </div>
              <div>
                <span className="block text-2xl font-black text-[#f1d79a]">100%</span>
                Tailored plans
              </div>
              <div>
                <span className="block text-2xl font-black text-[#f1d79a]">Nationwide</span>
                Irish coverage
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-sm">
            <div className="rounded-[1.5rem] bg-[#0d2339] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8b36d]">
                Security overview
              </p>
              <div className="mt-6 space-y-5">
                {stats.map((item) => (
                  <div key={item.label} className="flex items-center justify-between border-b border-slate-700 pb-4 last:border-b-0 last:pb-0">
                    <span className="text-sm text-slate-300">{item.label}</span>
                    <span className="text-2xl font-black text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="rounded-[2rem] bg-[#0b1c2d] p-8 text-white shadow-xl shadow-slate-300/40">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d8b36d]">
              Why choose us
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white">
              Security that feels dependable from the first call to the final report.
            </h2>
            <ul className="mt-8 space-y-4">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-slate-200">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#d8b36d] text-sm text-[#0b1c2d]">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8b6a2f]">
              Our approach
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0b1c2d] md:text-4xl">
              Protection built around risk, visibility, and response.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We work closely with clients to assess threat levels, identify vulnerable access points,
              and assign the right team, patrol pattern, and reporting standards for each environment.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="text-3xl">📍</div>
                <h3 className="mt-4 text-xl font-bold text-[#0b1c2d]">Site assessment</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Detailed evaluation of risk points, access control, and operational requirements.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="text-3xl">🧭</div>
                <h3 className="mt-4 text-xl font-bold text-[#0b1c2d]">Clear strategy</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  A practical security plan tailored to your site, schedule, and business goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#eaf0f4] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8b6a2f]">
              Our services
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0b1c2d] md:text-4xl">
              Reliable protection for every type of location.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4d8] text-2xl">
                  {service.icon}
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#0b1c2d]">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="coverage" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8b6a2f]">
              Nationwide coverage
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0b1c2d] md:text-4xl">
              Protecting businesses and communities across Ireland.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We support clients in major urban centres and regional locations with responsive deployments,
              flexible staffing, and reliable service continuity.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {locations.map((location) => (
                <span
                  key={location}
                  className="rounded-full border border-[#d8b36d]/60 bg-[#fffaf0] px-4 py-2 text-sm font-semibold text-[#0b1c2d]"
                >
                  {location}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#0b1c2d] p-8 text-white shadow-xl shadow-slate-300/40">
            <div className="rounded-[1.5rem] border border-white/10 bg-[#112d45] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8b36d]">
                Fast deployment
              </p>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm text-slate-300">Response window</p>
                  <p className="text-3xl font-black text-white">Under 2 hours</p>
                </div>
                <div>
                  <p className="text-sm text-slate-300">Operational coverage</p>
                  <p className="text-3xl font-black text-white">Public, retail, industrial</p>
                </div>
                <div>
                  <p className="text-sm text-slate-300">Service model</p>
                  <p className="text-3xl font-black text-white">Tailored, scalable staffing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-[#111f2d] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d8b36d]">
              Client feedback
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
              Trusted by businesses and event organisers across Ireland.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <div className="text-[#d8b36d] text-3xl">“</div>
                <p className="mt-2 text-base leading-7 text-slate-200">{item.quote}</p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-bold text-white">{item.name}</p>
                  <p className="text-sm text-slate-300">{item.company}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-[#0b1c2d] p-8 text-white shadow-xl shadow-slate-300/40">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d8b36d]">
              Contact us
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white">
              Ready to secure your site or event?
            </h2>

            <div className="mt-8 space-y-5 text-slate-200">
              <p>📞 +353 (0) 1 234 5678</p>
              <p>✉️ hello@integritysecurity.ie</p>
              <p>📍 Dublin, Cork, Galway, and nationwide</p>
            </div>
          </div>

          <form className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-[#d8b36d]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Company</label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-[#d8b36d]"
                  placeholder="Business name"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                <input
                  type="email"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-[#d8b36d]"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Phone</label>
                <input
                  type="tel"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-[#d8b36d]"
                  placeholder="Your phone number"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-slate-700">Project requirements</label>
              <textarea
                rows={5}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-[#d8b36d]"
                placeholder="Tell us about your site, event, or security needs..."
              />
            </div>

            <button
              type="submit"
              className="mt-6 rounded-full bg-[#d8b36d] px-6 py-3.5 text-sm font-bold text-[#0b1c2d] transition hover:bg-[#c79d52]"
            >
              Submit enquiry
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <p className="text-xl font-black tracking-tight text-[#0b1c2d]">HLS Security</p>
            <p>Professional security services across Ireland.</p>
          </div>
          <div className="flex gap-6">
            <a href="#services" className="hover:text-[#0b1c2d]">Services</a>
            <a href="#coverage" className="hover:text-[#0b1c2d]">Coverage</a>
            <a href="#contact" className="hover:text-[#0b1c2d]">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
