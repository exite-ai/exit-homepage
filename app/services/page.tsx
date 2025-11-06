export default function Services() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">サービス・事業内容</h1>
          <p className="text-xl text-blue-100">Our Services</p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              お客様のビジネスを加速させる、3つのソリューション
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              EXITは、最新のテクノロジーと豊富な経験を活かし、
              企業のDX推進を総合的にサポートします
            </p>
          </div>

          {/* Service Cards */}
          <div className="space-y-16">
            {/* Service 1 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3 bg-gradient-to-br from-blue-500 to-blue-700 p-12 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-4">💻</div>
                    <h3 className="text-3xl font-bold">ソフトウェア開発</h3>
                  </div>
                </div>
                <div className="md:w-2/3 p-8">
                  <h4 className="text-2xl font-bold mb-4 text-gray-800">
                    Custom Software Development
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    お客様のビジネスニーズに合わせた、オーダーメイドのソフトウェアを開発します。
                    最新の技術スタックを使用し、スケーラブルで保守性の高いシステムを構築します。
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span className="text-gray-700">Webアプリケーション開発</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span className="text-gray-700">モバイルアプリ開発（iOS/Android）</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span className="text-gray-700">業務システム開発</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span className="text-gray-700">API開発・連携</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3 bg-gradient-to-br from-indigo-500 to-indigo-700 p-12 flex items-center justify-center md:order-2">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-4">🎯</div>
                    <h3 className="text-3xl font-bold">システムコンサルティング</h3>
                  </div>
                </div>
                <div className="md:w-2/3 p-8 md:order-1">
                  <h4 className="text-2xl font-bold mb-4 text-gray-800">
                    IT Consulting
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    企業のIT戦略立案から実行まで、トータルでサポートします。
                    現状分析を行い、最適なシステム構成とロードマップを提案します。
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">✓</span>
                      <span className="text-gray-700">DX推進支援</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">✓</span>
                      <span className="text-gray-700">システムアーキテクチャ設計</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">✓</span>
                      <span className="text-gray-700">レガシーシステム刷新</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">✓</span>
                      <span className="text-gray-700">技術選定・導入支援</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3 bg-gradient-to-br from-purple-500 to-purple-700 p-12 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-4">☁️</div>
                    <h3 className="text-3xl font-bold">クラウドソリューション</h3>
                  </div>
                </div>
                <div className="md:w-2/3 p-8">
                  <h4 className="text-2xl font-bold mb-4 text-gray-800">
                    Cloud Solutions
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    AWS、Azure、GCPなど、主要クラウドプラットフォームを活用した
                    インフラ構築・運用を支援します。コスト最適化も実現します。
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      <span className="text-gray-700">クラウドインフラ構築</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      <span className="text-gray-700">クラウドマイグレーション</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      <span className="text-gray-700">運用保守・監視</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      <span className="text-gray-700">セキュリティ対策</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            プロジェクトの進め方
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">ヒアリング</h3>
                  <p className="text-gray-600">
                    お客様の課題やニーズを丁寧にヒアリングし、プロジェクトの目的を明確にします
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">提案・設計</h3>
                  <p className="text-gray-600">
                    最適なソリューションを提案し、詳細な設計書を作成します
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  3
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">開発・実装</h3>
                  <p className="text-gray-600">
                    アジャイル手法を採用し、定期的なレビューを行いながら開発を進めます
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  4
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">テスト・納品</h3>
                  <p className="text-gray-600">
                    十分なテストを実施し、品質を担保した上で納品します
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  5
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">運用・保守</h3>
                  <p className="text-gray-600">
                    納品後も継続的なサポートを提供し、システムの安定稼働を支援します
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            まずはお気軽にご相談ください
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            お客様のビジネス課題に最適なソリューションをご提案します
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition text-lg"
          >
            お問い合わせ
          </a>
        </div>
      </section>
    </div>
  );
}
