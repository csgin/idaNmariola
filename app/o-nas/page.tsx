import type { Metadata } from 'next';
import SectionHeader from '../components/SectionHeader';

export const metadata: Metadata = {
  title: 'O Nas | Kancelaria Prawnicza',
  description: 'Poznaj historię i wartości naszej kancelarii prawniczej. Profesjonalizm i doświadczenie w służbie klientów.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">O Naszej Kancelarii</h1>
          <p className="text-xl max-w-3xl mx-auto text-neutral-100">
            Ponad 20 lat doświadczenia w świadczeniu kompleksowych usług prawnych 
            dla firm i osób prywatnych
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-4">Nasza Misja</h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Naszą misją jest świadczenie najwyższej jakości usług prawnych, 
                które chronią interesy naszych klientów i pomagają im osiągnąć 
                zamierzone cele biznesowe i osobiste.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                Wierzymy, że prawo powinno być narzędziem, które służy ludziom, 
                a nie barierą. Dlatego każdą sprawę traktujemy indywidualnie, 
                szukając najlepszych rozwiązań dostosowanych do sytuacji klienta.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-primary mb-4">Nasze Wartości</h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-gold mr-3 text-xl">✓</span>
                  <div>
                    <strong className="text-primary">Profesjonalizm</strong>
                    <p className="text-neutral-600 text-sm">Najwyższe standardy w każdej sprawie</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-3 text-xl">✓</span>
                  <div>
                    <strong className="text-primary">Uczciwość</strong>
                    <p className="text-neutral-600 text-sm">Transparentność i etyka zawodowa</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-3 text-xl">✓</span>
                  <div>
                    <strong className="text-primary">Zaangażowanie</strong>
                    <p className="text-neutral-600 text-sm">Pełne oddanie sprawom klientów</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-3 text-xl">✓</span>
                  <div>
                    <strong className="text-primary">Skuteczność</strong>
                    <p className="text-neutral-600 text-sm">Konkretne rezultaty, nie tylko obietnice</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            title="Nasza Historia"
            description="Od małego biura do renomowanej kancelarii"
          />

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white font-bold text-xl">
                    2003
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Założenie Kancelarii</h3>
                  <p className="text-neutral-700">
                    Kancelaria została założona przez adw. Jana Kowalskiego jako niewielkie 
                    biuro prawne specjalizujące się w prawie gospodarczym.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white font-bold text-xl">
                    2010
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Rozwój Zespołu</h3>
                  <p className="text-neutral-700">
                    Poszerzenie zespołu o specjalistów z zakresu prawa rodzinnego, 
                    karnego i nieruchomości. Otwarcie drugiego biura w centrum miasta.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white font-bold text-xl">
                    2018
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Ekspansja Usług</h3>
                  <p className="text-neutral-700">
                    Wprowadzenie kompleksowej obsługi korporacyjnej oraz dedykowanych 
                    usług dla sektora nieruchomości i deweloperów.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white font-bold text-xl">
                    2024
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Lider Branży</h3>
                  <p className="text-neutral-700">
                    Jedna z najbardziej rozpoznawalnych kancelarii w regionie. 
                    Zespół 15+ prawników obsługujących setki klientów rocznie.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeader
            title="Dlaczego Warto Nas Wybrać"
            description="Praktyczne korzyści współpracy z naszą kancelarią"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-3xl mb-4">🎓</div>
              <h3 className="text-xl font-bold text-primary mb-3">Wysokie Kwalifikacje</h3>
              <p className="text-neutral-600">
                Wszyscy nasi prawnicy posiadają wieloletnie doświadczenie oraz 
                ustawiczne podnoszą swoje kwalifikacje.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-3xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-primary mb-3">Jasna Komunikacja</h3>
              <p className="text-neutral-600">
                Tłumaczymy skomplikowane przepisy prostym językiem. 
                Zawsze jesteś informowany o postępach w sprawie.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-3xl mb-4">💵</div>
              <h3 className="text-xl font-bold text-primary mb-3">Przejrzyste Ceny</h3>
              <p className="text-neutral-600">
                Znasz koszty już na początku. Bez ukrytych opłat. 
                Możliwość rozłożenia płatności na raty.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-3xl mb-4">⏰</div>
              <h3 className="text-xl font-bold text-primary mb-3">Elastyczność</h3>
              <p className="text-neutral-600">
                Spotkania również poza godzinami pracy, w weekendy. 
                Konsultacje stacjonarne, online lub telefoniczne.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-primary mb-3">Dyskrecja</h3>
              <p className="text-neutral-600">
                Zachowujemy pełną poufność. Twoja sprawa jest u nas bezpieczna. 
                Tajemnica adwokacka to podstawa naszej pracy.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-soft">
              <div className="text-3xl mb-4">🏆</div>
              <h3 className="text-xl font-bold text-primary mb-3">Doświadczenie</h3>
              <p className="text-neutral-600">
                Setki wygranych spraw, tysiące zadowolonych klientów. 
                Rekomendacje i pozytywne opinie w internecie.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
