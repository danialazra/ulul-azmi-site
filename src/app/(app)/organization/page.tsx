import { organizationMembers } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function OrganizationPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Organizational Structure
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Meet the team dedicated to serving the Ulul Azmi community.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {organizationMembers.map((member) => (
          <Card key={member.id} className="text-center">
            <CardHeader className="items-center">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarImage src={member.imageUrl} alt={`Portrait of ${member.name}`} data-ai-hint="person portrait" />
                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
              <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
