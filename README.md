# 🔐 Cryptography Learning Platform

A comprehensive interactive web application for learning and experimenting with cryptographic methods, spanning from ancient techniques to modern encryption algorithms.

## ✨ Features

### 📜 Classical Cryptography (8 methods)
- **Caesar Cipher** - Ancient shift cipher used by Julius Caesar (58-50 BC)
- **Vigenère Cipher** - Polyalphabetic cipher, "unbreakable" for 300 years
- **Playfair Cipher** - 5×5 grid-based encryption of letter pairs (1854)
- **Rail Fence Cipher** - Zigzag transposition cipher with configurable rails
- **Atbash Cipher** - Hebrew alphabet mirror cipher (500 BC)
- **Polybius Square** - Coordinate-based encryption from ancient Greece
- **Book Cipher** - Reference-based encryption using book text and coordinates
- **Enigma Machine** - WWII electro-mechanical encryption simulation with rotors

### 🔐 Modern Cryptography (2 methods)
- **AES Encryption** - Advanced Encryption Standard (2001) - Industry standard
- **RSA Asymmetric** - Public/private key system (1977) - Internet foundation

## 🚀 Technologies

- **Next.js 16** with App Router and React Server Components
- **React 19** with modern hooks and TypeScript
- **Tailwind CSS 4** for responsive styling
- **Lucide React** for beautiful icons
- Full TypeScript support for type safety
- Responsive design optimized for all devices

## 🎯 Educational Features

Each cryptographic method includes:
- **Interactive Interface** - Real-time encryption/decryption
- **Historical Context** - Background and historical usage
- **Technical Details** - Algorithm explanations and implementation
- **Visual Feedback** - Statistics, frequency analysis, and patterns
- **Norwegian Support** - Full support for æ, ø, å characters
- **Mobile Responsive** - Works perfectly on phones and tablets

## 🛠️ Getting Started

### Prerequisites
- Node.js 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/crypto-webapp.git

# Navigate to the project directory
cd crypto-webapp

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore all cryptographic methods.

## 📦 Build & Deployment

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
```

### Static Export (for hosting)
```bash
npm run build        # Builds and exports to 'out/' directory
```

### Docker Deployment
```bash
# Build and run with Docker
docker build -t crypto-webapp .
docker run -p 3000:3000 crypto-webapp

# Or use Docker Compose
docker-compose up
```

## 🌐 Deployment Options

- **Vercel** (recommended): `vercel` - Automatic, free, with HTTPS
- **GitHub Pages**: Auto-deploy via GitHub Actions workflow included
- **Static Hosting**: Upload `out/` directory to any web server
- **Docker**: Container-ready for VPS deployment

## 🎨 User Interface

- **10 unique color themes** - Each cipher has its own visual identity
- **Intuitive controls** - Easy-to-use encryption/decryption interfaces
- **Educational content** - Rich historical and technical information
- **Statistics and analysis** - Frequency analysis and cipher strength indicators
- **Copy/paste functionality** - Easy text manipulation and sharing
- **Responsive navigation** - Seamless movement between different ciphers

## ⚠️ Security Notice

**Educational Purpose Only**: These implementations are designed for learning and demonstration. For real-world security applications, always use established, peer-reviewed cryptographic libraries and follow current security best practices.

## 🤝 Contributing

Contributions are welcome! Areas for contribution:
- Additional cryptographic methods
- Improved UI/UX design
- Enhanced educational content
- Performance optimizations
- Security improvements (for educational accuracy)

## 📄 License

MIT License - See LICENSE file for details

## 🎓 Perfect for:

- **Students** learning cryptography and computer science
- **Educators** teaching security and historical computing
- **Developers** interested in cryptographic implementations
- **History enthusiasts** exploring the evolution of secret communication
- **Security professionals** demonstrating classical vs. modern methods

---

Explore the fascinating world of cryptography from Julius Caesar's simple shifts to modern AES encryption that protects today's internet! 🚀
