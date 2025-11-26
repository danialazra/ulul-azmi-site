import { kajians } from '@/lib/data';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { Calendar, User, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type KajianDetailPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return kajians.filter(k => !k.isUpcoming).map((kajian) => ({
    slug: kajian.slug,
  }));
}

export default function KajianDetailPage({ params }: KajianDetailPageProps) {
  const kajian = kajians.find((k) => k.slug === params.slug);

  if (!kajian || kajian.isUpcoming || !kajian.youtubeVideoId) {
    notFound();
  }

  return (
    <div className="bg-secondary py-12">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
                <div className="aspect-video">
                    <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${kajian.youtubeVideoId}`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
                <CardHeader>
                    <Badge variant="secondary" className="w-fit mb-2">Kajian Recap</Badge>
                    <h1 className="text-3xl font-bold font-headline">{kajian.title}</h1>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground pt-2">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>{kajian.speaker}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{format(new Date(kajian.date), 'dd MMMM yyyy')}</span>
                        </div>
                    </div>
                </CardHeader>
            </Card>
          </div>
          <div className="lg:col-span-1">
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Key Takeaways</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {kajian.summary?.map((point, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
