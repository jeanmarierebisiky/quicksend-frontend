import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Teams from "@/components/Teams";
import Adresses from "@/components/Adresses";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import  Info  from "@/components/Info";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Info />
      <Teams />
      <Adresses />
      <Contact />
      <Footer />

    </>
  );
}