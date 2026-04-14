import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

const Home = lazy(() => import("./pages/Home"));
const ServicesPage = lazy(() => import("./pages/Services"));
const AboutPage = lazy(() => import("./pages/About"));
// const TechnologyPage = lazy(() => import('./pages/Technology'));
const GalleryPage = lazy(() => import("./pages/Gallery"));
const TestimonialsPage = lazy(() => import("./pages/Testimonials"));
const PricingPage = lazy(() => import("./pages/Pricing"));
const BookingPage = lazy(() => import("./pages/Booking"));
const ContactPage = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen bg-primary"
          aria-busy="true"
          aria-label="Loading page"
        />
      }
    >
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          {/* <Route path="/technology" element={<TechnologyPage />} /> */}
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
