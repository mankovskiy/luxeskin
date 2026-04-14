import { useMeta } from '../hooks/useMeta';
import PageHeader from '../components/PageHeader';
import BookingForm from '../components/BookingForm';

export default function BookingPage() {
  useMeta({
    title: 'Book a Consultation | Luminé Aesthetic Clinic',
    description: 'Book your free aesthetic consultation at Luminé. Our team will create a personalised treatment plan and get in touch within 24 hours.',
  });

  return (
    <>
      <PageHeader
        title="Book a Consultation"
        subtitle="Take the first step towards your aesthetic goals. Our team will be in touch within 24 hours."
      />
      <BookingForm />
    </>
  );
}
