import Link from 'next/link';
import Image from 'next/image';
import Card from './components/Card';
import SectionHeader from './components/SectionHeader';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}></div>
        </div>

        {/* Content */}
        <div className="container-custom relative z-10 py-24 md:py-32 px-4 md:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 tracking-tight">
              Kancelaria<br />Prawnicza
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 font-light leading-relaxed">
              Profesjonalne doradztwo prawne dla firm i osób prywatnych.
              Doświadczenie, profesjonalizm i pełne zaangażowanie.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/kontakt" className="btn-primary bg-white text-primary hover:bg-neutral-50">
                Umów Konsultację
              </Link>
              <Link href="/specjalizacje" className="btn-secondary border-white text-white hover:bg-white hover:text-primary">
                Nasze Specjalizacje
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            subtitle="Dlaczego My"
            title="Co Nas Wyróżnia"
            description="Profesjonalizm, doświadczenie i pełne zaangażowanie w każdej sprawie"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card
              title="Doświadczenie"
              description="Ponad 20 lat praktyki prawniczej. Obsłużyliśmy setki klientów indywidualnych i korporacyjnych z pełnym sukcesem."
            />
            <Card
              title="Szybka Reakcja"
              description="Odpowiadamy na zapytania w ciągu 24 godzin. W pilnych sprawach jesteśmy dostępni telefonicznie przez 7 dni w tygodniu."
            />
            <Card
              title="Kompleksowość"
              description="Oferujemy pełen zakres usług prawnych - od doradztwa, przez reprezentację w sądzie, po obsługę korporacyjną."
            />
          </div>
        </div>
      </section>

      {/* Specializations Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeader
            subtitle="Obszary Praktyki"
            title="Nasze Specjalizacje"
            description="Świadczymy usługi prawne w najważniejszych obszarach prawa"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card
              title="Prawo Gospodarcze"
              description="Kompleksowa obsługa prawna firm, kontrakty handlowe, rejestracja spółek i bieżące doradztwo biznesowe."
              link="/specjalizacje/prawo-gospodarcze"
            />
            <Card
              title="Prawo Rodzinne"
              description="Rozwody, alimenty, kontakty z dziećmi, podziały majątku oraz sprawy opiekuńcze prowadzone z wrażliwością."
              link="/specjalizacje/prawo-rodzinne"
            />
            <Card
              title="Prawo Nieruchomości"
              description="Transakcje kupna-sprzedaży, umowy najmu, służebności, roszczenia windykacyjne i sprawy deweloperskie."
              link="/specjalizacje/prawo-nieruchomosci"
            />
            <Card
              title="Prawo Karne"
              description="Obrona w sprawach karnych, reprezentacja pokrzywdzonych, postępowania przygotowawcze i sądowe."
              link="/specjalizacje/prawo-karne"
            />
            <Card
              title="Windykacja"
              description="Skuteczne dochodzenie należności, postępowania egzekucyjne, negocjacje ugód i restrukturyzacje."
              link="/specjalizacje/windykacja"
            />
            <Card
              title="Prawo Pracy"
              description="Sprawy pracownicze, mobbing, wypowiedzenia umów, odszkodowania i doradztwo dla pracodawców."
              link="/specjalizacje/prawo-pracy"
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/specjalizacje" className="btn-secondary">
              Zobacz Wszystkie Specjalizacje
            </Link>
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            subtitle="Nasz Zespół"
            title="Poznaj Naszych Adwokatów"
            description="Doświadczeni prawnicy gotowi pomóc w Twojej sprawie"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card
              title="Adw. Jan Kowalski"
              description="Partner zarządzający, specjalista prawa gospodarczego i korporacyjnego. Ponad 25 lat doświadczenia w obsłudze największych korporacji."
              link="/adwokaci/jan-kowalski"
            />
            <Card
              title="Adw. Anna Nowak"
              description="Specjalistka prawa rodzinnego i spadkowego. Wrażliwe podejście do spraw rozwodowych i opiekuńczych. 15 lat praktyki."
              link="/adwokaci/anna-nowak"
            />
            <Card
              title="r.pr. Piotr Wiśniewski"
              description="Radca prawny specjalizujący się w prawie nieruchomości i windykacji. Skuteczność w dochodzeniu należności 95%."
              link="/adwokaci/piotr-wisniewski"
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/adwokaci" className="btn-primary">
              Poznaj Cały Zespół
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Potrzebujesz Pomocy Prawnej?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto font-light">
            Skontaktuj się z nami już dziś. Pierwsza konsultacja jest bezpłatna. 
            Pomożemy rozwiązać Twój problem prawny.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt" className="btn-primary bg-white text-primary hover:bg-neutral-50">
              Umów Konsultację
            </Link>
            <a href="tel:+48123456789" className="btn-secondary border-white text-white hover:bg-white hover:text-primary">
              Zadzwoń: +48 123 456 789
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white border-t border-neutral-200">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-5xl md:text-6xl font-light text-primary mb-3">20+</div>
              <div className="text-neutral-600 text-sm uppercase tracking-wider">Lat Doświadczenia</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-light text-primary mb-3">500+</div>
              <div className="text-neutral-600 text-sm uppercase tracking-wider">Zadowolonych Klientów</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-light text-primary mb-3">95%</div>
              <div className="text-neutral-600 text-sm uppercase tracking-wider">Wygranych Spraw</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-light text-primary mb-3">24/7</div>
              <div className="text-neutral-600 text-sm uppercase tracking-wider">Dostępność</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
