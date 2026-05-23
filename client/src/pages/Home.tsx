import { useEffect, useState } from "react";
import { LoadingScreen } from "../components/LoadingScreen";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Services } from "../components/Services";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { Testimonials } from "../components/Testimonials";
import { Team } from "../components/Team";
import { BookingModal, BookingSection } from "../components/Booking";
import { Gallery } from "../components/Gallery";
import { FAQ } from "../components/FAQ";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { FloatingBookButton } from "../components/FloatingBookButton";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [bookOpen, setBookOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <LoadingScreen visible={loading} onDone={() => undefined} />
      {!loading && (
        <>
          <Navbar onBook={() => setBookOpen(true)} />
          <FloatingBookButton onClick={() => setBookOpen(true)} />
          <BookingModal open={bookOpen} onClose={() => setBookOpen(false)} />
          <main id="main">
            <Hero onBook={() => setBookOpen(true)} onExplore={scrollToServices} />
            <About />
            <Services onBook={() => setBookOpen(true)} />
            <WhyChooseUs />
            <Testimonials />
            <Team />
            <BookingSection onOpen={() => setBookOpen(true)} />
            <Gallery />
            <FAQ />
            <Contact />
            <Footer />
          </main>
        </>
      )}
    </>
  );
}
