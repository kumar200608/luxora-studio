import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';

const services = [
  {
    key: 'interior',
    number: '01',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop',
  },
  {
    key: 'construction',
    number: '02',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop',
  },
  {
    key: 'renovation',
    number: '03',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop',
  },
  {
    key: 'modular',
    number: '04',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop',
  },
  {
    key: 'premium',
    number: '05',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop',
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            {t('services.title')}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-up delay-200">
            {t('services.subtitle')}
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="pb-24 lg:pb-32">
        {services.map((service, index) => (
          <div
            key={service.key}
            className={`py-16 lg:py-24 ${index % 2 === 1 ? 'bg-secondary/30' : ''}`}
          >
            <div className="container mx-auto px-6 lg:px-12">
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div
                  className={`overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <img
                    src={service.image}
                    alt={t(`services.${service.key}.title`)}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <span className="font-serif text-6xl lg:text-8xl text-accent/20 block mb-4">
                    {service.number}
                  </span>
                  <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-6">
                    {t(`services.${service.key}.title`)}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {t(`services.${service.key}.desc`)}
                  </p>
                  <Link
                    to="/contact"
                    className="inline-block text-sm tracking-widest uppercase border-b border-foreground pb-1 hover:border-accent hover:text-accent transition-colors duration-300"
                  >
                    {t('services.cta')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Ready to Begin?
          </h2>
          <p className="text-primary-foreground/70 mb-12">
            Let us craft something exceptional together.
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
