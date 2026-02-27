import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, CheckCircle, Loader2 } from 'lucide-react';
import { useContactDetails, useSubmitContactForm } from '@/hooks/useQueries';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

function validateForm(data: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = 'Name is required.';
  if (!data.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.phone.trim()) errors.phone = 'Phone number is required.';
  if (!data.message.trim()) errors.message = 'Message is required.';
  else if (data.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  return errors;
}

export function ContactPage() {
  const { data: contactDetails, isLoading: detailsLoading } = useContactDetails();
  const submitMutation = useSubmitContactForm();

  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      await submitMutation.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      });
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      // error handled by mutation state
    }
  };

  return (
    <main>
      {/* Page Header */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white/10 text-white/80 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Get in Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            Contact Us
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Have questions or ready to start your journey? Reach out to our team — we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and one of our consultants will get back to you within 24 hours.
              </p>

              {submitted ? (
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="h-14 w-14 text-primary mx-auto mb-4" />
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Thank you for reaching out. One of our expert consultants will contact you within 24 hours to discuss your educational goals.
                    </p>
                    <Button
                      variant="outline"
                      className="rounded-full border-primary text-primary hover:bg-primary/5"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="name" className="text-sm font-medium text-foreground">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className={errors.name ? 'border-destructive focus-visible:ring-destructive' : ''}
                      />
                      {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email Address <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}
                      />
                      {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 234 567 8900"
                      className={errors.phone ? 'border-destructive focus-visible:ring-destructive' : ''}
                    />
                    {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message" className="text-sm font-medium text-foreground">
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your educational goals and how we can help..."
                      rows={5}
                      className={errors.message ? 'border-destructive focus-visible:ring-destructive' : ''}
                    />
                    {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
                  </div>

                  {submitMutation.isError && (
                    <p className="text-sm text-destructive bg-destructive/10 px-4 py-3 rounded-lg">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={submitMutation.isPending}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full py-5 text-base font-semibold"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-2">Contact Details</h2>
                <p className="text-muted-foreground mb-6">
                  Prefer to reach us directly? Here's how to find us.
                </p>
              </div>

              {detailsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <Card className="border-border/50">
                    <CardContent className="p-5 flex items-start gap-4">
                      <div className="bg-primary/10 rounded-lg p-2.5 shrink-0">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground mb-0.5">Office Address</div>
                        <div className="text-sm text-muted-foreground">
                          {contactDetails?.address ?? '123 Main Street'}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50">
                    <CardContent className="p-5 flex items-start gap-4">
                      <div className="bg-primary/10 rounded-lg p-2.5 shrink-0">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground mb-0.5">Phone Number</div>
                        <a
                          href={`tel:${contactDetails?.phone ?? '+12345678900'}`}
                          className="text-sm text-primary hover:underline"
                        >
                          {contactDetails?.phone ?? '+1 234 567 8900'}
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50">
                    <CardContent className="p-5 flex items-start gap-4">
                      <div className="bg-primary/10 rounded-lg p-2.5 shrink-0">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground mb-0.5">Email Address</div>
                        <a
                          href={`mailto:${contactDetails?.email ?? 'contact@example.com'}`}
                          className="text-sm text-primary hover:underline"
                        >
                          {contactDetails?.email ?? 'contact@example.com'}
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50">
                    <CardContent className="p-5 flex items-start gap-4">
                      <div className="bg-primary/10 rounded-lg p-2.5 shrink-0">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground mb-0.5">Office Hours</div>
                        <div className="text-sm text-muted-foreground">
                          Mon – Fri: 9:00 AM – 6:00 PM<br />
                          Sat: 10:00 AM – 2:00 PM
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Quick Info */}
              <Card className="bg-primary border-0">
                <CardContent className="p-6">
                  <h3 className="font-serif text-lg font-semibold text-white mb-2">Free Consultation</h3>
                  <p className="text-white/75 text-sm leading-relaxed">
                    Book a complimentary 30-minute consultation with one of our expert advisors. No commitment required.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
