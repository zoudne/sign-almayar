'use client';

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-row items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
            الميار
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 hidden sm:block">
            منصة تخصيص وتصدير توقيعات البريد الإلكتروني
          </p>
        </div>
        <p className="text-center text-xs sm:text-sm md:text-base text-gray-600 mt-2 sm:hidden">
          منصة تخصيص وتصدير توقيعات البريد الإلكتروني
        </p>
      </div>
    </header>
  );
}

