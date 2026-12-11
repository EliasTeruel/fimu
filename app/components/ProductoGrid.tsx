import { ReactNode } from 'react'

interface ProductoGridProps {
  children: ReactNode
  columns?: {
    mobile?: number
    tablet?: number
    desktop?: number
  }
  gap?: number
  className?: string
}

export default function ProductoGrid({ 
  children, 
  columns = { mobile: 2, tablet: 3, desktop: 4 },
  gap = 4,
  className = ''
}: ProductoGridProps) {
  
  // Keep complete class names visible to Tailwind's source scanner.
  const mobile: Record<number, string> = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5', 6: 'grid-cols-6' }
  const tablet: Record<number, string> = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-5', 6: 'md:grid-cols-6' }
  const desktop: Record<number, string> = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6' }
  const gaps: Record<number, string> = { 0: 'gap-0', 1: 'gap-1', 2: 'gap-2', 3: 'gap-3', 4: 'gap-4', 5: 'gap-5', 6: 'gap-6', 8: 'gap-8' }
  const gridCols = `${mobile[columns.mobile ?? 2] ?? mobile[2]} ${tablet[columns.tablet ?? 3] ?? tablet[3]} ${desktop[columns.desktop ?? 4] ?? desktop[4]}`
  const gridGap = gaps[gap] ?? gaps[4]
  
  return (
    <div className={`grid ${gridCols} ${gridGap} ${className}`}>
      {children}
    </div>
  )
}
