'use client';

import { SignatureData } from '../types/signature';

interface SignaturePreviewProps {
  signatureData: SignatureData;
  previewRef: React.RefObject<HTMLDivElement | null>;
}

export default function SignaturePreview({ signatureData, previewRef }: SignaturePreviewProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-gray-800">معاينة التوقيع</h2>
      <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-3 sm:p-6 min-h-[300px] sm:min-h-[400px]">
        <div ref={previewRef} className="signature-preview" dir="ltr">
          {/* Top Section: Logo and Text Side by Side */}
          <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-6 mb-4 sm:mb-6">
            {/* Logo on the left */}
            {signatureData.logo && (
              <div className="shrink-0 w-full sm:w-auto">
                <img src={signatureData.logo} alt="Logo" className="h-16 sm:h-20 object-contain mx-auto sm:mx-0" />
              </div>
            )}

            {/* Text Information on the right */}
            <div className="text-left flex-1 w-full">
              {signatureData.name && (
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1.5 sm:mb-2">{signatureData.name}</h3>
              )}
              {signatureData.position && (
                <p className="text-base sm:text-lg font-bold text-blue-600 mb-1">{signatureData.position}</p>
              )}
              {signatureData.jobDescription && (
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">{signatureData.jobDescription}</p>
              )}

              {/* Contact Info - Two Columns */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-2 sm:mt-3">
                {/* Left Column - Phones */}
                <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                  {signatureData.cellPhone && (
                    <p className="flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" className="sm:w-4 sm:h-4" viewBox="0 0 24 24" fill={signatureData.iconColor}>
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                      </svg>
                      {signatureData.cellPhone}
                    </p>
                  )}
                  {signatureData.phone && (
                    <p className="flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" className="sm:w-4 sm:h-4" viewBox="0 0 24 24" fill={signatureData.iconColor}>
                        <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/>
                      </svg>
                      {signatureData.phone}
                    </p>
                  )}
                </div>

                {/* Right Column - Email and Address */}
                <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                  {signatureData.email && (
                    <p className="flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" className="sm:w-4 sm:h-4" viewBox="0 0 24 24" fill={signatureData.iconColor}>
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                      <span className="text-blue-600 break-all">{signatureData.email}</span>
                    </p>
                  )}
                  {signatureData.address && (
                    <p className="flex items-center gap-2 text-gray-700">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" className="sm:w-4 sm:h-4" viewBox="0 0 24 24" fill={signatureData.iconColor}>
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                      {signatureData.address}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Banner */}
          {signatureData.banner && (
            <div className="mt-4 sm:mt-8 w-full overflow-hidden rounded-lg" style={{ aspectRatio: '2000/580' }}>
              <img
                src={signatureData.banner}
                alt="Banner"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

