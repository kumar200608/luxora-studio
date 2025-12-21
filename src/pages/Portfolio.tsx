import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Layout } from '@/components/layout/Layout';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

import kitchen1 from '@/assets/portfolio/kitchen-1.jpg';
import kitchen2 from '@/assets/portfolio/kitchen-2.jpg';
import kitchen3 from '@/assets/portfolio/kitchen-3.jpg';
import kitchen4 from '@/assets/portfolio/kitchen-4.jpg';
import kitchen5 from '@/assets/portfolio/kitchen-5.jpg';
import kitchen6 from '@/assets/portfolio/kitchen-6.jpg';
import kitchen7 from '@/assets/portfolio/kitchen-7.jpg';
import kitchen8 from '@/assets/portfolio/kitchen-8.jpg';
import kitchen9 from '@/assets/portfolio/kitchen-9.jpg';
import bedroom1 from '@/assets/portfolio/bedroom-1.jpg';
import bedroom2 from '@/assets/portfolio/bedroom-2.jpg';
import bedroom3 from '@/assets/portfolio/bedroom-3.jpg';
import bedroom4 from '@/assets/portfolio/bedroom-4.jpg';
import bedroom5 from '@/assets/portfolio/bedroom-5.jpg';
import bedroom6 from '@/assets/portfolio/bedroom-6.jpg';
import bedroom7 from '@/assets/portfolio/bedroom-7.jpg';
import bedroom8 from '@/assets/portfolio/bedroom-8.jpg';
import bedroom9 from '@/assets/portfolio/bedroom-9.jpg';
import bedroom10 from '@/assets/portfolio/bedroom-10.jpg';
import bedroom11 from '@/assets/portfolio/bedroom-11.jpg';
import bedroom12 from '@/assets/portfolio/bedroom-12.jpg';
import bedroom13 from '@/assets/portfolio/bedroom-13.jpg';
import tvCupboard1 from '@/assets/portfolio/tv-cupboard-1.jpg';
import tvCupboard2 from '@/assets/portfolio/tv-cupboard-2.jpg';
import tvCupboard3 from '@/assets/portfolio/tv-cupboard-3.jpg';
import tvCupboard4 from '@/assets/portfolio/tv-cupboard-4.jpg';
import tvCupboard5 from '@/assets/portfolio/tv-cupboard-5.jpg';
import tvCupboard6 from '@/assets/portfolio/tv-cupboard-6.jpg';
import tvCupboard7 from '@/assets/portfolio/tv-cupboard-7.jpg';
import tvCupboard8 from '@/assets/portfolio/tv-cupboard-8.jpg';
import tvCupboard9 from '@/assets/portfolio/tv-cupboard-9.jpg';
import tvCupboard10 from '@/assets/portfolio/tv-cupboard-10.jpg';

const categories = ['all', 'interiors', 'architecture', 'renovation', 'modern kitchen', 'modern bedroom', 'tv cupboard'] as const;
type Category = typeof categories[number];

