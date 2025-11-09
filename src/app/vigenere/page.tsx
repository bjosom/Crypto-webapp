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
  BarChartIcon
} from "lucide-react";

export default function VigenerePage() {
  const [inputText, setInputText] = useState("");
  const [keyword, setKeyword] = useState("NYCKEL");
  const [outputText, setOutputText] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showFrequencyAnalysis, setShowFrequencyAnalysis] = useState(false);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ";

  const preprocessText = (text: string): string => {
    return text.toUpperCase().replace(/[^A-ZÆØÅ]/g, '');
  };

  const extendKeyword = (text: string, key: string): string => {
    if (key.length === 0) return '';
    const cleanKey = preprocessText(key);
    let extendedKey = '';
    let keyIndex = 0;
    
    for (let i = 0; i < text.length; i++) {
      extendedKey += cleanKey[keyIndex % cleanKey.length];
      keyIndex++;
    }
    return extendedKey;
  };

  const vigenereCipher = (text: string, key: string, decrypt: boolean = false): string => {
    const cleanText = preprocessText(text);
    const extendedKey = extendKeyword(cleanText, key);
    let result = '';

    for (let i = 0; i < cleanText.length; i++) {
      const textChar = cleanText[i];
      const keyChar = extendedKey[i];
      
      const textIndex = alphabet.indexOf(textChar);
      const keyIndex = alphabet.indexOf(keyChar);
      
      let resultIndex;
      if (decrypt) {
        resultIndex = (textIndex - keyIndex + alphabet.length) % alphabet.length;
      } else {
        resultIndex = (textIndex + keyIndex) % alphabet.length;
      }
      
      result += alphabet[resultIndex];
    }
    return result;
  };

  const handleEncrypt = () => {
    const result = vigenereCipher(inputText, keyword, false);
    setOutputText(result);
    setIsDecrypting(false);
  };

  const handleDecrypt = () => {
    const result = vigenereCipher(inputText, keyword, true);
    setOutputText(result);
    setIsDecrypting(true);
  };

  const getFrequencyAnalysis = (text: string) => {
    const cleanText = preprocessText(text);
    const frequencies: Record<string, number> = {};
    
    for (const char of alphabet) {
      frequencies[char] = 0;
    }
    
    for (const char of cleanText) {
      frequencies[char]++;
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
    setKeyword("NYCKEL");
    setIsDecrypting(false);
  };

  const swapInputOutput = () => {
    const temp = inputText;
    setInputText(outputText);
    setOutputText(temp);
  };

  const generateRandomKeyword = () => {
    const length = Math.floor(Math.random() * 8) + 3; // 3-10 characters
    let result = '';
    for (let i = 0; i < length; i++) {
      result += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    setKeyword(result);
  };

  const frequencyData = outputText ? getFrequencyAnalysis(outputText) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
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
              <span className="text-emerald-600 font-bold">Vigenère</span>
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
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <KeyIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Vigenère Cipher</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Polyalfabetisk kryptering med nøkkelord. Mer avansert enn Caesar - 
              bruker forskjellige forskyvninger basert på nøkkelordet.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Keyword Configuration */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <KeyIcon className="w-6 h-6 text-emerald-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Nøkkelord Konfigurasjon</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="keyword" className="block text-sm font-bold text-black mb-2">
                Nøkkelord:
              </label>
              <input 
                type="text" 
                id="keyword"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value.toUpperCase())}
                placeholder="Skriv nøkkelordet ditt..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-mono text-lg"
              />
              <p className="text-sm font-bold text-black mt-1">
                Kun bokstaver A-Z, Æ, Ø, Å tillatt. Andre tegn blir fjernet automatisk.
              </p>
            </div>
            
            <div className="space-y-3">
              <button 
                onClick={generateRandomKeyword}
                className="w-full bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                <ShuffleIcon className="w-4 h-4 mr-2" />
                Tilfeldig Nøkkel
              </button>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <div className="text-sm font-bold text-black">
                  <strong>Nøkkel lengde:</strong> {preprocessText(keyword).length} tegn
                </div>
                {keyword && (
                  <div className="text-sm font-bold text-black mt-1">
                    <strong>Renset nøkkel:</strong> {preprocessText(keyword)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Input/Output */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Input */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LockIcon className="w-6 h-6 text-emerald-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Input Tekst</h2>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                placeholder="Skriv meldingen som skal krypteres/dekrypteres..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
              />
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={handleEncrypt}
                  disabled={!inputText || !keyword}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <LockIcon className="w-4 h-4 mr-2" />
                  Krypter
                </button>
                
                <button 
                  onClick={handleDecrypt}
                  disabled={!inputText || !keyword}
                  className="bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <UnlockIcon className="w-4 h-4 mr-2" />
                  Dekrypter
                </button>
              </div>
            </div>
          </div>

          {/* Output */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <UnlockIcon className="w-6 h-6 text-emerald-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">
                  {isDecrypting ? 'Dekryptert' : 'Kryptert'} Tekst
                </h2>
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
                <strong>Statistikk:</strong> {outputText.length} tegn utgang, {preprocessText(outputText).length} tegn etter rensing
              </div>
            </div>
          </div>
        </div>

        {/* Frequency Analysis */}
        {outputText && (
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <BarChartIcon className="w-6 h-6 text-emerald-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">Frekvensanalyse</h2>
              </div>
              <button 
                onClick={() => setShowFrequencyAnalysis(!showFrequencyAnalysis)}
                className="text-sm bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {showFrequencyAnalysis ? 'Skjul' : 'Vis'} Analyse
              </button>
            </div>
            
            {showFrequencyAnalysis && (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {frequencyData.slice(0, 12).map(({ char, count, percentage }) => (
                  <div key={char} className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-center">
                    <div className="text-lg font-bold text-black font-mono">{char}</div>
                    <div className="text-sm font-bold text-black">{count} ({percentage.toFixed(1)}%)</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(percentage * 4, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <RotateCcwIcon className="w-6 h-6 text-emerald-600 mr-3" />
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
            <ShieldIcon className="w-6 h-6 text-emerald-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Om Vigenère Cipher</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Hvordan det fungerer:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li><strong>Nøkkelord:</strong> Gjentas for å matche tekstlengden</li>
                <li><strong>Kryptering:</strong> (Tekst + Nøkkel) mod 29 for hvert tegn</li>
                <li><strong>Dekryptering:</strong> (Tekst - Nøkkel) mod 29 for hvert tegn</li>
                <li><strong>Polyalfabetisk:</strong> Samme bokstav krypteres forskjellig</li>
              </ul>
              
              <h3 className="text-lg font-semibold text-black mb-3 mt-6">Eksempel:</h3>
              <div className="font-mono text-sm bg-emerald-50 p-4 rounded font-bold text-black">
                <div>Tekst: HEMMELIG</div>
                <div>Nøkkel: NYCKELNY</div>
                <div>Resultat: USGEIUUS</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Historikk:</h3>
              <p className="text-black mb-4 font-medium">
                Oppkalt etter Blaise de Vigenère (1523-1596), men faktisk oppfunnet av 
                Giovan Battista Bellaso i 1553. Ble kalt "le chiffre indéchiffrable" 
                (den uknuselige krypteringen) i flere århundrer.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Sikkerhet:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li>• Mye sikrere enn enkle substitusjonskrypteringer</li>
                <li>• Motstandsdyktig mot frekvensanalyse</li>
                <li>• Kan knekkes med Kasiski-test og indeks av koinsidens</li>
                <li>• Nøkkellengde er kritisk for sikkerhet</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/caesar" 
            className="bg-green-500 hover:bg-green-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Caesar Cipher</div>
              <div className="text-sm opacity-80">Enkel forskyvningskryptering</div>
            </div>
          </Link>
          <Link 
            href="/enigma" 
            className="bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Neste: Enigma Maskin</div>
              <div className="text-sm opacity-80">Rotorbasert kryptering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}