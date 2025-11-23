'use client';

import { SignatureData } from '../types/signature';

interface IconColorPickerProps {
  signatureData: SignatureData;
  onUpdate: (data: SignatureData) => void;
}

export default function IconColorPicker({ signatureData, onUpdate }: IconColorPickerProps) {
  return (
    <div className="mb-4 sm:mb-6">
      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
        لون الأيقونات
      </label>
      <div className="flex items-center gap-2 sm:gap-4">
        <input
          type="color"
          value={signatureData.iconColor}
          onChange={(e) => onUpdate({ ...signatureData, iconColor: e.target.value })}
          className="w-12 sm:w-16 h-8 sm:h-10 border border-gray-300 rounded-lg cursor-pointer"
        />
        <input
          type="text"
          value={signatureData.iconColor}
          onChange={(e) => onUpdate({ ...signatureData, iconColor: e.target.value })}
          className="flex-1 px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="#333333"
        />
      </div>
    </div>
  );
}

