import Hero from "../components/Hero";
import TrustBar from "../components/TrustBar";
import MainServices from "../components/MainServices";
import HowWeWork from "../components/HowWeWork";
import WhyChooseUs from "../components/WhyChooseUs";
import CoverageArea from "../components/CoverageArea";
import ReviewsCarousel from "../components/ReviewsCarousel";
import HomeFaq from "../components/HomeFaq";
import FinalCTA from "../components/FinalCTA";
import type { Locale } from "../lib/i18n";

// Portada (/ y /ca): la misma en los dos idiomas, sección a sección.
export default function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <section className="relative z-10 space-y-12 pb-16">
        <TrustBar locale={locale} />
        <MainServices locale={locale} />
        <HowWeWork locale={locale} />
        <WhyChooseUs locale={locale} />
        <CoverageArea locale={locale} />
        <ReviewsCarousel locale={locale} />
        <HomeFaq locale={locale} />
        <FinalCTA locale={locale} />
      </section>
    </>
  );
}
