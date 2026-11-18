function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-green-700 text-xs font-bold text-green-50 sm:h-10 sm:w-10 sm:text-base">
        FK
      </span>
      <span className="text-base font-bold sm:text-xl">FutsalKu</span>
    </div>
  )
}

export default Logo