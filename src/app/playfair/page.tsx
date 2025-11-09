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
  GridIcon
} from "lucide-react";

export default function PlayfairPage() {
  const [inputText, setInputText] = useState("");
  const [keyword, setKeyword] = useState("PLAYFAIR");
  const [outputText, setOutputText] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const createPlayfairGrid = (key: string): string[][] => {
    const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    const uniqueChars = [...new Set(cleanKey.split(''))];
    const remainingChars = alphabet.replace(/J/g, '').split('').filter(char => !uniqueChars.includes(char));
    const fullSequence = [...uniqueChars, ...remainingChars];
    
    const grid: string[][] = [];
    for (let i = 0; i < 5; i++) {
      grid[i] = fullSequence.slice(i * 5, (i + 1) * 5);
    }
    return grid;
  };

  const findPosition = (char: string, grid: string[][]): [number, number] => {
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        if (grid[row][col] === char) {
          return [row, col];
        }
      }
    }
    return [-1, -1];
  };

  const preprocessText = (text: string): string => {
    let processed = text.toUpperCase().replace(/[^A-Z]/g, '').replace(/J/g, 'I');
    
    // Insert X between duplicate letters
    let result = '';
    for (let i = 0; i < processed.length; i++) {
      result += processed[i];
      if (i < processed.length - 1 && processed[i] === processed[i + 1]) {
        result += 'X';
      }
    }
    
    // Add X if odd length
    if (result.length % 2 !== 0) {
      result += 'X';
    }
    
    return result;
  };

  const createPairs = (text: string): string[] => {
    const pairs: string[] = [];
    for (let i = 0; i < text.length; i += 2) {
      pairs.push(text.slice(i, i + 2));
    }
    return pairs;
  };

  const playfairCipher = (text: string, key: string, decrypt: boolean = false): string => {
    const grid = createPlayfairGrid(key);
    const processedText = preprocessText(text);
    const pairs = createPairs(processedText);
    let result = '';

    for (const pair of pairs) {
      const [char1, char2] = pair.split('');
      const [row1, col1] = findPosition(char1, grid);
      const [row2, col2] = findPosition(char2, grid);

      if (row1 === row2) {
        // Same row - move horizontally
        if (decrypt) {
          result += grid[row1][(col1 + 4) % 5] + grid[row2][(col2 + 4) % 5];
        } else {
          result += grid[row1][(col1 + 1) % 5] + grid[row2][(col2 + 1) % 5];
        }
      } else if (col1 === col2) {
        // Same column - move vertically
        if (decrypt) {
          result += grid[(row1 + 4) % 5][col1] + grid[(row2 + 4) % 5][col2];
        } else {
          result += grid[(row1 + 1) % 5][col1] + grid[(row2 + 1) % 5][col2];
        }
      } else {
        // Rectangle - swap columns
        result += grid[row1][col2] + grid[row2][col1];
      }
    }

    return result;
  };

  const handleEncrypt = () => {
    const result = playfairCipher(inputText, keyword, false);
    setOutputText(result);
    setIsDecrypting(false);
  };

  const handleDecrypt = () => {
    const result = playfairCipher(inputText, keyword, true);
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
    setKeyword("PLAYFAIR");
    setIsDecrypting(false);
  };

  const swapInputOutput = () => {
    const temp = inputText;
    setInputText(outputText);
    setOutputText(temp);
  };

  const generateRandomKeyword = () => {
    const length = Math.floor(Math.random() * 8) + 5; // 5-12 characters
    let result = '';
    for (let i = 0; i < length; i++) {
      result += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    setKeyword(result);
  };

  const grid = createPlayfairGrid(keyword);
  const processedInput = preprocessText(inputText);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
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
              <span className="text-blue-600 font-bold">Playfair</span>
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
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <GridIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Playfair Cipher</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              5×5 rutenett-basert kryptering som behandler bokstavpar. 
              Brukt under Boerkrigen og første verdenskrig.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Keyword and Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Keyword Configuration */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <KeyIcon className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Nøkkelord</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="keyword" className="block text-sm font-bold text-black mb-2">
                  Nøkkelord:
                </label>
                <input 
                  type="text" 
                  id="keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value.toUpperCase())}
                  placeholder="Skriv nøkkelordet..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-lg"
                />
              </div>
              
              <button 
                onClick={generateRandomKeyword}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                <ShuffleIcon className="w-4 h-4 mr-2" />
                Tilfeldig Nøkkel
              </button>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="text-sm font-bold text-black space-y-1">
                  <div><strong>Regler:</strong></div>
                  <div>• J erstattes med I</div>
                  <div>• Duplikate bokstaver fjernes</div>
                  <div>• Kun A-Z bokstaver brukes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Playfair Grid */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <GridIcon className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">5×5 Rutenett</h2>
              </div>
              <button 
                onClick={() => setShowGrid(!showGrid)}
                className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {showGrid ? 'Skjul' : 'Vis'} Rutenett
              </button>
            </div>
            
            {showGrid && (
              <div className="grid grid-cols-5 gap-2 max-w-xs mx-auto">
                {grid.flat().map((char, index) => (
                  <div 
                    key={index}
                    className="bg-blue-100 border-2 border-blue-300 rounded-lg p-3 text-center font-mono font-bold text-lg text-black"
                  >
                    {char}
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-4 text-sm font-bold text-black text-center">
              Nøkkelord først, deretter resten av alfabetet (uten J)
            </div>
          </div>
        </div>

        {/* Input/Output */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Input */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LockIcon className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Input Tekst</h2>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                placeholder="Skriv meldingen som skal krypteres/dekrypteres..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              
              {inputText && (
                <div className="bg-gray-50 rounded p-3">
                  <div className="text-sm font-bold text-black mb-2">Prosessert tekst (par):</div>
                  <div className="font-mono font-bold text-black">
                    {createPairs(processedInput).join(' ')}
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={handleEncrypt}
                  disabled={!inputText || !keyword}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <LockIcon className="w-4 h-4 mr-2" />
                  Krypter
                </button>
                
                <button 
                  onClick={handleDecrypt}
                  disabled={!inputText || !keyword}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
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
                <UnlockIcon className="w-6 h-6 text-blue-600 mr-3" />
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
              
              {outputText && (
                <div className="bg-gray-50 rounded p-3">
                  <div className="text-sm font-bold text-black mb-2">Resultat som par:</div>
                  <div className="font-mono font-bold text-black">
                    {createPairs(outputText).join(' ')}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <RotateCcwIcon className="w-6 h-6 text-blue-600 mr-3" />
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
            <ShieldIcon className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Om Playfair Cipher</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Regler:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li><strong>Samme rad:</strong> Flytt 1 til høyre (sykisk)</li>
                <li><strong>Samme kolonne:</strong> Flytt 1 ned (sykisk)</li>
                <li><strong>Rektangel:</strong> Bytt kolonner</li>
                <li><strong>Duplikater:</strong> Sett inn X mellom like bokstaver</li>
                <li><strong>Odde lengde:</strong> Legg til X på slutten</li>
              </ul>
              
              <h3 className="text-lg font-semibold text-black mb-3 mt-6">Eksempel:</h3>
              <div className="font-mono text-sm bg-blue-50 p-4 rounded font-bold text-black">
                <div>Tekst: HE LL OW OR LD</div>
                <div>Blir: HE LX LO WO RL DX</div>
                <div>Kryptert: BM OD XL DM YQ OX</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Historikk:</h3>
              <p className="text-black mb-4 font-medium">
                Oppfunnet av Charles Wheatstone i 1854, men oppkalt etter Lord Playfair 
                som promoverte den. Brukt av britiske styrker under Boerkrigen og 
                første verdenskrig.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Sikkerhet:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li>• Mye sikrere enn monoalfabetiske krypteringer</li>
                <li>• Motstandsdyktig mot vanlig frekvensanalyse</li>
                <li>• Sårbar for bigram frekvensanalyse</li>
                <li>• Kan knekkes med tilstrekkelig tekst</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/vigenere" 
            className="bg-emerald-500 hover:bg-emerald-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Vigenère Cipher</div>
              <div className="text-sm opacity-80">Polyalfabetisk kryptering</div>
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