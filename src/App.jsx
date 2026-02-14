import './index.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full text-center space-y-8">
        {/* Animated construction icon */}
        <div className="text-9xl md:text-[12rem] animate-pulse-slow mx-auto">
          🚧
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 tracking-tight">
          Site Under Maintenance
        </h1>

        <p className="text-xl sm:text-2xl text-gray-600 mt-6 leading-relaxed">
          We're currently performing some updates and improvements to make things even better.
          <br className="hidden sm:block" />
          We'll be back online shortly — thank you for your patience!
        </p>

      </div>
    </div>
  )
}

export default App