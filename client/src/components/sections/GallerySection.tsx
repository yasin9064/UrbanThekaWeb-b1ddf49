import { useState, useEffect } from 'react';
import { getGalleryImages } from '@/api/gallery';
import { GalleryLightbox } from '@/components/GalleryLightbox';
import { Skeleton } from '@/components/ui/skeleton';

interface GalleryImage {
  _id: string;
  url: string;
  title: string;
  category: string;
}

export function GallerySection() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadImages = async () => {
      try {
        setIsLoading(true);
        const response = await getGalleryImages();
        setImages(response.images);
      } catch (error) {
        console.error('Error loading gallery:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadImages();
  }, []);

  return (
    <section id="gallery-section" className="py-20 px-4 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Gallery
          </h2>
          <p className="text-gray-600 text-lg">
            Explore the ambiance and delicious food at Urban Theka Cafe
          </p>
        </div>

        {/* Gallery Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {images.map((image) => (
              <div
                key={image._id}
                onClick={() => setSelectedImage(image)}
                className="relative group cursor-pointer rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 h-64"
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <GalleryLightbox
          image={selectedImage}
          allImages={images}
          onClose={() => setSelectedImage(null)}
          onNext={() => {
            const currentIndex = images.findIndex(img => img._id === selectedImage._id);
            if (currentIndex < images.length - 1) {
              setSelectedImage(images[currentIndex + 1]);
            }
          }}
          onPrev={() => {
            const currentIndex = images.findIndex(img => img._id === selectedImage._id);
            if (currentIndex > 0) {
              setSelectedImage(images[currentIndex - 1]);
            }
          }}
        />
      )}
    </section>
  );
}