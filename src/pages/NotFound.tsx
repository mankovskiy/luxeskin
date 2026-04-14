import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useMeta } from '../hooks/useMeta';

export default function NotFound() {
  useMeta({
    title: '404 – Page Not Found | Luminé Aesthetic Clinic',
    description: 'The page you are looking for could not be found. Return to the Luminé Aesthetic Clinic homepage.',
  });

  return (
    <div className="py-32 bg-white flex items-center justify-center px-4 min-h-[60vh]">
      <div className="text-center">
        <h1 className="text-6xl font-light text-accent mb-4">404</h1>
        <p className="text-2xl font-light text-gray-600 mb-8">Page Not Found</p>
        <p className="text-gray-500 mb-12 max-w-md mx-auto">
          We couldn't find the page you're looking for. It may have been moved or deleted.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-lg font-light hover:bg-accent/90 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
