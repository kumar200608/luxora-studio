import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // TODO: Save to database and send notifications

    toast({
      title: 'Message Sent',
      description: 'We will respond to your enquiry shortly.',
    });

    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            {t('contact.title')}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-up delay-200">
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-24 lg:pb-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Info */}
            <div className="animate-fade-up">
              <div className="space-y-12">
                <div>
                  <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
                    {t('contact.address.title')}
                  </h3>
                  <div className="flex items-start gap-4">
                    <MapPin className="h-5 w-5 mt-1 text-accent" />
                    <div>
                      <p className="mb-1">Luxora Design Studio</p>
                      <p className="text-muted-foreground">
                        Anna Nagar<br />
                        Chennai, Tamil Nadu 600040<br />
                        India
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
                    {t('contact.phone.title')}
                  </h3>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                      <Phone className="h-5 w-5 text-accent" />
                      <a
                        href="tel:+919790319640"
                        className="hover:text-accent transition-colors duration-300"
                      >
                        +91 97903 19640
                      </a>
                    </div>
                    <div className="flex items-center gap-4">
                      <Phone className="h-5 w-5 text-accent opacity-0" />
                      <a
                        href="tel:+919003672214"
                        className="hover:text-accent transition-colors duration-300"
                      >
                        +91 90036 72214
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
                    {t('contact.email.title')}
                  </h3>
                  <div className="flex items-center gap-4">
                    <Mail className="h-5 w-5 text-accent" />
                    <a
                      href="mailto:hello@luxora.in"
                      className="hover:text-accent transition-colors duration-300"
                    >
                      hello@luxora.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-12 aspect-[4/3] bg-secondary/50 flex items-center justify-center">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0080692472545!2d80.20901731534538!3d13.08576011597847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6a7f3d44!2sAnna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Luxora Location"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-up delay-200">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <Label className="text-sm tracking-wider uppercase">{t('contact.name')}</Label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-14 border-border"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm tracking-wider uppercase">{t('contact.email')}</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-14 border-border"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm tracking-wider uppercase">{t('contact.phone')}</Label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91"
                    className="h-14 border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm tracking-wider uppercase">{t('contact.message')}</Label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="min-h-[160px] border-border resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-foreground text-background hover:bg-foreground/90 text-sm tracking-wider uppercase"
                >
                  {isSubmitting ? t('common.loading') : t('contact.submit')}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  {t('footer.privacy')}
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
