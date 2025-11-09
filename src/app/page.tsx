import Link from "next/link";
import { 
  ShieldIcon, RefreshCwIcon, SettingsIcon, KeyIcon, 
  ZapIcon, TypeIcon, SigmaIcon, FlipHorizontalIcon,
  GridIcon, BookOpenIcon
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <ShieldIcon className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-black">Cryptography Tools</span>
            </div>
            <div className="hidden lg:flex items-center space-x-4 text-sm">
              <Link href="/caesar" className="text-black hover:text-blue-600 transition-colors font-medium">Caesar</Link>
              <Link href="/vigenere" className="text-black hover:text-blue-600 transition-colors font-medium">Vigenère</Link>
              <Link href="/playfair" className="text-black hover:text-blue-600 transition-colors font-medium">Playfair</Link>
              <Link href="/railfence" className="text-black hover:text-blue-600 transition-colors font-medium">Rail</Link>
              <Link href="/atbash" className="text-black hover:text-blue-600 transition-colors font-medium">Atbash</Link>
              <Link href="/polybius" className="text-black hover:text-blue-600 transition-colors font-medium">Polybius</Link>
              <Link href="/book" className="text-black hover:text-blue-600 transition-colors font-medium">Book</Link>
              <Link href="/enigma" className="text-black hover:text-blue-600 transition-colors font-medium">Enigma</Link>
              <Link href="/aes" className="text-black hover:text-blue-600 transition-colors font-medium">AES</Link>
              <Link href="/rsa" className="text-black hover:text-blue-600 transition-colors font-medium">RSA</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
              Utforsk{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Kryptografi
              </span>
            </h1>
            <p className="text-xl text-black mb-8 max-w-3xl mx-auto font-medium">
              En komplett webapplikasjon for å lære og eksperimentere med krypteringsmetoder. 
              Fra antikkens Caesar-kryptering til moderne AES og RSA asymmetrisk kryptering.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/caesar" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
              >
                <RefreshCwIcon className="w-5 h-5 mr-2" />
                Kom i gang
              </Link>
              <Link 
                href="#tools" 
                className="border border-gray-300 hover:border-gray-400 text-black px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
              >
                Se alle verktøy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Krypterings Verktøy</h2>
            <p className="text-lg text-black font-medium">10 krypteringsmetoder fra antikken til moderne tid</p>
          </div>

          {/* Classical Ciphers */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-black mb-6 text-center">📜 Klassiske Krypteringsmetoder</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              
              {/* Caesar Cipher */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-green-400 to-green-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <RefreshCwIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Caesar Cipher</h3>
                  <p className="text-black text-sm mb-4 font-medium">
                    Antikkens forskyvningskryptering brukt av Julius Caesar.
                  </p>
                  <Link 
                    href="/caesar" 
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center text-sm"
                  >
                    Start Caesar
                  </Link>
                </div>
              </div>

              {/* Vigenère Cipher */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <TypeIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Vigenère Cipher</h3>
                  <p className="text-black text-sm mb-4 font-medium">
                    Polyalfabetisk kryptering med nøkkelord. "Uknekkelig" i 300 år.
                  </p>
                  <Link 
                    href="/vigenere" 
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center text-sm"
                  >
                    Start Vigenère
                  </Link>
                </div>
              </div>

              {/* Playfair Cipher */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-blue-400 to-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <GridIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Playfair Cipher</h3>
                  <p className="text-black text-sm mb-4 font-medium">
                    5×5 grid-basert kryptering som krypterer bokstavpar.
                  </p>
                  <Link 
                    href="/playfair" 
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center text-sm"
                  >
                    Start Playfair
                  </Link>
                </div>
              </div>

              {/* Rail Fence Cipher */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-orange-400 to-orange-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <SigmaIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Rail Fence</h3>
                  <p className="text-black text-sm mb-4 font-medium">
                    Transposisjon kryptering med zigzag-mønster.
                  </p>
                  <Link 
                    href="/railfence" 
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center text-sm"
                  >
                    Start Rail Fence
                  </Link>
                </div>
              </div>

              {/* Atbash Cipher */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-violet-400 to-violet-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <FlipHorizontalIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Atbash Cipher</h3>
                  <p className="text-black text-sm mb-4 font-medium">
                    Gammelt hebraisk alfabetspeil kryptering.
                  </p>
                  <Link 
                    href="/atbash" 
                    className="bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center text-sm"
                  >
                    Start Atbash
                  </Link>
                </div>
              </div>

              {/* Polybius Square */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-teal-400 to-teal-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <GridIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Polybius Square</h3>
                  <p className="text-black text-sm mb-4 font-medium">
                    Koordinat-basert kryptering fra antikkens Hellas.
                  </p>
                  <Link 
                    href="/polybius" 
                    className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center text-sm"
                  >
                    Start Polybius
                  </Link>
                </div>
              </div>

              {/* Book Cipher */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-amber-400 to-amber-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <BookOpenIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Book Cipher</h3>
                  <p className="text-black text-sm mb-4 font-medium">
                    Bok-referanse kryptering med ord og linje nummer.
                  </p>
                  <Link 
                    href="/book" 
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center text-sm"
                  >
                    Start Book
                  </Link>
                </div>
              </div>

              {/* Enigma Machine */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-purple-400 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <SettingsIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Enigma Machine</h3>
                  <p className="text-black text-sm mb-4 font-medium">
                    WW2 elektro-mekanisk kryptering med rotorer og plugboard.
                  </p>
                  <Link 
                    href="/enigma" 
                    className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center text-sm"
                  >
                    Start Enigma
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Modern Cryptography */}
          <div>
            <h3 className="text-2xl font-bold text-black mb-6 text-center">🔐 Moderne Kryptering</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              
              {/* AES Encryption */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-indigo-400 to-indigo-600 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <ZapIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">AES Encryption</h3>
                  <p className="text-black mb-6 font-medium">
                    Advanced Encryption Standard - moderne symmetrisk kryptering. 
                    Industristandard siden 2001 for sikker datakryptering.
                  </p>
                  <div className="space-y-2 text-sm text-black mb-6 font-medium">
                    <div className="flex items-center justify-center">
                      <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                      128, 192, 256 bit nøkler
                    </div>
                    <div className="flex items-center justify-center">
                      <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                      Brukes i HTTPS, Wi-Fi, VPN
                    </div>
                  </div>
                  <Link 
                    href="/aes" 
                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center"
                  >
                    Start AES
                  </Link>
                </div>
              </div>

              {/* RSA Encryption */}
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 border border-gray-100">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-red-400 to-red-600 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <KeyIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">RSA Asymmetric</h3>
                  <p className="text-black mb-6 font-medium">
                    Asymmetrisk kryptering med offentlige og private nøkler. 
                    Grunnlaget for sikker kommunikasjon på internett.
                  </p>
                  <div className="space-y-2 text-sm text-black mb-6 font-medium">
                    <div className="flex items-center justify-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      Offentlig/privat nøkkel system
                    </div>
                    <div className="flex items-center justify-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      64-4096 bit nøkkelgenerering
                    </div>
                  </div>
                  <Link 
                    href="/rsa" 
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center w-full justify-center"
                  >
                    Start RSA
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Lær Kryptografi
                <span className="text-blue-600"> Interaktivt</span>
              </h2>
              <p className="text-lg text-black mb-6 font-medium">
                Denne webapplikasjonen lar deg eksperimentere med 10 forskjellige krypteringsmetoder, 
                fra historiske teknikker til moderne algoritmer som brukes i dag.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <ShieldIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-black">Utdanningsformål</h4>
                    <p className="text-black font-medium">Perfekt for studenter og alle som vil lære kryptografi</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <SettingsIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-black">Interaktive Verktøy</h4>
                    <p className="text-black font-medium">Hands-on læring med sanntids feedback</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <KeyIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-black">Moderne Teknologi</h4>
                    <p className="text-black font-medium">Bygget med Next.js, React og TypeScript</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">🔐 Kryptografi Historie</h3>
                <div className="space-y-3">
                  <p><strong>500 f.Kr.:</strong> Atbash brukt i Bibelen</p>
                  <p><strong>58-50 f.Kr.:</strong> Caesar brukt av Julius Caesar</p>
                  <p><strong>200 f.Kr.:</strong> Polybius Square i antikkens Hellas</p>
                  <p><strong>1586:</strong> Vigenère-kryptering publisert</p>
                  <p><strong>1854:</strong> Playfair brukt av britene</p>
                  <p><strong>1918-1945:</strong> Enigma i 1. og 2. verdenskrig</p>
                  <p><strong>1977:</strong> RSA asymmetrisk kryptering</p>
                  <p><strong>2001:</strong> AES blir standard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ShieldIcon className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">Cryptography Tools</span>
              </div>
              <p className="text-gray-400">
                Moderne verktøy for å lære og eksperimentere med kryptografi.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Klassiske Metoder</h4>
              <div className="space-y-2 text-sm">
                <Link href="/caesar" className="text-gray-400 hover:text-white block">Caesar Cipher</Link>
                <Link href="/vigenere" className="text-gray-400 hover:text-white block">Vigenère Cipher</Link>
                <Link href="/playfair" className="text-gray-400 hover:text-white block">Playfair Cipher</Link>
                <Link href="/railfence" className="text-gray-400 hover:text-white block">Rail Fence Cipher</Link>
                <Link href="/atbash" className="text-gray-400 hover:text-white block">Atbash Cipher</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Avanserte Metoder</h4>
              <div className="space-y-2 text-sm">
                <Link href="/polybius" className="text-gray-400 hover:text-white block">Polybius Square</Link>
                <Link href="/book" className="text-gray-400 hover:text-white block">Book Cipher</Link>
                <Link href="/enigma" className="text-gray-400 hover:text-white block">Enigma Machine</Link>
                <Link href="/aes" className="text-gray-400 hover:text-white block">AES Encryption</Link>
                <Link href="/rsa" className="text-gray-400 hover:text-white block">RSA Asymmetric</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ressurser</h4>
              <div className="space-y-2 text-sm">
                <a href="#about" className="text-gray-400 hover:text-white block">Om Kryptografi</a>
                <a href="#tools" className="text-gray-400 hover:text-white block">Alle Verktøy</a>
                <a href="https://github.com" className="text-gray-400 hover:text-white block">GitHub</a>
                <a href="#" className="text-gray-400 hover:text-white block">Dokumentasjon</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Cryptography Tools. Laget for utdanningsformål - 10 krypteringsmetoder implementert.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
