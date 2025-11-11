"use client";

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { CarCard } from "@/components/CarCard";
import { FilterSidebar } from "@/components/FilterSidebar";
import { cars, brands } from "@/lib/data";
import type { Car } from "@/lib/data";

export default function CarsClient() {
  const searchParams = useSearchParams();
  const initialBrand = searchParams.get('brand');
  const searchQuery = searchParams.get('search');

  const [filters, setFilters] = useState({
    brands: initialBrand ? [initialBrand] : [] as string[],
    bodyTypes: [] as string[],
    priceRange: [0, 7000000] as [number, number],
  });

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const brandMatch = filters.brands.length === 0 || filters.brands.includes(car.brandId);
      const bodyTypeMatch = filters.bodyTypes.length === 0 || filters.bodyTypes.includes(car.bodyType);
      const priceMatch = car.price >= filters.priceRange[0] && car.price <= filters.priceRange[1];

      const searchMatch = !searchQuery || 
        car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (brands.find(b => b.id === car.brandId)?.name.toLowerCase().includes(searchQuery.toLowerCase()));

      return brandMatch && bodyTypeMatch && priceMatch && searchMatch;
    });
  }, [filters, searchQuery]);

  const bodyTypes = [...new Set(cars.map(car => car.bodyType))];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <FilterSidebar
          brands={brands}
          bodyTypes={bodyTypes}
          filters={filters}
          setFilters={setFilters}
        />
        <main className="w-full">
          <h1 className="text-3xl font-headline font-bold mb-6">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'All Cars'} ({filteredCars.length})
          </h1>
          {filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCars.map((car: Car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center text-center h-96 border-2 border-dashed rounded-lg">
                <h2 className="text-2xl font-semibold">No cars match your filters</h2>
                <p className="mt-2 text-muted-foreground">Try adjusting your search criteria.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
