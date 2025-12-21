import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { ArrowRight } from 'lucide-react';

const featuredProjects = [
  {
    id: 1,
    title: 'Villa Serenity',
    category: 'Interiors',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Urban Retreat',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Heritage Restoration',
    category: 'Renovation',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
  },
];

const testimonials = [
  {
    text: 'Luxora transformed our vision into a living masterpiece. Their attention to detail and understanding of refined living is unparalleled.',
    author: 'R. Krishnamurthy',
    location: 'Chennai',
  },
  {
    text: 'The discretion and professionalism throughout our project was exceptional. A truly bespoke experience.',
    author: 'S. Venkatesh',
    location: 'Coimbatore',
  },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&h=1080&fit=crop"
            alt="Luxury interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-background px-6">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-wider mb-6 animate-fade-up">
            {t('hero.headline')}
          </h1>
          <p className="text-lg md:text-xl text-background/80 max-w-2xl mx-auto mb-12 animate-fade-up delay-200">
            {t('hero.subtext')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
            <Link
              to="/contact"
              className="px-8 py-4 bg-background text-foreground text-sm tracking-wider uppercase hover:bg-background/90 transition-colors duration-300"
            >
              {t('hero.cta.consultation')}
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-4 border border-background text-background text-sm tracking-wider uppercase hover:bg-background hover:text-foreground transition-all duration-300"
            >
              {t('hero.cta.portfolio')}
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-px h-16 bg-background/50" />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 lg:py-32 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 animate-fade-up">
            {t('philosophy.title')}
          </h2>
          <p className="text-accent text-sm tracking-widest uppercase mb-8">
            {t('philosophy.subtitle')}
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t('philosophy.text')}
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
                {t('portfolio.title')}
              </h2>
              <p className="text-muted-foreground">
                {t('portfolio.subtitle')}
              </p>
            </div>
            <Link
              to="/portfolio"
              className="hidden md:flex items-center gap-2 text-sm tracking-wider uppercase hover:text-accent transition-colors duration-300"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.id}
                to="/portfolio"
                className="group block overflow-hidden animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-[4/3] overflow-hidden mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">
                  {project.category}
                </p>
                <h3 className="font-serif text-xl">{project.title}</h3>
              </Link>
            ))}
          </div>

          <Link
            to="/portfolio"
            className="md:hidden flex items-center justify-center gap-2 mt-12 text-sm tracking-wider uppercase"
          >
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 lg:py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">
              {t('services.title')}
            </h2>
            <p className="text-muted-foreground">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { key: 'interior', icon: '01' },
              { key: 'construction', icon: '02' },
              { key: 'renovation', icon: '03' },
            ].map((service, index) => (
              <div
                key={service.key}
                className="p-8 border border-border hover:border-accent transition-colors duration-500 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="text-4xl font-serif text-accent/50 mb-4 block">
                  {service.icon}
                </span>
                <h3 className="font-serif text-xl mb-4">
                  {t(`services.${service.key}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {t(`services.${service.key}.desc`)}
                </p>
                <Link
                  to="/services"
                  className="text-xs tracking-widest uppercase text-accent hover:text-foreground transition-colors duration-300"
                >
                  {t('services.cta')}
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm tracking-wider uppercase hover:text-accent transition-colors duration-300"
            >
              Explore All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={index === 0 ? 'mb-16' : ''}
              >
                <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl leading-relaxed mb-8">
                  "{testimonial.text}"
                </blockquote>
                <cite className="not-italic text-sm tracking-widest uppercase text-primary-foreground/70">
                  {testimonial.author} — {testimonial.location}
                </cite>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 px-6">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
            Begin Your Journey
          </h2>
          <p className="text-muted-foreground mb-12">
            Every exceptional space begins with a conversation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="px-8 py-4 bg-foreground text-background text-sm tracking-wider uppercase hover:bg-foreground/90 transition-colors duration-300"
            >
              {t('hero.cta.booking')}
            </Link>
            <Link
              to="/budget-guide"
              className="px-8 py-4 border border-foreground text-foreground text-sm tracking-wider uppercase hover:bg-foreground hover:text-background transition-all duration-300"
            >
              {t('nav.budget')}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
