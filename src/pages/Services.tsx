import { useMeta } from '../hooks/useMeta';
import PageHeader from '../components/PageHeader';
import ServicesComponent from '../components/Services';

export default function ServicesPage() {
  useMeta({
    title: 'Services | Luminé Aesthetic Clinic',
    description: "Explore Luminé's premium aesthetic treatments: laser hair removal, skin treatments, anti-ageing procedures, and facials.",
  });

  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Premium aesthetic treatments tailored to your unique needs"
      />
      <ServicesComponent />
    </>
  );
}
