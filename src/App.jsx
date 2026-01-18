import { BrowserRouter } from "react-router-dom";
import { About, Experience, Hero, Navbar, Tech, Works, StarsCanvas, Footer } from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary overflow-x-hidden w-full'>
        <StarsCanvas />
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center min-h-screen w-full'>
          <Navbar />
          <Hero />
        </div>
        <div className='relative z-10 w-full flex flex-col items-center gap-32 md:gap-44 lg:gap-52'>
          <About />
          <Experience />
          <Tech />
          <Works />
        </div>

        <div className='h-[500px] w-full relative z-10 bg-transparent' />

        <div className='w-full relative z-10'>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
