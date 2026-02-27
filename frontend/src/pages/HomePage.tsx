import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  GraduationCap,
  Globe,
  Award,
  Users,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Star,
} from 'lucide-react';

const stats = [
  { value: '2,500+', label: 'Students Placed', icon: GraduationCap },
  { value: '150+', label: 'Partner Universities', icon: Globe },
  { value: '98%', label: 'Success Rate', icon: TrendingUp },
  { value: '15+', label: 'Years of Excellence', icon: Award },
];

const highlights = [
  'Personalized one-on-one counseling sessions',
  'Expert guidance for top global universities',
  'Comprehensive scholarship search support',
  'End-to-end visa and documentation assistance',
  'Career planning and professional development',
];

const testimonials = [
  {
    name: 'Priya Sharma',
    university: 'Harvard University',
    quote: 'EduConsult Pro helped me navigate the complex admissions process with confidence. I got into my dream school!',
    rating: 5,
  },
  {
    name: 'James Okonkwo',
    university: 'University of Oxford',
    quote: 'The scholarship guidance was invaluable. I received a full scholarship thanks to their expert advice.',
    rating: 5,
  },
  {
    name: 'Sofia Reyes',
    university: 'MIT',
    quote: 'From test prep to final acceptance, the team was with me every step of the way. Highly recommend!',
    rating: 5,
  },
];

export function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/generated/hero-background.dim_1440x800.png')" }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-foreground/60" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <span className="inline-block bg-accent/20 text-accent border border-accent/30 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              Trusted by 2,500+ Students Worldwide
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Your Path to{' '}
              <span className="text-accent">Academic</span>{' '}
              Excellence Starts Here
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl">
              Expert educational consultancy helping students gain admission to the world's top universities.
              Personalized guidance, proven strategies, and unwavering support — every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 py-6 text-base font-semibold shadow-lg"
                >
                  Book a Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 text-white bg-white/10 hover:bg-white/20 rounded-full px-8 py-6 text-base font-semibold backdrop-blur-sm"
                >
                  Explore Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="bg-white/10 rounded-full p-3">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/70 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-6 leading-tight">
                We Turn Your Academic Dreams Into Reality
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                With over 15 years of experience, our team of expert consultants has helped thousands of students
                secure placements at prestigious institutions worldwide. We provide comprehensive, personalized
                support tailored to each student's unique goals and aspirations.
              </p>
              <ul className="space-y-3 mb-8">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about">
                <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/5 px-6">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-secondary rounded-2xl p-8 relative">
                <div className="absolute -top-4 -right-4 bg-accent rounded-xl p-4 shadow-card">
                  <Users className="h-8 w-8 text-accent-foreground" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Ivy League Placements', value: '340+' },
                    { label: 'Scholarships Secured', value: '$12M+' },
                    { label: 'Countries Served', value: '45+' },
                    { label: 'Expert Counselors', value: '25+' },
                  ].map((item) => (
                    <div key={item.label} className="bg-card rounded-xl p-5 shadow-xs">
                      <div className="font-serif text-2xl font-bold text-primary mb-1">{item.value}</div>
                      <div className="text-xs text-muted-foreground font-medium">{item.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 bg-primary/5 rounded-xl p-4 border border-primary/10">
                  <p className="text-sm text-foreground/70 italic font-serif">
                    "Our mission is to make world-class education accessible to every deserving student, regardless of their background."
                  </p>
                  <p className="text-xs text-primary font-semibold mt-2">— Dr. Sarah Mitchell, Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">What We Offer</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-4">
              Comprehensive Consultancy Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From university admissions to career planning, we offer end-to-end support for your educational journey.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              { icon: GraduationCap, title: 'University Admissions', desc: 'Expert guidance for top universities worldwide with personalized application strategies.' },
              { icon: Award, title: 'Scholarship Guidance', desc: 'Identify and apply for scholarships that match your profile and academic goals.' },
              { icon: Globe, title: 'Study Abroad Programs', desc: 'Explore international education opportunities with full logistical support.' },
            ].map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.title} className="group hover:shadow-card-hover transition-shadow duration-300 border-border/50">
                  <CardContent className="p-6">
                    <div className="bg-primary/10 rounded-xl p-3 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="text-center">
            <Link to="/services">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Student Stories</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-4">
              Success Stories That Inspire
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-border/50 shadow-card">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm leading-relaxed italic mb-5">"{t.quote}"</p>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{t.name}</div>
                    <div className="text-xs text-primary font-medium">{t.university}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-5">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-white/75 text-lg mb-8 max-w-xl mx-auto">
            Schedule a free consultation with our expert advisors and take the first step toward your dream university.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-10 py-6 text-base font-semibold shadow-lg"
            >
              Book a Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
