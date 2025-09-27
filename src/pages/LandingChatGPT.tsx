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

// ChatGPT-5 inspired floating particles background
const ChatGPTBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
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
                ? 'bg-white/20 text-white font-semibold shadow-lg border-l-4 border-blue-400' 
                : 'text-gray-300'
            } ${isTyping && i === currentLine ? 'animate-pulse' : ''}`}
          >
            <span className="text-purple-300">{i + 1}</span>
            <span className="ml-4">{line}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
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
  
  const dataPoints = [
    { value: 85, label: 'Quick Sort', color: 'from-blue-400 to-blue-600' },
    { value: 65, label: 'Merge Sort', color: 'from-purple-400 to-purple-600' },
    { value: 45, label: 'Heap Sort', color: 'from-green-400 to-green-600' },
    { value: 75, label: 'Binary Search', color: 'from-yellow-400 to-yellow-600' },
    { value: 55, label: 'DFS', color: 'from-pink-400 to-pink-600' },
    { value: 90, label: 'Dynamic Programming', color: 'from-indigo-400 to-indigo-600' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % dataPoints.length);
        setIsAnimating(false);
      }, 300);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card-chatgpt p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Algorithm Performance</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-xs text-gray-400">Live</span>
        </div>
      </div>
      
      <div className="grid grid-cols-6 gap-4 h-48 items-end">
        {dataPoints.map((point, i) => (
          <div key={i} className="flex flex-col items-center space-y-2">
            <div 
              className={`w-full bg-gradient-to-t ${point.color} rounded-t-lg transition-all duration-1000 ${
                i === activeIndex ? 'shadow-lg scale-105' : ''
              } ${isAnimating && i === activeIndex ? 'animate-pulse' : ''}`}
              style={{ 
                height: `${point.value}%`,
                boxShadow: i === activeIndex ? `0 0 20px ${point.color.split(' ')[1]}40` : 'none'
              }}
            ></div>
            <span className={`text-xs text-center transition-colors duration-300 ${
              i === activeIndex ? 'text-white font-semibold' : 'text-gray-400'
            }`}>
              {point.label}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 flex justify-center">
        <div className="flex space-x-2">
          {dataPoints.map((_, i) => (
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
        
        <h3 className="text-xl font-bold mb-3 text-white group-hover:animate-text-shimmer">{title}</h3>
        <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
          {description}
        </p>
        
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
          <ArrowRight className="w-5 h-5 text-white" />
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
    <div className="min-h-screen relative overflow-x-hidden">
      <ChatGPTBackground />
      
      {/* Navigation */}
      <header className="container mx-auto px-6 py-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center animate-breathing-glow">
              <Atom className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-2xl text-white animate-text-shimmer">AlgoLab</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/visualizer" className="glass-chatgpt px-4 py-2 text-white hover:text-blue-300 transition-colors flex items-center group">
              <Zap className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
              Visualizer
            </Link>
            <Link to="/learn" className="glass-chatgpt px-4 py-2 text-white hover:text-purple-300 transition-colors flex items-center group">
              <Book className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" />
              Learn
            </Link>
            <button className="btn-chatgpt-primary">
              Get Started
            </button>
          </nav>

          {/* Mobile menu button */}
          <button 
            className="md:hidden glass-chatgpt p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 glass-chatgpt p-4 rounded-xl">
            <nav className="flex flex-col space-y-4">
              <Link to="/visualizer" className="text-white hover:text-blue-300 transition-colors">Visualizer</Link>
              <Link to="/learn" className="text-white hover:text-purple-300 transition-colors">Learn</Link>
              <button className="btn-chatgpt-primary w-full">Get Started</button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="container mx-auto px-6 pt-16 pb-24 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <div className="mb-8">
            <Badge className="glass-chatgpt border-none text-white px-6 py-2 text-sm font-medium">
              <Sparkles className="mr-2 h-4 w-4" />
              AI-Powered Algorithm Learning
            </Badge>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight">
            Master{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-text-shimmer">
              Algorithms
            </span>
            <br />
            Visually
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience the future of algorithmic learning with interactive visualizations, 
            AI-powered insights, and pattern-based mastery techniques
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to="/visualizer">
              <button className="btn-chatgpt-primary flex items-center text-lg px-8 py-4">
                <Play className="mr-3 h-6 w-6" />
                Start Visualizing
              </button>
            </Link>
            <Link to="/learn">
              <button className="glass-chatgpt px-8 py-4 text-lg font-semibold text-white border border-white/20 hover:bg-white/10 transition-all duration-300 rounded-xl flex items-center">
                <Lightbulb className="mr-3 h-6 w-6" />
                Explore Patterns
              </button>
            </Link>
          </div>
          
          <div className="flex justify-center">
            <button 
              onClick={scrollToShowcase}
              className="text-white/70 hover:text-white transition-colors animate-bounce"
            >
              <ArrowDown className="h-8 w-8" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Showcase */}
      <section id="showcase" ref={showcaseRef} className="container mx-auto px-6 py-24 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible.showcase ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <Badge className="glass-chatgpt border-none text-white px-6 py-2 text-sm font-medium mb-6">
              <Target className="mr-2 h-4 w-4" />
              Interactive Experience
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              See Algorithms{' '}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Come Alive
              </span>
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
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
                <div className="glass-chatgpt p-4 text-center">
                  <div className="text-3xl font-bold text-white mb-2">50+</div>
                  <div className="text-gray-300">Algorithms</div>
                </div>
                <div className="glass-chatgpt p-4 text-center">
                  <div className="text-3xl font-bold text-white mb-2">15+</div>
                  <div className="text-gray-300">Patterns</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-24 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <Badge className="glass-chatgpt border-none text-white px-6 py-2 text-sm font-medium mb-6">
              <Layers className="mr-2 h-4 w-4" />
              Powerful Features
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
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
              
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Ready to{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-text-shimmer">
                  Transform
                </span>
                <br />
                Your Coding Skills?
              </h2>
              
              <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
                Join thousands of developers who've mastered algorithms through visual learning. 
                Start your journey today and unlock your coding potential.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/visualizer">
                  <button className="btn-chatgpt-primary text-lg px-10 py-5">
                    Start Free Trial
                  </button>
                </Link>
                <Link to="/learn">
                  <button className="glass-chatgpt px-10 py-5 text-lg font-semibold text-white border border-white/20 hover:bg-white/10 transition-all duration-300 rounded-xl">
                    View Demo
                  </button>
                </Link>
              </div>
              
              <div className="mt-12 flex items-center justify-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="ml-3 text-gray-300">Trusted by 10,000+ developers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-white/10 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Atom className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">AlgoLab</span>
          </div>
          
          <p className="text-gray-300 text-center">
            Made with ❤️ by Muskan Dhingra
          </p>
          
          <div className="flex items-center space-x-6 mt-6 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              <Github className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">
              <MessageSquare className="h-6 w-6" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
