import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Rooms from "@/components/Rooms";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main>
     <Navbar />
     <Hero />
     <Features />
     <Rooms />
     <Gallery />
     <Testimonials />
     <Footer />
    </main>
  );
}