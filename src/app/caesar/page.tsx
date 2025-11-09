"use client";

import Link from "next/link";
import { useState } from "react";
import { ShieldIcon, RefreshCwIcon, LockIcon, UnlockIcon, CopyIcon, RotateCcwIcon } from "lucide-react";

export default function CaesarPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [rotation, setRotation] = useState(3);
  const [lastOperation, setLastOperation] = useState<'encrypt' | 'decrypt' | null>(null);

  // Norwegian alphabet with special characters
  const NORWEGIAN_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ';

  // Caesar cipher function
  const caesarCipher = (text: string, rot: number, decrypt = false): string => {
    if (decrypt) rot = -rot;
    
    return text.toUpperCase().split('').map(char => {
      const index = NORWEGIAN_ALPHABET.indexOf(char);
      if (index === -1) return char; // Keep non-alphabetic characters
      
      let newIndex = (index + rot) % NORWEGIAN_ALPHABET.length;
      if (newIndex < 0) newIndex += NORWEGIAN_ALPHABET.length;
      
      return NORWEGIAN_ALPHABET[newIndex];
    }).join('');
  };

  const handleEncrypt = () => {
    if (!inputText.trim()) {
      alert('Vennligst skriv inn tekst som skal krypteres.');
      return;
    }
    
    const encrypted = caesarCipher(inputText, rotation);
    setOutputText(encrypted);
    setLastOperation('encrypt');
  };

  const handleDecrypt = () => {
    if (!inputText.trim()) {
      alert('Vennligst skriv inn tekst som skal dekrypteres.');
      return;
    }
    
    const decrypted = caesarCipher(inputText, rotation, true);
    setOutputText(decrypted);
    setLastOperation('decrypt');
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setLastOperation(null);
  };

  const handleCopy = async () => {
    if (outputText) {
      try {
        await navigator.clipboard.writeText(outputText);
        // You could add a toast notification here
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    }
  };

  // Get example visualization
  const getVisualization = () => {
    const char = 'A';
    const encrypted = caesarCipher(char, rotation);
    return { original: char, encrypted, explanation: `${char} + ${rotation} = ${encrypted}` };
  };

  const visualization = getVisualization();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <ShieldIcon className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">Cryptography Tools</span>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                Hjem
              </Link>
              <span className="text-green-600 font-semibold">Caesar</span>
              <Link href="/enigma" className="text-gray-700 hover:text-blue-600 transition-colors">
                Enigma
              </Link>
              <Link href="/rsa" className="text-gray-700 hover:text-blue-600 transition-colors">
                RSA
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <RefreshCwIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Caesar Kryptering</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Den klassiske forskyvnings-krypteringen brukt av Julius Caesar. 
              Hver bokstav forskyves med et fast antall posisjoner i alfabetet.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <RefreshCwIcon className="w-6 h-6 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Tekst Input</h2>
            </div>

            <div className="space-y-6">
              {/* Text Input */}
              <div>
                <label htmlFor="input-text" className="block text-sm font-medium text-gray-700 mb-2">
                  Tekst som skal krypteres:
                </label>
                <textarea 
                  id="input-text"
                  rows={4}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  placeholder="Skriv teksten du vil kryptere her..."
                />
              </div>

              {/* Rotation Control */}
              <div>
                <label htmlFor="rotation" className="block text-sm font-medium text-gray-700 mb-2">
                  Rotasjon (forskyvning):
                </label>
                <div className="flex items-center space-x-4">
                  <input 
                    type="range" 
                    id="rotation"
                    min={1}
                    max={28}
                    value={rotation}
                    onChange={(e) => setRotation(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="bg-green-600 text-white px-3 py-1 rounded-lg font-mono text-lg min-w-[60px] text-center">
                    {rotation}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Norske bokstaver (A-Z + Æ, Ø, Å) = 29 bokstaver totalt
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handleEncrypt}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <LockIcon className="w-4 h-4 mr-2" />
                  Krypter
                </button>
                <button 
                  onClick={handleDecrypt}
                  className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <UnlockIcon className="w-4 h-4 mr-2" />
                  Dekrypter
                </button>
              </div>

              <button 
                onClick={handleClear}
                className="w-full border border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                <RotateCcwIcon className="w-4 h-4 mr-2" />
                Tøm alt
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <RefreshCwIcon className="w-6 h-6 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Resultat</h2>
              </div>
              <button 
                onClick={handleCopy}
                disabled={!outputText}
                className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center text-sm"
              >
                <CopyIcon className="w-4 h-4 mr-2" />
                Kopier
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label htmlFor="output-text" className="block text-sm font-medium text-gray-700 mb-2">
                  {lastOperation === 'encrypt' ? 'Kryptert tekst:' : lastOperation === 'decrypt' ? 'Dekryptert tekst:' : 'Resultat:'}
                </label>
                <textarea 
                  id="output-text"
                  rows={4}
                  value={outputText}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono"
                  placeholder="Resultatet vil vises her..."
                />
              </div>

              {/* Stats */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Statistikk:</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Tegn totalt:</span>
                    <span className="font-mono ml-2">{outputText.length}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Bokstaver:</span>
                    <span className="font-mono ml-2">
                      {outputText.split('').filter(char => 
                        NORWEGIAN_ALPHABET.includes(char.toUpperCase())
                      ).length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Cipher Visualization */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Kryptering Visualisering:</h4>
                <div className="text-sm font-mono">
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-white rounded p-2">
                      <div className="text-gray-600 text-xs mb-1">Original</div>
                      <div className="text-lg font-bold">{visualization.original}</div>
                    </div>
                    <div className="bg-white rounded p-2">
                      <div className="text-gray-600 text-xs mb-1">Kryptert</div>
                      <div className="text-lg font-bold text-green-600">{visualization.encrypted}</div>
                    </div>
                  </div>
                  <div className="text-center mt-2 text-gray-600">
                    {visualization.explanation}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Information Section */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <ShieldIcon className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Hvordan fungerer Caesar Kryptering?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Prinsipp:</h3>
              <p className="text-gray-600 mb-4">
                Caesar-kryptering er en substitusjonskryptering hvor hver bokstav i klarteksten 
                erstattes med en bokstav som er et fast antall posisjoner lenger frem i alfabetet.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Eksempel:</h3>
              <div className="bg-gray-50 rounded-lg p-4 font-mono">
                <div>Rotasjon: 3</div>
                <div className="mt-2">
                  <span className="text-gray-600">Original:</span> HALLO<br />
                  <span className="text-green-600">Kryptert:</span> KDOOR
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Norske Bokstaver:</h3>
              <p className="text-gray-600 mb-4">
                Denne implementasjonen støtter det norske alfabetet med 29 bokstaver: 
                A-Z samt Æ, Ø, Å.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Sikkerhet:</h3>
              <p className="text-gray-600">
                Caesar-kryptering er ikke sikker for moderne bruk, men er viktig for å forstå 
                grunnleggende kryptografiske konsepter. Den kan enkelt brytes med frekvensanalyse.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/enigma" 
            className="bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <RefreshCwIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Neste: Enigma Maskin</div>
              <div className="text-sm opacity-80">Avansert rotorbasert kryptering</div>
            </div>
          </Link>
          <Link 
            href="/rsa" 
            className="bg-red-500 hover:bg-red-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <RefreshCwIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Eller prøv: RSA Kryptering</div>
              <div className="text-sm opacity-80">Moderne asymmetrisk kryptering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}