import Contact from "@/components/Contact";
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
     <section id="home">
        <Hero />
               </section>
                <section id="features" className="section fade-up">
         <Features />
               </section>
                <section id="rooms" className="section fade-up">
            <Rooms />
             </section>
               <section id="gallery" className="section fade-up">
               <Gallery />
               </section>
                <section id="testimonials" className="section fade-up">
                    <Testimonials />
                </section>
                <section id="contact" className="section fade-up">
                    <Contact />
                </section>
                 <Footer />
    </main>
  );
}