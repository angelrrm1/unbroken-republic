import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifest from "@/components/Manifest";
import Code from "@/components/Code";
import DropShowcase from "@/components/DropShowcase";
import EarnYourPlace from "@/components/EarnYourPlace";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Manifest/>
      <Code />
      <DropShowcase />
      <EarnYourPlace />
      <Footer />
    </>
  );
}