function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <main className="page-container">
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>{message}</p>
      </div>
    </main>
  )
}

export default LoadingSpinner