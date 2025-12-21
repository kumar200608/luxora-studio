import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = ['all', 'interiors', 'architecture', 'renovation'] as const;
type Category = typeof categories[number];

const projects = [
  {
    id: 1,
    title: 'Villa Serenity',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=900&fit=crop',
    description: 'A contemporary residence embracing natural light and organic materials.',
  },
  {
    id: 2,
    title: 'Urban Retreat',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=900&fit=crop',
    description: 'Modern architectural excellence in the heart of the city.',
  },
  {
    id: 3,
    title: 'Heritage Restoration',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=900&fit=crop',
    description: 'Preserving history while introducing contemporary comfort.',
  },
  {
    id: 4,
    title: 'Coastal Haven',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=900&fit=crop',
    description: 'Seaside living with refined elegance and natural textures.',
  },
  {
    id: 5,
    title: 'The Pinnacle',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=900&fit=crop',
    description: 'A landmark residence defining contemporary luxury.',
  },
  {
    id: 6,
    title: 'Artisan Kitchen',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
    description: 'Culinary spaces designed for the discerning homeowner.',
  },
  {
    id: 7,
    title: 'Garden Estate',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&h=900&fit=crop',
    description: 'Where indoor elegance meets outdoor serenity.',
  },
  {
    id: 8,
    title: 'Metropolitan Loft',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=900&fit=crop',
    description: 'Industrial heritage reimagined for modern living.',
  },
];

export default function Portfolio() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-up">
            {t('portfolio.title')}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-fade-up delay-200">
            {t('portfolio.subtitle')}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-12 px-6">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'text-sm tracking-widest uppercase transition-colors duration-300',
                  activeCategory === category
                    ? 'text-foreground border-b border-accent pb-1'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {t(`portfolio.filter.${category}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-24 lg:pb-32 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {filteredProjects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group text-left animate-fade-up"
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
                <h3 className="font-serif text-xl lg:text-2xl mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm">{project.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-5xl p-0 bg-background border-0">
          <button
            onClick={() => setSelectedProject(null)}
            className="absolute top-4 right-4 z-10 p-2 hover:bg-secondary rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          {selectedProject && (
            <div>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full aspect-video object-cover"
              />
              <div className="p-8">
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">
                  {selectedProject.category}
                </p>
                <h2 className="font-serif text-2xl lg:text-3xl mb-4">{selectedProject.title}</h2>
                <p className="text-muted-foreground">{selectedProject.description}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
