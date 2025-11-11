import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Car } from '@/lib/data';
import { brands } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BrandIcon } from './icons/BrandIcon';

type CarCardProps = {
  car: Car;
};

export function CarCard({ car }: CarCardProps) {
  const brand = brands.find((b) => b.id === car.brandId);
  const carImage = PlaceHolderImages.find((img) => img.id === car.imageId);

  return (
    <Card className="w-full overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300">
      <Link href={`/cars/${car.id}`} className="flex-grow">
        <CardHeader className="p-0">
          <div className="relative aspect-[3/2] w-full">
            {carImage && (
              <Image
                src={carImage.imageUrl}
                alt={car.name}
                data-ai-hint={carImage.imageHint}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-headline leading-tight">{car.name}</CardTitle>
            {brand && <BrandIcon brandName={brand.name} className="h-6 w-12 text-muted-foreground" />}
          </div>
          <p className="text-xl font-semibold text-primary mt-2">
            ₱{car.price.toLocaleString()}
          </p>
        </CardContent>
      </Link>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" variant="outline">
          <Link href={`/cars/${car.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
