import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Cpu, Book, Play, Code, BarChart, Brain, 
  ArrowRight, GitFork, Share2, Zap, 
  ArrowDown, CheckCircle2, Sparkles,
  Clock, Trophy, PenTool, MoveUpRight,
  Rocket, Stars, Medal, Star, Laptop, FlaskConical, Atom,
  Eye, Users, MessageSquare, Github, PartyPopper, Menu, X
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Optimized background with minimal animations for better performance
const OptimizedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Gradient orbs with CSS animations only */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-1/2 -right-40 w-80 h-80 bg-gradient-to-r from-blue-300 to-cyan-300 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-40 left-1/2 w-80 h-80 bg-gradient-to-r from-green-300 to-yellow-300 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
      </div>
      
      {/* Minimal floating particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 8 }).map((_, i) => (
          <div 
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-40 animate-float-slow"
            style={{
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 10 + 's',
              animationDuration: (Math.random() * 10 + 20) + 's',
            }}
          />
        ))}
      </div>
    </div>
  );
};

// Optimized code snippet with better performance
const OptimizedCodeSnippet = () => {
  const [currentLine, setCurrentLine] = useState(0);
  const codeLines = [
    'function binarySearch(arr, target) {',
    '  let left = 0;',
    '  let right = arr.length - 1;',
    '  while (left <= right) {',
    '    const mid = Math.floor((left + right) / 2);',
    '    if (arr[mid] === target) return mid;',
    '    if (arr[mid] < target) left = mid + 1;',
    '    else right = mid - 1;',
    '  }',
    '  return -1;',
    '}'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLine((prev) => (prev + 1) % codeLines.length);
    }, 2000); // Slower for better UX
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-slate-900 border-slate-700 text-green-400 overflow-hidden">
      <CardContent className="p-6 font-mono text-sm">
        {codeLines.map((line, i) => (
          <div 
            key={i} 
            className={`py-1 transition-all duration-500 ${
              i === currentLine 
                ? 'bg-slate-800 text-green-300 font-bold border-l-4 border-green-400 pl-4' 
                : 'text-green-400/70'
            }`}
          >
            {line}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

// Optimized visualization component
const OptimizedVisualization = () => {
  const [activeBar, setActiveBar] = useState(0);
  const bars = [
    { height: 60, color: 'bg-blue-400' },
    { height: 90, color: 'bg-purple-400' },
    { height: 40, color: 'bg-green-400' },
    { height: 75, color: 'bg-yellow-400' },
    { height: 55, color: 'bg-pink-400' },
    { height: 85, color: 'bg-indigo-400' },
    { height: 30, color: 'bg-red-400' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBar(prev => (prev + 1) % bars.length);
    }, 1200); // Slower animation
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20">
      <CardContent className="p-6 flex items-end justify-center h-56 gap-3">
        {bars.map((bar, i) => (
          <div 
            key={i} 
            className={`w-8 rounded-t-lg transition-all duration-500 ${bar.color} ${
              i === activeBar ? 'shadow-lg scale-110 opacity-100' : 'opacity-70'
            }`}
            style={{ 
              height: `${bar.height}%`,
              boxShadow: i === activeBar ? '0 0 20px rgba(59, 130, 246, 0.5)' : 'none'
            }}
          />
        ))}
      </CardContent>
    </Card>
  );
};

// Professional feature card with subtle animations
const ProfessionalFeatureCard = ({ icon, title, description, gradient, delay = 0 }) => {
  return (
    <Card 
      className="group border-0 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardHeader className="pb-4">
        <div className={`w-16 h-16 ${gradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
          <div className="text-white transition-transform duration-500 group-hover:rotate-12">
            {icon}
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

// Algorithm pattern card
const AlgorithmPatternCard = ({ icon, title, description, colorClass }) => {
  const gradients = [
    "bg-gradient-to-br from-pink-500 to-purple-600",
    "bg-gradient-to-br from-blue-500 to-cyan-600",
    "bg-gradient-to-br from-green-500 to-teal-600",
    "bg-gradient-to-br from-yellow-500 to-orange-600",
    "bg-gradient-to-br from-purple-500 to-indigo-600",
    "bg-gradient-to-br from-red-500 to-pink-600",
  ];

  return (
    <Card className="group border-0 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-500 hover:scale-105">
      <CardHeader className="pb-4">
        <div className={`w-14 h-14 ${gradients[colorClass % gradients.length]} rounded-xl flex items-center justify-center mb-4 shadow-lg text-white`}>
          {icon}
        </div>
        <CardTitle className="text-xl font-bold text-gray-800">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

// Professional comparison table
const ComparisonTable = () => {
  const comparisons = [
    {
      feature: "Learning Speed",
      icon: <Clock className="h-5 w-5" />,
      without: "Slow, text-heavy learning",
      with: "2-3x faster with visualizations"
    },
    {
      feature: "Comprehension",
      icon: <Brain className="h-5 w-5" />,
      without: "Surface-level understanding",
      with: "Deep intuition through visuals"
    },
    {
      feature: "Interview Readiness",
      icon: <Trophy className="h-5 w-5" />,
      without: "Memorization without understanding",
      with: "Pattern recognition for novel problems"
    },
    {
      feature: "Learning Experience",
      icon: <PenTool className="h-5 w-5" />,
      without: "Tedious and frustrating",
      with: "Engaging and enjoyable"
    }
  ];

  return (
    <Card className="overflow-hidden border-0 bg-white/10 backdrop-blur-sm">
      <div className="grid grid-cols-3">
        <div className="p-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-b border-white/10">
          <h3 className="text-lg font-bold text-gray-800">Feature</h3>
        </div>
        <div className="p-6 bg-gradient-to-r from-red-500/20 to-orange-500/20 border-b border-white/10">
          <h3 className="text-lg font-bold text-gray-800">Without AlgoLab</h3>
        </div>
        <div className="p-6 bg-gradient-to-r from-green-500/20 to-blue-500/20 border-b border-white/10">
          <h3 className="text-lg font-bold text-gray-800">With AlgoLab</h3>
        </div>
        
        {comparisons.map((comp, index) => (
          <React.Fragment key={index}>
            <div className="p-6 bg-white/5 border-b border-white/10">
              <div className="flex items-center gap-2 text-gray-800 font-medium">
                {comp.icon}
                <span>{comp.feature}</span>
              </div>
            </div>
            <div className="p-6 bg-white/5 border-b border-white/10">
              <span className="text-gray-600">{comp.without}</span>
            </div>
            <div className="p-6 bg-white/5 border-b border-white/10">
              <span className="text-gray-700 font-medium">{comp.with}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </Card>
  );
};

// Mobile navigation
const MobileNav = ({ isOpen, setIsOpen }) => {
  return (
    <div className={`fixed inset-0 z-50 lg:hidden ${isOpen ? 'block' : 'hidden'}`}>
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      <div className="fixed right-0 top-0 h-full w-72 bg-white/95 backdrop-blur-md shadow-xl border-l border-gray-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <span className="font-bold text-xl text-gray-800">Menu</span>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
            <X className="h-6 w-6" />
          </Button>
        </div>
        <nav className="p-6 space-y-4">
          <Link to="/visualizer" className="block py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center gap-3">
              <Zap className="h-5 w-5 text-gray-600" />
              <span className="text-gray-800 font-medium">Visualizer</span>
            </div>
          </Link>
          <Link to="/learn" className="block py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center gap-3">
              <Book className="h-5 w-5 text-gray-600" />
              <span className="text-gray-800 font-medium">Learn</span>
            </div>
          </Link>
        </nav>
      </div>
    </div>
  );
};

const Landing = () => {
  const [isVisible, setIsVisible] = useState({
    features: false,
    patterns: false,
    cta: false,
    comparison: false
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      
      const sections = ['features', 'patterns', 'comparison', 'cta'];
      sections.forEach(section => {
        const element = document.getElementById(`${section}-section`);
        if (element && scrollPosition > element.offsetTop + 100) {
          setIsVisible(prev => ({ ...prev, [section]: true }));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToVisualizer = () => {
    document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <OptimizedBackground />
      <MobileNav isOpen={mobileNavOpen} setIsOpen={setMobileNavOpen} />
      
      {/* Professional Header */}
      <header className="container mx-auto px-6 py-6 relative z-10">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Atom className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-2xl text-gray-800">AlgoLab</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/visualizer" className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
              <Zap className="h-4 w-4" />
              <span className="font-medium">Visualizer</span>
            </Link>
            <Link to="/learn" className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
              <Book className="h-4 w-4" />
              <span className="font-medium">Learn</span>
            </Link>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Get Started
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden"
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <Badge className="mb-6 px-4 py-2 bg-white/20 border-white/30 text-gray-700 backdrop-blur-sm">
            <Sparkles className="mr-2 h-4 w-4" />
            Interactive Algorithm Visualizer
          </Badge>
          
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            Master Algorithms
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Visually
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Transform your understanding of data structures and algorithms through interactive visualizations and pattern-based learning.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/visualizer">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Play className="mr-2 h-5 w-5" />
                Start Visualizing
              </Button>
            </Link>
            <Link to="/learn">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 text-lg bg-white/50 backdrop-blur-sm hover:bg-white/70 transition-all duration-300"
              >
                <Book className="mr-2 h-5 w-5" />
                Learn Patterns
              </Button>
            </Link>
          </div>
          
          <Button 
            variant="ghost"
            onClick={scrollToVisualizer}
            className="text-gray-500 hover:text-gray-700 animate-bounce"
          >
            <ArrowDown className="h-8 w-8" />
          </Button>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo-section" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-white/20 border-white/30 text-gray-700 backdrop-blur-sm">
            <Eye className="mr-2 h-4 w-4" />
            See It In Action
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Watch Algorithms Come to Life
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the power of visual learning with our step-by-step algorithm execution.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <OptimizedVisualization />
          </div>
          <div className="space-y-8 order-1 lg:order-2">
            <h3 className="text-3xl font-bold text-gray-800">
              Interactive Learning Experience
            </h3>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our visualizer doesn't just show you the result—it takes you through every step of the algorithm's execution.
            </p>
            <div className="space-y-4">
              {[
                "Real-time step-by-step execution",
                "Adjustable speed controls",
                "Multiple algorithm comparisons",
                "Interactive code highlighting"
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-white/20 rounded-lg backdrop-blur-sm">
                  <CheckCircle2 className="h-6 w-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
            <Link to="/visualizer">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                Try Full Visualizer
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Code Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Badge className="px-4 py-2 bg-white/20 border-white/30 text-gray-700 backdrop-blur-sm">
              <Code className="mr-2 h-4 w-4" />
              Live Code Execution
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800">
              Follow Every Line of Code
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Watch your algorithms execute line by line, with synchronized code highlighting and visual feedback.
            </p>
            <div className="space-y-4">
              {[
                "Syntax-highlighted code display",
                "Line-by-line execution tracking",
                "Variable state visualization",
                "Performance metrics in real-time"
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-white/20 rounded-lg backdrop-blur-sm">
                  <CheckCircle2 className="h-6 w-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <OptimizedCodeSnippet />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features-section" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-white/20 border-white/30 text-gray-700 backdrop-blur-sm">
            <Stars className="mr-2 h-4 w-4" />
            Our Approach
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Three Pillars of Mastery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive approach combines visualization, pattern recognition, and hands-on practice.
          </p>
        </div>
        
        <div className={`grid md:grid-cols-3 gap-8 transition-all duration-1000 ${
          isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <ProfessionalFeatureCard 
            icon={<Laptop size={32} />}
            title="Visual Learning"
            description="See algorithms in action with step-by-step visualizations that make complex concepts intuitive and memorable."
            gradient="bg-gradient-to-br from-blue-500 to-cyan-600"
            delay={0}
          />
          <ProfessionalFeatureCard 
            icon={<FlaskConical size={32} />}
            title="Pattern Recognition"
            description="Master the 15 essential algorithm patterns that solve 90% of coding interview problems through structured learning."
            gradient="bg-gradient-to-br from-purple-500 to-pink-600"
            delay={200}
          />
          <ProfessionalFeatureCard 
            icon={<Code size={32} />}
            title="Hands-on Practice"
            description="Follow along with interactive code implementations and debug algorithms with real-time feedback and guidance."
            gradient="bg-gradient-to-br from-green-500 to-teal-600"
            delay={400}
          />
        </div>
      </section>

      {/* Algorithm Patterns Section */}
      <section id="patterns-section" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-white/20 border-white/30 text-gray-700 backdrop-blur-sm">
            <Brain className="mr-2 h-4 w-4" />
            Algorithm Patterns
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Master Key Patterns
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn the fundamental patterns that unlock the solution to most algorithmic problems.
          </p>
        </div>
        
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ${
          isVisible.patterns ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {[
            {
              icon: <GitFork className="h-6 w-6" />,
              title: "Divide & Conquer",
              description: "Break complex problems into smaller, manageable sub-problems for efficient solutions."
            },
            {
              icon: <Share2 className="h-6 w-6" />,
              title: "Two Pointers",
              description: "Optimize array and string problems with this elegant technique for O(n) solutions."
            },
            {
              icon: <Brain className="h-6 w-6" />,
              title: "Dynamic Programming",
              description: "Master the art of optimization by storing and reusing subproblem solutions."
            },
            {
              icon: <BarChart className="h-6 w-6" />,
              title: "Sliding Window",
              description: "Efficiently process subarrays and substrings with this powerful pattern."
            },
            {
              icon: <Zap className="h-6 w-6" />,
              title: "Graph Algorithms",
              description: "Navigate complex relationships with BFS, DFS, and advanced graph techniques."
            },
            {
              icon: <Rocket className="h-6 w-6" />,
              title: "Greedy Algorithms",
              description: "Make optimal local choices to achieve globally optimal solutions."
            }
          ].map((pattern, index) => (
            <AlgorithmPatternCard 
              key={index}
              icon={pattern.icon}
              title={pattern.title}
              description={pattern.description}
              colorClass={index}
            />
          ))}
        </div>
      </section>

      {/* Comparison Section */}
      <section id="comparison-section" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-white/20 border-white/30 text-gray-700 backdrop-blur-sm">
            <Trophy className="mr-2 h-4 w-4" />
            The AlgoLab Advantage
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Transform Your Learning
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See the dramatic difference our visual approach makes in algorithm mastery.
          </p>
        </div>
        
        <div className={`max-w-5xl mx-auto transition-all duration-1000 ${
          isVisible.comparison ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <ComparisonTable />
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta-section" className="container mx-auto px-6 py-20">
        <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-12 lg:p-20 text-center shadow-2xl transition-all duration-1000 ${
          isVisible.cta ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
              <PartyPopper className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Master Algorithms?
            </h2>
            <p className="text-xl lg:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
              Join thousands of developers who've transformed their problem-solving abilities with AlgoLab.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/visualizer">
                <Button 
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-white/90 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Start Learning Now
                </Button>
              </Link>
              <Link to="/learn">
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all duration-300"
                >
                  <Book className="mr-2 h-5 w-5" />
                  Explore Patterns
                </Button>
              </Link>
            </div>
            <div className="flex justify-center items-center gap-2 text-white/80">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="ml-2">Trusted by 10,000+ developers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-gray-200/50">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Atom className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-800">AlgoLab</span>
          </div>
          <p className="text-gray-600 text-center md:text-left">
            Made with ❤️ by Muskan Dhingra
          </p>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">
              <MessageSquare className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
