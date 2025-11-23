'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center">
          <p className="text-sm sm:text-base">
            © {new Date().getFullYear()} الميار - جميع الحقوق محفوظة
          </p>
          <p className="text-xs sm:text-sm text-gray-400 mt-2">
            منصة تخصيص توقيعات البريد الإلكتروني
          </p>
        </div>
      </div>
    </footer>
  );
}

