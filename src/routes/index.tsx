import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  Car,
  Wrench,
  Package,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
  Award,
  Users,
  ArrowRight,
} from "lucide-react";

import heroImage from "../assets/hero-dealership.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PEUGEOT JIJEL TENNOUN SERVICES | SARL TENNOUN Automobiles" },
      {
        name: "description",
        content:
          "Official Peugeot dealer and authorized service center in Jijel, Algeria. New car sales, certified maintenance, and genuine spare parts.",
      },
      { property: "og:title", content: "PEUGEOT JIJEL TENNOUN SERVICES" },
      {
        property: "og:description",
        content:
          "Official Peugeot dealer and authorized service center in Jijel, Algeria.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: LandingPage,
});

const PHONE_NUMBER = "034 47 36 52";
const PHONE_HREF = "tel:+21334473652";
const ADDRESS = "RP5R+2CF, Jijel, Algeria";
const MAPS_URL = "https://www.google.com/maps?q=RP5R%2B2CF%2C+Jijel%2C+Algeria&output=embed";
const MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=RP5R%2B2CF%2C+Jijel%2C+Algeria";

function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Bar */}
      <div className="bg-surface-subtle border-b border-border">
        <div className="container-tight flex flex-col items-center justify-between gap-2 py-2.5 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground sm:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {ADDRESS}
            </span>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              {PHONE_NUMBER}
            </a>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
          >
            <Phone className="h-3 w-3" />
            Call Now
          </a>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container-tight flex h-16 items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Car className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight text-foreground">
                PEUGEOT TENNOUN
              </p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Jijel Services
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 md:flex">
            {[
              { label: "Home", id: "hero" },
              { label: "About", id: "about" },
              { label: "Services", id: "services" },
              { label: "Location", id: "location" },
              { label: "Reviews", id: "reviews" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
            >
              <Phone className="h-4 w-4" />
              {PHONE_NUMBER}
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="border-t border-border bg-background md:hidden">
            <nav className="container-tight flex flex-col gap-1 py-3">
              {[
                { label: "Home", id: "hero" },
                { label: "About", id: "about" },
                { label: "Services", id: "services" },
                { label: "Location", id: "location" },
                { label: "Reviews", id: "reviews" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                >
                  {item.label}
                  <ChevronRight className="h-4 w-4" />
                </button>
              ))}
              <a
                href={PHONE_HREF}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <Phone className="h-4 w-4" />
                {PHONE_NUMBER}
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative flex min-h-[640px] items-center lg:min-h-[760px]">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Modern Peugeot dealership showroom in Jijel with electric blue lighting"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container-tight relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 backdrop-blur-sm">
              <Award className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Official Peugeot Dealer — Jijel
              </span>
            </div>

            <h1 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              THE FUTURE OF EXCELLENCE
            </h1>
            <p
              lang="ar"
              dir="rtl"
              className="mt-3 text-balance text-2xl font-semibold leading-snug text-foreground/90 sm:text-3xl md:text-4xl"
            >
              مستقبل التميز في عالم السيارات
            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Official Peugeot Dealer & Certified Maintenance Services in Jijel.
              Experience premium automotive care, genuine parts, and a trusted
              partnership for every journey.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={PHONE_HREF}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25"
              >
                <Wrench className="h-5 w-5" />
                Book Service / حجز صيانة
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://www.peugeot.dz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3.5 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-surface hover:text-foreground"
              >
                <Car className="h-5 w-5 text-primary" />
                Explore Models / استعراض السيارات
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-surface-subtle">
        <div className="container-tight">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                About Us / لمحة عنا
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Your Trusted Peugeot Partner in Jijel
              </h2>
              <p
                lang="ar"
                dir="rtl"
                className="mt-2 text-xl font-semibold text-muted-foreground"
              >
                شريككم الموثوق لسيارات بيجو في جيجل
              </p>

              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  SARL TENNOUN Automobiles is the official Peugeot dealer and
                  authorized service center in Jijel, Algeria. We are committed
                  to delivering excellence across every touchpoint — from new car
                  sales to certified after-sales service and genuine spare parts.
                </p>
                <p lang="ar" dir="rtl" className="text-foreground/80">
                  تعد شركة تنوون للسيارات الوكيل الرسمي لبيجو ومركز الخدمة المعتمد
                  في جيجل، الجزائر. نلتزم بتقديم التميز في كل نقطة تواصل — من بيع
                  السيارات الجديدة إلى خدمة ما بعد البيع المعتمدة والقطع الأصلية.
                </p>
                <p>
                  Our trained technicians, modern workshop, and customer-first
                  approach ensure that every Peugeot owner receives the premium
                  care their vehicle deserves.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { icon: ShieldCheck, label: "Authorized", ar: "معتمد" },
                  { icon: Users, label: "Trusted", ar: "موثوق" },
                  { icon: Award, label: "Premium", ar: "ممتاز" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-card p-4 text-center transition-transform hover:-translate-y-1"
                  >
                    <item.icon className="mx-auto h-6 w-6 text-primary" />
                    <p className="mt-2 text-sm font-semibold text-foreground">
                      {item.label}
                    </p>
                    <p lang="ar" dir="rtl" className="text-xs text-muted-foreground">
                      {item.ar}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
                <img
                  src={heroImage}
                  alt="Peugeot showroom interior"
                  className="h-64 w-full object-cover sm:h-80 lg:h-96"
                  loading="lazy"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground">
                    SARL TENNOUN Automobiles
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Official Peugeot — Jijel, Algeria
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-primary">
                    <MapPin className="h-4 w-4" />
                    <span>{ADDRESS}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-background">
        <div className="container-tight">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Services / خدماتنا
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Complete Peugeot Care Under One Roof
            </h2>
            <p
              lang="ar"
              dir="rtl"
              className="mt-2 text-lg text-muted-foreground"
            >
              رعاية شاملة لسيارات بيجو في مكان واحد
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Car,
                title: "Official Car Sales",
                ar: "بيع السيارات الجديدة",
                description:
                  "Discover the latest Peugeot models with official warranty, competitive financing, and expert guidance.",
                arDesc:
                  "اكتشف أحدث موديلات بيجو مع الضمان الرسمي والتمويل التنافسي والإرشاد الخبير.",
              },
              {
                icon: Wrench,
                title: "After-Sales Service & Garage",
                ar: "صيانة وإصلاح السيارات",
                description:
                  "Certified maintenance, diagnostics, and repairs using Peugeot-approved tools and procedures.",
                arDesc:
                  "صيانة معتمدة وتشخيص وإصلاح باستخدام أدوات وإجراءات بيجو المعتمدة.",
              },
              {
                icon: Package,
                title: "Genuine Spare Parts Store",
                ar: "قطع غيار أصلية",
                description:
                  "Original Peugeot spare parts and accessories to keep your vehicle performing at its best.",
                arDesc:
                  "قطع غيار وإكسسوارات بيجو الأصلية للحفاظ على أداء سيارتك في أفضل حالاته.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:bg-surface hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 transition-transform group-hover:scale-150" />
                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p
                    lang="ar"
                    dir="rtl"
                    className="mt-1 text-base font-medium text-primary"
                  >
                    {service.ar}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <p
                    lang="ar"
                    dir="rtl"
                    className="mt-2 text-sm leading-relaxed text-muted-foreground"
                  >
                    {service.arDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section id="location" className="section-padding bg-surface-subtle">
        <div className="container-tight">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Location & Contact / الموقع والتواصل
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Visit Our Showroom in Jijel
            </h2>
            <p
              lang="ar"
              dir="rtl"
              className="mt-2 text-lg text-muted-foreground"
            >
              زوروا معرضنا في جيجل
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {/* Contact Info Cards */}
            <div className="space-y-4 lg:col-span-1">
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Address / العنوان</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{ADDRESS}</p>
                  </div>
                </div>
              </div>

              <a
                href={PHONE_HREF}
                className="block rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Phone / الهاتف</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{PHONE_NUMBER}</p>
                    <p className="mt-2 text-xs font-medium text-primary">Tap to call / اضغط للاتصال</p>
                  </div>
                </div>
              </a>

              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Business Hours / أوقات العمل
                    </h3>
                    <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                      <p className="flex justify-between gap-4">
                        <span>Sat — Thu</span>
                        <span>08:00 — 17:00</span>
                      </p>
                      <p className="flex justify-between gap-4">
                        <span>Friday</span>
                        <span>Closed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-video w-full bg-surface">
                  <iframe
                    title="SARL TENNOUN Automobiles location in Jijel, Algeria"
                    src={MAPS_URL}
                    className="absolute inset-0 h-full w-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-border p-4">
                  <p className="text-sm text-muted-foreground">
                    RP5R+2CF, Jijel, Algeria
                  </p>
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                  >
                    Open in Maps
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="section-padding bg-background">
        <div className="container-tight">
          <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 text-center shadow-xl shadow-primary/5 sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Star className="h-8 w-8 fill-primary text-primary" />
            </div>
            <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Rated by Our Customers
            </h2>
            <p
              lang="ar"
              dir="rtl"
              className="mt-2 text-lg text-muted-foreground"
            >
              تقييم عملائنا
            </p>

            <div className="mt-8 flex flex-col items-center gap-4">
              <div className="text-6xl font-extrabold tracking-tight text-foreground sm:text-7xl">
                4.5<span className="text-3xl text-muted-foreground sm:text-4xl">/5</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-8 w-8 fill-primary text-primary"
                    aria-hidden="true"
                  />
                ))}
                <Star
                  className="h-8 w-8 fill-primary/50 text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Based on customer feedback and reviews
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Service Quality", ar: "جودة الخدمة", value: "4.6" },
                { label: "Staff Professionalism", ar: "احترافية الموظفين", value: "4.5" },
                { label: "Facility Cleanliness", ar: "نظافة المنشأة", value: "4.4" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-surface p-4"
                >
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{stat.label}</p>
                  <p lang="ar" dir="rtl" className="text-xs text-muted-foreground">
                    {stat.ar}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden bg-primary py-16">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="container-tight relative z-10 text-center">
          <h2 className="text-balance text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to Experience Peugeot Excellence?
          </h2>
          <p
            lang="ar"
            dir="rtl"
            className="mx-auto mt-3 max-w-xl text-lg text-primary-foreground/90"
          >
            هل أنتم مستعدون لتجربة تميز بيجو؟
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3.5 text-base font-semibold text-foreground transition-all hover:bg-background/90 hover:shadow-xl"
            >
              <Phone className="h-5 w-5" />
              Call {PHONE_NUMBER}
            </a>
            <button
              onClick={() => scrollTo("services")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-transparent px-6 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10"
            >
              View Services
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface-subtle py-12">
        <div className="container-tight">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <Car className="h-5 w-5" />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-bold tracking-tight text-foreground">
                    PEUGEOT TENNOUN
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Jijel Services
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                SARL TENNOUN Automobiles — Official Peugeot dealer and
                authorized service center in Jijel, Algeria.
              </p>
              <p
                lang="ar"
                dir="rtl"
                className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground"
              >
                شركة تنوون للسيارات — الوكيل الرسمي لبيجو ومركز الخدمة المعتمد في
                جيجل، الجزائر.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground">Quick Links</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {[
                  { label: "Home", id: "hero" },
                  { label: "About", id: "about" },
                  { label: "Services", id: "services" },
                  { label: "Location", id: "location" },
                  { label: "Reviews", id: "reviews" },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className="transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground">Contact</h4>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{ADDRESS}</span>
                </li>
                <li>
                  <a
                    href={PHONE_HREF}
                    className="flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    {PHONE_NUMBER}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Sat — Thu: 08:00 — 17:00</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
            <p>
              <p>
                © {new Date().getFullYear()} SARL TENNOUN Automobiles. All rights reserved. | Created By Moncef Boucheloukh
              </p>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
