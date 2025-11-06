export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">EXIT</h3>
            <p className="text-gray-400">
              未来を切り拓くソリューションを提供します
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">リンク</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-white transition">
                  ホーム
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-400 hover:text-white transition">
                  会社概要
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-white transition">
                  サービス
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-white transition">
                  お問い合わせ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">お問い合わせ</h4>
            <ul className="space-y-2 text-gray-400">
              <li>〒100-0001</li>
              <li>東京都千代田区</li>
              <li>TEL: 03-XXXX-XXXX</li>
              <li>Email: info@exit.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 EXIT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
