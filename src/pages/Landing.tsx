import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Cpu, Book, Play, Code, BarChart, Brain, 
  ArrowRight, GitFork, Share2, Zap, 
  ArrowDown, CheckCircle2, Sparkles,
  Clock, Trophy, PenTool, MoveUpRight,
  Rocket, Stars, Medal, Star, Laptop, FlaskConical, Atom,
  Eye, Users, MessageSquare, Github, PartyPopper, Menu, X,
  Navigation, Search, Lightbulb, Target, Layers
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';

// Computer Science Icons from react-icons
import { 
  SiPython, SiJavascript, SiCplusplus, SiReact, 
  SiNodedotjs, SiDocker, SiKubernetes, SiGit, SiGithub,
  SiMongodb, SiPostgresql, SiRedis,
  SiAmazon, SiGooglecloud, SiLinux,
  SiTensorflow, SiGraphql,
  SiTypescript, SiHtml5, SiCss3, SiTailwindcss,
  SiVite
} from 'react-icons/si';
import { 
  FaServer, FaDatabase, FaCloud, 
  FaBrain, FaRobot
} from 'react-icons/fa';

// ChatGPT-5 inspired floating particles background with CS icons
const ChatGPTBackground = () => {
  const icons = [
    { Icon: SiPython, color: '#3776ab', name: 'Python' },
    { Icon: SiJavascript, color: '#f7df1e', name: 'JavaScript' },
    { Icon: SiCplusplus, color: '#00599c', name: 'C++' },
    { Icon: SiReact, color: '#61dafb', name: 'React' },
    { Icon: SiNodedotjs, color: '#339933', name: 'Node.js' },
    { Icon: SiDocker, color: '#2496ed', name: 'Docker' },
    { Icon: SiKubernetes, color: '#326ce5', name: 'Kubernetes' },
    { Icon: SiGit, color: '#f05032', name: 'Git' },
    { Icon: SiGithub, color: '#181717', name: 'GitHub' },
    { Icon: SiMongodb, color: '#47a248', name: 'MongoDB' },
    { Icon: SiPostgresql, color: '#336791', name: 'PostgreSQL' },
    { Icon: SiRedis, color: '#dc382d', name: 'Redis' },
    { Icon: SiAmazon, color: '#ff9900', name: 'AWS' },
    { Icon: SiLinux, color: '#fcc624', name: 'Linux' },
    { Icon: SiTensorflow, color: '#ff6f00', name: 'TensorFlow' },
    { Icon: SiTypescript, color: '#3178c6', name: 'TypeScript' },
    { Icon: SiGraphql, color: '#e10098', name: 'GraphQL' },
    { Icon: SiHtml5, color: '#e34f26', name: 'HTML5' },
    { Icon: SiCss3, color: '#1572b6', name: 'CSS3' },
    { Icon: FaServer, color: '#4a90e2', name: 'Server' },
    { Icon: FaDatabase, color: '#2ecc71', name: 'Database' },
    { Icon: FaCloud, color: '#3498db', name: 'Cloud' },
    { Icon: FaBrain, color: '#9b59b6', name: 'AI' },
    { Icon: FaRobot, color: '#e74c3c', name: 'ML' },
    { Icon: SiVite, color: '#646cff', name: 'Vite' },
    { Icon: SiTailwindcss, color: '#06b6d4', name: 'Tailwind' },
  ];

  const [floatingIcons, setFloatingIcons] = useState([]);

  useEffect(() => {
    const generateFloatingIcons = () => {
      const newIcons = Array.from({ length: 15 }, (_, i) => {
        const iconData = icons[Math.floor(Math.random() * icons.length)];
        return {
          id: i,
          ...iconData,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 20 + 25, // 25-45px
          duration: Math.random() * 15 + 25, // 25-40s (slower)
          delay: Math.random() * 8,
          opacity: Math.random() * 0.3 + 0.2, // 0.2-0.5
          rotation: Math.random() * 360,
          direction: Math.random() > 0.5 ? 1 : -1,
        };
      });
      setFloatingIcons(newIcons);
    };

    generateFloatingIcons();
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" style={{ contain: 'layout style paint' }}>
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-float-particle" 
             style={{ 
               background: 'radial-gradient(circle, rgba(255,0,129,0.3) 0%, rgba(255,140,0,0.2) 50%, transparent 100%)',
               filter: 'blur(40px)',
               animationDelay: '0s'
             }}></div>
        <div className="absolute top-1/3 right-1/3 w-80 h-80 rounded-full animate-float-particle" 
             style={{ 
               background: 'radial-gradient(circle, rgba(64,224,208,0.3) 0%, rgba(255,140,0,0.2) 50%, transparent 100%)',
               filter: 'blur(50px)',
               animationDelay: '3s'
             }}></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 rounded-full animate-float-particle" 
             style={{ 
               background: 'radial-gradient(circle, rgba(255,140,0,0.3) 0%, rgba(255,0,129,0.2) 50%, transparent 100%)',
               filter: 'blur(35px)',
               animationDelay: '6s'
             }}></div>
        <div className="absolute top-2/3 right-1/4 w-64 h-64 rounded-full animate-float-particle" 
             style={{ 
               background: 'radial-gradient(circle, rgba(138,43,226,0.3) 0%, rgba(64,224,208,0.2) 50%, transparent 100%)',
               filter: 'blur(45px)',
               animationDelay: '9s'
             }}></div>
      </div>
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0">
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={i}
            className="absolute animate-float-particle"
            style={{
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 15 + 's',
              animationDuration: (Math.random() * 20 + 30) + 's',
            }}
          >
            <div 
              className="w-3 h-3 opacity-40"
              style={{
                background: `linear-gradient(45deg, 
                  hsl(${Math.random() * 360}, 70%, 80%), 
                  hsl(${Math.random() * 360}, 70%, 60%))`,
                borderRadius: Math.random() > 0.5 ? '50%' : '20%',
                filter: 'blur(1px)'
              }}
            />
          </div>
        ))}
      </div>

      {/* Floating CS Icons */}
      <div className="absolute inset-0" style={{ contain: 'layout style' }}>
        {floatingIcons.map((iconData) => (
          <div 
            key={iconData.id}
            className="absolute will-change-transform"
            style={{
              left: `${iconData.x}%`,
              top: `${iconData.y}%`,
              animation: `float-cs-icon-optimized ${iconData.duration}s ease-in-out infinite`,
              animationDelay: `${iconData.delay}s`,
              opacity: iconData.opacity,
              transform: `rotate(${iconData.rotation}deg)`,
            }}
          >
            <div 
              className="flex items-center justify-center transition-transform duration-300 hover:scale-110 group"
              style={{
                width: `${iconData.size}px`,
                height: `${iconData.size}px`,
              }}
            >
              <iconData.Icon 
                style={{ 
                  color: iconData.color,
                  fontSize: `${iconData.size * 0.8}px`,
                  filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))',
                }}
                className="transition-colors duration-300"
              />
              {/* Tooltip */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none z-10">
                {iconData.name}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Enhanced interactive code snippet
const ChatGPTCodeSnippet = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  
  const codeLines = [
    'function quickSort(arr) {',
    '  if (arr.length <= 1) return arr;',
    '  const pivot = arr[Math.floor(arr.length / 2)];',
    '  const left = arr.filter(x => x < pivot);',
    '  const middle = arr.filter(x => x === pivot);',
    '  const right = arr.filter(x => x > pivot);',
    '  return [...quickSort(left), ...middle, ...quickSort(right)];',
    '}'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(true);
      setTimeout(() => {
        setCurrentLine((prev) => (prev + 1) % codeLines.length);
        setIsTyping(false);
      }, 500);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card-chatgpt animate-breathing-glow">
      <div className="absolute top-4 left-4 flex space-x-2">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
      </div>
      
      <div className="mt-8 font-mono text-sm leading-relaxed">
        {codeLines.map((line, i) => (
          <div 
            key={i} 
            className={`py-1.5 px-4 transition-all duration-700 rounded ${
              i === currentLine 
                ? 'bg-white/20 text-enhanced font-semibold shadow-lg border-l-4 border-blue-400' 
                : 'text-enhanced-light'
            } ${isTyping && i === currentLine ? 'animate-pulse' : ''}`}
          >
            <span className="text-purple-300">{i + 1}</span>
            <span className="ml-4">{line}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-4 flex items-center justify-between text-xs text-enhanced-light">
        <span>quicksort.js</span>
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isTyping ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
          <span>{isTyping ? 'Running...' : 'Ready'}</span>
        </div>
      </div>
    </div>
  );
};

// Enhanced visualization component with ChatGPT-5 style
const ChatGPTVisualization = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewMode, setViewMode] = useState(0); // 0: Speed, 1: Memory, 2: Difficulty
  
  const viewModes = ['Speed (ops/sec)', 'Memory Usage (MB)', 'Learning Difficulty'];
  
  // Real execution metrics that are understandable
  const speedData = [
    { value: 95, label: 'Quick Sort', color: 'from-blue-400 to-blue-600', unit: '2.1M', desc: 'operations/sec' },
    { value: 88, label: 'Merge Sort', color: 'from-purple-400 to-purple-600', unit: '1.8M', desc: 'operations/sec' },
    { value: 75, label: 'Heap Sort', color: 'from-green-400 to-green-600', unit: '1.5M', desc: 'operations/sec' },
    { value: 100, label: 'Binary Search', color: 'from-yellow-400 to-yellow-600', unit: '3.2M', desc: 'operations/sec' },
    { value: 70, label: 'Graph DFS', color: 'from-pink-400 to-pink-600', unit: '1.2M', desc: 'operations/sec' },
    { value: 85, label: 'Hash Table', color: 'from-indigo-400 to-indigo-600', unit: '2.8M', desc: 'operations/sec' },
  ];

  const memoryData = [
    { value: 75, label: 'Quick Sort', color: 'from-blue-400 to-blue-600', unit: '1.2', desc: 'MB memory' },
    { value: 85, label: 'Merge Sort', color: 'from-purple-400 to-purple-600', unit: '2.1', desc: 'MB memory' },
    { value: 65, label: 'Heap Sort', color: 'from-green-400 to-green-600', unit: '0.8', desc: 'MB memory' },
    { value: 45, label: 'Binary Search', color: 'from-yellow-400 to-yellow-600', unit: '0.3', desc: 'MB memory' },
    { value: 90, label: 'Graph DFS', color: 'from-pink-400 to-pink-600', unit: '3.2', desc: 'MB memory' },
    { value: 100, label: 'Hash Table', color: 'from-indigo-400 to-indigo-600', unit: '4.5', desc: 'MB memory' },
  ];

  const difficultyData = [
    { value: 70, label: 'Quick Sort', color: 'from-blue-400 to-blue-600', unit: '★★★', desc: 'Intermediate' },
    { value: 85, label: 'Merge Sort', color: 'from-purple-400 to-purple-600', unit: '★★★★', desc: 'Advanced' },
    { value: 90, label: 'Heap Sort', color: 'from-green-400 to-green-600', unit: '★★★★', desc: 'Advanced' },
    { value: 35, label: 'Binary Search', color: 'from-yellow-400 to-yellow-600', unit: '★★', desc: 'Beginner' },
    { value: 75, label: 'Graph DFS', color: 'from-pink-400 to-pink-600', unit: '★★★', desc: 'Intermediate' },
    { value: 80, label: 'Hash Table', color: 'from-indigo-400 to-indigo-600', unit: '★★★', desc: 'Intermediate' },
  ];

  const allData = [speedData, memoryData, difficultyData];
  const currentData = allData[viewMode];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % currentData.length);
        setIsAnimating(false);
      }, 300);
    }, 2500);
    return () => clearInterval(interval);
  }, [currentData]);

  return (
    <div className="card-chatgpt p-8 min-h-[500px]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-enhanced">Algorithm Comparison</h3>
        <div className="flex items-center space-x-4">
          <select 
            value={viewMode} 
            onChange={(e) => setViewMode(Number(e.target.value))}
            className="bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-sm text-enhanced focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {viewModes.map((mode, i) => (
              <option key={i} value={i} className="bg-gray-800 text-white">{mode}</option>
            ))}
          </select>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-xs text-enhanced-light">Live</span>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center items-end h-80 gap-4 px-4">
        {currentData.map((point, i) => (
          <div key={i} className="flex flex-col items-center space-y-3 flex-1 max-w-[80px]">
            <div 
              className={`w-full bg-gradient-to-t ${point.color} rounded-t-xl transition-all duration-1000 relative shadow-lg ${
                i === activeIndex ? 'shadow-2xl scale-110 brightness-110' : ''
              } ${isAnimating && i === activeIndex ? 'animate-pulse' : ''}`}
              style={{ 
                height: `${Math.max(point.value * 2.2, 40)}%`,
                minHeight: '120px',
                boxShadow: i === activeIndex ? `0 0 30px rgba(59, 130, 246, 0.6)` : '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              {/* Value display */}
              <div className={`absolute -top-16 left-1/2 transform -translate-x-1/2 text-center transition-all duration-300 ${
                i === activeIndex ? 'text-enhanced scale-110' : 'text-enhanced-light'
              }`}>
                <div className="text-sm font-bold">{point.unit}</div>
                <div className="text-xs opacity-80">{point.desc}</div>
              </div>
              
              {/* Glow effect for active bar */}
              {i === activeIndex && (
                <div className="absolute inset-0 rounded-t-xl bg-white/20 animate-pulse"></div>
              )}
            </div>
            <span className={`text-sm text-center transition-colors duration-300 leading-tight font-medium ${
              i === activeIndex ? 'text-enhanced font-bold scale-105' : 'text-enhanced-light'
            }`}>
              {point.label}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-enhanced-light text-sm mb-4">
          {viewMode === 0 && "Execution speed comparison for 1 million element arrays"}
          {viewMode === 1 && "Memory consumption for processing large datasets"}
          {viewMode === 2 && "Learning difficulty and complexity levels"}
        </p>
        <div className="flex justify-center space-x-2">
          {currentData.map((_, i) => (
            <div 
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'bg-white scale-125' : 'bg-gray-500'
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Feature card with ChatGPT-5 styling
const ChatGPTFeatureCard = ({ icon, title, description, delay, gradient }) => {
  return (
    <div 
      className="card-chatgpt group relative overflow-hidden"
      style={{ 
        animationDelay: `${delay}ms`,
      }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 rounded-xl`}></div>
      </div>
      
      <div className="relative z-10">
        <div className="w-14 h-14 mb-6 mx-auto">
          <div className={`w-full h-full bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
            {icon}
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-3 text-enhanced group-hover:animate-text-shimmer">{title}</h3>
        <p className="text-enhanced-light leading-relaxed group-hover:text-white transition-colors duration-300">
          {description}
        </p>
        
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
          <ArrowRight className="w-5 h-5 text-enhanced" />
        </div>
      </div>
    </div>
  );
};

// Main Landing component with ChatGPT-5 theme
const Landing = () => {
  const [isVisible, setIsVisible] = useState({
    features: false,
    showcase: false,
    cta: false
  });
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const showcaseRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setIsVisible(prev => ({ ...prev, [id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToShowcase = () => {
    showcaseRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ contain: 'layout style' }}>
      <ChatGPTBackground />
      
      {/* Dark overlay for better text visibility */}
      <div className="fixed inset-0 bg-black/20 z-[1] pointer-events-none"></div>
      
      {/* Navigation */}
      <header className="container mx-auto px-6 py-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center animate-breathing-glow">
              <Atom className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-2xl text-enhanced">AlgoLab</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/visualizer" className="glass-high-contrast px-4 py-2 text-enhanced hover:text-blue-300 transition-colors flex items-center group">
              <Zap className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
              Visualizer
            </Link>
            <Link to="/learn" className="glass-high-contrast px-4 py-2 text-enhanced hover:text-purple-300 transition-colors flex items-center group">
              <Book className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" />
              Learn
            </Link>
            <button className="btn-chatgpt-primary bg-gradient-to-r from-orange-500/80 to-amber-600/80 hover:from-orange-400/90 hover:to-amber-500/90 px-6 py-2.5 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30 border border-orange-400/50 hover:border-amber-400/70">
              <span className="flex items-center">
                <Sparkles className="mr-2 h-4 w-4" />
                Get Started
              </span>
            </button>
          </nav>

          {/* Mobile menu button */}
          <button 
            className="md:hidden glass-high-contrast p-2 text-enhanced"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 glass-high-contrast p-4 rounded-xl">
            <nav className="flex flex-col space-y-4">
              <Link to="/visualizer" className="text-enhanced hover:text-blue-300 transition-colors">Visualizer</Link>
              <Link to="/learn" className="text-enhanced hover:text-purple-300 transition-colors">Learn</Link>
              <button className="btn-chatgpt-primary w-full">Get Started</button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="container mx-auto px-6 pt-16 pb-24 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <div className="mb-8">
            <Badge className="relative overflow-hidden bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 border border-blue-400/30 text-white px-6 py-2 text-sm font-medium rounded-full backdrop-blur-sm animate-breathing-glow hover:scale-105 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 animate-chatgpt-gradient"></div>
              <div className="relative flex items-center">
                <Sparkles className="mr-2 h-4 w-4 animate-pulse text-blue-300" />
                AI-Powered Algorithm Learning
              </div>
            </Badge>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold hero-text mb-8 leading-tight">
            Master{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-text-shimmer">
              Algorithms
            </span>
            <br />
            Visually
          </h1>
          
          <p className="text-xl md:text-2xl hero-subtitle mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience the future of algorithmic learning with interactive visualizations, 
            floating technology icons, and AI-powered pattern-based mastery techniques
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to="/visualizer">
              <button className="glass-high-contrast bg-gradient-to-r from-blue-500/20 to-purple-600/30 hover:from-blue-400/30 hover:to-purple-500/40 text-white text-lg px-8 py-4 rounded-lg font-semibold transition-all duration-300 border border-blue-400/40 hover:border-purple-400/60 flex items-center group hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25">
                <Play className="mr-3 h-6 w-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                Start Visualizing
              </button>
            </Link>
            <Link to="/learn">
              <button className="glass-high-contrast bg-gradient-to-r from-emerald-500/20 to-teal-600/30 hover:from-emerald-400/30 hover:to-teal-500/40 text-white text-lg px-8 py-4 rounded-lg font-semibold transition-all duration-300 border border-emerald-400/40 hover:border-teal-400/60 flex items-center group hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25">
                <Lightbulb className="mr-3 h-6 w-6 transition-transform duration-300 group-hover:scale-110 group-hover:bounce" />
                Explore Patterns
              </button>
            </Link>
          </div>
          
          <div className="flex justify-center">
            <button 
              onClick={scrollToShowcase}
              className="text-enhanced-light hover:text-white transition-colors animate-bounce"
            >
              <ArrowDown className="h-8 w-8" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Showcase */}
      <section id="showcase" ref={showcaseRef} className="container mx-auto px-6 py-24 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible.showcase ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="section-overlay">
            <div className="text-center mb-16">
              <Badge className="relative overflow-hidden bg-gradient-to-r from-orange-500/20 via-yellow-500/20 to-red-500/20 border border-orange-400/30 text-white px-6 py-2 text-sm font-medium mb-6 rounded-full backdrop-blur-sm animate-breathing-glow hover:scale-105 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 to-yellow-400/10 animate-chatgpt-gradient"></div>
                <div className="relative flex items-center">
                  <Target className="mr-2 h-4 w-4 animate-pulse text-orange-300" />
                  Interactive Experience
                </div>
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold hero-text mb-6">
                See Algorithms{' '}
                <span className="bg-gradient-to-r from-yellow-400 to-blue-400 bg-clip-text text-transparent">
                  Come Alive
                </span>
              </h2>
              <p className="text-xl hero-subtitle max-w-3xl mx-auto">
                Watch your code execute in real-time with our advanced visualization engine
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <ChatGPTVisualization />
              </div>
              <div className="order-1 lg:order-2 space-y-8">
                <ChatGPTCodeSnippet />
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-high-contrast p-4 text-center">
                    <div className="text-3xl font-bold text-enhanced mb-2">50+</div>
                    <div className="text-enhanced-light">Algorithms</div>
                  </div>
                  <div className="glass-high-contrast p-4 text-center">
                    <div className="text-3xl font-bold text-enhanced mb-2">25+</div>
                    <div className="text-enhanced-light">Tech Icons</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-24 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="section-overlay">
            <div className="text-center mb-16">
              <Badge className="relative overflow-hidden bg-gradient-to-r from-green-500/20 via-teal-500/20 to-blue-500/20 border border-green-400/30 text-white px-6 py-2 text-sm font-medium mb-6 rounded-full backdrop-blur-sm animate-breathing-glow hover:scale-105 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-teal-400/10 animate-chatgpt-gradient"></div>
                <div className="relative flex items-center">
                  <Layers className="mr-2 h-4 w-4 animate-pulse text-green-300" />
                  Powerful Features
                </div>
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold hero-text mb-6">
                Why Choose{' '}
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  AlgoLab
                </span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Eye size={28} />,
                  title: "Visual Learning",
                  description: "See every step of algorithm execution with our advanced visualization engine that makes complex concepts crystal clear.",
                  gradient: "from-blue-500 to-purple-600",
                  delay: 0
                },
                {
                  icon: <Brain size={28} />,
                  title: "Pattern Recognition",
                  description: "Master the 15 core algorithm patterns that solve 90% of coding interview problems through visual pattern learning.",
                  gradient: "from-purple-500 to-pink-600",
                  delay: 200
                },
                {
                  icon: <Zap size={28} />,
                  title: "Interactive Code",
                  description: "Step through algorithms line by line with real-time highlighting and variable tracking for deep understanding.",
                  gradient: "from-green-500 to-blue-600",
                  delay: 400
                },
                {
                  icon: <Rocket size={28} />,
                  title: "Performance Analytics",
                  description: "Analyze time and space complexity with visual graphs and performance comparisons between different approaches.",
                  gradient: "from-yellow-500 to-red-600",
                  delay: 600
                },
                {
                  icon: <Target size={28} />,
                  title: "Adaptive Learning",
                  description: "AI-powered recommendations that adapt to your learning style and help you focus on areas that need improvement.",
                  gradient: "from-indigo-500 to-purple-600",
                  delay: 800
                },
                {
                  icon: <Trophy size={28} />,
                  title: "Interview Ready",
                  description: "Practice with real interview questions and get instant feedback on your solutions with optimal approach suggestions.",
                  gradient: "from-pink-500 to-orange-600",
                  delay: 1000
                }
              ].map((feature, index) => (
                <ChatGPTFeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  gradient={feature.gradient}
                  delay={feature.delay}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="container mx-auto px-6 py-24 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible.cta ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="card-chatgpt text-center p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-chatgpt-gradient"></div>
            
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center animate-breathing-glow">
                <PartyPopper className="h-10 w-10 text-white" />
              </div>
              
              <h2 className="text-4xl md:text-6xl font-bold hero-text mb-6">
                Ready to{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-text-shimmer">
                  Transform
                </span>
                <br />
                Your Coding Skills?
              </h2>
              
              <p className="text-xl hero-subtitle mb-12 max-w-2xl mx-auto">
                Join thousands of developers who've mastered algorithms through visual learning. 
                Start your journey today and unlock your coding potential.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/visualizer">
                  <button className="glass-high-contrast bg-gradient-to-r from-pink-500/20 to-rose-600/30 hover:from-pink-400/30 hover:to-rose-500/40 text-white text-lg px-8 py-4 rounded-lg font-semibold transition-all duration-300 border border-pink-400/40 hover:border-rose-400/60 group hover:scale-105 hover:shadow-xl hover:shadow-pink-500/25">
                    <span className="flex items-center">
                      <Rocket className="mr-3 h-6 w-6 transition-transform duration-300 group-hover:scale-110 group-hover:translate-y-[-2px]" />
                      Start Free Trial
                    </span>
                  </button>
                </Link>
                <Link to="/learn">
                  <button className="glass-high-contrast bg-gradient-to-r from-violet-500/20 to-indigo-600/30 hover:from-violet-400/30 hover:to-indigo-500/40 text-white text-lg px-8 py-4 rounded-lg font-semibold transition-all duration-300 border border-violet-400/40 hover:border-indigo-400/60 group hover:scale-105 hover:shadow-xl hover:shadow-violet-500/25">
                    <span className="flex items-center">
                      <Eye className="mr-3 h-6 w-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                      View Demo
                    </span>
                  </button>
                </Link>
              </div>
              
              <div className="mt-12 flex items-center justify-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="ml-3 text-enhanced-light">Trusted by 10,000+ developers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-white/10 relative z-10">
        <div className="glass-high-contrast p-6 rounded-xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Atom className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-enhanced">AlgoLab</span>
            </div>
            
            <p className="text-enhanced-light text-center">
              Made with ❤️ by Brijesh Kumar
            </p>
            
            <div className="flex items-center space-x-6 mt-6 md:mt-0">
              <a href="#" className="text-enhanced-light hover:text-white transition-colors">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="text-enhanced-light hover:text-white transition-colors">
                <MessageSquare className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
