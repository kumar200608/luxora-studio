import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getWhatsAppUrl } from '@/components/layout/WhatsAppButton';
import { useToast } from '@/hooks/use-toast';

const projectTypes = [
  { value: 'interior', label: 'Interior Design' },
  { value: 'construction', label: 'Residential Construction' },
  { value: 'renovation', label: 'Renovation & Remodeling' },
  { value: 'modular', label: 'Modular Kitchen & Wardrobes' },
  { value: 'premium', label: 'Premium Home Services' },
];

const propertyTypes = [
  { value: 'apartment', label: 'Apartment / Flat' },
  { value: 'villa', label: 'Villa / Independent House' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'commercial', label: 'Commercial Space' },
  { value: 'farmhouse', label: 'Farmhouse' },
];

const budgetRanges = [
  { value: 'under25', label: 'Under 25 Lakhs', min: 0, max: 2500000 },
  { value: '25-50', label: '25 - 50 Lakhs', min: 2500000, max: 5000000 },
  { value: '50-1cr', label: '50 Lakhs - 1 Crore', min: 5000000, max: 10000000 },
  { value: '1-2cr', label: '1 - 2 Crores', min: 10000000, max: 20000000 },
  { value: '2-5cr', label: '2 - 5 Crores', min: 20000000, max: 50000000 },
  { value: 'above5cr', label: 'Above 5 Crores', min: 50000000, max: Infinity },
];

// Soft qualification threshold (can be made admin-configurable later)
const MINIMUM_BUDGET_THRESHOLD = 2500000; // 25 Lakhs

export default function BudgetGuide() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    projectType: '',
    propertyType: '',
    area: '',
    budgetRange: '',
    location: '',
    name: '',
    phone: '',
  });
  const [estimate, setEstimate] = useState<{ min: number; max: number; qualified: boolean } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate calculation delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const selectedBudget = budgetRanges.find((b) => b.value === formData.budgetRange);
    const area = parseInt(formData.area) || 1000;

    // Simple estimation logic (can be made admin-configurable)
    const baseRatePerSqFt = formData.projectType === 'interior' ? 2000 : 
                           formData.projectType === 'construction' ? 3500 :
                           formData.projectType === 'renovation' ? 1500 : 1800;

    const estimatedMin = area * baseRatePerSqFt * 0.8;
    const estimatedMax = area * baseRatePerSqFt * 1.2;

    const qualified = selectedBudget ? selectedBudget.min >= MINIMUM_BUDGET_THRESHOLD : true;

    setEstimate({
      min: estimatedMin,
      max: estimatedMax,
      qualified,
    });

    setIsSubmitting(false);

    // TODO: Save lead to database
    toast({
      title: 'Estimate Generated',
      description: qualified
        ? 'Your preliminary estimate is ready.'
        : 'Our team will review your requirements.',
    });
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) {
      return `${(amount / 100000).toFixed(1)} L`;
    }
    return amount.toLocaleString('en-IN');
  };

  const getWhatsAppMessage = () => {
    const projectLabel = projectTypes.find((p) => p.value === formData.projectType)?.label || formData.projectType;
    return `Hello, I am interested in ${projectLabel} for my ${formData.propertyType}. Area: ${formData.area} Sq.Ft. Budget: ${budgetRanges.find((b) => b.value === formData.budgetRange)?.label}. Please contact me to discuss further.`;
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            {t('budget.title')}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-up delay-200">
            {t('budget.subtitle')}
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="pb-24 lg:pb-32 px-6">
        <div className="container mx-auto max-w-2xl">
          {!estimate ? (
            <form onSubmit={handleSubmit} className="space-y-8 animate-fade-up">
              {/* Project Type */}
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('budget.projectType')}</Label>
                <Select
                  value={formData.projectType}
                  onValueChange={(value) => setFormData({ ...formData, projectType: value })}
                  required
                >
                  <SelectTrigger className="h-14 border-border">
                    <SelectValue placeholder="Select project type" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Property Type */}
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('budget.propertyType')}</Label>
                <Select
                  value={formData.propertyType}
                  onValueChange={(value) => setFormData({ ...formData, propertyType: value })}
                  required
                >
                  <SelectTrigger className="h-14 border-border">
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    {propertyTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Area */}
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('budget.area')}</Label>
                <Input
                  type="number"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  placeholder="e.g., 2000"
                  className="h-14 border-border"
                  required
                />
              </div>

              {/* Budget Range */}
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('budget.budgetRange')}</Label>
                <Select
                  value={formData.budgetRange}
                  onValueChange={(value) => setFormData({ ...formData, budgetRange: value })}
                  required
                >
                  <SelectTrigger className="h-14 border-border">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    {budgetRanges.map((range) => (
                      <SelectItem key={range.value} value={range.value}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('budget.location')}</Label>
                <Input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g., Chennai, Anna Nagar"
                  className="h-14 border-border"
                  required
                />
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('budget.name')}</Label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="h-14 border-border"
                  required
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label className="text-sm tracking-wider uppercase">{t('budget.phone')}</Label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91"
                  className="h-14 border-border"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 bg-foreground text-background hover:bg-foreground/90 text-sm tracking-wider uppercase"
              >
                {isSubmitting ? t('common.loading') : t('budget.submit')}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                {t('budget.disclaimer')}
              </p>
            </form>
          ) : (
            <div className="text-center animate-fade-up">
              <h2 className="font-serif text-3xl md:text-4xl mb-4">
                {t('budget.result.title')}
              </h2>

              {estimate.qualified ? (
                <>
                  <p className="text-muted-foreground mb-8">{t('budget.result.range')}</p>
                  <div className="py-8 px-12 border border-accent inline-block mb-12">
                    <span className="font-serif text-3xl md:text-4xl text-accent">
                      {formatCurrency(estimate.min)} - {formatCurrency(estimate.max)}
                    </span>
                  </div>
                </>
              ) : (
                <div className="py-8 px-12 border border-border inline-block mb-12 max-w-lg">
                  <p className="text-muted-foreground">
                    {t('budget.qualification.message')}
                  </p>
                </div>
              )}

              <p className="text-sm text-muted-foreground mb-12">
                {t('budget.disclaimer')}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  asChild
                  className="h-14 px-8 bg-foreground text-background hover:bg-foreground/90 text-sm tracking-wider uppercase"
                >
                  <a href="/booking">{t('budget.result.cta.consultation')}</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-14 px-8 text-sm tracking-wider uppercase"
                >
                  <a
                    href={getWhatsAppUrl(getWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('budget.result.cta.whatsapp')}
                  </a>
                </Button>
              </div>

              <button
                onClick={() => setEstimate(null)}
                className="mt-8 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Start over
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
