import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, MapPin, User, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

import type { Kajian } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from './ui/button';

type KajianCardProps = {
  kajian: Kajian;
};

export function KajianCard({ kajian }: KajianCardProps) {
  const cardContent = (
    <>
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={kajian.imageUrl}
          alt={`Visual representation for ${kajian.title}`}
          fill
          className="object-cover rounded-t-lg"
          data-ai-hint="islamic study"
        />
        {kajian.isUpcoming && (
          <Badge className="absolute top-2 right-2">Upcoming</Badge>
        )}
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-lg leading-tight h-14 line-clamp-2">
          {kajian.title}
        </CardTitle>
        <CardDescription className="flex items-center gap-2 pt-2 text-sm">
          <User className="w-4 h-4" />
          <span>{kajian.speaker}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>{format(new Date(kajian.date), 'EEEE, dd MMMM yyyy')}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>{kajian.time}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>{kajian.location}</span>
        </div>
      </CardContent>
    </>
  );

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {kajian.isUpcoming ? (
        <div className="flex flex-col h-full">{cardContent}</div>
      ) : (
        <Link href={`/kajian/${kajian.slug}`} className="flex flex-col h-full">
            {cardContent}
            <CardFooter>
                 <Button variant="ghost" className="w-full justify-center">
                    View Recap <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
            </CardFooter>
        </Link>
      )}
    </Card>
  );
}
