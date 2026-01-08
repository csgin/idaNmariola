'use client';

import type { Metadata } from 'next';
import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder - w produkcji tutaj byłoby wysłanie formularza
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Kontakt</h1>
          <p className="text-xl max-w-3xl mx-auto text-neutral-100">
            Skontaktuj się z nami - odpowiemy w ciągu 24 godzin
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Dane Kontaktowe</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white text-xl">
                    📍
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Adres</h3>
                    <p className="text-neutral-600">
                      ul. Przykładowa 123<br />
                      00-001 Warszawa<br />
                      Polska
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white text-xl">
                    📞
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Telefon</h3>
                    <p className="text-neutral-600">
                      <a href="tel:+48123456789" className="hover:text-gold transition-colors">
                        +48 123 456 789
                      </a><br />
                      <a href="tel:+48987654321" className="hover:text-gold transition-colors">
                        +48 987 654 321
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white text-xl">
                    ✉️
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Email</h3>
                    <p className="text-neutral-600">
                      <a href="mailto:kontakt@kancelaria.pl" className="hover:text-gold transition-colors">
                        kontakt@kancelaria.pl
                      </a><br />
                      <a href="mailto:sekretariat@kancelaria.pl" className="hover:text-gold transition-colors">
                        sekretariat@kancelaria.pl
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white text-xl">
                    ⏰
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Godziny Otwarcia</h3>
                    <p className="text-neutral-600">
                      Poniedziałek - Piątek: 9:00 - 18:00<br />
                      Sobota: 10:00 - 14:00<br />
                      Niedziela: Zamknięte<br />
                      <span className="text-sm text-gold">* Spotkania po godzinach po wcześniejszym umówieniu</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="mt-8 p-6 bg-neutral-50 rounded-lg">
                <h3 className="font-bold text-primary mb-3">Pilna Sprawa?</h3>
                <p className="text-neutral-600 mb-4 text-sm">
                  W pilnych przypadkach jesteśmy dostępni całodobowo pod numerem alarmowym:
                </p>
                <a href="tel:+48600700800" className="btn-primary inline-block">
                  📱 Zadzwoń: +48 600 700 800
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Formularz Kontaktowy</h2>
              
              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md text-green-800">
                  ✓ Dziękujemy za wiadomość! Skontaktujemy się w ciągu 24 godzin.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-primary mb-2">
                    Imię i Nazwisko *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                    placeholder="Jan Kowalski"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">
                    Adres Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                    placeholder="jan.kowalski@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-primary mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                    placeholder="+48 123 456 789"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-primary mb-2">
                    Temat Sprawy *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                  >
                    <option value="">Wybierz obszar...</option>
                    <option value="Prawo Gospodarcze">Prawo Gospodarcze</option>
                    <option value="Prawo Rodzinne">Prawo Rodzinne</option>
                    <option value="Prawo Nieruchomości">Prawo Nieruchomości</option>
                    <option value="Prawo Karne">Prawo Karne</option>
                    <option value="Windykacja">Windykacja</option>
                    <option value="Prawo Pracy">Prawo Pracy</option>
                    <option value="Prawo Spadkowe">Prawo Spadkowe</option>
                    <option value="Inne">Inne</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">
                    Wiadomość *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent resize-none"
                    placeholder="Opisz swoją sprawę..."
                  />
                </div>

                <div className="text-sm text-neutral-600">
                  <p>* Pola wymagane</p>
                  <p className="mt-2">
                    Przesyłając formularz wyrażasz zgodę na przetwarzanie danych osobowych 
                    zgodnie z naszą <a href="/polityka-prywatnosci" className="text-gold hover:underline">polityką prywatności</a>.
                  </p>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full"
                >
                  Wyślij Wiadomość
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            title="Nasza Lokalizacja"
            description="Znajdziesz nas w centrum Warszawy"
          />

          <div className="rounded-lg overflow-hidden shadow-medium">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2443.0189555242947!2d21.01223431573345!3d52.22967797975731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc669a869f01%3A0x72f0be2a88ead3fc!2sPa%C5%82ac%20Kultury%20i%20Nauki!5e0!3m2!1spl!2spl!4v1641234567890!5m2!1spl!2spl"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokalizacja Kancelarii"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-soft text-center">
              <div className="text-3xl mb-2">🚗</div>
              <h3 className="font-bold text-primary mb-2">Dojazd samochodem</h3>
              <p className="text-sm text-neutral-600">
                Parking podziemny w budynku. Bezpłatne 2h dla klientów.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-soft text-center">
              <div className="text-3xl mb-2">🚇</div>
              <h3 className="font-bold text-primary mb-2">Transport publiczny</h3>
              <p className="text-sm text-neutral-600">
                Metro: Centrum (5 min pieszo)<br />
                Autobusy: 175, 178, 222
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-soft text-center">
              <div className="text-3xl mb-2">♿</div>
              <h3 className="font-bold text-primary mb-2">Dostępność</h3>
              <p className="text-sm text-neutral-600">
                Winda, podjazd dla wózków, toalety przystosowane.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
