'use client';

import { SignatureData } from '../types/signature';
import { exportToImage } from '../utils/export';
import { generateHTMLSignature, copyHTMLToClipboard } from '../utils/htmlGenerator';
import { clearStorage } from '../utils/storage';

interface ExportButtonsProps {
  signatureData: SignatureData;
  previewRef: React.RefObject<HTMLDivElement | null>;
  onClear: () => void;
}

export default function ExportButtons({ signatureData, previewRef, onClear }: ExportButtonsProps) {
  const handleExportImage = async () => {
    await exportToImage(signatureData, previewRef);
  };

  const handleCopyHTML = async () => {
    const htmlSignature = generateHTMLSignature(signatureData);
    await copyHTMLToClipboard(htmlSignature);
  };

  const handleClear = () => {
    if (confirm('هل أنت متأكد من حذف جميع البيانات المحفوظة؟')) {
      clearStorage();
      onClear();
    }
  };

  return (
    <>
      {/* Export Buttons */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-3">
        <button
          onClick={handleExportImage}
          className="flex-1 bg-blue-600 text-white py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg text-sm sm:text-base font-semibold hover:bg-blue-700 transition-colors"
        >
          تصدير كصورة
        </button>
        {/* <button
          onClick={handleCopyHTML}
          className="flex-1 bg-green-600 text-white py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg text-sm sm:text-base font-semibold hover:bg-green-700 transition-colors"
        >
          نسخ HTML
        </button> */}
      </div>

      {/* Clear Data Button */}
      <button
        onClick={handleClear}
        className="w-full bg-gray-500 text-white py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg text-sm sm:text-base font-semibold hover:bg-gray-600 transition-colors"
      >
        مسح البيانات المحفوظة
      </button>
    </>
  );
}

