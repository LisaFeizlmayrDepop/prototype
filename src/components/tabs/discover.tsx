import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const discoverItems = [
  { id: 1, src: 'https://placehold.co/400x500', hint: 'vintage jacket', price: '$75', size: 'M' },
  { id: 2, src: 'https://placehold.co/400x500', hint: 'streetwear hoodie', price: '$90', size: 'L' },
  { id: 3, src: 'https://placehold.co/400x500', hint: 'designer jeans', price: '$120', size: '32' },
  { id: 4, src: 'https://placehold.co/400x500', hint: 'y2k top', price: '$45', size: 'S' },
  { id: 5, src: 'https://placehold.co/400x500', hint: 'sneakers shoes', price: '$150', size: '10' },
  { id: 6, src: 'https://placehold.co/400x500', hint: 'graphic tee', price: '$30', size: 'M' },
];

export default function DiscoverTab() {
  return (
    <div className="p-4 animate-fade-in">
      <header className="pt-4 pb-6">
        <h1 className="text-2xl font-bold font-headline">Discover</h1>
        <p className="text-muted-foreground">New items and trends picked for you.</p>
      </header>
      <div className="grid grid-cols-2 gap-4">
        {discoverItems.map((item) => (
          <Card key={item.id} className="overflow-hidden border-none shadow-none">
            <CardContent className="p-0">
              <div className="aspect-[4/5] relative">
                <Image
                  src={item.src}
                  alt={item.hint}
                  data-ai-hint={item.hint}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <div className="pt-2">
                <div className="flex justify-between items-center">
                    <p className="font-bold">{item.price}</p>
                    <Badge variant="secondary">Size {item.size}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
