"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  ShieldIcon, KeyIcon, LockIcon, UnlockIcon, CopyIcon, RotateCcwIcon,
  ShuffleIcon, BookOpenIcon, SearchIcon
} from "lucide-react";

export default function BookCipherPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [bookText, setBookText] = useState(`Norges historie er lang og interessant. Fra vikingtiden til moderne tid har landet gjennomgått mange forandringer. Oslo er hovedstaden og den største byen. Bergen, Trondheim og Stavanger er andre viktige byer. Norge er kjent for sine fjorder, fjell og nordlys. Landet har rike naturressurser som olje og gass.`);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [referenceType, setReferenceType] = useState<'word' | 'line-word' | 'page-line-word'>('word');

  const preprocessBook = (text: string): string[] => {
    return text.toLowerCase().replace(/[^\wæøå\s]/g, ' ').split(/\s+/).filter(word => word.length > 0);
  };

  const preprocessBookLines = (text: string): string[][] => {
    return text.split(/\n/).map(line => 
      line.toLowerCase().replace(/[^\wæøå\s]/g, ' ').split(/\s+/).filter(word => word.length > 0)
    );
  };

  const findWordReferences = (searchWord: string, words: string[]): number[] => {
    const references: number[] = [];
    words.forEach((word, index) => {
      if (word === searchWord.toLowerCase()) {
        references.push(index + 1); // 1-indexed
      }
    });
    return references;
  };

  const findLineWordReferences = (searchWord: string, lines: string[][]): string[] => {
    const references: string[] = [];
    lines.forEach((line, lineIndex) => {
      line.forEach((word, wordIndex) => {
        if (word === searchWord.toLowerCase()) {
          references.push(`${lineIndex + 1}.${wordIndex + 1}`);
        }
      });
    });
    return references;
  };

  const bookCipherEncrypt = (text: string, book: string, type: string): string => {
    const words = text.toLowerCase().split(/\s+/).filter(word => word.length > 0);
    const references: string[] = [];

    if (type === 'word') {
      const bookWords = preprocessBook(book);
      words.forEach(word => {
        const refs = findWordReferences(word, bookWords);
        if (refs.length > 0) {
          const randomRef = refs[Math.floor(Math.random() * refs.length)];
          references.push(randomRef.toString());
        } else {
          references.push(`[${word}]`); // Word not found
        }
      });
    } else if (type === 'line-word') {
      const bookLines = preprocessBookLines(book);
      words.forEach(word => {
        const refs = findLineWordReferences(word, bookLines);
        if (refs.length > 0) {
          const randomRef = refs[Math.floor(Math.random() * refs.length)];
          references.push(randomRef);
        } else {
          references.push(`[${word}]`); // Word not found
        }
      });
    }

    return references.join(' ');
  };

  const bookCipherDecrypt = (text: string, book: string, type: string): string => {
    const references = text.split(/\s+/).filter(ref => ref.length > 0);
    const words: string[] = [];

    if (type === 'word') {
      const bookWords = preprocessBook(book);
      references.forEach(ref => {
        if (ref.startsWith('[') && ref.endsWith(']')) {
          words.push(ref.slice(1, -1)); // Unknown word
        } else {
          const wordIndex = parseInt(ref) - 1;
          if (wordIndex >= 0 && wordIndex < bookWords.length) {
            words.push(bookWords[wordIndex]);
          } else {
            words.push(`[?${ref}]`); // Invalid reference
          }
        }
      });
    } else if (type === 'line-word') {
      const bookLines = preprocessBookLines(book);
      references.forEach(ref => {
        if (ref.startsWith('[') && ref.endsWith(']')) {
          words.push(ref.slice(1, -1)); // Unknown word
        } else {
          const parts = ref.split('.');
          if (parts.length === 2) {
            const lineIndex = parseInt(parts[0]) - 1;
            const wordIndex = parseInt(parts[1]) - 1;
            if (lineIndex >= 0 && lineIndex < bookLines.length && 
                wordIndex >= 0 && wordIndex < bookLines[lineIndex].length) {
              words.push(bookLines[lineIndex][wordIndex]);
            } else {
              words.push(`[?${ref}]`); // Invalid reference
            }
          } else {
            words.push(`[?${ref}]`); // Invalid format
          }
        }
      });
    }

    return words.join(' ');
  };

  const handleEncrypt = () => {
    const result = bookCipherEncrypt(inputText, bookText, referenceType);
    setOutputText(result);
    setIsDecrypting(false);
  };

  const handleDecrypt = () => {
    const result = bookCipherDecrypt(inputText, bookText, referenceType);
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
    setIsDecrypting(false);
  };

  const swapInputOutput = () => {
    const temp = inputText;
    setInputText(outputText);
    setOutputText(temp);
  };

  const loadSampleBook = () => {
    setBookText(`Det var en gang en liten gutt som het Per. Han bodde i en liten hytte ved skogen. Hver morgen gikk han ut for å samle bær og sopp. En dag møtte han en gammel kone som spurte om veien til byen. Per viste henne veien og hjalp henne med å bære de tunge pakkene. Som takk ga den gamle konen ham en magisk stein som kunne oppfylle ønsker. Per ønsket seg at alle i bygda skulle være lykkelige og snille mot hverandre.`);
  };

  const getBookStats = () => {
    const words = preprocessBook(bookText);
    const lines = preprocessBookLines(bookText);
    const uniqueWords = new Set(words);
    return {
      totalWords: words.length,
      uniqueWords: uniqueWords.size,
      totalLines: lines.length
    };
  };

  const stats = getBookStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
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
              <Link href="/polybius" className="text-black hover:text-blue-600 transition-colors font-medium">Polybius</Link>
              <span className="text-amber-600 font-bold">Book Cipher</span>
              <Link href="/aes" className="text-black hover:text-blue-600 transition-colors font-medium">AES</Link>
              <Link href="/enigma" className="text-black hover:text-blue-600 transition-colors font-medium">Enigma</Link>
              <Link href="/rsa" className="text-black hover:text-blue-600 transition-colors font-medium">RSA</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <BookOpenIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Book Cipher</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Bruker referanser til ord i en bok som krypteringsnøkkel. 
              Både sender og mottaker må ha samme bok for å kommunisere.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Book Configuration */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <BookOpenIcon className="w-6 h-6 text-amber-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Referanse Bok</h2>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="book-text" className="block text-sm font-bold text-black">
                  Bok tekst:
                </label>
                <button 
                  onClick={loadSampleBook}
                  className="text-sm bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded transition-colors"
                >
                  Last eksempel
                </button>
              </div>
              <textarea 
                id="book-text"
                value={bookText}
                onChange={(e) => setBookText(e.target.value)}
                rows={8}
                placeholder="Lim inn tekstboken som skal brukes som referanse..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none text-sm"
              />
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  Referanse type:
                </label>
                <select 
                  value={referenceType}
                  onChange={(e) => setReferenceType(e.target.value as any)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="word">Ord nummer (enkel)</option>
                  <option value="line-word">Linje.ord (avansert)</option>
                </select>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="text-sm font-bold text-black space-y-1">
                  <div><strong>Bok statistikk:</strong></div>
                  <div>Totalt ord: {stats.totalWords}</div>
                  <div>Unike ord: {stats.uniqueWords}</div>
                  <div>Linjer: {stats.totalLines}</div>
                </div>
              </div>
              
              <div className="text-xs font-bold text-black bg-yellow-50 p-3 rounded">
                <strong>Tips:</strong> Større bøker gir bedre sikkerhet. 
                Samme ord kan ha flere referanser.
              </div>
            </div>
          </div>
        </div>

        {/* Input/Output */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LockIcon className="w-6 h-6 text-amber-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Input</h2>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                placeholder={isDecrypting ? "Skriv referanser (1 2 3 eller 1.1 1.2...)..." : "Skriv meldingen som skal krypteres..."}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
              />
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={handleEncrypt}
                  disabled={!inputText || !bookText}
                  className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <SearchIcon className="w-4 h-4 mr-2" />
                  Til Referanser
                </button>
                
                <button 
                  onClick={handleDecrypt}
                  disabled={!inputText || !bookText}
                  className="bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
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
                <UnlockIcon className="w-6 h-6 text-amber-600 mr-3" />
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
            
            <div className="space-y-4">
              <textarea 
                value={outputText}
                readOnly
                rows={6}
                placeholder="Resultatet vil vises her..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono"
              />
              
              <div className="text-sm font-bold text-black">
                {outputText && (
                  <div>
                    <strong>Format:</strong> {referenceType === 'word' ? 'Ord nummer' : 'Linje.ord'} |
                    <strong> Elementer:</strong> {outputText.split(/\s+/).length}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <RotateCcwIcon className="w-6 h-6 text-amber-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Kontroller</h2>
          </div>
          
          <button 
            onClick={resetForm}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center"
          >
            <RotateCcwIcon className="w-4 h-4 mr-2" />
            Tilbakestill Input/Output
          </button>
        </div>

        {/* Information */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <ShieldIcon className="w-6 h-6 text-amber-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Om Book Cipher</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Hvordan det fungerer:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li><strong>Referanse bok:</strong> Begge parter må ha samme bok</li>
                <li><strong>Ord nummer:</strong> Hver ord får et nummer (1, 2, 3...)</li>
                <li><strong>Linje.ord:</strong> Mer presist (linje 1 ord 2 = 1.2)</li>
                <li><strong>Ukjente ord:</strong> Markeres med [ord] hvis ikke funnet</li>
              </ul>
              
              <h3 className="text-lg font-semibold text-black mb-3 mt-6">Eksempel:</h3>
              <div className="font-mono text-sm bg-amber-50 p-4 rounded font-bold text-black">
                <div>Bok: "Norge er et land"</div>
                <div>"Norge" → 1, "er" → 2, "et" → 3, "land" → 4</div>
                <div>Melding: "et land" → "3 4"</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Historikk:</h3>
              <p className="text-black mb-4 font-medium">
                Brukt siden 1700-tallet av spioner og rebeller. Benedict Arnold 
                brukte en book cipher under den amerikanske revolusjonen. 
                Beale Ciphers er et berømt uløst book cipher mysterium.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Sikkerhet:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li>• Sikkerhet avhenger av bokens hemmelighold</li>
                <li>• Større ordforråd = bedre sikkerhet</li>
                <li>• Sårbar hvis boken blir kjent</li>
                <li>• Kan være vanskelig å finne alle ord</li>
                <li>• Referansemønster kan avsløre informasjon</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/polybius" 
            className="bg-teal-500 hover:bg-teal-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Polybius Square</div>
              <div className="text-sm opacity-80">Koordinat-basert kryptering</div>
            </div>
          </Link>
          <Link 
            href="/aes" 
            className="bg-indigo-500 hover:bg-indigo-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Neste: AES Encryption</div>
              <div className="text-sm opacity-80">Moderne symmetrisk kryptering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}