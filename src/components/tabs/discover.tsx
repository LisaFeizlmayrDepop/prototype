
"use client";

import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Search, Heart, ShoppingBag, ChevronRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const categories = ["Men", "Women", "Kids", "Everything else"];

export default function DiscoverTab() {
  return (
    <div className="animate-fade-in">
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search for everything" className="pl-10 bg-muted border-none rounded-lg h-10" />
          </div>
          <button className="focus:outline-none p-1">
            <Heart className="h-6 w-6 text-foreground" />
          </button>
          <button className="focus:outline-none p-1">
            <ShoppingBag className="h-6 w-6 text-foreground" />
          </button>
        </div>
      </header>

      <main className="pb-4">
        <div className="p-4">
            <div className="relative aspect-square w-full rounded-lg overflow-hidden group cursor-pointer">
                <Image
                    src="https://media-photos.depop.com/b1/24152143/2332986640_1341b0e7ff0e4eba8c748eaa8355ac1f/P0.jpg"
                    alt="Featured t-shirt"
                    data-ai-hint="graphic t-shirt"
                    fill
                    className="object-cover"
                />
            </div>
        </div>

        <div className="py-2">
          <h3 className="text-lg font-bold px-4 mb-2">Shop by category</h3>
          <div>
            {categories.map((category, index) => (
              <div key={category} className="cursor-pointer hover:bg-accent active:bg-neutral-100">
                <div className="flex items-center justify-between py-3 px-4">
                  <span className="text-sm">{category}</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
                {index < categories.length - 1 && <Separator className="ml-4" />}
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div className="relative aspect-video w-full rounded-lg overflow-hidden group cursor-pointer">
            <Image
              src="https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg"
              alt="Summer styles"
              data-ai-hint="colorful sneakers"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

    