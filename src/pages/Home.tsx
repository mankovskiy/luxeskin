import { lazy, Suspense } from "react";
import { useMeta } from "../hooks/useMeta";
import Hero from "../components/Hero";
import { useLazySection } from "../hooks/useLazySection";

const Services = lazy(() => import("../components/Services"));
const About = lazy(() => import("../components/About"));
// const Technology = lazy(() => import("../components/Technology"));
const Gallery = lazy(() => import("../components/Gallery"));
const Testimonials = lazy(() => import("../components/Testimonials"));
const Pricing = lazy(() => import("../components/Pricing"));

function LazySection({
  children,
  minHeight = "400px",
}: {
  children: React.ReactNode;
  minHeight?: string;
}) {
  const { ref, isVisible } = useLazySection("300px");
  return (
    <div ref={ref} style={{ minHeight: isVisible ? undefined : minHeight }}>
      {isVisible && (
        <Suspense fallback={<div style={{ minHeight }} aria-hidden="true" />}>
          {children}
        </Suspense>
      )}
    </div>
  );
}

export default function Home() {
  useMeta({
    title: "Luminé Aesthetic Clinic | Advanced Aesthetic Treatments UK",
    description:
      "Luminé is a leading UK aesthetic clinic offering laser hair removal, skin treatments, anti-ageing procedures and facials. Book your consultation today.",
  });

  return (
    <>
      <Hero />
      <Suspense
        fallback={<div className="py-20 bg-white" aria-hidden="true" />}
      >
        <Services />
      </Suspense>
      <LazySection minHeight="500px">
        <About />
      </LazySection>
      {/* <LazySection minHeight="400px">
        <Technology />
      </LazySection> */}
      <LazySection minHeight="600px">
        <Gallery />
      </LazySection>
      <LazySection minHeight="500px">
        <Testimonials />
      </LazySection>
      <LazySection minHeight="500px">
        <Pricing />
      </LazySection>
    </>
  );
}
