import { useMeta } from '../hooks/useMeta';
import PageHeader from '../components/PageHeader';
import GalleryComponent from '../components/Gallery';

export default function GalleryPage() {
  useMeta({
    title: 'Before & After Gallery | Luminé Aesthetic Clinic',
    description: 'View real before and after results from Luminé clients. See transformations from skin rejuvenation, acne treatment, wrinkle reduction and more.',
  });

  return (
    <>
      <PageHeader
        title="Before & After"
        subtitle="Real results from our satisfied clients"
      />
      <GalleryComponent />
    </>
  );
}
