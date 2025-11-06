import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            未来を切り拓く
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            EXITは革新的なソリューションで、あなたのビジネスを次のステージへ
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              サービスを見る
            </Link>
            <Link
              href="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              お問い合わせ
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            私たちの強み
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-blue-600 text-5xl mb-4">💡</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">革新性</h3>
              <p className="text-gray-600">
                最新のテクノロジーを活用し、常に業界をリードする革新的なソリューションを提供します
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-blue-600 text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">信頼性</h3>
              <p className="text-gray-600">
                長年の実績と経験に基づく、高品質で信頼性の高いサービスをお届けします
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-blue-600 text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">スピード</h3>
              <p className="text-gray-600">
                迅速な対応と柔軟な開発プロセスで、お客様のビジネスをサポートします
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            新しいビジネスの可能性を、一緒に探しませんか？
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            まずはお気軽にお問い合わせください
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition text-lg"
          >
            お問い合わせはこちら
          </Link>
        </div>
      </section>
    </div>
  );
}
