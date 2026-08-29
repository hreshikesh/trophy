import { X } from 'lucide-react';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import { MagneticButton } from '../shared/MagneticButton';
import type { TrophyItem } from '../shared/types';

interface Props {
  project: TrophyItem | null;
  onClose: () => void;
}

export function ArchiveModal({ project, onClose }: Props) {
  if (!project) return null;
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(10,10,9,0.92)', backdropFilter: 'blur(16px)' }}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#111110] border border-[#2d2d29] p-6 sm:p-10 overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-[#8C8C87] hover:text-white transition-colors">
          <X size={24} />
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-[#090908] p-6 flex items-center justify-center border border-[#232320]">
            <img
              src={project.image}
              alt={project.title}
              className="max-h-[420px] w-auto object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
            />
          </div>

          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
              {project.category.toUpperCase()} — {project.year}
            </div>
            <h3
              className="mt-3"
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                color: C.white,
                lineHeight: 1.05,
              }}
            >
              {project.title}
            </h3>
            <div className="mt-2 text-sm" style={{ fontFamily: FONT_MONO, color: C.gold }}>
              COMMISSIONED BY: {project.client}
            </div>

            <p className="mt-6 text-sm" style={{ fontFamily: FONT_BODY, color: C.grey, lineHeight: 1.7 }}>
              {project.description}
            </p>

            <div className="mt-6 pt-6 border-t border-[#232320]">
              <div style={{ fontFamily: FONT_MONO, fontSize: '10.5px', letterSpacing: '0.14em', color: C.grey }}>MATERIALS & FINISH</div>
              <div className="mt-2 text-sm text-[#F2F1EC]" style={{ fontFamily: FONT_BODY }}>
                {project.materials}
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton onClick={onClose} style={{ padding: '12px 24px' }}>
                CLOSE CASE STUDY
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}