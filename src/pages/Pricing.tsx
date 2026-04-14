import { useMeta } from '../hooks/useMeta';
import PageHeader from '../components/PageHeader';
import PricingComponent from '../components/Pricing';

export default function PricingPage() {
  useMeta({
    title: 'Pricing | Luminé Aesthetic Clinic',
    description: 'Transparent pricing for all Luminé aesthetic treatments. Choose from single sessions, course packages, or annual memberships. Book a consultation for a personalised quote.',
  });

  return (
    <>
      <PageHeader
        title="Pricing"
        subtitle="Transparent pricing for all our premium treatments"
      />
      <PricingComponent />
    </>
  );
}
