import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ShieldCheck, Users, UserPlus, MapPin } from "lucide-react";
import { SEO_LANDING_MAP, SEO_LANDING_PAGES } from "@/data/seoLocations";

interface SeoLandingPageProps {
  slug: string;
}

export default function SeoLandingPage({ slug }: SeoLandingPageProps) {
  const config = SEO_LANDING_MAP[slug] || SEO_LANDING_PAGES[0];
  const canonicalUrl = `https://rishtamatrimony.vercel.app${config.path}`;
  const cityPages = SEO_LANDING_PAGES.filter((p) => p.kind === "city");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{config.title}</title>
        <meta name="description" content={config.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>

      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-b from-primary/10 via-cream/60 to-background -mt-16 pt-28 pb-14 px-4 border-b">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Halal &amp; Privacy-Protected Muslim Matrimony</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              {config.h1}
            </h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              {config.subtitle}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="rounded-full h-12 px-7">
                <Link to={config.ctaProfilesPath}>
                  <Users className="w-5 h-5" />
                  {config.ctaProfilesLabel}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full h-12 px-7">
                <Link to="/register">
                  <UserPlus className="w-5 h-5" />
                  Free Muslim Matrimony Registration
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Card className="border-border/80 shadow-sm">
              <CardContent className="p-6 md:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-foreground">
                  Why Choose Rishta Matrimony {config.cityName ? `in ${config.cityName}` : "Across India"}?
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {config.communityContext}
                </p>
                <ul className="grid sm:grid-cols-2 gap-3 pt-2">
                  {config.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div>
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Explore Muslim Matrimony Across Major Indian Cities</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {cityPages.map((city) => (
                  <Link
                    key={city.slug}
                    to={city.path}
                    className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
                      city.slug === config.slug
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border hover:border-primary/60 hover:text-primary"
                    }`}
                  >
                    Muslim Matrimony in {city.cityName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
