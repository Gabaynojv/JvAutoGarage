import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import type { Brand } from '@/lib/data';
import { BrandIcon } from '@/components/icons/BrandIcon';

type BrandGridProps = {
  brands: Brand[];
};

export function BrandGrid({ brands }: BrandGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
      {brands.map((brand) => (
        <Link href={`/cars?brand=${brand.id}`} key={brand.id} className="group">
          <Card className="hover:shadow-lg hover:border-primary transition-all duration-300 transform hover:-translate-y-1">
            <CardContent className="p-4 flex flex-col items-center justify-center aspect-square">
              <BrandIcon brandName={brand.name} className="h-12 w-24 text-foreground" />
              <p className="mt-2 text-sm font-medium text-center">{brand.name}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
