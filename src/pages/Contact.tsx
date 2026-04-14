import { useMeta } from '../hooks/useMeta';
import PageHeader from '../components/PageHeader';
import ContactComponent from '../components/Contact';

export default function ContactPage() {
  useMeta({
    title: 'Contact Us | Luminé Aesthetic Clinic',
    description: 'Contact Luminé Aesthetic Clinic. Call us, email, or visit our clinic at 123 Bond Street, London. We respond within 24 hours.',
  });

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Get in touch with our team"
      />
      <ContactComponent />
    </>
  );
}
