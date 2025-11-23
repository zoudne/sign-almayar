'use client';

import { SignatureData } from '../types/signature';

interface SignatureFormProps {
  signatureData: SignatureData;
  onUpdate: (data: SignatureData) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'banner') => void;
}

export default function SignatureForm({ signatureData, onUpdate, onImageUpload }: SignatureFormProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-gray-800">تخصيص التوقيع</h2>

      {/* Logo Upload */}
      <div className="mb-4 sm:mb-6">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
          الشعار
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => onImageUpload(e, 'logo')}
          className="block w-full text-xs sm:text-sm text-gray-500 file:mr-2 sm:file:mr-4 file:py-1.5 sm:file:py-2 file:px-2 sm:file:px-4 file:rounded-full file:border-0 file:text-xs sm:file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        {signatureData.logo && (
          <div className="mt-2">
            <img src={signatureData.logo} alt="Logo" className="h-16 sm:h-20 object-contain" />
          </div>
        )}
      </div>

      {/* Name */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
          الاسم
        </label>
        <input
          type="text"
          value={signatureData.name}
          onChange={(e) => onUpdate({ ...signatureData, name: e.target.value })}
          className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل الاسم"
        />
      </div>

      {/* Position */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
          المنصب
        </label>
        <input
          type="text"
          value={signatureData.position}
          onChange={(e) => onUpdate({ ...signatureData, position: e.target.value })}
          className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل المنصب"
        />
      </div>

      {/* Job Description */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
          الوصف الوظيفي
        </label>
        <input
          type="text"
          value={signatureData.jobDescription}
          onChange={(e) => onUpdate({ ...signatureData, jobDescription: e.target.value })}
          className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="أدخل الوصف الوظيفي"
        />
      </div>

      {/* Cell Phone */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
          رقم الجوال
        </label>
        <input
          type="text"
          value={signatureData.cellPhone}
          onChange={(e) => onUpdate({ ...signatureData, cellPhone: e.target.value })}
          className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="+965 66507907"
        />
      </div>

      {/* Office Phone */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
          رقم المكتب
        </label>
        <input
          type="text"
          value={signatureData.phone}
          onChange={(e) => onUpdate({ ...signatureData, phone: e.target.value })}
          className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="+965 60633324"
        />
      </div>

      {/* Email */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
          البريد الإلكتروني
        </label>
        <input
          type="email"
          value={signatureData.email}
          onChange={(e) => onUpdate({ ...signatureData, email: e.target.value })}
          className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="example@company.com"
        />
      </div>

      {/* Address */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
          العنوان
        </label>
        <input
          type="text"
          value={signatureData.address}
          onChange={(e) => onUpdate({ ...signatureData, address: e.target.value })}
          className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="المدينة - الدولة"
        />
      </div>

      {/* Banner */}
      <div className="mb-4 sm:mb-6">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
          البانر (2000 × 580 بكسل)
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => onImageUpload(e, 'banner')}
          className="block w-full text-xs sm:text-sm text-gray-500 file:mr-2 sm:file:mr-4 file:py-1.5 sm:file:py-2 file:px-2 sm:file:px-4 file:rounded-full file:border-0 file:text-xs sm:file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
        />
        {signatureData.banner && (
          <div className="mt-3 sm:mt-4">
            <img src={signatureData.banner} alt="Banner" className="w-full h-auto rounded-lg" />
            <button
              onClick={() => onUpdate({ ...signatureData, banner: null })}
              className="mt-2 bg-red-500 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm hover:bg-red-600 w-full sm:w-auto"
            >
              إزالة البانر
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

