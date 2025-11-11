"use client";

import type { Dispatch, SetStateAction } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Brand } from '@/lib/data';

type Filters = {
  brands: string[];
  bodyTypes: string[];
  priceRange: [number, number];
};

type FilterSidebarProps = {
  brands: Brand[];
  bodyTypes: string[];
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
};

export function FilterSidebar({ brands, bodyTypes, filters, setFilters }: FilterSidebarProps) {
  
  const handleBrandChange = (brandId: string, checked: boolean) => {
    setFilters((prev) => ({
      ...prev,
      brands: checked
        ? [...prev.brands, brandId]
        : prev.brands.filter((b) => b !== brandId),
    }));
  };

  const handleBodyTypeChange = (bodyType: string, checked: boolean) => {
    setFilters((prev) => ({
      ...prev,
      bodyTypes: checked
        ? [...prev.bodyTypes, bodyType]
        : prev.bodyTypes.filter((b) => b !== bodyType),
    }));
  };

  const handlePriceChange = (value: [number, number]) => {
    setFilters((prev) => ({ ...prev, priceRange: value }));
  };

  const clearFilters = () => {
    setFilters({
      brands: [],
      bodyTypes: [],
      priceRange: [0, 7000000],
    });
  };

  return (
    <aside className="lg:w-1/4 xl:w-1/5">
      <Card>
        <CardHeader className='flex-row items-center justify-between'>
          <CardTitle className="text-xl font-headline">Filters</CardTitle>
          <Button variant="ghost" size="sm" onClick={clearFilters}>Clear All</Button>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" defaultValue={['brand', 'price', 'bodyType']} className="w-full">
            <AccordionItem value="brand">
              <AccordionTrigger className='font-semibold'>Brand</AccordionTrigger>
              <AccordionContent className="space-y-2 pt-2">
                {brands.map((brand) => (
                  <div key={brand.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`brand-${brand.id}`}
                      checked={filters.brands.includes(brand.id)}
                      onCheckedChange={(checked) => handleBrandChange(brand.id, !!checked)}
                    />
                    <Label htmlFor={`brand-${brand.id}`} className='font-normal'>{brand.name}</Label>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="price">
              <AccordionTrigger className='font-semibold'>Price Range</AccordionTrigger>
              <AccordionContent className="pt-4">
                <Slider
                  min={0}
                  max={7000000}
                  step={100000}
                  value={filters.priceRange}
                  onValueChange={handlePriceChange}
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-2">
                  <span>₱{filters.priceRange[0].toLocaleString()}</span>
                  <span>₱{filters.priceRange[1].toLocaleString()}</span>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="bodyType">
              <AccordionTrigger className='font-semibold'>Body Type</AccordionTrigger>
              <AccordionContent className="space-y-2 pt-2">
                {bodyTypes.map((bodyType) => (
                  <div key={bodyType} className="flex items-center space-x-2">
                    <Checkbox
                      id={`body-${bodyType}`}
                      checked={filters.bodyTypes.includes(bodyType)}
                      onCheckedChange={(checked) => handleBodyTypeChange(bodyType, !!checked)}
                    />
                    <Label htmlFor={`body-${bodyType}`} className='font-normal'>{bodyType}</Label>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </aside>
  );
}
