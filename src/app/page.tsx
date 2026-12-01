
import { redirect } from "next/navigation";
import { auth } from "@/auth";

import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import CategorySection from "@/components/home/CategorySection";
import BestSellersSection from "@/components/home/BestSellersSection";
import FragranceFinderSection from "@/components/home/FragranceFinderSection";
import HeritageSection from "@/components/home/HeritageSection";
import GiftingSection from "@/components/home/GiftingSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/layout/Footer";

export default async function Home() {
  const session = await auth();

  if (!session?.user) {
    redirect("/account");
  }

  return (
    <>
      <main>
        <HeroSection />
        <IntroSection />
        <CategorySection />
        <BestSellersSection />
        <HeritageSection />
        <GiftingSection />
        <NewsletterSection />
      </main>

      <Footer />
    </>
  );
}
