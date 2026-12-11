export default function ProductoSkeleton() {
  return (
    <div aria-hidden="true" className="bg-white overflow-hidden animate-pulse motion-reduce:animate-none">
      {/* Skeleton para imagen - cuadrado sin bordes */}
      <div className="aspect-square w-full bg-gray-100">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-20 h-20 bg-gray-200"></div>
        </div>
      </div>
      
      {/* Skeleton para contenido */}
      <div className="p-4 bg-white">
        {/* Título */}
        <div className="h-5 mb-2 bg-gray-200" style={{ width: '75%' }}></div>
        
        {/* Precio y badge */}
        <div className="product-price-slot mb-3 flex flex-wrap items-start justify-between gap-2">
          <div className="h-7 bg-gray-300" style={{ width: '35%' }}></div>
          <div className="h-6 bg-gray-200" style={{ width: '35%' }}></div>
        </div>
      </div>
    </div>
  )
}
