import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyCuarzo from "./components/WhyCuarzo";
import Services from "./components/Services";
import ValueProp from "./components/ValueProp";
import Products from "./components/Products";
import Team from "./components/Team";
import CustomWork from "./components/CustomWork";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <WhyCuarzo />
        <Services />
        <ValueProp />
        <Products />
        <Team />
        <CustomWork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
