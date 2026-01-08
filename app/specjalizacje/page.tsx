import type { Metadata } from 'next';
import Link from 'next/link';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';

export const metadata: Metadata = {
  title: 'Specjalizacje | Kancelaria Prawnicza',
  description: 'Poznaj nasze obszary specjalizacji prawniczych. Prawo gospodarcze, rodzinne, karne, nieruchomości i wiele więcej.',
};

const specializations = [
  {
    slug: 'prawo-gospodarcze',
    icon: '🏢',
    title: 'Prawo Gospodarcze',
    description: 'Kompleksowa obsługa prawna firm, kontrakty handlowe, rejestracja spółek, due diligence oraz bieżące doradztwo biznesowe.',
    services: [
      'Zakładanie i rejestracja spółek',
      'Obsługa bieżąca firm',
      'Kontrakty handlowe i B2B',
      'Fuzje i przejęcia',
      'Due diligence prawne',
      'Compliance i audyty prawne'
    ]
  },
  {
    slug: 'prawo-rodzinne',
    icon: '👨‍👩‍👧‍👦',
    title: 'Prawo Rodzinne',
    description: 'Rozwody, alimenty, kontakty z dziećmi, podziały majątku, separacje oraz sprawy opiekuńcze prowadzone z pełną wrażliwością.',
    services: [
      'Rozwody i separacje',
      'Alimenty i ich egzekucja',
      'Kontakty z dziećmi',
      'Podziały majątku',
      'Władza rodzicielska',
      'Mediacje rodzinne'
    ]
  },
  {
    slug: 'prawo-nieruchomosci',
    icon: '🏠',
    title: 'Prawo Nieruchomości',
    description: 'Transakcje kupna-sprzedaży, umowy najmu, dzierżawy, służebności, roszczenia windykacyjne oraz obsługa deweloperów.',
    services: [
      'Kupno i sprzedaż nieruchomości',
      'Umowy najmu i dzierżawy',
      'Sprawy własnościowe',
      'Służebności i drogi konieczne',
      'Obsługa deweloperów',
      'Sprawy sądowe w zakresie nieruchomości'
    ]
  },
  {
    slug: 'prawo-karne',
    icon: '⚖️',
    title: 'Prawo Karne',
    description: 'Obrona w sprawach karnych, reprezentacja pokrzywdzonych, postępowania przygotowawcze, sądowe oraz odwoławcze.',
    services: [
      'Obrona w sprawach karnych',
      'Przestępstwa gospodarcze',
      'Przestępstwa komunikacyjne',
      'Reprezentacja pokrzywdzonych',
      'Postępowania przygotowawcze',
      'Środki odwoławcze'
    ]
  },
  {
    slug: 'windykacja',
    icon: '💰',
    title: 'Windykacja',
    description: 'Skuteczne dochodzenie należności, postępowania egzekucyjne, negocjacje ugód, restrukturyzacje i recovery.',
    services: [
      'Dochodzenie należności',
      'Postępowania egzekucyjne',
      'Negocjacje ugód',
      'Restrukturyzacja zadłużenia',
      'Sprawy upadłościowe',
      'Debt collection'
    ]
  },
  {
    slug: 'prawo-pracy',
    icon: '👤',
    title: 'Prawo Pracy',
    description: 'Sprawy pracownicze, mobbing, dyskryminacja, wypowiedzenia umów, odszkodowania oraz doradztwo dla pracodawców.',
    services: [
      'Sporządzanie umów o pracę',
      'Wypowiedzenia i zwolnienia',
      'Sprawy przed sądami pracy',
      'Mobbing i dyskryminacja',
      'Regulaminy i polityki HR',
      'Doradztwo dla pracodawców'
    ]
  },
  {
    slug: 'prawo-spadkowe',
    icon: '📜',
    title: 'Prawo Spadkowe',
    description: 'Postępowania spadkowe, testamenty, działy spadku, zachowek oraz sprawy dotyczące dziedziczenia majątku.',
    services: [
      'Sporządzanie testamentów',
      'Postępowania spadkowe',
      'Działy spadku',
      'Sprawy o zachowek',
      'Odrzucenie spadku',
      'Stwierdzenie nabycia spadku'
    ]
  },
  {
    slug: 'prawo-administracyjne',
    icon: '🏛️',
    title: 'Prawo Administracyjne',
    description: 'Sprawy przed sądami administracyjnymi, pozwolenia i koncesje, decyzje administracyjne oraz RODO.',
    services: [
      'Skargi do sądów administracyjnych',
      'Pozwolenia na budowę',
      'Koncesje i zezwolenia',
      'Odwołania od decyzji',
      'Ochrona danych osobowych (RODO)',
      'Dostęp do informacji publicznej'
    ]
  },
  {
    slug: 'prawo-cywilne',
    icon: '📋',
    title: 'Prawo Cywilne',
    description: 'Sprawy odszkodowawcze, umowy cywilnoprawne, roszczenia z deliktów oraz reprezentacja w sporach cywilnych.',
    services: [
      'Odszkodowania i zadośćuczynienia',
      'Umowy cywilnoprawne',
      'Sprawy z zakresu deliktów',
      'Sąsiedzkie sprawy sądowe',
      'Roszczenia konsumenckie',
      'Postępowania cywilne'
    ]
  },
];

