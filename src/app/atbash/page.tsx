"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  ShieldIcon, 
  KeyIcon, 
  LockIcon, 
  UnlockIcon, 
  CopyIcon, 
  RotateCcwIcon,
  ShuffleIcon,
  BookOpenIcon,
  BarChartIcon
} from "lucide-react";

export default function AtbashPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [alphabet, setAlphabet] = useState("ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ");
  const [customAlphabet, setCustomAlphabet] = useState(false);
  const [showFrequencyAnalysis, setShowFrequencyAnalysis] = useState(false);

  const createAtbashMapping = (alpha: string) => {
    const forward = alpha.split('');
    const reverse = [...forward].reverse();
    const mapping: Record<string, string> = {};
    const reverseMapping: Record<string, string> = {};
    
    for (let i = 0; i < forward.length; i++) {
      mapping[forward[i]] = reverse[i];
      reverseMapping[reverse[i]] = forward[i];
    }
    
    return { mapping, reverseMapping };
  };

  const atbashCipher = (text: string, alpha: string): string => {
    const { mapping } = createAtbashMapping(alpha);
    let result = '';
    
    for (const char of text.toUpperCase()) {
      result += mapping[char] || char;
    }
    
    return result;
  };

  const getFrequencyAnalysis = (text: string) => {
    const cleanText = text.toUpperCase().replace(/[^A-ZÆØÅ]/g, '');
    const frequencies: Record<string, number> = {};
    
    for (const char of alphabet) {
      frequencies[char] = 0;
    }
    
    for (const char of cleanText) {
      if (frequencies[char] !== undefined) {
        frequencies[char]++;
      }
    }
    
    const total = cleanText.length;
    return Object.entries(frequencies)
      .map(([char, count]) => ({
        char,
        count,
        percentage: total > 0 ? (count / total) * 100 : 0
      }))
      .sort((a, b) => b.count - a.count);
  };

  const handleTransform = () => {
    const result = atbashCipher(inputText, alphabet);
    setOutputText(result);
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const resetForm = () => {
    setInputText("");
    setOutputText("");
    setAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ");
    setCustomAlphabet(false);
  };

  const swapInputOutput = () => {
    const temp = inputText;
    setInputText(outputText);
    setOutputText(temp);
  };

  const useHebrewAlphabet = () => {
    setAlphabet("אבגדהוזחטיכלמנסעפצקרשת");
    setCustomAlphabet(true);
  };

  const useEnglishAlphabet = () => {
    setAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    setCustomAlphabet(true);
  };

  const useNorwegianAlphabet = () => {
    setAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ");
    setCustomAlphabet(false);
  };

  const { mapping } = createAtbashMapping(alphabet);
  const frequencyData = outputText ? getFrequencyAnalysis(outputText) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <ShieldIcon className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-black">Cryptography Tools</span>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-black hover:text-blue-600 transition-colors font-medium">
                Hjem
              </Link>
              <Link href="/caesar" className="text-black hover:text-blue-600 transition-colors font-medium">
                Caesar
              </Link>
              <Link href="/vigenere" className="text-black hover:text-blue-600 transition-colors font-medium">
                Vigenère
              </Link>
              <Link href="/playfair" className="text-black hover:text-blue-600 transition-colors font-medium">
                Playfair
              </Link>
              <Link href="/railfence" className="text-black hover:text-blue-600 transition-colors font-medium">
                Rail Fence
              </Link>
              <span className="text-violet-600 font-bold">Atbash</span>
              <Link href="/enigma" className="text-black hover:text-blue-600 transition-colors font-medium">
                Enigma
              </Link>
              <Link href="/rsa" className="text-black hover:text-blue-600 transition-colors font-medium">
                RSA
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <BookOpenIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Atbash Cipher</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Den eldste kjente substitusjonskrypteringen. Reverserer alfabetet - 
              A blir Z, B blir Y, osv. Brukt i Bibelens hebraiske tekster.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Alphabet Configuration */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <KeyIcon className="w-6 h-6 text-violet-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Alfabet Konfigurasjon</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                Velg alfabet:
              </label>
              <div className="space-y-2">
                <button 
                  onClick={useNorwegianAlphabet}
                  className={`w-full text-left px-4 py-2 rounded-lg border transition-colors ${
                    !customAlphabet 
                      ? 'bg-violet-100 border-violet-500 text-black' 
                      : 'bg-gray-50 border-gray-300 text-black hover:bg-gray-100'
                  }`}
                >
                  <strong>Norsk:</strong> A-Z + ÆØÅ (29 tegn)
                </button>
                <button 
                  onClick={useEnglishAlphabet}
                  className={`w-full text-left px-4 py-2 rounded-lg border transition-colors ${
                    customAlphabet && alphabet === "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                      ? 'bg-violet-100 border-violet-500 text-black' 
                      : 'bg-gray-50 border-gray-300 text-black hover:bg-gray-100'
                  }`}
                >
                  <strong>Engelsk:</strong> A-Z (26 tegn)
                </button>
                <button 
                  onClick={useHebrewAlphabet}
                  className={`w-full text-left px-4 py-2 rounded-lg border transition-colors ${
                    customAlphabet && alphabet.includes("א")
                      ? 'bg-violet-100 border-violet-500 text-black' 
                      : 'bg-gray-50 border-gray-300 text-black hover:bg-gray-100'
                  }`}
                >
                  <strong>Hebraisk:</strong> א-ת (22 tegn) - Original Atbash
                </button>
              </div>
              
              <div className="mt-4">
                <label htmlFor="custom-alphabet" className="block text-sm font-bold text-black mb-2">
                  Eller egendefinert alfabet:
                </label>
                <input 
                  type="text" 
                  id="custom-alphabet"
                  value={alphabet}
                  onChange={(e) => {
                    setAlphabet(e.target.value.toUpperCase());
                    setCustomAlphabet(true);
                  }}
                  placeholder="Skriv ditt eget alfabet..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent font-mono"
                />
                <p className="text-sm font-bold text-black mt-1">
                  {alphabet.length} tegn i alfabetet
                </p>
              </div>
            </div>
            
            <div className="bg-violet-50 border border-violet-200 rounded-lg p-4">
              <h4 className="font-bold text-black mb-3">Atbash Mapping:</h4>
              <div className="text-sm font-mono space-y-1 max-h-40 overflow-y-auto">
                {alphabet.split('').map((char, index) => {
                  const reverseChar = alphabet[alphabet.length - 1 - index];
                  return (
                    <div key={char} className="flex justify-between font-bold text-black">
                      <span>{char}</span>
                      <span>↔</span>
                      <span>{reverseChar}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Input/Output */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Input */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LockIcon className="w-6 h-6 text-violet-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Input Tekst</h2>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                placeholder="Skriv meldingen som skal transformeres..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none"
              />
              
              <button 
                onClick={handleTransform}
                disabled={!inputText}
                className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                <ShuffleIcon className="w-4 h-4 mr-2" />
                Transformer (Krypter/Dekrypter)
              </button>
              
              <div className="text-sm font-bold text-black bg-violet-50 p-3 rounded">
                <strong>Tips:</strong> Atbash er selv-reciprokal - samme operasjon krypterer og dekrypterer!
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <UnlockIcon className="w-6 h-6 text-violet-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">Transformert Tekst</h2>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => copyText(outputText)}
                  disabled={!outputText}
                  className="text-sm bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <CopyIcon className="w-4 h-4 mr-1 inline" /> Kopier
                </button>
                <button 
                  onClick={swapInputOutput}
                  disabled={!outputText}
                  className="text-sm bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <ShuffleIcon className="w-4 h-4 mr-1 inline" /> Bytt ↔
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={outputText}
                readOnly
                rows={6}
                placeholder="Resultatet vil vises her..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono"
              />
              
              <div className="text-sm font-bold text-black">
                <strong>Statistikk:</strong> {outputText.length} tegn totalt
              </div>
            </div>
          </div>
        </div>

        {/* Frequency Analysis */}
        {outputText && (
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <BarChartIcon className="w-6 h-6 text-violet-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">Frekvensanalyse</h2>
              </div>
              <button 
                onClick={() => setShowFrequencyAnalysis(!showFrequencyAnalysis)}
                className="text-sm bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {showFrequencyAnalysis ? 'Skjul' : 'Vis'} Analyse
              </button>
            </div>
            
            {showFrequencyAnalysis && (
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
                  {frequencyData.slice(0, 12).map(({ char, count, percentage }) => (
                    <div key={char} className="bg-violet-50 border border-violet-200 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-black font-mono">{char}</div>
                      <div className="text-sm font-bold text-black">{count} ({percentage.toFixed(1)}%)</div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-violet-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(percentage * 4, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-sm font-bold text-black bg-violet-50 p-4 rounded">
                  <strong>Sikkerhetsmerknad:</strong> Atbash bevarer bokstavfrekvenser! 
                  I originaltekst vil E være hyppig, i Atbash-tekst vil den motsvarende bokstaven (V i norsk) være hyppig.
                </div>
              </div>
            )}
          </div>
        )}

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <RotateCcwIcon className="w-6 h-6 text-violet-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Kontroller</h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={resetForm}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center"
            >
              <RotateCcwIcon className="w-4 h-4 mr-2" />
              Tilbakestill Alt
            </button>
          </div>
        </div>

        {/* Information */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <ShieldIcon className="w-6 h-6 text-violet-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Om Atbash Cipher</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Hvordan det fungerer:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li><strong>Monoalfabetisk:</strong> Hver bokstav erstattes konsistent</li>
                <li><strong>Reversering:</strong> A↔Z, B↔Y, C↔X, osv.</li>
                <li><strong>Selv-reciprokal:</strong> Samme operasjon krypterer og dekrypterer</li>
                <li><strong>Enkelt:</strong> Ingen nøkkel nødvendig utover alfabetet</li>
              </ul>
              
              <h3 className="text-lg font-semibold text-black mb-3 mt-6">Eksempel:</h3>
              <div className="font-mono text-sm bg-violet-50 p-4 rounded font-bold text-black">
                <div>Original: HEMMELIG</div>
                <div>Atbash: SVNNVOTO</div>
                <div className="mt-2 text-xs">
                  (H→S, E→V, M→N, osv.)
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Historikk:</h3>
              <p className="text-black mb-4 font-medium">
                Oppkalt etter de første og siste bokstavene i det hebraiske alfabetet: 
                Aleph-Taw-Beth-Shin (אתבש). Brukt i Bibelens hebraiske tekster, 
                som Jeremia 25:26 og 51:41.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Sikkerhet:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li>• Svært lett å knekke</li>
                <li>• Bevarer bokstavfrekvenser</li>
                <li>• Frekvensanalyse fungerer direkte</li>
                <li>• Historisk og pedagogisk interesse</li>
                <li>• Kan brukes som del av mer komplekse systemer</li>
              </ul>
              
              <h3 className="text-lg font-semibold text-black mb-3 mt-4">Bibliske eksempler:</h3>
              <div className="font-mono text-sm bg-violet-50 p-3 rounded font-bold text-black">
                <div>שֵׁשַׁךְ → בָּבֶל (Babylon)</div>
                <div>לֵב קָמַי → כַּשְׂדִּים (Chaldeans)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/railfence" 
            className="bg-orange-500 hover:bg-orange-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Rail Fence Cipher</div>
              <div className="text-sm opacity-80">Zigzag transposisjon</div>
            </div>
          </Link>
          <Link 
            href="/polybius" 
            className="bg-teal-500 hover:bg-teal-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Neste: Polybius Square</div>
              <div className="text-sm opacity-80">Koordinat-basert kryptering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}