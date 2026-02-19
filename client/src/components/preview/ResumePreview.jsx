import { useRef, useState } from 'react';
import { HiOutlineDownload, HiOutlineZoomIn, HiOutlineZoomOut } from 'react-icons/hi';
import toast from 'react-hot-toast';
import useResumeStore from '../../store/resumeStore';
import useUiStore from '../../store/uiStore';
import GlassButton from '../ui/GlassButton';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import ExecutiveTemplate from './templates/ExecutiveTemplate';

const TEMPLATES = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
};

export default function ResumePreview() {
  const activeResume = useResumeStore((s) => s.activeResume);
  const { previewZoom, setPreviewZoom } = useUiStore();
  const previewRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  if (!activeResume) return null;

  const TemplateComponent = TEMPLATES[activeResume.templateId] || ModernTemplate;

  const handleDownload = () => {
    const element = previewRef.current;
    if (!element || downloading) return;
    setDownloading(true);

    try {
      // Gather all stylesheets from the current page
      const stylesheets = Array.from(document.styleSheets)
        .map((sheet) => {
          try {
            return Array.from(sheet.cssRules)
              .map((rule) => rule.cssText)
              .join('\n');
          } catch {
            // External stylesheets may throw SecurityError
            return sheet.href ? `@import url("${sheet.href}");` : '';
          }
        })
        .join('\n');

      const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${activeResume.title || 'Resume'}</title>
  <style>
    ${stylesheets}
    @media print {
      body { margin: 0; padding: 0; }
      @page { size: A4; margin: 0; }
    }
    body {
      margin: 0;
      padding: 0;
      background: white;
      font-family: 'Inter', system-ui, sans-serif;
    }
    .resume-container {
      width: 794px;
      min-height: 1123px;
      margin: 0 auto;
      background: white;
    }
  </style>
</head>
<body>
  <div class="resume-container">
    ${element.innerHTML}
  </div>
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 300);
    };
  <\/script>
</body>
</html>`;

      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        toast.error('Pop-up blocked. Please allow pop-ups and try again.');
        setDownloading(false);
        return;
      }

      printWindow.document.write(htmlContent);
      printWindow.document.close();

      toast.success('Print dialog opened — select "Save as PDF" to download.');
    } catch (err) {
      console.error('PDF generation failed:', err);
      toast.error('PDF download failed. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Controls */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/8 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewZoom(Math.max(0.4, previewZoom - 0.1))}
            className="text-white/50 hover:text-white transition-colors"
          >
            <HiOutlineZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs text-white/40 w-12 text-center">{Math.round(previewZoom * 100)}%</span>
          <button
            onClick={() => setPreviewZoom(Math.min(1.5, previewZoom + 0.1))}
            className="text-white/50 hover:text-white transition-colors"
          >
            <HiOutlineZoomIn className="w-4 h-4" />
          </button>
        </div>
        <GlassButton size="sm" onClick={handleDownload} loading={downloading}>
          <HiOutlineDownload className="w-4 h-4" /> Download PDF
        </GlassButton>
      </div>

      {/* Preview area */}
      <div className="flex-1 overflow-auto p-6 flex justify-center">
        <div
          style={{ transform: `scale(${previewZoom})`, transformOrigin: 'top center' }}
          className="transition-transform"
        >
          <div
            ref={previewRef}
            className="w-[794px] min-h-[1123px] bg-white shadow-2xl"
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
          >
            <TemplateComponent data={activeResume} />
          </div>
        </div>
      </div>
    </div>
  );
}
