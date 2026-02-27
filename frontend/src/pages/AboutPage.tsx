import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { Target, Eye, Heart, ArrowRight, Linkedin } from 'lucide-react';

const teamMembers = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Founder & Chief Consultant',
    image: '/assets/generated/team-member-1.dim_400x400.png',
    bio: 'With a PhD in Education Policy from Stanford and 15+ years of experience, Dr. Mitchell has helped over 1,000 students gain admission to Ivy League institutions.',
    linkedin: '#',
  },
  {
    name: 'Prof. James Okafor',
    role: 'Senior Admissions Advisor',
    image: '/assets/generated/team-member-2.dim_400x400.png',
    bio: 'Former admissions officer at Oxford University, Prof. Okafor brings insider knowledge and a global perspective to every student consultation.',
    linkedin: '#',
  },
  {
    name: 'Dr. Anika Patel',
    role: 'Scholarship & Financial Aid Specialist',
    image: '/assets/generated/team-member-3.dim_400x400.png',
    bio: 'Dr. Patel has secured over $12 million in scholarships for students worldwide, specializing in merit-based and need-based funding opportunities.',
    linkedin: '#',
  },
];

const values = [
  {
    icon: Target,
    title: 'Excellence',
    desc: 'We hold ourselves to the highest standards, delivering exceptional guidance that consistently exceeds expectations.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    desc: 'We operate with complete transparency and honesty, always putting our students\' best interests first.',
  },
  {
    icon: Eye,
    title: 'Vision',
    desc: 'We see the full potential in every student and work tirelessly to help them realize their academic ambitions.',
  },
];

const milestones = [
  { year: '2009', event: 'Founded in New York with a team of 3 expert counselors' },
  { year: '2013', event: 'Expanded to 5 international offices across Asia and Europe' },
  { year: '2017', event: 'Reached milestone of 1,000 successful university placements' },
  { year: '2020', event: 'Launched virtual consultancy services serving 45+ countries' },
  { year: '2024', event: 'Celebrated 2,500+ student placements and $12M+ in scholarships' },
];

export function AboutPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white/10 text-white/80 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Our Story
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            About EduConsult Pro
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Dedicated to transforming educational aspirations into achievements since 2009.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Our Mission</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-6 leading-tight">
              Empowering Every Student to Reach Their Full Potential
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At EduConsult Pro, our mission is to democratize access to world-class education by providing
              expert, personalized guidance to students from all backgrounds. We believe that every student
              deserves the opportunity to attend the institution that best fits their unique talents and aspirations.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Through compassionate mentorship, data-driven strategies, and deep institutional knowledge,
              we bridge the gap between where students are and where they dream to be.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="text-center">
                  <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Story / Timeline */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-widest">Our Journey</span>
              <h2 className="font-serif text-4xl font-bold text-foreground mt-3 mb-6">
                15 Years of Transforming Lives
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-6">
                EduConsult Pro was founded in 2009 by Dr. Sarah Mitchell, a Stanford-educated education policy
                expert who recognized a critical gap in the market: students with exceptional potential were
                being held back by lack of access to quality admissions guidance.
              </p>
              <p className="text-muted-foreground text-base leading-relaxed mb-8">
                What began as a small practice in New York has grown into a globally recognized consultancy
                with offices across three continents, serving students from over 45 countries. Our team of
                25+ expert counselors brings together decades of experience from top universities, admissions
                offices, and educational institutions worldwide.
              </p>
            </div>
            <div>
              <div className="relative pl-6 border-l-2 border-primary/20 space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="relative">
                    <div className="absolute -left-[1.65rem] top-1 h-4 w-4 rounded-full bg-primary border-2 border-background" />
                    <div className="text-accent font-bold text-sm mb-1">{milestone.year}</div>
                    <p className="text-foreground/80 text-sm leading-relaxed">{milestone.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Meet the Team</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-4">
              Expert Advisors, Dedicated to You
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our team combines academic excellence, industry experience, and genuine passion for student success.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member) => (
              <Card key={member.name} className="group overflow-hidden border-border/50 shadow-card hover:shadow-card-hover transition-shadow duration-300">
                <div className="aspect-square overflow-hidden bg-secondary">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.bio}</p>
                  <a
                    href={member.linkedin}
                    className="inline-flex items-center gap-2 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn Profile
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Let's Work Together
          </h2>
          <p className="text-white/75 text-lg mb-8 max-w-xl mx-auto">
            Connect with our expert team and start your journey toward academic excellence today.
          </p>
          <Link to="/contact">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 py-5 text-base font-semibold">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
