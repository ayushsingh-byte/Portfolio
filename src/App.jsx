import { BrowserRouter } from "react-router-dom";
import { About, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas, Footer } from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary overflow-x-hidden w-full'>
        <StarsCanvas />
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center min-h-screen w-full'>
          <Navbar />
          <Hero />
        </div>
        <div className='w-full flex flex-col items-center gap-32 md:gap-44 lg:gap-52'>
          <About />
          <Experience />
          <Tech />
          <Works />
        </div>
        <div className='h-80 md:h-96 lg:h-[500px] w-full'></div>
        <div className='w-full'>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
