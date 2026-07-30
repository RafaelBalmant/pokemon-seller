import { Link } from 'react-router-dom'

export function Logo({ showText = true, className = '' }) {
  return (
    <Link
      to="/"
      className={`flex items-center gap-2 ${className}`}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-psyduck-yellow text-sm font-bold text-bg-primary">
        PS
      </div>
      {showText && (
        <span className="text-lg font-semibold text-psyduck-yellow">
          Pokémon Seller
        </span>
      )}
    </Link>
  )
}
