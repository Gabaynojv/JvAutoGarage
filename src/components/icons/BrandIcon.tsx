import type { SVGProps } from 'react';

type BrandIconProps = SVGProps<SVGSVGElement> & {
  brandName: string;
};

export const BrandIcon = ({ brandName, ...props }: BrandIconProps) => {
  switch (brandName.toLowerCase()) {
    case 'audi':
      return (
        <svg viewBox="0 0 200 60" {...props}><circle cx="30" cy="30" r="25" stroke="currentColor" strokeWidth="6" fill="none"></circle><circle cx="70" cy="30" r="25" stroke="currentColor" strokeWidth="6" fill="none"></circle><circle cx="110" cy="30" r="25" stroke="currentColor" strokeWidth="6" fill="none"></circle><circle cx="150" cy="30" r="25" stroke="currentColor" strokeWidth="6" fill="none"></circle></svg>
      );
    case 'bmw':
      return (
        <svg viewBox="0 0 100 100" {...props}><circle cx="50" cy="50" r="50" fill="#000"></circle><path d="M50 0 A50 50 0 0 1 50 100 A50 50 0 0 1 50 0 M50 6 A44 44 0 0 0 50 94 A44 44 0 0 0 50 6" fill="#fff"></path><path d="M50 50 L6 50 A44 44 0 0 1 50 6 Z" fill="#008acf"></path><path d="M50 50 L50 6 A44 44 0 0 1 94 50 Z" fill="#008acf"></path><path d="M50 50 L94 50 A44 44 0 0 1 50 94 Z" fill="#000"></path><path d="M50 50 L50 94 A44 44 0 0 1 6 50 Z" fill="#000"></path><text x="50" y="58" fontSize="24" fill="#fff" textAnchor="middle" fontWeight="bold">B M W</text></svg>
      );
    case 'ford':
      return (
        <svg viewBox="0 0 200 75" {...props}><ellipse cx="100" cy="37.5" rx="100" ry="37.5" fill="#003478"></ellipse><text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fill="white" fontSize="40" fontFamily="Arial, sans-serif" fontStyle="italic">Ford</text></svg>
      );
    case 'honda':
      return (
        <svg viewBox="0 0 100 80" {...props}><path d="M20 10 L80 10 L80 70 L20 70 Z" stroke="currentColor" strokeWidth="8" fill="none"></path><rect x="35" y="25" width="30" height="30" fill="currentColor"></rect></svg>
      );
    case 'mercedes-benz':
      return (
        <svg viewBox="0 0 100 100" {...props}><circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="6" fill="none"></circle><path d="M50 5 L50 50 L89 75 M50 50 L11 75 M50 50 L50 95" stroke="currentColor" strokeWidth="6" fill="none"></path></svg>
      );
    case 'toyota':
      return (
        <svg viewBox="0 0 100 68" {...props}><ellipse cx="50" cy="34" rx="48" ry="32" stroke="currentColor" strokeWidth="6" fill="none"></ellipse><ellipse cx="50" cy="34" rx="20" ry="32" stroke="currentColor" strokeWidth="6" fill="none"></ellipse><line x1="18" y1="34" x2="82" y2="34" stroke="currentColor" strokeWidth="6"></line></svg>
      );
    case 'tesla':
        return <svg viewBox="0 0 100 100" {...props}><path d="M20 90 L50 10 L80 90 M10 40 L90 40" stroke="currentColor" strokeWidth="8" fill="none"></path></svg>;
    case 'volkswagen':
        return <svg viewBox="0 0 100 100" {...props}><circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="6" fill="none"></circle><path d="M25 25 L40 75 L50 50 L60 75 L75 25 M20 45 L80 45" stroke="currentColor" strokeWidth="6" fill="none"></path></svg>;
    default:
      return (
        <span className="font-headline font-bold text-lg">{brandName}</span>
      );
  }
};