// 50 Unique Projects with confirmed separate Unsplash IDs
const projects = [
  // INTERIORS
  {
    id: 101,
    title: 'Villa Serenity',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=7680&q=80&fit=crop', // Original 1
    description: 'A contemporary residence embracing natural light and organic materials.',
  },
  {
    id: 102,
    title: 'Coastal Haven',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=7680&q=80&fit=crop', // Original 2
    description: 'Seaside living with refined elegance and natural textures.',
  },
  {
    id: 103,
    title: 'Garden Estate',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=7680&q=80&fit=crop', // Original 3
    description: 'Where indoor elegance meets outdoor serenity.',
  },
  {
    id: 104,
    title: 'Minimalist Loft',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=7680&q=80&fit=crop', // Original 4
    description: 'Clean lines and open spaces define this modern loft.',
  },
  {
    id: 105,
    title: 'Bohemian Chic',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=7680&q=80&fit=crop',
    description: 'Eclectic and artistic interior design.',
  },
  {
    id: 106,
    title: 'Scandanavian Pure',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=7680&q=80&fit=crop',
    description: 'Functional, simple, and beautiful Nordic aesthetics.',
  },
  {
    id: 107,
    title: 'Industrial Raw',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=7680&q=80&fit=crop',
    description: 'Exposed brick and steel elements for a raw look.',
  },
  {
    id: 108,
    title: 'Classic Luxury',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1616137466211-f939a420be63?w=7680&q=80&fit=crop',
    description: 'Timeless elegance with rich textures and gold accents.',
  },
  {
    id: 109,
    title: 'Modern Farmhouse',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=7680&q=80&fit=crop',
    description: 'Rustic charm meets contemporary comfort.',
  },
  {
    id: 110,
    title: 'Art Deco Revival',
    category: 'interiors',
    image: 'https://images.unsplash.com/photo-1618221380710-2882202b2477?w=7680&q=80&fit=crop',
    description: 'Geometric patterns and bold colors.',
  },

  // ARCHITECTURE
  {
    id: 201,
    title: 'Urban Retreat',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=7680&q=80&fit=crop', // Original 1
    description: 'Modern architectural excellence in the heart of the city.',
  },
  {
    id: 202,
    title: 'The Pinnacle',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=7680&q=80&fit=crop', // Original 2
    description: 'A landmark residence defining contemporary luxury.',
  },
  {
    id: 203,
    title: 'Metropolitan Loft',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=7680&q=80&fit=crop', // Original 3
    description: 'Industrial heritage reimagined for modern living.',
  },
  {
    id: 204,
    title: 'Glass House',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=7680&q=80&fit=crop', // Original 4
    description: 'Transparent living in harmony with nature.',
  },
  {
    id: 205,
    title: 'Concrete Canvas',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=7680&q=80&fit=crop',
    description: 'Brutalist structures with a modern twist.',
  },
  {
    id: 206,
    title: 'Skyline Tower',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=7680&q=80&fit=crop',
    description: 'Reaching for the clouds with sleek glass facades.',
  },
  {
    id: 207,
    title: 'Mountain Lodge',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=7680&q=80&fit=crop',
    description: 'A cozy retreat nestled in the mountains.',
  },
  {
    id: 208,
    title: 'Futuristic Pod',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=7680&q=80&fit=crop',
    description: 'Looking ahead to the next century of living.',
  },
  {
    id: 209,
    title: 'Desert Oasis',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1531971589569-0d9370cbe865?w=7680&q=80&fit=crop',
    description: 'Sustainable design in arid environments.',
  },
  {
    id: 210,
    title: 'Floating Villa',
    category: 'architecture',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=7680&q=80&fit=crop',
    description: 'Water-side living at its finest.',
  },

  // RENOVATION
  {
    id: 301,
    title: 'Heritage Restoration',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=7680&q=80&fit=crop', // Original 1
    description: 'Preserving history while introducing contemporary comfort.',
  },
  {
    id: 302,
    title: 'Townhouse Revamp',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=7680&q=80&fit=crop',
    description: 'Modernizing a classic city dwelling.',
  },
  {
    id: 303,
    title: 'Cottage Update',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=7680&q=80&fit=crop',
    description: 'Bringing new light to an old cottage.',
  },
  {
    id: 304,
    title: 'Warehouse Conversion',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1534349762230-e5ded52331ec?w=7680&q=80&fit=crop', // Home office
    description: 'From industrial storage to luxury loft.',
  },
  {
    id: 305,
    title: 'Attic Transformation',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=7680&q=80&fit=crop',
    description: 'Maximizing space under the eaves.',
  },
  {
    id: 306,
    title: 'Kitchen Remodel',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=7680&q=80&fit=crop',
    description: 'The heart of the home, reimagined.',
  },
  {
    id: 307,
    title: 'Bath Sanctuary',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=7680&q=80&fit=crop',
    description: 'Spa-like amenities in a private setting.',
  },
  {
    id: 308,
    title: 'Facade Lift',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=7680&q=80&fit=crop',
    description: 'Giving a fresh face to an aging exterior.',
  },
  {
    id: 309,
    title: 'Basement Studio',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1554995207-60e81e5218d6?w=7680&q=80&fit=crop', // Office
    description: 'Creating usable space from below ground.',
  },
  {
    id: 310,
    title: 'Eco Retrofit',
    category: 'renovation',
    image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=7680&q=80&fit=crop',
    description: 'Updating older homes for energy efficiency.',
  },

  // MODERN KITCHEN
  {
    id: 401,
    title: 'Culinary Haven',
    category: 'modern kitchen',
    image: kitchen1,
    description: 'A chef’s dream workspace with top-tier appliances.',
  },
  {
    id: 402,
    title: 'Sleek Minimalism',
    category: 'modern kitchen',
    image: kitchen2,
    description: 'Monochromatic tones and hidden cabinetry.',
  },
  {
    id: 403,
    title: 'Warm Wood Tones',
    category: 'modern kitchen',
    image: kitchen3,
    description: 'Organic textures blending with modern lines.',
  },
  {
    id: 404,
    title: 'Open Concept',
    category: 'modern kitchen',
    image: kitchen4,
    description: 'Seamless integration with living and dining areas.',
  },
  {
    id: 405,
    title: 'Industrial Edge',
    category: 'modern kitchen',
    image: kitchen5,
    description: 'Concrete countertops and statement lighting.',
  },
  {
    id: 406,
    title: 'Minimalist Purity',
    category: 'modern kitchen',
    image: kitchen6,
    description: 'Clean white surfaces with warm wood accents.',
  },
  {
    id: 407,
    title: 'Urban Culinary',
    category: 'modern kitchen',
    image: kitchen7,
    description: 'A dark, moody kitchen designed for entertaining.',
  },
  {
    id: 408,
    title: 'Natural Harmony',
    category: 'modern kitchen',
    image: kitchen8,
    description: 'Green cabinetry bringing the outdoors in.',
  },
  {
    id: 409,
    title: 'Compact Efficiency',
    category: 'modern kitchen',
    image: kitchen9,
    description: 'Smart storage solutions for modern urban living.',
  },

  // MODERN BEDROOM
  {
    id: 501,
    title: 'Serene Sanctuary',
    category: 'modern bedroom',
    image: bedroom1,
    description: 'A peaceful retreat with panoramic views.',
  },
  {
    id: 502,
    title: 'Minimalist Rest',
    category: 'modern bedroom',
    image: bedroom2,
    description: 'Clean lines and neutral tones for calm sleeping.',
  },
  {
    id: 503,
    title: 'Dark Elegance',
    category: 'modern bedroom',
    image: bedroom3,
    description: 'Moody hues and rich textures create intimacy.',
  },
  {
    id: 504,
    title: 'Contemporary Comfort',
    category: 'modern bedroom',
    image: bedroom4,
    description: 'Modern design meets ultimate comfort.',
  },
  {
    id: 505,
    title: 'Luxury Suite',
    category: 'modern bedroom',
    image: bedroom5,
    description: 'Hotel-inspired luxury in a private home.',
  },
  {
    id: 506,
    title: 'Scandinavian Dream',
    category: 'modern bedroom',
    image: bedroom6,
    description: 'Light woods and airy spaces for restful sleep.',
  },
  {
    id: 507,
    title: 'Urban Loft',
    category: 'modern bedroom',
    image: bedroom7,
    description: 'Industrial elements softened by plush textures.',
  },
  {
    id: 508,
    title: 'Nature Retreat',
    category: 'modern bedroom',
    image: bedroom8,
    description: 'Floor-to-ceiling windows framing natural views.',
  },
  {
    id: 509,
    title: 'Golden Hour',
    category: 'modern bedroom',
    image: bedroom9,
    description: 'Warm lighting and gold accents for a cozy feel.',
  },
  {
    id: 510,
    title: 'Japanese Zen',
    category: 'modern bedroom',
    image: bedroom10,
    description: 'Low-profile furniture and minimalist design.',
  },
  {
    id: 511,
    title: 'Textured Comfort',
    category: 'modern bedroom',
    image: bedroom11,
    description: 'Layered textiles and warm wood paneling.',
  },
  {
    id: 512,
    title: 'Botanical Breeze',
    category: 'modern bedroom',
    image: bedroom12,
    description: 'Light, airy hues with indoor greenery.',
  },
  {
    id: 513,
    title: 'City Skyline',
    category: 'modern bedroom',
    image: bedroom13,
    description: 'Modern luxury with a breathtaking urban view.',
  },

  // TV CUPBOARD
  {
    id: 601,
    title: 'Geometric Harmony',
    category: 'tv cupboard',
    image: tvCupboard1,
    description: 'A striking blend of open shelves and closed storage.',
  },
  {
    id: 602,
    title: 'Honeycomb Accent',
    category: 'tv cupboard',
    image: tvCupboard2,
    description: 'Wooden hexagon panels creating a dynamic backdrop.',
  },
  {
    id: 603,
    title: 'Floating Elegance',
    category: 'tv cupboard',
    image: tvCupboard3,
    description: 'Minimalist floating unit with warm wood tones.',
  },
  {
    id: 604,
    title: 'Vibrant Contrast',
    category: 'tv cupboard',
    image: tvCupboard4,
    description: 'Bold yellow accents against dark grey cabinetry.',
  },
  {
    id: 605,
    title: 'Under-Stair Storage',
    category: 'tv cupboard',
    image: tvCupboard5,
    description: 'Clever use of space with integrated media storage.',
  },
  {
    id: 606,
    title: 'Minimalist Modular',
    category: 'tv cupboard',
    image: tvCupboard6,
    description: 'Sleek, modular units for flexible arrangements.',
  },
  {
    id: 607,
    title: 'Rustic Charm',
    category: 'tv cupboard',
    image: tvCupboard7,
    description: 'Reclaimed wood textures adding warmth and character.',
  },
  {
    id: 608,
    title: 'High-Tech Haven',
    category: 'tv cupboard',
    image: tvCupboard8,
    description: 'Integrated lighting and sound systems for ultimate entertainment.',
  },
  {
    id: 609,
    title: 'Scandi Chic',
    category: 'tv cupboard',
    image: tvCupboard9,
    description: 'Clean lines and light wood tones for a bright look.',
  },
  {
    id: 610,
    title: 'Industrial Edge',
    category: 'tv cupboard',
    image: tvCupboard10,
    description: 'Metal accents and dark finishes for a modern industrial vibe.',
  }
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group text-left animate-fade-up"
                style={{ animationDelay: `${(index % 9) * 100}ms` }}
              >
                <div className="aspect-[4/3] overflow-hidden mb-4 bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">
                  {project.category}
                </p>
                <h3 className="font-serif text-xl lg:text-2xl mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2">{project.description}</p>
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
