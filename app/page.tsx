import CommerceBackbone from "@/components/CommerceBackbone";
import ConferenceHero from "@/components/ConferenceHero";
import EnterpriseShowcase from "@/components/EnterpriseShowcase";
import HeroCTA from "@/components/HeroCTA";
import LogoMarquee from "@/components/LogoMarquee";
import Navbar from "@/components/Navbar";
import StripeHeroBackground from "@/components/StripeHeroBackground";

export default function Home() {
  return (
    <>
      <Navbar />
      <main
        style={{
          position: "relative",
          minHeight: "100vh",
          background: "#f6f9fc",
          overflow: "hidden",
        }}
      >
        <StripeHeroBackground />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "120px 80px",
            maxWidth: "1000px",
          }}
        >
          <h1
            style={{
              fontSize: "64px",
              fontWeight: 500,
              lineHeight: 1.1,
            }}
          >
            Financial infrastructure to grow your revenue.
          </h1>
          <HeroCTA />
        </div>

        <LogoMarquee />
      </main>
      <ConferenceHero />
      <CommerceBackbone />
      <EnterpriseShowcase/>
    </>
  );
}
