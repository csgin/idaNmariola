import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Polityka Prywatności | Kancelaria Prawnicza',
  description: 'Polityka prywatności i ochrony danych osobowych',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Polityka Prywatności</h1>
          <p className="text-xl max-w-3xl mx-auto text-neutral-100">
            Ochrona Twoich danych osobowych jest dla nas priorytetem
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2>1. Informacje Ogólne</h2>
            <p>
              Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych 
              przekazanych przez Użytkowników w związku z korzystaniem przez nich z usług za pośrednictwem 
              Serwisu.
            </p>

            <h2>2. Administrator Danych</h2>
            <p>
              Administratorem danych osobowych zbieranych za pośrednictwem Serwisu jest Kancelaria Prawnicza 
              z siedzibą w Warszawie, ul. Przykładowa 123, 00-001 Warszawa.
            </p>

            <h2>3. Rodzaje Przetwarzanych Danych</h2>
            <p>Przetwarzamy następujące kategorie danych osobowych:</p>
            <ul>
              <li>Dane identyfikacyjne (imię, nazwisko)</li>
              <li>Dane kontaktowe (adres e-mail, numer telefonu)</li>
              <li>Dane dotyczące korespondencji (treść wiadomości)</li>
              <li>Dane techniczne (adres IP, typ przeglądarki)</li>
            </ul>

            <h2>4. Cel Przetwarzania Danych</h2>
            <p>Dane osobowe przetwarzane są w celu:</p>
            <ul>
              <li>Udzielenia odpowiedzi na zapytania przesłane przez formularz kontaktowy</li>
              <li>Realizacji usług prawnych</li>
              <li>Prowadzenia komunikacji z klientami</li>
              <li>Wypełnienia obowiązków prawnych ciążących na Administratorze</li>
              <li>Prowadzenia statystyk i analiz (dane zanonimizowane)</li>
            </ul>

            <h2>5. Podstawa Prawna Przetwarzania</h2>
            <p>Podstawą prawną przetwarzania danych są:</p>
            <ul>
              <li>Zgoda użytkownika (art. 6 ust. 1 lit. a RODO)</li>
              <li>Niezbędność do wykonania umowy (art. 6 ust. 1 lit. b RODO)</li>
              <li>Prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO)</li>
              <li>Obowiązek prawny (art. 6 ust. 1 lit. c RODO)</li>
            </ul>

            <h2>6. Okres Przechowywania Danych</h2>
            <p>
              Dane osobowe będą przechowywane przez okres niezbędny do realizacji celów przetwarzania, 
              nie dłużej jednak niż przez okres wymagany przez przepisy prawa.
            </p>

            <h2>7. Prawa Użytkownika</h2>
            <p>Każdemu użytkownikowi przysługuje prawo do:</p>
            <ul>
              <li>Dostępu do swoich danych osobowych</li>
              <li>Sprostowania danych</li>
              <li>Usunięcia danych</li>
              <li>Ograniczenia przetwarzania</li>
              <li>Przenoszenia danych</li>
              <li>Wniesienia sprzeciwu wobec przetwarzania</li>
              <li>Cofnięcia zgody w dowolnym momencie</li>
            </ul>

            <h2>8. Pliki Cookies</h2>
            <p>
              Serwis używa plików cookies w celu zapewnienia prawidłowego działania strony oraz 
              analizy ruchu. Użytkownik może w każdej chwili zmienić ustawienia dotyczące cookies 
              w swojej przeglądarce.
            </p>

            <h2>9. Bezpieczeństwo Danych</h2>
            <p>
              Administrator stosuje odpowiednie środki techniczne i organizacyjne zapewniające ochronę 
              przetwarzanych danych osobowych odpowiednią do zagrożeń oraz kategorii danych objętych ochroną.
            </p>

            <h2>10. Kontakt</h2>
            <p>
              W sprawach dotyczących przetwarzania danych osobowych oraz realizacji przysługujących 
              praw prosimy o kontakt:
            </p>
            <p>
              <strong>Email:</strong> rodo@kancelaria.pl<br />
              <strong>Tel:</strong> +48 123 456 789
            </p>

            <p className="text-sm text-neutral-500 mt-8">
              Ostatnia aktualizacja: {new Date().toLocaleDateString('pl-PL')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
