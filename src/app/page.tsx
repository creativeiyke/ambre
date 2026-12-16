import { HomeCheck } from "@/components/HomeCheck";
import { Hero, Loader, Nav } from "@/components/Intro";
import { Product } from "@/components/Product";
import { Rooms } from "@/components/Rooms";
import { Aftercare, FinalCta, Footer, InstallWeek, OldWay, Receipt, Stats, Testimonial } from "@/components/Story";

export default function Page() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Rooms />
        <Product />
        <HomeCheck />
        <InstallWeek />
        <Receipt />
        <OldWay />
        <Aftercare />
        <Testimonial />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
