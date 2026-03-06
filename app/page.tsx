export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-[#111F25] h-16 flex items-center px-8">
        <div className="flex items-center gap-8">
          <h1 className="text-white text-xl font-bold">AI搜索</h1>
          <div className="flex items-center bg-[#22232F] rounded-full px-4 py-2 w-96">
            <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="AI搜索，只给你有用的结果" 
              className="bg-transparent text-gray-400 outline-none flex-1"
            />
            <button className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm ml-2">
              搜一搜
            </button>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-500 rounded"></div>
          <span className="text-yellow-500">会员至 2025-04-21</span>
          <button className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-400 text-white px-6 py-2 rounded-full">
            充值
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-white text-4xl font-bold mb-4">博色AI2025</h2>
          <p className="text-gray-400">基于 Figma 设计的 AI 搜索平台</p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-[#111F25] p-6 rounded-lg">
            <h3 className="text-white text-xl mb-2">AI 搜索</h3>
            <p className="text-gray-400">智能搜索，精准结果</p>
          </div>
          <div className="bg-[#111F25] p-6 rounded-lg">
            <h3 className="text-white text-xl mb-2">会员服务</h3>
            <p className="text-gray-400">专属权益，尊享体验</p>
          </div>
          <div className="bg-[#111F25] p-6 rounded-lg">
            <h3 className="text-white text-xl mb-2">快速充值</h3>
            <p className="text-gray-400">便捷支付，即时到账</p>
          </div>
        </div>
      </main>
    </div>
  );
}
