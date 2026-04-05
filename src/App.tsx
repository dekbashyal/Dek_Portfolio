import { useEffect } from 'react';
import { useLocation, createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Explore } from './components/Explore';
import RootLayout from './components/RootLayout';
import Home from './home/Home';
import { Services } from './components/sections/Services';


function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export default function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'hero',
          element: <Hero />
        },
        {
          path: 'about',
          element: <About />
        },
        {
          path: 'services',
          element: <Services />
        },
        {
          path: 'projects',
          element: <Projects />
        },
        {
          path: 'experience',
          element: <Experience />
        },
        {
          path: 'contact',
          element: <Contact />
        },
        {
          path: 'explore',
          element: <Explore />
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

