import { MapPin, Clock, User } from 'lucide-react';
import { schools } from '@/data/schools';

export const SchoolsSection = () => {
  return (
    <section id="schools" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] text-sm mb-4">YODOKAN SCHOOLS</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-4">
            Train With Us
          </h2>
          <div className="section-divider" />
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto italic">
            "The journey of 1000 steps begins with just one."
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {schools.map((school) => (
            <div
              key={school.name}
              className="japanese-border p-6 bg-card hover:border-primary/50 transition-colors duration-300"
            >
              <h3 className="font-heading text-xl text-foreground mb-4">
                {school.name}
              </h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <User size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <span>{school.instructor}</span>
                </div>
                
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <span>{school.address}</span>
                </div>
                
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Clock size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <span>{school.schedule}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
