import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary text-white border-t-4 border-primary-dark">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-16 px-4 md:px-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-serif mb-4 text-white">Kancelaria Prawnicza</h3>
            <p className="text-sm text-white/80 font-light leading-relaxed">
              Profesjonalna pomoc prawna dla firm i osób prywatnych. Doświadczenie, 
              profesjonalizm i pełne zaangażowanie w każdej sprawie.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif mb-4 text-white">Szybkie Linki</h3>
            <ul className="space-y-2 text-sm font-light">
              <li>
                <Link href="/o-nas" className="hover:text-white/80 transition-colors">
                  O Nas
                </Link>
              </li>
              <li>
                <Link href="/adwokaci" className="hover:text-white/80 transition-colors">
                  Nasz Zespół
                </Link>
              </li>
              <li>
                <Link href="/specjalizacje" className="hover:text-white/80 transition-colors">
                  Specjalizacje
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-white/80 transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif mb-4 text-white">Kontakt</h3>
            <ul className="space-y-2 text-sm text-white/80 font-light">
              <li className="flex items-start">
                <span className="mr-2">📍</span>
                <span>ul. Przykładowa 123<br />00-001 Warszawa</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2">📞</span>
                <span>+48 123 456 789</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2">✉️</span>
                <span>kontakt@kancelaria.pl</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-lg font-serif mb-4 text-white">Godziny Otwarcia</h3>
            <ul className="space-y-2 text-sm text-white/80 font-light">
              <li className="flex justify-between">
                <span>Pon - Pt:</span>
                <span>9:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sobota:</span>
                <span>10:00 - 14:00</span>
              </li>
              <li className="flex justify-between">
                <span>Niedziela:</span>
                <span>Zamknięte</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/80 font-light">
            <p>&copy; {new Date().getFullYear()} Kancelaria Prawnicza. Wszelkie prawa zastrzeżone.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="/polityka-prywatnosci" className="hover:text-white transition-colors">
                Polityka Prywatności
              </Link>
              <Link href="/regulamin" className="hover:text-white transition-colors">
                Regulamin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
