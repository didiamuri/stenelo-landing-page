import {
  Header,
  Hero,
  About,
  Features,
  Advantages,
  Testimonials,
  Pricing,
  CallToAction,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Advantages />
        <Testimonials />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
