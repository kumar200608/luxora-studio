import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { CalendarIcon, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const serviceTypes = [
  { value: 'interior', label: 'Interior Design' },
  { value: 'construction', label: 'Residential Construction' },
  { value: 'renovation', label: 'Renovation & Remodeling' },
  { value: 'modular', label: 'Modular Kitchen & Wardrobes' },
  { value: 'consultation', label: 'General Consultation' },
];

const consultationTypes = [
  { value: 'in-person', labelKey: 'booking.consultationType.inPerson' },
  { value: 'video', labelKey: 'booking.consultationType.video' },
  { value: 'phone', labelKey: 'booking.consultationType.phone' },
];

const timeSlots = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
];

export default function Booking() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: '',
    consultationType: '',
    date: undefined as Date | undefined,
    time: '',
    brief: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // TODO: Save booking to database and send notifications

    setIsSubmitting(false);
    setIsSubmitted(true);

    toast({
      title: 'Appointment Scheduled',
      description: 'We will confirm your consultation shortly.',
    });
  };

  // Disable past dates and weekends (example)
  const disabledDays = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  if (isSubmitted) {
    return (
      <Layout>
        <section className="pt-32 pb-24 lg:pt-40 lg:pb-32 px-6 min-h-[80vh] flex items-center">
          <div className="container mx-auto max-w-lg text-center animate-fade-up">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-8">
              <Check className="h-8 w-8 text-accent-foreground" />
            </div>
            <h1 className="font-serif text-3xl md:text-4xl mb-6">
              Consultation Confirmed
            </h1>
            <p className="text-muted-foreground mb-4">
              {t('booking.success')}
            </p>
            <div className="p-6 border border-border mt-8 text-left">
              <div className="space-y-3 text-sm">
                <p><span className="text-muted-foreground">Service:</span> {serviceTypes.find(s => s.value === formData.serviceType)?.label}</p>
                <p><span className="text-muted-foreground">Type:</span> {consultationTypes.find(c => c.value === formData.consultationType)?.labelKey && t(consultationTypes.find(c => c.value === formData.consultationType)!.labelKey)}</p>
                <p><span className="text-muted-foreground">Date:</span> {formData.date && format(formData.date, 'PPP')}</p>
                <p><span className="text-muted-foreground">Time:</span> {formData.time}</p>
              </div>
            </div>
            <Button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: '',
                  phone: '',
                  email: '',
                  serviceType: '',
                  consultationType: '',
                  date: undefined,
                  time: '',
                  brief: '',
                });
              }}
              variant="outline"
              className="mt-8"
            >
              Book Another Consultation
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            {t('booking.title')}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-up delay-200">
            {t('booking.subtitle')}
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="pb-24 lg:pb-32 px-6">
        <div className="container mx-auto max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-8 animate-fade-up">
            {/* Name */}
            <div className="space-y-2">
              <Label className="text-sm tracking-wider uppercase">{t('booking.name')}</Label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-14 border-border"
                required
              />
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('booking.phone')}</Label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91"
                  className="h-14 border-border"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('booking.email')}</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="h-14 border-border"
                  required
                />
              </div>
            </div>

            {/* Service Type */}
            <div className="space-y-2">
              <Label className="text-sm tracking-wider uppercase">{t('booking.serviceType')}</Label>
              <Select
                value={formData.serviceType}
                onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                required
              >
                <SelectTrigger className="h-14 border-border">
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  {serviceTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Consultation Type */}
            <div className="space-y-2">
              <Label className="text-sm tracking-wider uppercase">{t('booking.consultationType')}</Label>
              <Select
                value={formData.consultationType}
                onValueChange={(value) => setFormData({ ...formData, consultationType: value })}
                required
              >
                <SelectTrigger className="h-14 border-border">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {consultationTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {t(type.labelKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('booking.date')}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        'w-full h-14 justify-start text-left font-normal',
                        !formData.date && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.date ? format(formData.date, 'PPP') : 'Select date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={formData.date}
                      onSelect={(date) => setFormData({ ...formData, date })}
                      disabled={disabledDays}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('booking.time')}</Label>
                <Select
                  value={formData.time}
                  onValueChange={(value) => setFormData({ ...formData, time: value })}
                  required
                >
                  <SelectTrigger className="h-14 border-border">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Brief */}
            <div className="space-y-2">
              <Label className="text-sm tracking-wider uppercase">{t('booking.brief')}</Label>
              <Textarea
                value={formData.brief}
                onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                placeholder="Tell us briefly about your project..."
                className="min-h-[120px] border-border resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || !formData.date}
              className="w-full h-14 bg-foreground text-background hover:bg-foreground/90 text-sm tracking-wider uppercase"
            >
              {isSubmitting ? t('common.loading') : t('booking.submit')}
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
