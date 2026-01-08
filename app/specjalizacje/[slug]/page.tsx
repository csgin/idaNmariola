import { notFound } from 'next/navigation';
import { getItemBySlug, getAllSlugs } from '@/lib/content';
import type { Metadata } from 'next';

interface SpecializationDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = getAllSlugs('specjalizacje');
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: SpecializationDetailPageProps): Promise<Metadata> {
  const item = getItemBySlug('specjalizacje', params.slug);
  
  if (!item) {
    return {
      title: 'Nie znaleziono strony',
    };
  }

  return {
    title: `${item.title} | Kancelaria Prawnicza`,
    description: item.description,
  };
}

export default function SpecializationDetailPage({ params }: SpecializationDetailPageProps) {
  const item = getItemBySlug('specjalizacje', params.slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            {item.icon && (
              <div className="text-6xl mb-6">{item.icon}</div>
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{item.title}</h1>
            <p className="text-xl text-neutral-100">{item.description}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <article className="prose prose-lg prose-primary max-w-none
              prose-headings:text-primary 
              prose-headings:font-bold
              prose-h2:text-3xl
              prose-h2:mb-4
              prose-h2:mt-8
              prose-h3:text-2xl
              prose-h3:mb-3
              prose-h3:mt-6
              prose-h4:text-xl
              prose-h4:mb-2
              prose-h4:mt-4
              prose-p:text-neutral-700
              prose-p:leading-relaxed
              prose-a:text-gold
              prose-a:no-underline
              hover:prose-a:underline
              prose-strong:text-primary
              prose-strong:font-semibold
              prose-ul:my-4
              prose-li:text-neutral-700
              prose-li:my-1
            ">
              <div dangerouslySetInnerHTML={{ __html: item.content }} />
            </article>

            {/* CTA */}
            <div className="mt-12 p-8 bg-neutral-50 rounded-lg text-center">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Potrzebujesz Pomocy w Tej Dziedzinie?
              </h3>
              <p className="text-neutral-600 mb-6">
                Skontaktuj się z nami i umów bezpłatną konsultację. 
                Nasi specjaliści są gotowi pomóc w Twojej sprawie.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/kontakt" className="btn-primary">
                  Umów Konsultację
                </a>
                <a href="tel:+48123456789" className="btn-secondary">
                  Zadzwoń: +48 123 456 789
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Specializations */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">
            Inne Specjalizacje
          </h2>
          <div className="text-center">
            <a href="/specjalizacje" className="text-gold hover:text-gold-dark font-semibold inline-flex items-center">
              Zobacz wszystkie obszary praktyki
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
