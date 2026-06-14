import About from "./components/layout/About";
import Contact from "./components/layout/Contact";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import Hero from "./components/layout/Hero";
import Portfolio from "./components/layout/Portfolio";
import Services from "./components/layout/Workflow";
import Skills from "./components/layout/Skills";

function App(){
  return(
    <>
    <Header />
    <Hero />
    <About />
    <Skills />
    <Services />
    <Portfolio />
    <Contact />
    <Footer /> 
    </>
  )
}
export default App;