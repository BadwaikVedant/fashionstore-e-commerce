import React from 'react';

interface ProductImageProps {
  imageUrl?: string;
  alt: string;
  className?: string;
  fallback?: string;
}

export function ProductImage({ 
  imageUrl, 
  alt, 
  className = "h-48 w-full object-cover rounded-lg",
  fallback = "/placeholder-product.jpg"
}: ProductImageProps) {
  const [imageError, setImageError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  const handleImageLoad = () => {
    setIsLoading(false);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  const getImageSrc = () => {
    if (imageUrl) {
      return `http://localhost:8081/api/images/${imageUrl}`;
    }
    return fallback;
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      
      {imageError ? (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-4-4l4.586 4.586a2 2 0 012.828 0L16 16m-4-4l4.586 4.586a2 2 0 012.828 0L16 16" />
            </svg>
            <p className="text-sm mt-2">Image not available</p>
          </div>
        </div>
      ) : (
        <img
          src={getImageSrc()}
          alt={alt}
          className={className}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      )}
      
      {/* Overlay for hover effect */}
      <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
}
