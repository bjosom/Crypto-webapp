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
  ZapIcon
} from "lucide-react";

export default function RailFencePage() {
  const [inputText, setInputText] = useState("");
  const [railCount, setRailCount] = useState(3);
  const [outputText, setOutputText] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showPattern, setShowPattern] = useState(true);

  const preprocessText = (text: string): string => {
    return text.toUpperCase().replace(/[^A-ZÆØÅ]/g, '');
  };

  const createRailFencePattern = (text: string, rails: number): string[][] => {
    const cleanText = preprocessText(text);
    const pattern: string[][] = Array(rails).fill(null).map(() => []);
    
    let rail = 0;
    let direction = 1;
    
    for (let i = 0; i < cleanText.length; i++) {
      pattern[rail].push(cleanText[i]);
      
      if (rail === 0) {
        direction = 1;
      } else if (rail === rails - 1) {
        direction = -1;
      }
      
      rail += direction;
    }
    
    return pattern;
  };

  const createVisualPattern = (text: string, rails: number): string[][] => {
    const cleanText = preprocessText(text);
    const pattern: string[][] = Array(rails).fill(null).map(() => Array(cleanText.length).fill('·'));
    
    let rail = 0;
    let direction = 1;
    
    for (let i = 0; i < cleanText.length; i++) {
      pattern[rail][i] = cleanText[i];
      
      if (rail === 0) {
        direction = 1;
      } else if (rail === rails - 1) {
        direction = -1;
      }
      
      rail += direction;
    }
    
    return pattern;
  };

  const railFenceEncrypt = (text: string, rails: number): string => {
    if (rails <= 1) return text;
    
    const pattern = createRailFencePattern(text, rails);
    return pattern.flat().join('');
  };

  const railFenceDecrypt = (text: string, rails: number): string => {
    if (rails <= 1) return text;
    
    const cleanText = preprocessText(text);
    const length = cleanText.length;
    
    // Create the zigzag pattern to know positions
    const positions: number[][] = Array(rails).fill(null).map(() => []);
    let rail = 0;
    let direction = 1;
    
    for (let i = 0; i < length; i++) {
      positions[rail].push(i);
      
      if (rail === 0) {
        direction = 1;
      } else if (rail === rails - 1) {
        direction = -1;
      }
      
      rail += direction;
    }
    
    // Fill the rails with encrypted text
    const result: string[] = Array(length).fill('');
    let textIndex = 0;
    
    for (let r = 0; r < rails; r++) {
      for (const pos of positions[r]) {
        result[pos] = cleanText[textIndex++];
      }
    }
    
    return result.join('');
  };

  const handleEncrypt = () => {
    const result = railFenceEncrypt(inputText, railCount);
    setOutputText(result);
    setIsDecrypting(false);
  };

  const handleDecrypt = () => {
    const result = railFenceDecrypt(inputText, railCount);
    setOutputText(result);
    setIsDecrypting(true);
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
    setRailCount(3);
    setIsDecrypting(false);
  };

  const swapInputOutput = () => {
    const temp = inputText;
    setInputText(outputText);
    setOutputText(temp);
  };

  const visualPattern = inputText ? createVisualPattern(inputText, railCount) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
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
              <span className="text-orange-600 font-bold">Rail Fence</span>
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
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <ZapIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Rail Fence Cipher</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Zigzag-mønster transposisjonskryptering. Teksten skrives i zigzag 
              over flere "jernbaneskinne"-linjer.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Rail Configuration */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <KeyIcon className="w-6 h-6 text-orange-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Skinne Konfigurasjon</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="rail-count" className="block text-sm font-bold text-black mb-2">
                Antall skinner (rails):
              </label>
              <div className="flex items-center space-x-4">
                <input 
                  type="range"
                  id="rail-count"
                  min="2"
                  max="10"
                  value={railCount}
                  onChange={(e) => setRailCount(parseInt(e.target.value))}
                  className="flex-1"
                />
                <span className="bg-orange-600 text-white px-3 py-2 rounded font-mono font-bold min-w-[60px] text-center">
                  {railCount}
                </span>
              </div>
              <p className="text-sm font-bold text-black mt-2">
                Flere skinner = mer kompleks zigzag-mønster
              </p>
            </div>
            
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="text-sm font-bold text-black space-y-1">
                <div><strong>Hvordan det fungerer:</strong></div>
                <div>1. Tekst skrives i zigzag over {railCount} linjer</div>
                <div>2. Les av linje for linje fra topp til bunn</div>
                <div>3. Samme mønster brukes for dekryptering</div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Pattern */}
        {inputText && showPattern && (
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <ZapIcon className="w-6 h-6 text-orange-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">Zigzag Mønster</h2>
              </div>
              <button 
                onClick={() => setShowPattern(!showPattern)}
                className="text-sm bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {showPattern ? 'Skjul' : 'Vis'} Mønster
              </button>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 overflow-x-auto">
              <div className="font-mono text-sm space-y-2 min-w-max">
                {visualPattern.map((rail, railIndex) => (
                  <div key={railIndex} className="flex space-x-1">
                    <span className="w-8 text-orange-600 font-bold">
                      R{railIndex + 1}:
                    </span>
                    {rail.map((char, charIndex) => (
                      <span 
                        key={charIndex}
                        className={`w-6 text-center font-bold ${
                          char === '·' ? 'text-gray-300' : 'text-black bg-orange-100 rounded'
                        }`}
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              
              <div className="mt-4 text-sm font-bold text-black">
                <strong>Lesing:</strong> {createRailFencePattern(inputText, railCount).map((rail, i) => 
                  <span key={i} className="ml-2 bg-orange-100 px-2 py-1 rounded">
                    R{i+1}: {rail.join('')}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Input/Output */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Input */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LockIcon className="w-6 h-6 text-orange-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Input Tekst</h2>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                placeholder="Skriv meldingen som skal krypteres/dekrypteres..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
              />
              
              {inputText && (
                <div className="bg-gray-50 rounded p-3">
                  <div className="text-sm font-bold text-black mb-2">Prosessert tekst:</div>
                  <div className="font-mono font-bold text-black break-all">
                    {preprocessText(inputText)}
                  </div>
                  <div className="text-xs font-bold text-black mt-1">
                    {preprocessText(inputText).length} tegn
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={handleEncrypt}
                  disabled={!inputText || railCount < 2}
                  className="bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <LockIcon className="w-4 h-4 mr-2" />
                  Krypter
                </button>
                
                <button 
                  onClick={handleDecrypt}
                  disabled={!inputText || railCount < 2}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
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
                <UnlockIcon className="w-6 h-6 text-orange-600 mr-3" />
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
                <strong>Statistikk:</strong> {outputText.length} tegn
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <RotateCcwIcon className="w-6 h-6 text-orange-600 mr-3" />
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
            
            <button 
              onClick={() => setShowPattern(!showPattern)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center"
            >
              <ZapIcon className="w-4 h-4 mr-2" />
              {showPattern ? 'Skjul' : 'Vis'} Zigzag
            </button>
          </div>
        </div>

        {/* Information */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <ShieldIcon className="w-6 h-6 text-orange-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Om Rail Fence Cipher</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Hvordan det fungerer:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li><strong>Skriv:</strong> Teksten i zigzag over n skinner</li>
                <li><strong>Les:</strong> Linje for linje fra topp til bunn</li>
                <li><strong>Dekrypter:</strong> Reversér prosessen med samme antall skinner</li>
                <li><strong>Transposisjon:</strong> Endrer posisjoner, ikke bokstaver</li>
              </ul>
              
              <h3 className="text-lg font-semibold text-black mb-3 mt-6">Eksempel (3 skinner):</h3>
              <div className="font-mono text-sm bg-orange-50 p-4 rounded font-bold text-black">
                <div>H · · · E · · · G</div>
                <div>· E · L · M · I ·</div>
                <div>· · M · · · L · ·</div>
                <div className="mt-2">Resultat: HEGELMIL</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Historikk:</h3>
              <p className="text-black mb-4 font-medium">
                En av de eldste og enkleste transposisjonskrypteringene. 
                Oppkalt etter jernbaneskinner (rails) og gjerde (fence) 
                på grunn av zigzag-mønsteret.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Sikkerhet:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li>• Enkel transposisjonskryptering</li>
                <li>• Frekvensanalyse fungerer ikke</li>
                <li>• Lett å knekke med få skinner</li>
                <li>• Kan kombineres med andre metoder</li>
                <li>• Mønsteret kan gjenkjennes i korte tekster</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/playfair" 
            className="bg-blue-500 hover:bg-blue-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Playfair Cipher</div>
              <div className="text-sm opacity-80">5×5 rutenett kryptering</div>
            </div>
          </Link>
          <Link 
            href="/atbash" 
            className="bg-violet-500 hover:bg-violet-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Neste: Atbash Cipher</div>
              <div className="text-sm opacity-80">Alfabetreversering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}