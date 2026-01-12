import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length);
    }
  };

  if (images.length === 0) return null;

  return (
    <>
      <div className='grid grid-cols-2 md:grid-cols-3 gap-4 my-8'>
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => openLightbox(index)}
            className='relative aspect-video overflow-hidden rounded-lg bg-secondary hover:opacity-90 transition-opacity'
          >
            <Image
              src={image || '/placeholder.svg'}
              alt={`${title} - Imagem ${index + 1}`}
              fill
              className='object-cover'
            />
          </button>
        ))}
      </div>

      {selectedImage !== null && (
        <div
          className='fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center'
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className='absolute top-4 right-4 p-2 text-foreground hover:text-primary transition-colors'
            aria-label='Fechar'
          >
            <X className='w-8 h-8' />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className='absolute left-4 p-2 text-foreground hover:text-primary transition-colors'
            aria-label='Imagem anterior'
          >
            <ChevronLeft className='w-8 h-8' />
          </button>

          <div
            className='relative w-full max-w-5xl aspect-video mx-4'
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[selectedImage] || '/placeholder.svg'}
              alt={`${title} - Imagem ${selectedImage + 1}`}
              fill
              className='object-contain'
            />
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className='absolute right-4 p-2 text-foreground hover:text-primary transition-colors'
            aria-label='Próxima imagem'
          >
            <ChevronRight className='w-8 h-8' />
          </button>

          <div className='absolute bottom-4 left-1/2 -translate-x-1/2 text-muted-foreground text-sm'>
            {selectedImage + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
