export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={
        'inline-block h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600 ' +
        (className ?? '')
      }
      aria-label="Loading"
      role="status"
    />
  )
}

