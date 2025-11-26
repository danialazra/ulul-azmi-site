import { kajians } from '@/lib/data';
import { KajianCard } from '@/components/kajian-card';
import { isPast, parseISO } from 'date-fns';

export default function KajianPage() {
  const upcomingKajians = kajians
    .filter(k => k.isUpcoming && !isPast(parseISO(k.date)))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
  const pastKajians = kajians
    .filter(k => !k.isUpcoming || isPast(parseISO(k.date)))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Kajian Ilmiah
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Enrich your soul and mind with our regular study sessions.
        </p>
      </div>

      {/* Upcoming Kajian */}
      <div>
        <h2 className="text-3xl font-bold font-headline mb-8 border-l-4 border-primary pl-4">
          Upcoming
        </h2>
        {upcomingKajians.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {upcomingKajians.map((kajian) => (
              <KajianCard key={kajian.id} kajian={kajian} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border rounded-lg bg-secondary">
             <p className="text-muted-foreground">No upcoming kajian scheduled. Please check back soon!</p>
          </div>
        )}
      </div>

      {/* Past Kajian */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold font-headline mb-8 border-l-4 border-primary pl-4">
          Past Recaps
        </h2>
        {pastKajians.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pastKajians.map((kajian) => (
              <KajianCard key={kajian.id} kajian={kajian} />
            ))}
          </div>
        ) : (
           <div className="text-center py-10 border rounded-lg bg-secondary">
             <p className="text-muted-foreground">No past kajian recaps available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
