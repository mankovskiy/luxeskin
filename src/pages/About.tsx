import { useMeta } from '../hooks/useMeta';
import PageHeader from '../components/PageHeader';
import AboutComponent from '../components/About';

export default function AboutPage() {
  useMeta({
    title: 'About Us | Luminé Aesthetic Clinic',
    description: 'Learn about Luminé – over 15 years of aesthetic medicine expertise, CQC registered, and committed to delivering natural-looking results across the UK.',
  });

  return (
    <>
      <PageHeader
        title="About Luminé"
        subtitle="Discover our story, expertise, and commitment to excellence"
      />
      <AboutComponent />
    </>
  );
}
