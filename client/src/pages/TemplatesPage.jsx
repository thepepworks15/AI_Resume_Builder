import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import Navbar from '../components/layout/Navbar';
import TemplateGallery from '../components/templates/TemplateGallery';
import useResumeStore from '../store/resumeStore';
import MockCheckoutModal from '../components/payment/MockCheckoutModal';

export default function TemplatesPage() {
  const navigate = useNavigate();
  const createResume = useResumeStore((s) => s.createResume);

  const handleSelect = async (templateId) => {
    const resume = await createResume(templateId);
    navigate(`/editor/${resume._id}`);
  };

  return (
    <PageWrapper>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-10 animate-slide-up">
          <h1 className="text-3xl font-bold text-white">Choose a Template</h1>
          <p className="text-white/40 text-sm mt-2">Pick a template to start building your resume.</p>
        </div>
        <TemplateGallery onSelect={handleSelect} />
      </div>
      <MockCheckoutModal />
    </PageWrapper>
  );
}
