export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">会社概要</h1>
          <p className="text-xl text-blue-100">About EXIT</p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-gray-800">企業情報</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <tbody>
                  <tr className="border-b">
                    <td className="bg-gray-50 px-6 py-4 font-semibold text-gray-700 w-1/3">
                      会社名
                    </td>
                    <td className="px-6 py-4 text-gray-600">株式会社EXIT</td>
                  </tr>
                  <tr className="border-b">
                    <td className="bg-gray-50 px-6 py-4 font-semibold text-gray-700">
                      設立
                    </td>
                    <td className="px-6 py-4 text-gray-600">2020年4月</td>
                  </tr>
                  <tr className="border-b">
                    <td className="bg-gray-50 px-6 py-4 font-semibold text-gray-700">
                      資本金
                    </td>
                    <td className="px-6 py-4 text-gray-600">1億円</td>
                  </tr>
                  <tr className="border-b">
                    <td className="bg-gray-50 px-6 py-4 font-semibold text-gray-700">
                      代表者
                    </td>
                    <td className="px-6 py-4 text-gray-600">代表取締役社長 山田 太郎</td>
                  </tr>
                  <tr className="border-b">
                    <td className="bg-gray-50 px-6 py-4 font-semibold text-gray-700">
                      所在地
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      〒100-0001<br />
                      東京都千代田区千代田1-1-1
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="bg-gray-50 px-6 py-4 font-semibold text-gray-700">
                      従業員数
                    </td>
                    <td className="px-6 py-4 text-gray-600">50名</td>
                  </tr>
                  <tr>
                    <td className="bg-gray-50 px-6 py-4 font-semibold text-gray-700">
                      事業内容
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      ソフトウェア開発<br />
                      システムコンサルティング<br />
                      クラウドソリューション
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-gray-800">ミッション</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  テクノロジーの力で、すべての企業が持続可能な成長を実現できる社会を創造する。
                  私たちは、革新的なソリューションを通じて、お客様のビジネスを次のステージへと導きます。
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-6 text-gray-800">ビジョン</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  2030年までに、日本を代表するテクノロジーカンパニーとなり、
                  グローバル市場で競争力のあるサービスを提供する企業として認知される存在になる。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">企業価値観</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">挑戦</h3>
                <p className="text-gray-600">
                  常に新しい挑戦を続け、イノベーションを生み出します
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🤝</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">協働</h3>
                <p className="text-gray-600">
                  チームワークを大切にし、共に成長します
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">💎</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">誠実</h3>
                <p className="text-gray-600">
                  誠実な姿勢で、お客様と向き合います
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
