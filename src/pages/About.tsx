import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { Link } from 'react-router-dom';

export default function About() {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            {t('about.title')}
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="pb-24 lg:pb-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-up">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=1000&fit=crop"
                alt="Luxora craftsmanship"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            <div className="animate-fade-up delay-200">
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                {t('about.story.title')}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {t('about.story.text')}
              </p>
              <div className="h-px bg-border w-24" />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 lg:py-32 bg-secondary/30 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="lg:order-2 animate-fade-up">
              <img
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=1000&fit=crop"
                alt="Design philosophy"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            <div className="lg:order-1 animate-fade-up delay-200">
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                {t('about.philosophy.title')}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.philosophy.text')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="animate-fade-up">
              <span className="text-5xl font-serif text-accent/30 block mb-4">01</span>
              <h3 className="font-serif text-2xl mb-4">{t('about.craft.title')}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.craft.text')}
              </p>
            </div>
            <div className="animate-fade-up delay-200">
              <span className="text-5xl font-serif text-accent/30 block mb-4">02</span>
              <h3 className="font-serif text-2xl mb-4">{t('about.discretion.title')}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.discretion.text')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Let Us Craft Your Vision
          </h2>
          <p className="text-primary-foreground/70 mb-12">
            Every exceptional space begins with a conversation.
          </p>
          <Link
            to="/booking"
            className="inline-block px-8 py-4 bg-primary-foreground text-primary text-sm tracking-wider uppercase hover:bg-primary-foreground/90 transition-colors duration-300"
          >
            {t('nav.booking')}
          </Link>
        </div>
      </section>
    </Layout>
  );
}
