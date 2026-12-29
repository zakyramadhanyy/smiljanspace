import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Events from "@/components/Events";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Locations from "@/components/Locations";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <Events />
        <Menu />
        <Gallery />
        <Locations />
      </main>
      <Footer />
    </>
  );
}
