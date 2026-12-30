import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, ArrowRight, PlayCircle } from 'lucide-react';
import { DISTRICTS, IMAGES } from '../data/krishiData';
import type { FarmerProfile } from '../types';
import SafeImage from './SafeImage';

interface AuthViewProps {
  profile: FarmerProfile;
  onStartDemo: () => void;
  onEnterPreview: (name: string, districtId: string) => void;
  onBack: () => void;
}

export default function AuthView({
  profile,
  onStartDemo,
  onEnterPreview,
  onBack,
}: AuthViewProps) {
  const [name, setName] = useState(profile.name);
  const [districtId, setDistrictId] = useState(profile.districtId);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onEnterPreview(name.trim() || 'Demo Farmer', districtId);
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] dark:bg-[#0E1411] text-[#261810] dark:text-[#ECF1EE] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[920px] rounded-2xl overflow-hidden border border-[#E5DDD0] dark:border-[#24302A] bg-white dark:bg-[#131A16] shadow-xl grid md:grid-cols-12">
        {/* Left Visual Brand Column */}
        <div className="md:col-span-5 relative bg-[#261810] text-white p-8 flex flex-col justify-between min-h-[260px]">
          <SafeImage
            src={IMAGES.hero}
            alt="Karnataka green terraced paddy fields"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            fallbackLabel="Krishi Mithra"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#261810]/85 via-[#261810]/70 to-[#1B5E3A]/85"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <p className="font-display text-2xl font-bold tracking-tight">
              <span className="text-[#F0CB4E]">Krishi</span>{' '}
              <span className="text-[#B8DFC0] font-medium">Mithra</span>
            </p>
            <p className="mt-2 text-sm text-white/85">
              The Future of Smart Farming
            </p>
          </div>

          <div className="relative z-10 mt-8">
            <p className="text-xs font-medium text-[#F0CB4E]">
              Instant Preview Mode
            </p>
            <p className="mt-1 text-sm text-white/85 leading-relaxed">
              Explore every redesigned farming tool with zero account signup required.
            </p>
          </div>
        </div>

        {/* Right Form & Demo Column */}
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#261810] dark:text-[#ECF1EE]">
                Enter Krishi Mithra
              </h1>
              <p className="mt-1 text-xs text-[#5C4E44] dark:text-[#9AA89E]">
                Preview screen · Real password login stays on your Express/MongoDB backend
              </p>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E] hover:text-[#261810] dark:hover:text-[#ECF1EE] shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>

          {/* Primary One-Click Demo Button */}
          <button
            type="button"
            onClick={onStartDemo}
            className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E8C547] text-[#261810] font-semibold text-sm hover:bg-[#F2D362] transition-colors cursor-pointer"
          >
            <PlayCircle className="w-5 h-5" />
            <span>Continue as Guest / Demo</span>
          </button>

          <div className="flex items-center gap-3 text-xs text-[#7E7065] dark:text-[#7E8E84]">
            <span className="flex-1 h-px bg-[#E5DDD0] dark:bg-[#24302A]" />
            <span>or personalize your preview</span>
            <span className="flex-1 h-px bg-[#E5DDD0] dark:bg-[#24302A]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="preview-name"
                className="block text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E] mb-1"
              >
                Farmer name
              </label>
              <input
                id="preview-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Kumar"
                className="w-full h-11 px-3.5 text-sm rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]"
              />
            </div>

            <div>
              <label
                htmlFor="preview-district"
                className="block text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E] mb-1"
              >
                Karnataka district
              </label>
              <select
                id="preview-district"
                value={districtId}
                onChange={(e) => setDistrictId(e.target.value)}
                className="w-full h-11 px-3.5 text-sm rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]"
              >
                {DISTRICTS.map((dist) => (
                  <option key={dist.id} value={dist.id}>
                    {dist.name} ({dist.nameKn})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B5E3A] text-white font-semibold text-sm hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors cursor-pointer"
            >
              <span>Open Preview Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-[11px] text-[#7E7065] dark:text-[#7E8E84] leading-relaxed">
            Changes stay strictly in your browser&apos;s local storage so you can safely test every screen, crop plan, and calculator.
          </p>
        </div>
      </div>
    </div>
  );
}
