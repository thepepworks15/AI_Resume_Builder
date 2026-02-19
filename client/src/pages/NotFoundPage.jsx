import { Link } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import GlassButton from '../components/ui/GlassButton';

export default function NotFoundPage() {
  return (
    <PageWrapper>
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-slide-up">
          <h1 className="text-8xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            404
          </h1>
          <p className="text-white/50 mt-3 mb-6">Page not found</p>
          <Link to="/">
            <GlassButton>Go Home</GlassButton>
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
