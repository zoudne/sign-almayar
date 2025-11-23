'use client';

import { useState, useRef, useEffect } from 'react';
import { SignatureData, defaultSignatureData } from './types/signature';
import { loadFromStorage, saveToStorage } from './utils/storage';
import Header from './components/Header';
import Footer from './components/Footer';
import SignatureForm from './components/SignatureForm';
import IconColorPicker from './components/IconColorPicker';
import ExportButtons from './components/ExportButtons';
import SignaturePreview from './components/SignaturePreview';

export default function Home() {
  const [signatureData, setSignatureData] = useState<SignatureData>(() => loadFromStorage());
  const [isInitialized, setIsInitialized] = useState(false);

  const previewRef = useRef<HTMLDivElement>(null);

  // Load data from storage on mount
  useEffect(() => {
    const loadedData = loadFromStorage();
    setSignatureData(loadedData);
    setIsInitialized(true);
  }, []);

  // Save data to storage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      saveToStorage(signatureData);
    }
  }, [signatureData, isInitialized]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'banner') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'logo') {
          setSignatureData(prev => ({ ...prev, logo: reader.result as string }));
        } else {
          setSignatureData(prev => ({ ...prev, banner: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    setSignatureData(defaultSignatureData);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-1 py-4 sm:py-6 md:py-8 px-3 sm:px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {/* Form Section */}
            <div className="order-2 lg:order-1">
              <SignatureForm
                signatureData={signatureData}
                onUpdate={setSignatureData}
                onImageUpload={handleImageUpload}
              />
              
              <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mt-4 sm:mt-6">
                <IconColorPicker
                  signatureData={signatureData}
                  onUpdate={setSignatureData}
                />
                
                <ExportButtons
                  signatureData={signatureData}
                  previewRef={previewRef}
                  onClear={handleClear}
                />
              </div>
            </div>

            {/* Preview Section */}
            <div className="order-1 lg:order-2">
              <SignaturePreview
                signatureData={signatureData}
                previewRef={previewRef}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
