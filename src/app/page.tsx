import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Rooms from "@/components/Rooms";

export default function Home() {
  return (
    <main>
     <Navbar />
     <Hero />
     <Features />
     <Rooms />
     <Footer />
    </main>
  );
}