export default function SpecializationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nasze Specjalizacje</h1>
          <p className="text-xl max-w-3xl mx-auto text-neutral-100">
            Świadczymy kompleksowe usługi prawne w najważniejszych obszarach prawa
          </p>
        </div>
      </section>

      {/* Specializations Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Obszary Praktyki"
            title="Kompleksowa Obsługa Prawna"
            description="Wybierz obszar, w którym potrzebujesz pomocy"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specializations.map((spec) => (
              <div key={spec.slug} className="card group">
                <div className="p-6">
                  <div className="text-5xl mb-4">{spec.icon}</div>
                  <h3 className="text-2xl font-bold text-primary mb-3">{spec.title}</h3>
                  <p className="text-neutral-600 mb-4">{spec.description}</p>

                  <div className="border-t border-neutral-200 pt-4">
                    <h4 className="font-semibold text-primary mb-2">Usługi:</h4>
                    <ul className="space-y-1">
                      {spec.services.map((service, index) => (
                        <li key={index} className="flex items-start text-sm text-neutral-600">
                          <span className="text-gold mr-2">✓</span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link 
                      href={`/kontakt?subject=${encodeURIComponent(spec.title)}`}
                      className="text-gold hover:text-gold-dark font-semibold text-sm inline-flex items-center group/link"
                    >
                      Umów konsultację
                      <svg className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            title="Jak Przebieg Współpraca"
            description="Prosty i przejrzysty proces obsługi prawnej"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Kontakt</h3>
              <p className="text-neutral-600 text-sm">
                Skontaktuj się z nami telefonicznie, mailowo lub przez formularz
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Konsultacja</h3>
              <p className="text-neutral-600 text-sm">
                Bezpłatna wstępna konsultacja i omówienie sprawy
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Wycena</h3>
              <p className="text-neutral-600 text-sm">
                Przejrzysta wycena usług i plan działania
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Realizacja</h3>
              <p className="text-neutral-600 text-sm">
                Profesjonalna obsługa i regularne informacje o postępach
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Nie Znalazłeś Swojej Sprawy?
          </h2>
          <p className="text-xl mb-8 text-neutral-100 max-w-2xl mx-auto">
            Skontaktuj się z nami, a pomożemy rozwiązać Twój problem prawny, 
            niezależnie od jego charakteru.
          </p>
          <Link href="/kontakt" className="btn-primary bg-gold hover:bg-gold-dark">
            Skontaktuj Się z Nami
          </Link>
        </div>
      </section>
    </>
  );
}
