import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { History, Target, Eye } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-secondary">
      <div className="container mx-auto py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            About Ulul Azmi Mosque
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            Nurturing Faith, Building Community
          </p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader className="items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <History className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Our History</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              <p>
                Founded in 1998 by a group of community leaders, the Ulul Azmi Mosque started from a small rented space. Through the unwavering support of the community, we grew and constructed our current building in 2005, becoming a landmark of faith and unity in the city.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="items-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Eye className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              <p>
                To be a beacon of Islamic light, radiating knowledge, compassion, and peace. We envision a vibrant community hub that serves the spiritual, educational, and social needs of Muslims and contributes positively to the wider society.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="items-center">
               <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Target className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              <ul className="space-y-2 list-none">
                <li>- To provide authentic Islamic education for all ages.</li>
                <li>- To establish the five daily prayers and Jumu'ah.</li>
                <li>- To foster brotherhood and sisterhood in the community.</li>
                <li>- To engage in charitable and social outreach programs.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
