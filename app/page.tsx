import Header from "@/components/site/header";
import Intro from "@/components/site/intro";
import Reels from "@/components/site/reels";
import MoreWork from "@/components/site/more-work";
import Experience from "@/components/site/experience";
import Toolkit from "@/components/site/toolkit";
import Contact from "@/components/site/contact";
import Footer from "@/components/site/footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Reels />
        <MoreWork />
        <Experience />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
