import { prayerTimes, communityEvents } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Clock, Calendar, Users } from 'lucide-react';

export default function ActivitiesPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Activities & Events
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Stay connected with our daily prayers and community programs.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <h2 className="text-2xl font-bold font-headline mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary" />
            Daily Prayer Schedule
          </h2>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Prayer</TableHead>
                  <TableHead className="text-right">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prayerTimes.map((prayer) => (
                  <TableRow key={prayer.name}>
                    <TableCell className="font-medium">{prayer.name}</TableCell>
                    <TableCell className="text-right">{prayer.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <p className="text-xs text-muted-foreground mt-2">
            *Prayer times are for today and subject to daily changes. Please refer to the mosque's official announcement for confirmation.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold font-headline mb-4 flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" />
            Community Services
          </h2>
          <div className="grid md:grid-cols-1 gap-6">
            {communityEvents.map((event) => (
              <Card key={event.id}>
                <CardHeader>
                  <CardTitle className="font-headline">{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{event.description}</CardDescription>
                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                    {event.date && (
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </div>
                    )}
                    {event.time && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{event.time}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
