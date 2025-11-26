import Image from 'next/image';
import Link from 'next/link';
import { kajians } from '@/lib/data';
import { KajianCard } from '@/components/kajian-card';
import { Button } from '@/components/ui/button';
import { isFuture, parseISO } from 'date-fns';

export default function HomePage() {
  const upcomingKajians = kajians
    .filter(k => k.isUpcoming && isFuture(parseISO(k.date)))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
        <Image
          src="https://picsum.photos/seed/100/1920/1080"
          alt="Grand mosque interior"
          fill
          className="object-cover"
          priority
          data-ai-hint="mosque interior"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg">
            Welcome to Ulul Azmi Hub
          </h1>
          <p className="text-lg md:text-xl max-w-3xl drop-shadow-md">
            Your center for spiritual growth, community engagement, and Islamic knowledge.
          </p>
          <div>
            <Button asChild size="lg" className="bg-primary/90 hover:bg-primary">
              <Link href="/kajian">Explore Kajian</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Kajian Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Kajian Pekan Ini
            </h2>
            <p className="text-muted-foreground mt-2">
              Join our upcoming study sessions and enrich your knowledge.
            </p>
          </div>
          {upcomingKajians.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingKajians.map((kajian) => (
                <KajianCard key={kajian.id} kajian={kajian} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">
              No upcoming kajian scheduled at the moment. Please check back later.
            </p>
          )}
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/kajian">View All Kajian</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 md:py-20 bg-secondary">
        <div className="container mx-auto text-center max-w-4xl">
           <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Our Mission</h2>
           <p className="text-xl text-muted-foreground">
             "To be a leading center for Islamic education and community service, fostering a knowledgeable, compassionate, and devout generation in accordance with the Qur'an and Sunnah."
           </p>
        </div>
      </section>
    </div>
  );
}
