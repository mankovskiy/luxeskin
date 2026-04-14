import { useMeta } from '../hooks/useMeta';
import PageHeader from '../components/PageHeader';
import TestimonialsComponent from '../components/Testimonials';

export default function TestimonialsPage() {
  useMeta({
    title: 'Client Testimonials | Luminé Aesthetic Clinic',
    description: 'Read genuine reviews from Luminé clients across the UK. Discover what our customers say about their laser, skin, and anti-ageing treatment experiences.',
  });

  return (
    <>
      <PageHeader
        title="Testimonials"
        subtitle="What our clients say about their experience with us"
      />
      <TestimonialsComponent />
    </>
  );
}
