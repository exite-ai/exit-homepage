import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-800">
            EXIT
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition">
              ホーム
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 transition">
              会社概要
            </Link>
            <Link href="/services" className="text-gray-600 hover:text-gray-900 transition">
              サービス
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition">
              お問い合わせ
            </Link>
          </div>
          <button className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
