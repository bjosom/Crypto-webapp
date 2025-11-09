"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  ShieldIcon, KeyIcon, LockIcon, UnlockIcon, CopyIcon, RotateCcwIcon,
  ShuffleIcon, GridIcon, HashIcon
} from "lucide-react";

export default function PolybiusPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [keyword, setKeyword] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  const createPolybiusGrid = (key: string): string[][] => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".replace(/J/g, '');
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    const uniqueChars = [...new Set(cleanKey.split(''))];
    const remainingChars = alphabet.split('').filter(char => !uniqueChars.includes(char));
    const fullSequence = [...uniqueChars, ...remainingChars];
    
    const grid: string[][] = [];
    for (let i = 0; i < 5; i++) {
      grid[i] = fullSequence.slice(i * 5, (i + 1) * 5);
    }
    return grid;
  };

  const findPosition = (char: string, grid: string[][]): string => {
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        if (grid[row][col] === char) {
          return `${row + 1}${col + 1}`;
        }
      }
    }
    return '';
  };

  const findCharacter = (pos: string, grid: string[][]): string => {
    if (pos.length !== 2) return '';
    const row = parseInt(pos[0]) - 1;
    const col = parseInt(pos[1]) - 1;
    if (row >= 0 && row < 5 && col >= 0 && col < 5) {
      return grid[row][col];
    }
    return '';
  };

  const polybiusEncrypt = (text: string, key: string): string => {
    const grid = createPolybiusGrid(key);
    let result = '';
    
    for (const char of text.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I')) {
      const pos = findPosition(char, grid);
      result += pos + ' ';
    }
    
    return result.trim();
  };

  const polybiusDecrypt = (text: string, key: string): string => {
    const grid = createPolybiusGrid(key);
    const positions = text.replace(/[^0-9]/g, '');
    let result = '';
    
    for (let i = 0; i < positions.length; i += 2) {
      const pos = positions.slice(i, i + 2);
      const char = findCharacter(pos, grid);
      result += char;
    }
    
    return result;
  };

  const handleEncrypt = () => {
    const result = polybiusEncrypt(inputText, keyword);
    setOutputText(result);
    setIsDecrypting(false);
  };

  const handleDecrypt = () => {
    const result = polybiusDecrypt(inputText, keyword);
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
    setKeyword("");
    setIsDecrypting(false);
  };

  const swapInputOutput = () => {
    setInputText(outputText.replace(/\s/g, ''));
    setOutputText(inputText);
  };

  const grid = createPolybiusGrid(keyword);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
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
              <Link href="/" className="text-black hover:text-blue-600 transition-colors font-medium">Hjem</Link>
              <Link href="/caesar" className="text-black hover:text-blue-600 transition-colors font-medium">Caesar</Link>
              <Link href="/vigenere" className="text-black hover:text-blue-600 transition-colors font-medium">Vigenère</Link>
              <Link href="/playfair" className="text-black hover:text-blue-600 transition-colors font-medium">Playfair</Link>
              <Link href="/railfence" className="text-black hover:text-blue-600 transition-colors font-medium">Rail Fence</Link>
              <Link href="/atbash" className="text-black hover:text-blue-600 transition-colors font-medium">Atbash</Link>
              <span className="text-teal-600 font-bold">Polybius</span>
              <Link href="/enigma" className="text-black hover:text-blue-600 transition-colors font-medium">Enigma</Link>
              <Link href="/rsa" className="text-black hover:text-blue-600 transition-colors font-medium">RSA</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <GridIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Polybius Square</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              5×5 rutenett som konverterer bokstaver til tallpar. 
              Oppfunnet av den greske historikeren Polybius (~200-118 f.Kr.).
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Grid and Keyword */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <KeyIcon className="w-6 h-6 text-teal-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Nøkkelord (Valgfritt)</h2>
            </div>
            
            <div className="space-y-4">
              <input 
                type="text" 
                value={keyword}
                onChange={(e) => setKeyword(e.target.value.toUpperCase())}
                placeholder="Skriv nøkkelord for å endre rutenettet..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent font-mono"
              />
              
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                <div className="text-sm font-bold text-black space-y-1">
                  <div><strong>Regler:</strong></div>
                  <div>• J erstattes med I (25 bokstaver i 5×5 rutenett)</div>
                  <div>• Nøkkelord først, deretter resten av alfabetet</div>
                  <div>• Duplikate bokstaver fjernes fra nøkkelord</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <GridIcon className="w-6 h-6 text-teal-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">5×5 Rutenett</h2>
              </div>
              <button 
                onClick={() => setShowGrid(!showGrid)}
                className="text-sm bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {showGrid ? 'Skjul' : 'Vis'} Rutenett
              </button>
            </div>
            
            {showGrid && (
              <div>
                <div className="grid grid-cols-6 gap-1 max-w-xs mx-auto mb-4">
                  <div></div>
                  {[1,2,3,4,5].map(col => (
                    <div key={col} className="text-center font-bold text-teal-600">{col}</div>
                  ))}
                  {grid.map((row, rowIndex) => (
                    <>
                      <div key={`row-${rowIndex}`} className="text-center font-bold text-teal-600">{rowIndex + 1}</div>
                      {row.map((char, colIndex) => (
                        <div 
                          key={`${rowIndex}-${colIndex}`}
                          className="bg-teal-100 border border-teal-300 rounded p-2 text-center font-mono font-bold text-black"
                        >
                          {char}
                        </div>
                      ))}
                    </>
                  ))}
                </div>
                
                <div className="text-center text-sm font-bold text-black">
                  Koordinater: rad,kolonne (11-55)
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input/Output */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LockIcon className="w-6 h-6 text-teal-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Input</h2>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                placeholder={isDecrypting ? "Skriv tallpar (11 22 33...)..." : "Skriv tekst som skal krypteres..."}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
              />
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={handleEncrypt}
                  disabled={!inputText}
                  className="bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <HashIcon className="w-4 h-4 mr-2" />
                  Til Tall
                </button>
                
                <button 
                  onClick={handleDecrypt}
                  disabled={!inputText}
                  className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <UnlockIcon className="w-4 h-4 mr-2" />
                  Til Tekst
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <UnlockIcon className="w-6 h-6 text-teal-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">Output</h2>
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
            
            <textarea 
              value={outputText}
              readOnly
              rows={6}
              placeholder="Resultatet vil vises her..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <RotateCcwIcon className="w-6 h-6 text-teal-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Kontroller</h2>
          </div>
          
          <button 
            onClick={resetForm}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center"
          >
            <RotateCcwIcon className="w-4 h-4 mr-2" />
            Tilbakestill Alt
          </button>
        </div>

        {/* Information */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <ShieldIcon className="w-6 h-6 text-teal-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Om Polybius Square</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Hvordan det fungerer:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li><strong>5×5 rutenett:</strong> 25 bokstaver (J=I)</li>
                <li><strong>Koordinater:</strong> Rad (1-5) og kolonne (1-5)</li>
                <li><strong>Kryptering:</strong> Bokstav → tallpar (f.eks. A → 11)</li>
                <li><strong>Dekryptering:</strong> Tallpar → bokstav (f.eks. 11 → A)</li>
              </ul>
              
              <h3 className="text-lg font-semibold text-black mb-3 mt-6">Eksempel:</h3>
              <div className="font-mono text-sm bg-teal-50 p-4 rounded font-bold text-black">
                <div>HELLO → 23 15 31 31 34</div>
                <div>23 15 31 31 34 → HELLO</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Historikk:</h3>
              <p className="text-black mb-4 font-medium">
                Oppfunnet av den greske historikeren Polybius (~200-118 f.Kr.) 
                for optisk telegrafering. Brukt også av romerske fanger som 
                "tap cipher" - banke på vegger for å kommunisere.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Moderne bruk:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li>• Grunnlag for andre krypteringsmetoder</li>
                <li>• Konvertering av tekst til tall</li>
                <li>• Telegrafering og signalering</li>
                <li>• Enkel steganografi</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/atbash" 
            className="bg-violet-500 hover:bg-violet-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Atbash Cipher</div>
              <div className="text-sm opacity-80">Alfabetreversering</div>
            </div>
          </Link>
          <Link 
            href="/book" 
            className="bg-amber-500 hover:bg-amber-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Neste: Book Cipher</div>
              <div className="text-sm opacity-80">Bok-referanse kryptering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}