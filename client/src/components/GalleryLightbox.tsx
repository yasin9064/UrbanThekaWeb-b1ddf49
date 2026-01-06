import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GalleryImage {
  _id: string;
  url: string;
  title: string;
  category: string;
}

interface GalleryLightboxProps {
  image: GalleryImage;
  allImages: GalleryImage[];
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function GalleryLightbox({
  image,
  allImages,
  onClose,
  onNext,
  onPrev,
}: GalleryLightboxProps) {
  const currentIndex = allImages.findIndex(img => img._id === image._id);
  const hasNext = currentIndex < allImages.length - 1;
  const hasPrev = currentIndex > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="absolute -top-12 right-0 text-white hover:bg-white/20"
        >
          <X className="w-6 h-6" />
        </Button>

        {/* Image */}
        <div className="relative flex-1 flex items-center justify-center bg-black rounded-lg overflow-hidden">
          <img
            src={image.url}
            alt={image.title}
            className="max-w-full max-h-full object-contain animate-fade-in"
          />

          {/* Navigation Buttons */}
          {hasPrev && (
            <Button
              onClick={onPrev}
              variant="ghost"
              size="icon"
              className="absolute left-4 text-white hover:bg-white/20"
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>
          )}

          {hasNext && (
            <Button
              onClick={onNext}
              variant="ghost"
              size="icon"
              className="absolute right-4 text-white hover:bg-white/20"
            >
              <ChevronRight className="w-8 h-8" />
            </Button>
          )}
        </div>

        {/* Image Info */}
        <div className="bg-gray-900 text-white p-4 rounded-b-lg">
          <h3 className="text-lg font-semibold">{image.title}</h3>
          <p className="text-sm text-gray-400">
            {currentIndex + 1} of {allImages.length}
          </p>
        </div>
      </div>
    </div>
  );
}