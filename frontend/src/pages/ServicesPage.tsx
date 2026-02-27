import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import {
  GraduationCap,
  Award,
  Globe,
  BookOpen,
  Briefcase,
  FileText,
  Users,
  Target,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: GraduationCap,
    title: 'University Admissions Counseling',
    description:
      'Our expert counselors guide you through every step of the university application process — from selecting the right institutions to crafting compelling personal statements and preparing for interviews.',
    features: ['University shortlisting', 'Application strategy', 'Essay & SOP writing', 'Interview preparation'],
  },
  {
    icon: Award,
    title: 'Scholarship Guidance',
    description:
      'We help you identify and apply for scholarships that align with your academic profile, financial needs, and career aspirations — maximizing your chances of securing funding.',
    features: ['Scholarship database access', 'Eligibility assessment', 'Application support', 'Award negotiation tips'],
  },
  {
    icon: Briefcase,
    title: 'Career Counseling',
    description:
      'Our career counselors help you align your academic choices with long-term professional goals, providing insights into industry trends, career pathways, and skill development.',
    features: ['Career aptitude assessment', 'Industry insights', 'Resume & LinkedIn review', 'Networking strategies'],
  },
  {
    icon: Globe,
    title: 'Study Abroad Programs',
    description:
      'Explore international education opportunities with our comprehensive study abroad support — from destination selection and visa assistance to accommodation and cultural orientation.',
    features: ['Destination guidance', 'Visa & documentation', 'Accommodation support', 'Pre-departure orientation'],
  },
  {
    icon: BookOpen,
    title: 'Test Preparation',
    description:
      'Achieve your target scores with our structured test preparation programs for SAT, ACT, GRE, GMAT, IELTS, TOEFL, and more — led by experienced instructors.',
    features: ['Diagnostic assessment', 'Customized study plans', 'Practice tests', 'Score improvement guarantee'],
  },
  {
    icon: FileText,
    title: 'Documentation & Visa Support',
    description:
      'Navigate the complex documentation and visa application process with confidence. Our specialists ensure your paperwork is accurate, complete, and submitted on time.',
    features: ['Document checklist', 'Visa application review', 'Embassy interview prep', 'Status tracking'],
  },
  {
    icon: Users,
    title: 'Group Workshops & Seminars',
    description:
      'Join our interactive workshops and seminars covering university fairs, application masterclasses, scholarship sessions, and career exploration events.',
    features: ['University fairs', 'Application workshops', 'Alumni panels', 'Parent information sessions'],
  },
  {
    icon: Target,
    title: 'Profile Building & Mentorship',
    description:
      'Start early with our profile-building program designed for high school students — developing extracurriculars, leadership skills, and academic excellence to stand out.',
    features: ['Extracurricular planning', 'Leadership development', 'Research opportunities', 'Long-term mentorship'],
  },
];

export function ServicesPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white/10 text-white/80 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            What We Offer
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            Our Services
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Comprehensive educational consultancy services designed to guide students at every stage of their academic journey — from high school to postgraduate studies.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.title}
                  className="group hover:shadow-card-hover transition-all duration-300 border-border/50 hover:-translate-y-1"
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="bg-primary/10 rounded-xl p-3 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-3 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                      {service.description}
                    </p>
                    <ul className="space-y-1.5">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-xs text-foreground/70">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">How It Works</span>
            <h2 className="font-serif text-4xl font-bold text-foreground mt-3 mb-4">
              Our Simple 4-Step Process
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Free Consultation', desc: 'Schedule a no-obligation consultation to discuss your goals and aspirations.' },
              { step: '02', title: 'Profile Assessment', desc: 'We evaluate your academic background, strengths, and areas for improvement.' },
              { step: '03', title: 'Personalized Plan', desc: 'Receive a tailored roadmap with timelines, targets, and action steps.' },
              { step: '04', title: 'Ongoing Support', desc: 'We guide you through every milestone until you achieve your goal.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="font-serif text-5xl font-bold text-primary/20 mb-3">{item.step}</div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Book your free consultation today and let our experts craft a personalized plan for your success.
          </p>
          <Link to="/contact">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-5 text-base font-semibold">
              Book a Free Consultation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
