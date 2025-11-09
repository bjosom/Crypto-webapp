"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShieldIcon, SettingsIcon, KeyboardIcon, LightbulbIcon, RotateCcwIcon, ShuffleIcon, CopyIcon } from "lucide-react";

interface Rotor {
  type: 'I' | 'II' | 'III';
  position: number;
}

export default function EnigmaPage() {
  const [rotors, setRotors] = useState<Rotor[]>([
    { type: 'I', position: 0 },
    { type: 'II', position: 0 },
    { type: 'III', position: 0 }
  ]);
  
  const [plugboard, setPlugboard] = useState<Record<string, string>>({});
  const [plugboardInput, setPlugboardInput] = useState("");
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [lastLit, setLastLit] = useState("");

  const rotorTypes = {
    'I': { wiring: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ', notch: 'Q' },
    'II': { wiring: 'AJDKSIRUXBLHWTMCQGZNPYFVOE', notch: 'E' },
    'III': { wiring: 'BDFHJLCPRTXVZNYEIWGAKMUSQO', notch: 'V' }
  };

  const reflector = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  // Update plugboard when input changes
  useEffect(() => {
    const newPlugboard: Record<string, string> = {};
    const pairs = plugboardInput.toUpperCase().split(' ').filter(pair => pair.length === 2);
    
    pairs.forEach(pair => {
      if (pair.length === 2) {
        const [a, b] = pair.split('');
        newPlugboard[a] = b;
        newPlugboard[b] = a;
      }
    });
    
    setPlugboard(newPlugboard);
  }, [plugboardInput]);

  const advanceRotors = () => {
    setRotors(prev => {
      const newRotors = [...prev];
      
      // Double stepping mechanism
      let advance = [true, false, false];
      
      // Check for notch positions
      for (let i = 0; i < 2; i++) {
        const notch = rotorTypes[newRotors[i].type].notch;
        const notchPos = notch.charCodeAt(0) - 65;
        if (newRotors[i].position === notchPos) {
          advance[i + 1] = true;
        }
      }

      // Advance rotors
      for (let i = 0; i < 3; i++) {
        if (advance[i]) {
          newRotors[i].position = (newRotors[i].position + 1) % 26;
        }
      }
      
      return newRotors;
    });
  };

  const encodeCharacter = (char: string, shouldAdvance: boolean = true): string => {
    if (!/[A-Z]/.test(char)) return char;
    
    if (shouldAdvance) {
      advanceRotors();
    }
    
    let signal = char.charCodeAt(0) - 65;
    
    // Plugboard
    const plugged = plugboard[char] || char;
    signal = plugged.charCodeAt(0) - 65;
    
    // Forward through rotors
    for (let i = 0; i < 3; i++) {
      const rotor = rotors[i];
      const wiring = rotorTypes[rotor.type].wiring;
      signal = (signal + rotor.position) % 26;
      signal = wiring.charCodeAt(signal) - 65;
      signal = (signal - rotor.position + 26) % 26;
    }
    
    // Reflector
    signal = reflector.charCodeAt(signal) - 65;
    
    // Backward through rotors
    for (let i = 2; i >= 0; i--) {
      const rotor = rotors[i];
      const wiring = rotorTypes[rotor.type].wiring;
      signal = (signal + rotor.position) % 26;
      signal = wiring.indexOf(String.fromCharCode(signal + 65));
      signal = (signal - rotor.position + 26) % 26;
    }
    
    // Plugboard again
    const result = String.fromCharCode(signal + 65);
    return plugboard[result] || result;
  };

  const pressKey = (letter: string) => {
    const encoded = encodeCharacter(letter);
    setLastLit(encoded);
    setInputText(prev => prev + letter);
    setOutputText(prev => prev + encoded);
    
    // Clear lit lamp after 1 second
    setTimeout(() => setLastLit(""), 1000);
  };

  const encryptText = () => {
    const input = inputText.toUpperCase();
    let output = '';
    
    // Save current rotor positions
    const savedRotors = rotors.map(r => ({ ...r }));
    
    // Process each character
    for (const char of input) {
      if (/[A-Z]/.test(char)) {
        output += encodeCharacter(char, true);
      } else {
        output += char;
      }
    }
    
    setOutputText(output);
  };

  const swapInputOutput = () => {
    const temp = inputText;
    setInputText(outputText);
    setOutputText(temp);
  };

  const resetMachine = () => {
    setRotors([
      { type: 'I', position: 0 },
      { type: 'II', position: 0 },
      { type: 'III', position: 0 }
    ]);
    setPlugboardInput('');
    setInputText('');
    setOutputText('');
    setLastLit('');
  };

  const randomSetup = () => {
    const types: ('I' | 'II' | 'III')[] = ['I', 'II', 'III'];
    const newRotors = rotors.map(() => ({
      type: types[Math.floor(Math.random() * types.length)],
      position: Math.floor(Math.random() * 26)
    }));
    setRotors(newRotors);
    
    // Random plugboard pairs
    const pairCount = Math.floor(Math.random() * 4) + 3;
    const usedLetters = new Set<string>();
    const pairs: string[] = [];
    
    for (let i = 0; i < pairCount; i++) {
      let a: string, b: string;
      do {
        a = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        b = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      } while (usedLetters.has(a) || usedLetters.has(b) || a === b);
      
      usedLetters.add(a);
      usedLetters.add(b);
      pairs.push(a + b);
    }
    
    setPlugboardInput(pairs.join(' '));
  };

  const copyOutput = async () => {
    if (outputText) {
      try {
        await navigator.clipboard.writeText(outputText);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    }
  };

  const updateRotor = (index: number, field: 'type' | 'position', value: string | number) => {
    setRotors(prev => {
      const newRotors = [...prev];
      if (field === 'type') {
        newRotors[index].type = value as 'I' | 'II' | 'III';
      } else {
        newRotors[index].position = value as number;
      }
      return newRotors;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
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
              <span className="text-purple-600 font-semibold">Enigma</span>
              <Link href="/rsa" className="text-gray-700 hover:text-blue-600 transition-colors">
                RSA
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full">
                <SettingsIcon className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Enigma Maskin Simulator</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Simulering av den berømte Enigma-maskinen fra andre verdenskrig. 
              Elektro-mekanisk rotorkryptering med plugboard og reflektorer.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Rotor Configuration */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <SettingsIcon className="w-6 h-6 text-purple-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Rotor Konfigurasjon</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {rotors.map((rotor, index) => (
              <div key={index} className="rotor-config">
                <label className="block text-sm font-bold text-black mb-2">
                  Rotor {index + 1}
                </label>
                <select 
                  value={rotor.type}
                  onChange={(e) => updateRotor(index, 'type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-2"
                >
                  <option value="I">I (EKMFLGDQVZNTOWYHXUSPAIBRCJ)</option>
                  <option value="II">II (AJDKSIRUXBLHWTMCQGZNPYFVOE)</option>
                  <option value="III">III (BDFHJLCPRTXVZNYEIWGAKMUSQO)</option>
                </select>
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-bold text-black">Posisjon:</label>
                  <input 
                    type="number" 
                    min="0" 
                    max="25" 
                    value={rotor.position}
                    onChange={(e) => updateRotor(index, 'position', parseInt(e.target.value))}
                    className="w-20 px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <span className="bg-purple-600 text-white px-2 py-1 rounded font-mono">
                    {String.fromCharCode(65 + rotor.position)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Plugboard */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <KeyboardIcon className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Plugboard</h2>
            </div>
            <button 
              onClick={() => setPlugboardInput('')}
              className="text-sm bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <RotateCcwIcon className="w-4 h-4 mr-1 inline" /> Tøm
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="plugboard" className="block text-sm font-bold text-black mb-2">
                Plugboard kobling (valgfritt):
              </label>
              <input 
                type="text" 
                id="plugboard"
                value={plugboardInput}
                onChange={(e) => setPlugboardInput(e.target.value)}
                placeholder="Skriv bokstavpar som: AB CD EF (mellomrom mellom par)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <p className="text-sm font-bold text-black mt-1">
                Eksempel: "AB CD EF" kobler A↔B, C↔D, E↔F
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {Object.entries(plugboard).filter(([key, value]) => key < value).map(([a, b]) => (
                <span key={`${a}${b}`} className="bg-purple-600 text-white px-2 py-1 rounded text-sm font-mono">
                  {a}↔{b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Keyboard and Lampboard */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Keyboard */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <KeyboardIcon className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Tastatur</h2>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-9 gap-2">
              {alphabet.split('').map(letter => (
                <button
                  key={letter}
                  onClick={() => pressKey(letter)}
                  className="bg-gray-700 hover:bg-gray-600 text-white p-3 rounded-lg font-bold transition-colors cursor-pointer"
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          {/* Lampboard */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <LightbulbIcon className="w-6 h-6 text-yellow-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Lampboard</h2>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-9 gap-2">
              {alphabet.split('').map(letter => (
                <div
                  key={letter}
                  className={`p-3 rounded-lg font-bold text-center border-2 transition-all ${
                    lastLit === letter
                      ? 'bg-yellow-400 text-yellow-900 border-yellow-500 shadow-lg'
                      : 'bg-gray-200 text-gray-700 border-gray-300'
                  }`}
                >
                  {letter}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Text Input/Output */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <KeyboardIcon className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Input Tekst</h2>
            </div>
            <div className="space-y-4">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={4}
                placeholder="Skriv meldingen din her..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={encryptText}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <SettingsIcon className="w-4 h-4 mr-2" />
                  Krypter/Dekrypter
                </button>
                <button 
                  onClick={swapInputOutput}
                  disabled={!outputText}
                  className="bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <ShuffleIcon className="w-4 h-4 mr-2" />
                  Bytt ↔
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <LightbulbIcon className="w-6 h-6 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Output Tekst</h2>
              </div>
              <button 
                onClick={copyOutput}
                disabled={!outputText}
                className="text-sm bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
              >
                <CopyIcon className="w-4 h-4 mr-1 inline" /> Kopier
              </button>
            </div>
            <div className="space-y-4">
              <textarea 
                value={outputText}
                readOnly
                rows={4}
                placeholder="Resultatet vil vises her..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono"
              />
              <div className="text-sm font-bold text-black">
                <strong>Tips:</strong> Enigma er selv-reciprokal - samme innstillinger krypterer og dekrypterer. 
                For å dekryptere: Lim kryptert tekst i input-feltet med samme rotorinnstillinger som ble brukt til kryptering.
                Eller bruk "Bytt ↔" knappen for å flytte output til input.
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="flex items-center mb-6">
            <SettingsIcon className="w-6 h-6 text-purple-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Maskin Kontroller</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <button 
              onClick={resetMachine}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
            >
              <RotateCcwIcon className="w-4 h-4 mr-2" />
              Tilbakestill Maskin
            </button>
            <button 
              onClick={randomSetup}
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
            >
              <ShuffleIcon className="w-4 h-4 mr-2" />
              Tilfeldig Oppsett
            </button>
          </div>
        </div>

        {/* Information Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <ShieldIcon className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Om Enigma Maskinen</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Historikk:</h3>
              <p className="text-black mb-4 font-medium">
                Enigma-maskinen var en elektro-mekanisk rotorkrypteringsmaskin brukt av Tyskland 
                under andre verdenskrig. Den ble utviklet på 1920-tallet og ble ansett som uknekelig.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Hvordan den fungerer:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li><strong>Rotorer:</strong> Tre hjul som roterer og skramler bokstaver forskjellig basert på posisjon</li>
                <li><strong>Plugboard:</strong> Ekstra bokstavbytte for økt sikkerhet</li>
                <li><strong>Reflektor:</strong> Sender signalet tilbake gjennom rotorene i revers</li>
                <li><strong>Selv-reciprokal:</strong> Same innstillinger krypterer og dekrypterer</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Sikkerhet:</h3>
              <p className="text-black mb-4 font-medium">
                Enigma hadde teoretisk 158,962,555,217,826,360,000 mulige innstillinger, 
                men ble til slutt brutt av allierte kryptografier på Bletchley Park.
              </p>
              
              <h3 className="text-lg font-semibold text-black mb-3">Svakheter:</h3>
              <ul className="text-black space-y-2 font-medium">
                <li>En bokstav kunne aldri krypteres til seg selv</li>
                <li>Rotorrotasjonen var forutsigbar</li>
                <li>Operatørfeil og gjenbruk av innstillinger</li>
                <li>Stereotypiske meldingsformater</li>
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
            <SettingsIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Tilbake: Caesar Kryptering</div>
              <div className="text-sm opacity-80">Enklere forskyvningskryptering</div>
            </div>
          </Link>
          <Link 
            href="/rsa" 
            className="bg-red-500 hover:bg-red-600 text-white p-6 rounded-xl font-semibold transition-colors flex items-center"
          >
            <SettingsIcon className="w-8 h-8 mr-4" />
            <div>
              <div className="text-lg">Neste: RSA Kryptering</div>
              <div className="text-sm opacity-80">Moderne asymmetrisk kryptering</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}