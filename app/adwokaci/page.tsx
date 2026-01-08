import type { Metadata } from 'next';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';

export const metadata: Metadata = {
  title: 'Nasi Adwokaci | Kancelaria Prawnicza',
  description: 'Poznaj nasz doświadczony zespół prawników. Adwokaci i radcowie prawni z wieloletnim doświadczeniem.',
};

const lawyers = [
  {
    slug: 'jan-kowalski',
    name: 'Adw. Jan Kowalski',
    title: 'Partner Zarządzający',
    specialization: 'Prawo Gospodarcze i Korporacyjne',
    experience: '25 lat doświadczenia',
    description: 'Założyciel kancelarii, specjalista prawa gospodarczego i korporacyjnego. Obsługuje największe firmy w regionie. Doradza w sprawach fuzji i przejęć, restrukturyzacji oraz compliance.',
    education: [
      'Uniwersytet Warszawski - Wydział Prawa i Administracji',
      'Aplikacja adwokacka - Okręgowa Rada Adwokacka w Warszawie',
      'LLM - Harvard Law School'
    ],
    languages: ['Polski', 'Angielski', 'Niemiecki'],
  },
  {
    slug: 'anna-nowak',
    name: 'Adw. Anna Nowak',
    title: 'Partner',
    specialization: 'Prawo Rodzinne i Spadkowe',
    experience: '15 lat doświadczenia',
    description: 'Specjalistka prawa rodzinnego i spadkowego. Prowadzi sprawy rozwodowe, alimentacyjne oraz podziału majątku. Wrażliwe podejście do klienta i wysoka skuteczność w negocjacjach.',
    education: [
      'Uniwersytet Jagielloński - Wydział Prawa',
      'Aplikacja adwokacka - ORA Kraków',
      'Studia podyplomowe - Mediacja rodzinna'
    ],
    languages: ['Polski', 'Angielski'],
  },
  {
    slug: 'piotr-wisniewski',
    name: 'r.pr. Piotr Wiśniewski',
    title: 'Radca Prawny, Partner',
    specialization: 'Prawo Nieruchomości i Windykacja',
    experience: '18 lat doświadczenia',
    description: 'Radca prawny specjalizujący się w transakcjach nieruchomości oraz windykacji należności. Wysoka skuteczność w dochodzeniu roszczeń (95%). Prowadzi też sprawy deweloperskie.',
    education: [
      'Szkoła Główna Handlowa - Wydział Prawa',
      'Aplikacja radcowska - KRRP',
      'Certyfikat zarządcy nieruchomości'
    ],
    languages: ['Polski', 'Angielski', 'Rosyjski'],
  },
  {
    slug: 'maria-kowalczyk',
    name: 'Adw. Maria Kowalczyk',
    title: 'Adwokat',
    specialization: 'Prawo Karne',
    experience: '12 lat doświadczenia',
    description: 'Specjalistka prawa karnego. Obrona w sprawach karnych, wykroczeń oraz przed sądami karnymi skarbowymi. Doświadczenie w sprawach gospodarczych i przestępstwach białych kołnierzyków.',
    education: [
      'Uniwersytet Wrocławski - Prawo',
      'Aplikacja adwokacka - ORA Wrocław',
      'Kurs prawa karnego skarbowego'
    ],
    languages: ['Polski', 'Angielski'],
  },
  {
    slug: 'tomasz-nowicki',
    name: 'r.pr. Tomasz Nowicki',
    title: 'Radca Prawny',
    specialization: 'Prawo Pracy',
    experience: '10 lat doświadczenia',
    description: 'Radca prawny zajmujący się prawem pracy. Reprezentuje zarówno pracowników jak i pracodawców. Doradza w zakresie sporządzania regulaminów, umów oraz rozwiązywania sporów pracowniczych.',
    education: [
      'Uniwersytet Łódzki - Prawo',
      'Aplikacja radcowska - KRRP Łódź',
      'Studia podyplomowe - HR Management'
    ],
    languages: ['Polski', 'Angielski'],
  },
  {
    slug: 'katarzyna-lewandowska',
    name: 'Adw. Katarzyna Lewandowska',
    title: 'Adwokat',
    specialization: 'Prawo Cywilne i Odszkodowania',
    experience: '14 lat doświadczenia',
    description: 'Specjalistka prawa cywilnego z naciskiem na sprawy odszkodowawcze. Reprezentuje klientów w sporach z ubezpieczycielami, sprawach o zadośćuczynienie oraz deliktach komunikacyjnych.',
    education: [
      'Uniwersytet im. A. Mickiewicza - Prawo',
      'Aplikacja adwokacka - ORA Poznań',
      'Kurs rzeczoznawcy samochodowego'
    ],
    languages: ['Polski', 'Angielski', 'Francuski'],
  },
];

export default function LawyersPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nasz Zespół</h1>
          <p className="text-xl max-w-3xl mx-auto text-neutral-100">
            Doświadczeni adwokaci i radcowie prawni gotowi pomóc w Twojej sprawie
          </p>
        </div>
      </section>

      {/* Lawyers Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Poznaj Nas"
            title="Zespół Profesjonalistów"
            description="Każdy z naszych prawników to specjalista w swojej dziedzinie"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lawyers.map((lawyer) => (
              <div key={lawyer.slug} className="card group">
                <div className="p-6">
                  {/* Avatar Placeholder */}
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white text-5xl">
                    {lawyer.name.charAt(lawyer.name.indexOf(' ') + 1)}
                  </div>

                  <h3 className="text-2xl font-bold text-primary text-center mb-1">
                    {lawyer.name}
                  </h3>
                  <p className="text-gold text-center font-semibold mb-2">{lawyer.title}</p>
                  <p className="text-neutral-600 text-center text-sm mb-4">{lawyer.specialization}</p>
                  
                  <div className="border-t border-neutral-200 pt-4">
                    <p className="text-neutral-700 text-sm mb-4">{lawyer.description}</p>
                    
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong className="text-primary">Doświadczenie:</strong>
                        <p className="text-neutral-600">{lawyer.experience}</p>
                      </div>
                      
                      <div>
                        <strong className="text-primary">Języki:</strong>
                        <p className="text-neutral-600">{lawyer.languages.join(', ')}</p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <details className="group/details">
                        <summary className="cursor-pointer text-gold hover:text-gold-dark font-semibold text-sm list-none flex items-center justify-between">
                          <span>Wykształcenie i certyfikaty</span>
                          <svg className="w-4 h-4 transition-transform group-open/details:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </summary>
                        <ul className="mt-3 space-y-1 text-sm text-neutral-600">
                          {lawyer.education.map((edu, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-gold mr-2">•</span>
                              <span>{edu}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Potrzebujesz Pomocy Prawnej?
          </h2>
          <p className="text-neutral-600 mb-8 max-w-2xl mx-auto">
            Skontaktuj się z nami, a dobierzemy dla Ciebie najlepszego specjalistę 
            w Twojej sprawie. Pierwsza konsultacja jest bezpłatna.
          </p>
          <a href="/kontakt" className="btn-primary">
            Umów Konsultację
          </a>
        </div>
      </section>
    </>
  );
}
