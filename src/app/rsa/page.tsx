"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  ShieldIcon, 
  KeyIcon, 
  UnlockIcon, 
  LockIcon, 
  CopyIcon, 
  DownloadIcon, 
  UploadIcon,
  RotateCcwIcon,
  ShuffleIcon
} from "lucide-react";

interface RSAKey {
  n: number;
  e?: number;
  d?: number;
}

export default function RSAPage() {
  const [keySize, setKeySize] = useState(256);
  const [publicKey, setPublicKey] = useState<RSAKey | null>(null);
  const [privateKey, setPrivateKey] = useState<RSAKey | null>(null);
  const [generationTime, setGenerationTime] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [encryptText, setEncryptText] = useState("");
  const [decryptText, setDecryptText] = useState("");
  const [resultText, setResultText] = useState("");
  const [operationInfo, setOperationInfo] = useState("");
  
  const [encryptKeyType, setEncryptKeyType] = useState<'generated' | 'custom'>('generated');
  const [decryptKeyType, setDecryptKeyType] = useState<'generated' | 'custom'>('generated');
  const [customEncryptN, setCustomEncryptN] = useState("");
  const [customEncryptE, setCustomEncryptE] = useState("");
  const [customDecryptN, setCustomDecryptN] = useState("");
  const [customDecryptD, setCustomDecryptD] = useState("");

  // Simple prime generation (not cryptographically secure)
  const isPrime = (n: number): boolean => {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    
    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  };

  const generatePrime = (bits: number): number => {
    const min = Math.pow(2, bits - 1);
    const max = Math.pow(2, bits) - 1;
    
    let candidate: number;
    do {
      candidate = Math.floor(Math.random() * (max - min + 1)) + min;
      if (candidate % 2 === 0) candidate++;
    } while (!isPrime(candidate));
    
    return candidate;
  };

  const gcd = (a: number, b: number): number => {
    while (b !== 0) {
      [a, b] = [b, a % b];
    }
    return a;
  };

  const modInverse = (a: number, m: number): number | null => {
    if (gcd(a, m) !== 1) return null;
    
    let [old_r, r] = [a, m];
    let [old_s, s] = [1, 0];
    
    while (r !== 0) {
      const quotient = Math.floor(old_r / r);
      [old_r, r] = [r, old_r - quotient * r];
      [old_s, s] = [s, old_s - quotient * s];
    }
    
    return old_s < 0 ? old_s + m : old_s;
  };

  const modPow = (base: number, exp: number, mod: number): number => {
    if (mod === 1) return 0;
    let result = 1;
    base = base % mod;
    while (exp > 0) {
      if (exp % 2 === 1) {
        result = (result * base) % mod;
      }
      exp = Math.floor(exp / 2);
      base = (base * base) % mod;
    }
    return result;
  };

  const generateKeys = async () => {
    setIsGenerating(true);
    const startTime = performance.now();
    
    try {
      const pBits = Math.floor(keySize / 2);
      const qBits = keySize - pBits;
      
      const p = generatePrime(pBits);
      const q = generatePrime(qBits);
      const n = p * q;
      const phi = (p - 1) * (q - 1);
      
      let e = 65537;
      if (e >= phi || gcd(e, phi) !== 1) {
        e = 3;
        while (e < phi && gcd(e, phi) !== 1) {
          e += 2;
        }
      }
      
      const d = modInverse(e, phi);
      
      if (d === null) {
        throw new Error('Kunne ikke generere gyldig privat nøkkel');
      }
      
      setPublicKey({ n, e });
      setPrivateKey({ n, d });
      
      const endTime = performance.now();
      setGenerationTime(`${(endTime - startTime).toFixed(2)}ms`);
      
    } catch (error) {
      alert('Feil ved generering av nøkler: ' + (error as Error).message);
    } finally {
      setIsGenerating(false);
    }
  };

  const stringToNumbers = (str: string): number[] => {
    return Array.from(str).map(char => char.charCodeAt(0));
  };

  const numbersToString = (numbers: number[]): string => {
    return numbers.map(num => String.fromCharCode(num)).join('');
  };

  const handleEncrypt = () => {
    try {
      if (!encryptText.trim()) {
        alert('Vennligst skriv inn en melding å kryptere.');
        return;
      }

      let n: number, e: number;
      
      if (encryptKeyType === 'custom') {
        n = parseInt(customEncryptN);
        e = parseInt(customEncryptE);
        
        if (!n || !e) {
          alert('Vennligst fyll inn alle nøkkelverdier.');
          return;
        }
      } else {
        if (!publicKey) {
          alert('Vennligst generer nøkler først.');
          return;
        }
        n = publicKey.n;
        e = publicKey.e!;
      }

      const numbers = stringToNumbers(encryptText);
      const encrypted = numbers.map(num => {
        if (num >= n) {
          throw new Error(`Tegn '${String.fromCharCode(num)}' (${num}) er for stort for nøkkelstørrelsen (${n})`);
        }
        return modPow(num, e, n);
      });

      const encryptedString = encrypted.join(',');
      setResultText(encryptedString);
      setOperationInfo(
        `Kryptering utført:\nMelding: "${encryptText}"\nNøkkel: n=${n}, e=${e}\nOperasjon: c = m^e mod n for hver karakter`
      );

    } catch (error) {
      alert('Feil ved kryptering: ' + (error as Error).message);
    }
  };

  const handleDecrypt = () => {
    try {
      if (!decryptText.trim()) {
        alert('Vennligst lim inn kryptert tekst.');
        return;
      }

      let n: number, d: number;
      
      if (decryptKeyType === 'custom') {
        n = parseInt(customDecryptN);
        d = parseInt(customDecryptD);
        
        if (!n || !d) {
          alert('Vennligst fyll inn alle nøkkelverdier.');
          return;
        }
      } else {
        if (!privateKey) {
          alert('Vennligst generer nøkler først.');
          return;
        }
        n = privateKey.n;
        d = privateKey.d!;
      }

      const encrypted = decryptText.split(',').map(num => parseInt(num.trim()));
      const decrypted = encrypted.map(num => modPow(num, d, n));
      const message = numbersToString(decrypted);

      setResultText(message);
      setOperationInfo(
        `Dekryptering utført:\nDekryptert melding: "${message}"\nNøkkel: n=${n}, d=${d}\nOperasjon: m = c^d mod n for hver krypterte verdi`
      );

    } catch (error) {
      alert('Feil ved dekryptering: ' + (error as Error).message);
    }
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const copyPublicKey = () => {
    if (publicKey) {
      const keyData = `-----BEGIN RSA PUBLIC KEY-----\nn=${publicKey.n}\ne=${publicKey.e}\n-----END RSA PUBLIC KEY-----`;
      copyText(keyData);
    }
  };

  const copyPrivateKey = () => {
    if (privateKey) {
      const keyData = `-----BEGIN RSA PRIVATE KEY-----\nn=${privateKey.n}\nd=${privateKey.d}\n-----END RSA PRIVATE KEY-----`;
      copyText(keyData);
    }
  };

  const exportKeys = () => {
    if (!publicKey || !privateKey) {
      alert('Ingen nøkler å eksportere. Generer nøkler først.');
      return;
    }

    const keyData = {
      publicKey,
      privateKey,
      generated: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(keyData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rsa-keys.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importKeys = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const keyData = JSON.parse(e.target?.result as string);
            
            if (keyData.publicKey && keyData.privateKey) {
              setPublicKey(keyData.publicKey);
              setPrivateKey(keyData.privateKey);
              setGenerationTime(keyData.generated || 'Ukjent');
              alert('Nøkler importert vellykket!');
            } else {
              alert('Ugyldig nøkkelfil format.');
            }
          } catch (error) {
            alert('Feil ved lesing av nøkkelfil: ' + (error as Error).message);
          }
        };
        reader.readAsText(file);
      }
    };
    
    input.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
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
              <Link href="/caesar" className="text-gray-700 hover:text-blue-600 transition-colors">
                Caesar
              </Link>
              <Link href="/enigma" className="text-gray-700 hover:text-blue-600 transition-colors">
                Enigma
              </Link>
              <span className="text-red-600 font-semibold">RSA</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <KeyIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">RSA Asymmetrisk Kryptering</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Moderne asymmetrisk kryptering med offentlige og private nøkler. 
              Grunnlaget for sikker kommunikasjon på internett i dag.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Key Generation */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <KeyIcon className="w-6 h-6 text-red-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Nøkkel Generering</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label htmlFor="key-size" className="block text-sm font-medium text-gray-700 mb-2">
                Nøkkel størrelse (bits):
              </label>
              <select 
                id="key-size" 
                value={keySize}
                onChange={(e) => setKeySize(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent mb-4"
              >
                <option value={64}>64 bits (Demo - ikke sikker)</option>
                <option value={128}>128 bits (Demo - ikke sikker)</option>
                <option value={256}>256 bits (Demo)</option>
                <option value={512}>512 bits (Lav sikkerhet)</option>
                <option value={1024}>1024 bits (Gammel standard)</option>
                <option value={2048}>2048 bits (Anbefalt minimum)</option>
                <option value={4096}>4096 bits (Høy sikkerhet)</option>
              </select>
              
              <div className="space-y-3">
                <button 
                  onClick={generateKeys}
                  disabled={isGenerating}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <KeyIcon className="w-4 h-4 mr-2" />
                  {isGenerating ? 'Genererer...' : 'Generer Nøkkelpar'}
                </button>
                
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={exportKeys}
                    disabled={!publicKey}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
                  >
                    <DownloadIcon className="w-4 h-4 mr-1 inline" />
                    Eksporter
                  </button>
                  <button 
                    onClick={importKeys}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
                  >
                    <UploadIcon className="w-4 h-4 mr-1 inline" />
                    Importer
                  </button>
                </div>
              </div>
            </div>

            <div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Nøkkel Status:</h4>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={publicKey ? "text-green-600" : "text-gray-500"}>
                        {publicKey ? 'Nøkler generert' : 'Ingen nøkler generert'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Størrelse:</span>
                      <span className="font-mono">{publicKey ? `${keySize} bits` : '-'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Generering tid:</span>
                      <span className="font-mono">{generationTime || '-'}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <ShieldIcon className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                    <div className="text-sm">
                      <strong className="text-yellow-800">Sikkerhet:</strong>
                      <p className="text-yellow-700 mt-1">
                        For ekte sikkerhet, bruk minimum 2048-bit nøkler. 
                        Mindre størrelser er kun for demonstrasjon.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Display */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Public Key */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <UnlockIcon className="w-6 h-6 text-green-500 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Offentlig Nøkkel</h2>
              </div>
              <button 
                onClick={copyPublicKey}
                disabled={!publicKey}
                className="text-sm bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
              >
                <CopyIcon className="w-4 h-4 mr-1 inline" /> Kopier
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Modulus (n):
                </label>
                <textarea 
                  readOnly 
                  rows={3}
                  value={publicKey?.n.toString() || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-xs"
                  placeholder="Modulus vil vises her..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Eksponent (e):
                </label>
                <input 
                  type="text" 
                  readOnly 
                  value={publicKey?.e?.toString() || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 font-mono"
                  placeholder="Eksponent vil vises her..."
                />
              </div>
              
              <div className="text-sm text-gray-600 bg-green-50 rounded p-3">
                <strong>Info:</strong> Den offentlige nøkkelen kan deles trygt og brukes til å kryptere meldinger til deg.
              </div>
            </div>
          </div>

          {/* Private Key */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <LockIcon className="w-6 h-6 text-red-500 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Privat Nøkkel</h2>
              </div>
              <button 
                onClick={copyPrivateKey}
                disabled={!privateKey}
                className="text-sm bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
              >
                <CopyIcon className="w-4 h-4 mr-1 inline" /> Kopier
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Modulus (n):
                </label>
                <textarea 
                  readOnly 
                  rows={3}
                  value={privateKey?.n.toString() || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-xs"
                  placeholder="Modulus vil vises her..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Eksponent (d):
                </label>
                <textarea 
                  readOnly 
                  rows={2}
                  value={privateKey?.d?.toString() || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-xs"
                  placeholder="Eksponent vil vises her..."
                />
              </div>
              
              <div className="text-sm text-red-600 bg-red-50 rounded p-3">
                <strong>Advarsel:</strong> Hold den private nøkkelen hemmelig! Den brukes til å dekryptere meldinger.
              </div>
            </div>
          </div>
        </div>

        {/* Encryption/Decryption */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Encryption */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LockIcon className="w-6 h-6 text-red-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Kryptering</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="encrypt-text" className="block text-sm font-medium text-gray-700 mb-2">
                  Melding å kryptere:
                </label>
                <textarea 
                  id="encrypt-text" 
                  rows={3}
                  value={encryptText}
                  onChange={(e) => setEncryptText(e.target.value)}
                  placeholder="Skriv meldingen som skal krypteres..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bruk nøkkel:
                </label>
                <div className="flex space-x-2">
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="encrypt-key" 
                      value="generated" 
                      checked={encryptKeyType === 'generated'}
                      onChange={(e) => setEncryptKeyType(e.target.value as 'generated' | 'custom')}
                      className="mr-2"
                    />
                    <span className="text-sm">Generert nøkkel</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="encrypt-key" 
                      value="custom"
                      checked={encryptKeyType === 'custom'}
                      onChange={(e) => setEncryptKeyType(e.target.value as 'generated' | 'custom')}
                      className="mr-2"
                    />
                    <span className="text-sm">Egendefinert</span>
                  </label>
                </div>
              </div>
              
              {encryptKeyType === 'custom' && (
                <div className="space-y-2">
                  <input 
                    type="text" 
                    value={customEncryptN}
                    onChange={(e) => setCustomEncryptN(e.target.value)}
                    placeholder="Modulus (n)" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                  />
                  <input 
                    type="text" 
                    value={customEncryptE}
                    onChange={(e) => setCustomEncryptE(e.target.value)}
                    placeholder="Eksponent (e)" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                  />
                </div>
              )}
              
              <button 
                onClick={handleEncrypt}
                disabled={encryptKeyType === 'generated' && !publicKey}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                <LockIcon className="w-4 h-4 mr-2" />
                Krypter Melding
              </button>
            </div>
          </div>

          {/* Decryption */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <UnlockIcon className="w-6 h-6 text-green-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Dekryptering</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="decrypt-text" className="block text-sm font-medium text-gray-700 mb-2">
                  Kryptert melding:
                </label>
                <textarea 
                  id="decrypt-text" 
                  rows={3}
                  value={decryptText}
                  onChange={(e) => setDecryptText(e.target.value)}
                  placeholder="Lim inn kryptert melding her..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none font-mono text-xs"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bruk nøkkel:
                </label>
                <div className="flex space-x-2">
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="decrypt-key" 
                      value="generated"
                      checked={decryptKeyType === 'generated'}
                      onChange={(e) => setDecryptKeyType(e.target.value as 'generated' | 'custom')}
                      className="mr-2"
                    />
                    <span className="text-sm">Generert nøkkel</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      name="decrypt-key" 
                      value="custom"
                      checked={decryptKeyType === 'custom'}
                      onChange={(e) => setDecryptKeyType(e.target.value as 'generated' | 'custom')}
                      className="mr-2"
                    />
                    <span className="text-sm">Egendefinert</span>
                  </label>
                </div>
              </div>
              
              {decryptKeyType === 'custom' && (
                <div className="space-y-2">
                  <input 
                    type="text" 
                    value={customDecryptN}
                    onChange={(e) => setCustomDecryptN(e.target.value)}
                    placeholder="Modulus (n)" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                  />
                  <input 
                    type="text" 
                    value={customDecryptD}
                    onChange={(e) => setCustomDecryptD(e.target.value)}
                    placeholder="Privat eksponent (d)" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                  />
                </div>
              )}
              
              <button 
                onClick={handleDecrypt}
                disabled={decryptKeyType === 'generated' && !privateKey}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                <UnlockIcon className="w-4 h-4 mr-2" />
                Dekrypter Melding
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <ShieldIcon className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Resultater</h2>
            </div>
            <button 
              onClick={() => copyText(resultText)}
              disabled={!resultText}
              className="text-sm bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
            >
              <CopyIcon className="w-4 h-4 mr-1 inline" /> Kopier
            </button>
          </div>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="result-text" className="block text-sm font-medium text-gray-700 mb-2">
                Resultat:
              </label>
              <textarea 
                id="result-text" 
                rows={4} 
                readOnly
                value={resultText}
                placeholder="Resultatet vil vises her..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-sm"
              />
            </div>
            
            {operationInfo && (
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-start">
                  <ShieldIcon className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                  <div className="text-sm">
                    <div className="text-blue-800 whitespace-pre-line">{operationInfo}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Information Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <ShieldIcon className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Om RSA Asymmetrisk Kryptering</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Hvordan RSA fungerer:</h3>
              <div className="space-y-3 text-gray-600">
                <p><strong>1. Nøkkelgenerering:</strong> To store primtall (p, q) velges og multipliseres for å få n = p × q</p>
                <p><strong>2. Offentlig nøkkel:</strong> (n, e) hvor e ofte er 65537</p>
                <p><strong>3. Privat nøkkel:</strong> (n, d) hvor d er den inverse av e modulo φ(n)</p>
                <p><strong>4. Kryptering:</strong> c = m^e mod n</p>
                <p><strong>5. Dekryptering:</strong> m = c^d mod n</p>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3 mt-6">Fordeler:</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Ingen delt hemmelig nøkkel nødvendig</li>
                <li>• Offentlig nøkkel kan deles trygt</li>
                <li>• Muliggjør digital signering</li>
                <li>• Grunnlag for moderne PKI</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Sikkerhet og begrensninger:</h3>
              <div className="space-y-3 text-gray-600">
                <p><strong>Sikkerhet:</strong> Basert på vanskeligheten av å faktorisere store tall</p>
                <p><strong>Nøkkelstørrelser:</strong></p>
                <ul className="ml-4 space-y-1">
                  <li>• 1024-bit: Utdatert (brutt 2010)</li>
                  <li>• 2048-bit: Minimum anbefalt</li>
                  <li>• 3072-bit: God sikkerhet til 2030</li>
                  <li>• 4096-bit: Fremtidssikret</li>
                </ul>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3 mt-6">Anvendelser:</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• HTTPS/TLS sertifikater</li>
                <li>• E-post kryptering (PGP/GPG)</li>
                <li>• Digital signering</li>
                <li>• Autentisering</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link 
            href="/enigma" 
            className="bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Enigma Maskin</div>
              <div className="text-sm opacity-80">Historisk rotorbasert kryptering</div>
            </div>
          </Link>
          <Link 
            href="/caesar" 
            className="bg-green-500 hover:bg-green-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <KeyIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Eller prøv: Caesar Kryptering</div>
              <div className="text-sm opacity-80">Enkel forskyvningskryptering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}