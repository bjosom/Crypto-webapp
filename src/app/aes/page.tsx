"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  ShieldIcon, KeyIcon, LockIcon, UnlockIcon, CopyIcon, RotateCcwIcon,
  ShuffleIcon, ZapIcon, AlertTriangleIcon
} from "lucide-react";

export default function AESPage() {
  const [inputText, setInputText] = useState("");
  const [password, setPassword] = useState("mittPassord123");
  const [outputText, setOutputText] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [keyLength, setKeyLength] = useState<128 | 192 | 256>(256);
  const [isProcessing, setIsProcessing] = useState(false);

  // Simple AES simulation (not real AES for security)
  const simpleHash = async (text: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const generateAESKey = async (password: string, keyLength: number): Promise<string> => {
    const hash = await simpleHash(password + keyLength.toString());
    return hash.substring(0, keyLength / 4); // Simulate different key lengths
  };

  const xorEncrypt = (text: string, key: string): string => {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      const textChar = text.charCodeAt(i);
      const keyChar = key.charCodeAt(i % key.length);
      result += String.fromCharCode(textChar ^ keyChar);
    }
    return result;
  };

  const toBase64 = (str: string): string => {
    return btoa(unescape(encodeURIComponent(str)));
  };

  const fromBase64 = (str: string): string => {
    try {
      return decodeURIComponent(escape(atob(str)));
    } catch {
      return '[Dekryptering feilet - ugyldig format]';
    }
  };

  const aesEncrypt = async (plaintext: string, password: string, keyLength: number): Promise<string> => {
    try {
      // This is a simulation of AES - NOT secure for real use!
      const key = await generateAESKey(password, keyLength);
      const encrypted = xorEncrypt(plaintext, key);
      const base64 = toBase64(encrypted);
      
      return `AES${keyLength}:${base64}`;
    } catch (error) {
      throw new Error('Kryptering feilet: ' + (error as Error).message);
    }
  };

  const aesDecrypt = async (ciphertext: string, password: string): Promise<string> => {
    try {
      // Parse the format AES256:base64data
      const parts = ciphertext.split(':');
      if (parts.length !== 2) {
        throw new Error('Ugyldig format');
      }
      
      const keyLengthMatch = parts[0].match(/AES(\d+)/);
      if (!keyLengthMatch) {
        throw new Error('Ukjent AES variant');
      }
      
      const detectedKeyLength = parseInt(keyLengthMatch[1]);
      const key = await generateAESKey(password, detectedKeyLength);
      const encryptedData = fromBase64(parts[1]);
      
      if (encryptedData.startsWith('[Dekryptering feilet')) {
        return encryptedData;
      }
      
      const decrypted = xorEncrypt(encryptedData, key);
      return decrypted;
    } catch (error) {
      return '[Dekryptering feilet: ' + (error as Error).message + ']';
    }
  };

  const handleEncrypt = async () => {
    if (!inputText || !password) {
      alert('Vennligst fyll inn både tekst og passord.');
      return;
    }

    setIsProcessing(true);
    try {
      const result = await aesEncrypt(inputText, password, keyLength);
      setOutputText(result);
      setIsDecrypting(false);
    } catch (error) {
      alert('Kryptering feilet: ' + (error as Error).message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDecrypt = async () => {
    if (!inputText || !password) {
      alert('Vennligst fyll inn både kryptert tekst og passord.');
      return;
    }

    setIsProcessing(true);
    try {
      const result = await aesDecrypt(inputText, password);
      setOutputText(result);
      setIsDecrypting(true);
    } catch (error) {
      alert('Dekryptering feilet: ' + (error as Error).message);
    } finally {
      setIsProcessing(false);
    }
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
    setPassword("mittPassord123");
    setIsDecrypting(false);
  };

  const swapInputOutput = () => {
    const temp = inputText;
    setInputText(outputText);
    setOutputText(temp);
  };

  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let result = '';
    for (let i = 0; i < 16; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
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
              <Link href="/book" className="text-black hover:text-blue-600 transition-colors font-medium">Book</Link>
              <span className="text-indigo-600 font-bold">AES</span>
              <Link href="/enigma" className="text-black hover:text-blue-600 transition-colors font-medium">Enigma</Link>
              <Link href="/rsa" className="text-black hover:text-blue-600 transition-colors font-medium">RSA</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <ZapIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">AES Encryption</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Advanced Encryption Standard - moderne symmetrisk kryptering. 
              Industristandard for sikker datakryptering siden 2001.
            </p>
          </div>
        </div>
      </div>

      {/* Security Warning */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
          <div className="flex items-start">
            <AlertTriangleIcon className="w-6 h-6 text-red-600 mr-3 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-red-800 mb-2">Sikkerhetsadvarsel</h3>
              <p className="text-red-700 font-medium">
                Denne implementeringen er kun for demonstrasjon og læring. 
                <strong> Bruk ALDRI denne til ekte sikkerhet!</strong> For virkelig sikker AES-kryptering, 
                bruk etablerte kryptografibibliotek som er korrekt implementert og testet.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        
        {/* Key Configuration */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <KeyIcon className="w-6 h-6 text-indigo-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Nøkkel Konfigurasjon</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-black mb-2">
                Passord (blir konvertert til AES-nøkkel):
              </label>
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Skriv et sterkt passord..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
                />
                <button 
                  onClick={generateRandomPassword}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  <ShuffleIcon className="w-4 h-4" />
                </button>
              </div>
              
              <div className="mt-3">
                <label className="block text-sm font-bold text-black mb-2">
                  AES Nøkkel størrelse:
                </label>
                <div className="flex space-x-4">
                  {[128, 192, 256].map((size) => (
                    <label key={size} className="flex items-center">
                      <input 
                        type="radio" 
                        name="keyLength" 
                        value={size}
                        checked={keyLength === size}
                        onChange={(e) => setKeyLength(parseInt(e.target.value) as any)}
                        className="mr-2"
                      />
                      <span className="text-sm font-bold text-black">AES-{size}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
              <div className="text-sm font-bold text-black space-y-2">
                <div><strong>Passordsikkerhet:</strong></div>
                <div>• Minst 12 tegn langt</div>
                <div>• Blanding av bokstaver, tall og symboler</div>
                <div>• Unngå vanlige ord og mønstre</div>
                <div>• Unikt for hver applikasjon</div>
                <div className="mt-3 p-2 bg-indigo-100 rounded">
                  <strong>Valgt:</strong> AES-{keyLength} ({keyLength} bit nøkkel)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Input/Output */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LockIcon className="w-6 h-6 text-indigo-600 mr-3" />
              <h2 className="text-2xl font-bold text-black">Input</h2>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                placeholder={isDecrypting ? "Lim inn kryptert tekst (AES256:...)..." : "Skriv meldingen som skal krypteres..."}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={handleEncrypt}
                  disabled={!inputText || !password || isProcessing}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  {isProcessing ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <LockIcon className="w-4 h-4 mr-2" />
                  )}
                  Krypter
                </button>
                
                <button 
                  onClick={handleDecrypt}
                  disabled={!inputText || !password || isProcessing}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  {isProcessing ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <UnlockIcon className="w-4 h-4 mr-2" />
                  )}
                  Dekrypter
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <UnlockIcon className="w-6 h-6 text-indigo-600 mr-3" />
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-xs"
              />
              
              <div className="text-sm font-bold text-black">
                {outputText && (
                  <div className="space-y-1">
                    <div><strong>Format:</strong> {outputText.startsWith('AES') ? 'AES kryptert data' : 'Dekryptert tekst'}</div>
                    <div><strong>Lengde:</strong> {outputText.length} tegn</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <RotateCcwIcon className="w-6 h-6 text-indigo-600 mr-3" />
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
            <ShieldIcon className="w-6 h-6 text-indigo-600 mr-3" />
            <h2 className="text-2xl font-bold text-black">Om AES Encryption</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Teknisk informasjon:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li><strong>Symmetrisk:</strong> Samme nøkkel for kryptering og dekryptering</li>
                <li><strong>Blokk størrelse:</strong> 128 bit (16 bytes)</li>
                <li><strong>Nøkkel størrelser:</strong> 128, 192, eller 256 bit</li>
                <li><strong>Runder:</strong> 10, 12, eller 14 (avhengig av nøkkel størrelse)</li>
              </ul>
              
              <h3 className="text-lg font-semibold text-black mb-3 mt-6">Nøkkel størrelser:</h3>
              <div className="text-sm bg-indigo-50 p-4 rounded font-bold text-black">
                <div><strong>AES-128:</strong> 10 runder, god sikkerhet</div>
                <div><strong>AES-192:</strong> 12 runder, høy sikkerhet</div>
                <div><strong>AES-256:</strong> 14 runder, militær sikkerhet</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Historikk og bruk:</h3>
              <p className="text-black mb-4 font-medium">
                Utviklet av Joan Daemen og Vincent Rijmen som "Rijndael". 
                Valgt som AES-standard av NIST i 2001 etter åpen konkurranse. 
                Brukes av amerikanske myndigheter for klassifisert informasjon.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Moderne bruk:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li>• HTTPS/TLS kommunikasjon</li>
                <li>• Wi-Fi WPA2/WPA3 sikkerhet</li>
                <li>• Disk og fil kryptering</li>
                <li>• VPN tunneler</li>
                <li>• Mobile app sikkerhet</li>
                <li>• Cloud storage kryptering</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/book" 
            className="bg-amber-500 hover:bg-amber-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Book Cipher</div>
              <div className="text-sm opacity-80">Bok-referanse kryptering</div>
            </div>
          </Link>
          <Link 
            href="/rsa" 
            className="bg-red-500 hover:bg-red-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Se også: RSA Encryption</div>
              <div className="text-sm opacity-80">Asymmetrisk kryptering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}