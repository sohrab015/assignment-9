export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-[#A3A9B5]">
      <span className="loading loading-spinner loading-lg text-[#B9F45B]" />
      <p>{label}</p>
    </div>
  )
}
