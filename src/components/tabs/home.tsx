
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Heart, ShoppingBag, Tag, Copy, AlertTriangle, ChevronRight, ArrowUpDown } from 'lucide-react';
import { useSimulation } from '@/contexts/simulation-context';

const suggestedItems = [
  {
    id: 1,
    src: 'https://media-photos.depop.com/b1/10725040/2846389878_203a0014a5dd4c6284aefe248e68e5ff/P0.jpg',
    hint: 'fashion item',
    size: 'M',
    price: '$20',
  },
  {
    id: 2,
    src: 'https://media-photos.depop.com/b1/46232370/repop_24185279_2026911993/2749602909_3857994e4b644d6ba454d9b90c0b7c10/P0.jpg',
    hint: 'fashion item',
    size: 'L',
    price: '$75',
    oldPrice: '$100',
  },
  {
    id: 3,
    src: 'https://media-photos.depop.com/b1/38897493/2841972185_36ba570a251e43638589ca0d73cd9358/P0.jpg',
    hint: 'fashion item',
    price: '$40',
  },
  {
    id: 4,
    src: 'https://media-photos.depop.com/b1/6030004/2876640477_e5ccfb4c8b134fd0b3ff6a6341332a50/P0.jpg',
    hint: 'fashion item',
    size: '10',
    price: '$90',
  },
   {
    id: 5,
    src: "https://media-photos.depop.com/b0/2097671/1114729290_34a07d8dc8b647199395a7dfd433c89c/P0.jpg",
    hint: "fashion item",
    price: '$15',
    size: 'S',
  },
  {
    id: 6,
    src: "https://media-photos.depop.com/b1/2285342/2875817346_a58dd729dc6e4d8781eafd2a3c74a975/P0.jpg",
    hint: "fashion item",
    price: '$120',
    size: 'M',
  },
  {
    id: 7,
    src: 'https://media-photos.depop.com/b1/223811174/2878030255_1ad3a454295e41e38cbdfeee669ebf56/P0.jpg',
    hint: 'fashion item',
    price: '$150',
  },
  {
    id: 8,
    src: 'https://media-photos.depop.com/b1/49226006/2754729110_da9ea09601394fe38ba1538e1f49ec61/P0.jpg',
    hint: 'fashion item',
    price: '$30',
  },
  {
    id: 9,
    src: 'https://media-photos.depop.com/b1/49226006/2866818951_17bfd6e8b2584cdf838fd1e5921b5da2/P0.jpg',
    hint: 'fashion item',
    size: 'M',
    price: '$25',
  },
  {
    id: 10,
    src: 'https://media-photos.depop.com/b1/49226006/2866818952_d6e1688ec39b4c17bf91aa9454157118/P0.jpg',
    hint: 'fashion item',
    size: '9',
    price: '$180',
  },
  {
    id: 11,
    src: 'https://media-photos.depop.com/b1/49226006/2752820299_17f7fb3b30064950aca5492d30641cd8/P0.jpg',
    hint: 'fashion item',
    size: 'L',
    price: '$80',
  },
  {
    id: 12,
    src: 'https://media-photos.depop.com/r1/3866625/2851157439_1dffec5e47574662a474507f88bbc866/P0.jpg',
    hint: 'fashion item',
    size: '11',
    price: '$110',
  },
  {
    id: 13,
    src: 'https://media-photos.depop.com/r1/3866625/2885223222_cc36eb3552174de08b20510be9781c14/P0.jpg',
    hint: 'fashion item',
    size: '12',
    price: '$95',
  },
];


