function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: 'var(--surface)' }}>
      <div className="text-center px-6">
        <div
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
          style={{ background: 'var(--accent-bg)' }}
        >
          <span className="text-[32px]">🛠️</span>
        </div>
        <h1 className="text-[32px] font-semibold mb-3" style={{ color: 'var(--text)' }}>
          Zorro Tools
        </h1>
        <p className="text-[16px]" style={{ color: 'var(--text-secondary)' }}>
          Coming soon
        </p>
      </div>
    </div>
  )
}

export default App
