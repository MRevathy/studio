import FlavourWeaverClient from '@/components/flavour-weaver-client';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <main className="min-h-screen container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-8 md:mb-12">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">
          FlavourWeaver
        </h1>
        <p className="mt-2 text-lg md:text-xl text-muted-foreground">
          Weave global flavours into original recipes from ingredients you already have.
        </p>
      </header>

      <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden shadow-2xl mb-8 md:mb-12">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      
      <FlavourWeaverClient />
    </main>
  );
}