const TasksOverview = () => {
    const { saleCount, offerCount, sellerOfferCount, disputeCount } = useSimulation();

    const tasks = [
        ...Array(offerCount).fill(0).map((_, i) => ({ 
            type: 'offer',
            title: `From Vintageheart`, 
            description: "Expires in 12hrs 10mins", 
            image: "https://media-photos.depop.com/b1/24152143/2471709983_6fbcb1f4e61a4d0088c7c411f55652bc/P0.jpg",
            imageHint: "baseball bandana",
            price: "£46.00",
            oldPrice: "£50.00",
            href: '/offers'
        })),
        ...Array(saleCount).fill(0).map((_, i) => ({ 
            type: 'sale',
            title: `1 item to ship`, 
            description: "Ship soon to get paid", 
            image: "https://media-photos.depop.com/b1/24152143/1608236903_bf39824eb6474e47ac295401a678c615/P0.jpg",
            imageHint: "black t-shirt",
            href: '/shipping'
        })),
        ...Array(sellerOfferCount).fill(0).map((_, i) => ({ 
            type: 'seller_offer',
            title: `You have 1 new offer`,
            description: "Check it out before it expires", 
            image: 'https://media-photos.depop.com/b1/24152143/2601032125_a41a44406f2a408eabfdd25783e00020/P0.jpg',
            imageHint: 'colorful sneakers',
            href: '/inbox'
        })),
        ...Array(disputeCount).fill(0).map((_, i) => ({
            type: 'dispute',
            title: `1 order issue`, 
            description: "Resolve to get paid", 
            image: 'https://media-photos.depop.com/b1/24152143/2517881280_422e89db37874b7f8f790109ce95134e/P0.jpg',
            imageHint: 'denim jeans',
            href: '/issues'
        }))
    ];

    if (tasks.length === 0) {
        return null;
    }

    return (
        <div style={{color: '#43484D'}}>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-bold text-[12px]">Things to do</h2>
            </div>
            <div className="flex overflow-x-auto gap-3 pb-2 -mx-4 px-4 scrollbar-hide">
            {tasks.map((task, index) => {
              if (task.type === 'offer') {
                return (
                  <Link href={task.href} key={index} className="w-64 flex-shrink-0">
                      <Card className="shadow-none border rounded-xl overflow-hidden">
                          <CardContent className="p-3">
                              <div className="flex items-center gap-3">
                                  <div className="w-12 h-12 bg-muted rounded-md flex-shrink-0 overflow-hidden">
                                      <Image src={task.image} alt={task.title} data-ai-hint={task.imageHint} width={48} height={48} className="object-cover w-full h-full" />
                                  </div>
                                  <div>
                                      <h3 className="font-bold text-xs">{task.title}</h3>
                                      <p className="text-xs text-muted-foreground">{task.description}</p>
                                  </div>
                              </div>
                              <div className="flex justify-between items-center mt-3">
                                <div>
                                  <p className="font-bold text-xs">{task.price}</p>
                                  <p className="text-xs text-muted-foreground line-through">{task.oldPrice}</p>
                                </div>
                                <div className="flex gap-2">
                                  <Button variant="outline" className="font-bold text-xs">Counter</Button>
                                  <Button className="font-bold bg-foreground text-background hover:bg-foreground/90 text-xs">Buy</Button>
                                </div>
                              </div>
                          </CardContent>
                      </Card>
                  </Link>
                )
              }
              return (
                <Link href={task.href} key={index} className="w-64 flex-shrink-0">
                    <Card className="shadow-none border rounded-xl overflow-hidden h-full">
                        <CardContent className="p-3 flex items-center justify-between h-full">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-muted rounded-md flex-shrink-0 overflow-hidden">
                                    <Image src={task.image} alt={task.title} data-ai-hint={task.imageHint} width={48} height={48} className="object-cover w-full h-full" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xs">{task.title}</h3>
                                    <p className="text-xs text-muted-foreground">{task.description}</p>
                                </div>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground"/>
                        </CardContent>
                    </Card>
                </Link>
              )
            })}
            </div>
        </div>
    );
};


export default function HomeTab() {
  return (
    <div className="animate-fade-in bg-background" style={{color: '#43484D'}}>
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search for everything" className="pl-10 bg-muted border-none rounded-lg h-10" />
          </div>
          <button className="focus:outline-none p-1">
            <Heart className="h-7 w-7 text-foreground" />
          </button>
          <div className="relative">
            <button className="focus:outline-none p-1">
              <ShoppingBag className="h-7 w-7 text-foreground" />
            </button>
            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-background">
              2
            </div>
          </div>
        </div>
      </header>
      
      <main className="p-4 space-y-6">
        <TasksOverview />

        <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-bold text-[16px] font-headline">Suggested for you</h2>
              <Button variant="link" className="text-[12px] p-0 h-auto text-blue-600">See all</Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {suggestedItems.map((item) => (
                <div key={item.id} className="group">
                  <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden">
                    <Image src={item.src} alt={item.hint} data-ai-hint={item.hint} fill className="object-cover" />
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 bg-black/30 hover:bg-black/50 text-white rounded-full">
                       <Heart className="w-5 h-5" />
                    </Button>
                  </div>
                  <div className="mt-2">
                    {item.size && <p className="text-[12px] text-muted-foreground">{item.size}</p>}
                    <div className="flex items-center gap-2">
                       <p className="font-bold text-[12px]">{item.price}</p>
                       {item.oldPrice && <p className="text-[12px] text-muted-foreground line-through">{item.oldPrice}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </div>
      </main>
    </div>
  );
}
