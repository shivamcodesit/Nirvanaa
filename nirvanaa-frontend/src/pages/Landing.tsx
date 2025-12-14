import { useState, useEffect } from "react";
import { RiskChecker } from "@/components/RiskChecker";
import { Timeline } from "@/components/Timeline";
import { GoldParticles } from "@/components/GoldParticles"; // Restored
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Shield,
  FileText,
  Users,
  CheckCircle,
  Calendar,
  Zap,
  Award,
  MessageSquare,
  Scan,
  Search,
  Linkedin,
  Twitter,
  Github,
  Mail,
  Phone,
  ShieldCheck,
  Lock,
  BarChart,
  Landmark,
  Scale
} from "lucide-react";
import { Navbar } from "@/components/Navbar";


export default function Landing() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [courtStatus, setCourtStatus] = useState(""); // Restored
  const [timeRemaining, setTimeRemaining] = useState(""); // Restored

  const testimonials = [
    {
      quote: "Adjournments in my civil matters reduced by almost 40%. Auchitya ensures every hearing is well-prepared.",
      author: "(Advocate, High Court)",
      role: "High Court Advocate"
    },
    {
      quote: "This app is the future of litigation workflow. It handles the mundane tasks so I can focus on arguments.",
      author: "(Law Firm Partner)",
      role: "Partner"
    },
    {
      quote: "The risk prediction engine is a game changer. I know exactly which cases need extra attention before the date.",
      author: "(Sr. Counsel)",
      role: "Supreme Court"
    }
  ];

  useEffect(() => {
    // Testimonial Rotator
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    // Court Clock Logic - Restored
    const updateClock = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const day = now.getDay(); // 0 = Sun, 6 = Sat

      if (day === 0 || day === 6) {
        setCourtStatus("Court Closed (Weekend)");
        setTimeRemaining("Opens Monday 10:00 AM");
      } else if (hours >= 10 && hours < 17) {
        setCourtStatus("Court is Live 🔴");
        const closeTime = new Date();
        closeTime.setHours(17, 0, 0);
        const diff = closeTime.getTime() - now.getTime();
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeRemaining(`Closes in ${h}h ${m}m`);
      } else {
        setCourtStatus("Court Closed");
        setTimeRemaining(hours < 10 ? `Opens in ${10 - hours}h ${60 - minutes}m` : "Opens Tomorrow 10:00 AM");
      }
    };

    updateClock();
    const clockTimer = setInterval(updateClock, 60000);

    return () => {
      clearInterval(timer);
      clearInterval(clockTimer);
    };
  }, []);

  // Animation variants


  return (
    <div className="flex flex-col min-h-screen bg-background font-sans selection:bg-[#d4a53a] selection:text-white">
      {/* Header */}
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Hero Section - Reverted to Previous Style */}
        <section className="relative w-full py-24 lg:py-32 overflow-hidden text-white min-h-[90vh] flex items-center">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/courtroom_hero.png"
              alt="Courtroom Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" /> {/* Dark overlay */}
            <GoldParticles />
          </div>

          <div className="container px-4 md:px-6 relative z-10 pt-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                className="space-y-8 max-w-2xl"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 w-fit backdrop-blur-sm mb-4">
                    {/* Live Clock Badge - Restored */}
                    <div className="flex items-center gap-2 text-xs font-mono text-[#d4a53a]">
                      <Clock className="h-3 w-3 animate-pulse" />
                      <span className="font-bold">{courtStatus}</span>
                      <span className="text-slate-300">|</span>
                      <span>{timeRemaining}</span>
                    </div>
                  </div>

                  {/* Restored Gold Particles usage if needed in container, but typically it is background. 
                      Adding it back to the background container below. */}
                  <h1 className="text-4xl sm:text-5xl lg:text-7xl font-[800] tracking-[-0.02em] text-white leading-[1.1]">
                    Justice Delayed is <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C89B3C] to-[#E3B75E]">
                      Justice Denied
                    </span>.
                  </h1>
                </div>

                <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light max-w-[600px]">
                  A complete litigation management suite designed to eliminate adjournments, predict case risks, and empower advocates with courtroom-ready intelligence.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link to="/register">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-[#C89B3C] hover:bg-[#B8892E] text-[#0F172A] font-bold h-14 px-8 text-base shadow-[0_4px_14px_0_rgba(200,155,60,0.39)] hover:shadow-[0_6px_20px_rgba(200,155,60,0.23)] hover:-translate-y-1 transition-all duration-300"
                    >
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/about">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto text-white border-white/20 bg-white/5 hover:bg-white/10 h-14 px-8 text-base backdrop-blur-sm transition-all duration-300"
                    >
                      Watch Demo
                    </Button>
                  </Link>
                </div>

                <div className="pt-8 flex items-center gap-8 text-slate-400 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#C89B3C]" />
                    <span>Bar Council Compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#C89B3C]" />
                    <span>256-bit Encryption</span>
                  </div>
                </div>
              </motion.div>

              {/* Hero Visual / Logo Placement */}

            </div>
          </div>
        </section>

        {/* Risk Checker Section */}
        <RiskChecker />

        {/* Auchitya Solves Section */}
        <section className="py-24" style={{ background: 'linear-gradient(180deg, #F9FAFB, #FFFFFF)' }} id="problem-solution">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex flex-col items-center justify-center text-center space-y-6 mb-20"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-[800] tracking-[-0.02em] text-[#1E293B] max-w-4xl leading-[1.2]">
                Auchitya Solves the Biggest Courtroom Problem
              </h2>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                className="inline-block px-4 py-1.5 rounded-full border border-[rgba(200,155,60,0.35)] bg-[rgba(200,155,60,0.12)] backdrop-blur-sm"
              >
                <span className="text-[#7B3F00] font-semibold text-sm tracking-wide">Stop Adjournments Before They Happen.</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="max-w-[720px] text-[#475569] text-[17px] leading-[1.7] font-medium"
              >
                Every delayed hearing creates a chain reaction of wasted time and growing case backlogs.<br className="hidden md:block" />
                Auchitya prevents adjournments through intelligent, court-ready automation.
              </motion.p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: FileText,
                  title: "Case Readiness Check",
                  desc: "AI verifies documents, exhibits, and submissions before the hearing.",
                  color: "text-[#2563EB]", // Blue
                  bg: "bg-[#2563EB]"
                },
                {
                  icon: Users,
                  title: "Attendance Assurance",
                  desc: "Confirms advocate & client attendance and alerts if someone may be unavailable.",
                  color: "text-[#D97706]", // Amber
                  bg: "bg-[#D97706]"
                },
                {
                  icon: Shield,
                  title: "Risk Prediction Engine",
                  desc: "Identifies situations likely to cause adjournments and suggests solutions.",
                  color: "text-[#B91C1C]", // Red
                  bg: "bg-[#B91C1C]"
                },
                {
                  icon: Calendar,
                  title: "Smart Case Tracking",
                  desc: "All case milestones in one dashboard, synced with your workflow.",
                  color: "text-[#7C3AED]", // Purple
                  bg: "bg-[#7C3AED]"
                }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 + (idx * 0.08) }}
                  whileHover={{ y: -6, boxShadow: "0 12px 32px rgba(15, 23, 42, 0.06)" }}
                  className="group relative flex flex-col items-center text-center p-8 rounded-2xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:border-[#C89B3C]"
                >
                  <div className={`p-4 rounded-full ${feature.bg}/10 mb-6 transition-transform duration-300`}>
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E293B] mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {feature.desc}
                  </p>

                  {/* Bottom Gold Indicator */}
                  <div className="w-6 h-1 bg-[#d4a53a] mt-8 rounded-full opacity-60 group-hover:w-12 group-hover:opacity-100 transition-all duration-300" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <Timeline />

        {/* Why Advocates Choose Auchitya - Revamped (Trust Layer) */}
        <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0F172A, #111827)' }}>
          <div className="container px-4 md:px-6">
            <div className="text-center mb-16 space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight">
                Where Preparation Meets Courtroom Confidence
              </h2>
              <p className="text-[#CBD5E1] text-lg max-w-2xl mx-auto font-light leading-relaxed">
                Practical advantages that reduce friction, stress, and uncertainty in court.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Fewer Adjournments", desc: "Prepared cases move forward on schedule, reducing wasted appearances and delays." },
                { title: "Predictable Hearings", desc: "Know what to expect before you enter the courtroom — no last-minute surprises." },
                { title: "Stronger Professional Standing", desc: "Consistent preparedness builds credibility with judges and clients alike." },
                { title: "Technology That Stays Out of the Way", desc: "AI works quietly in the background while you focus on advocacy." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  whileHover={{ y: -6, borderColor: '#38BDF8' }}
                  className="group relative flex flex-col p-8 rounded-2xl border border-white/10 bg-[rgba(255,255,255,0.06)] backdrop-blur-md transition-all duration-300 hover:shadow-lg hover:shadow-sky-900/20"
                >
                  {/* Thin vertical blue line accent */}
                  <div className="absolute left-6 top-8 bottom-8 w-[3px] bg-[#38BDF8] rounded-full opacity-60 group-hover:opacity-100 group-hover:bg-[#38BDF8] transition-all" />

                  <h3 className="text-lg font-bold text-[#F8FAFC] mb-3 pl-6">{item.title}</h3>
                  <p className="text-[#CBD5E1] leading-relaxed text-sm pl-6 font-medium opacity-90">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Overview (The Tools) */}
        <section className="py-24" style={{ background: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)' }}>
          <div className="container px-4 md:px-6">
            <div className="text-center mb-20 space-y-4">
              <h2 className="text-3xl font-[800] text-[#0F172A] tracking-[-0.02em]">
                The Tools Every Modern Advocate Needs
              </h2>
              <div className="w-16 h-[3px] bg-[#C89B3C] mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "AI Insights", desc: "Identify missing documents, pending evidence, and compliance gaps." },
                { icon: Calendar, title: "Smart Notifications", desc: "Never miss a deadline, hearing, or filing requirement." },
                { icon: Users, title: "Attendance Tracker", desc: "Ensures all parties are notified & present on hearing day." },
                { icon: FileText, title: "Digital Case Diary", desc: "Your entire case preparation in one clean, reliable interface." },
                { icon: Shield, title: "Privacy & Security First", desc: "End-to-end encrypted. Your cases stay yours." },
              ].map((feat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -6, borderColor: '#C89B3C', boxShadow: '0 12px 32px rgba(15,23,42,0.06)' }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  className="group flex flex-col items-center text-center p-8 rounded-[16px] border border-[#E5E7EB] bg-white transition-all duration-300"
                >
                  <div className="p-4 rounded-full bg-slate-50 group-hover:bg-amber-50 transition-colors duration-300 mb-6">
                    <feat.icon className="h-8 w-8 text-[#d4a53a]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1E293B] mb-3">{feat.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{feat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Transition Strip */}
        <div className="w-full h-20 bg-gradient-to-b from-transparent to-[#1E3A5F]"></div>

        {/* Testimonials Slider - Elite Feel */}
        <section className="py-24 relative overflow-hidden text-white" style={{ background: 'radial-gradient(circle at top, #24466E, #1E3A5F)' }}>
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-16 tracking-tight">What Legal Experts Say</h2>
            <div className="relative max-w-4xl mx-auto min-h-[300px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute w-full px-8"
                >
                  <div className="backdrop-blur-md p-10 md:p-12 rounded-3xl text-center shadow-2xl relative"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>

                    {/* Subtle quote icon */}
                    <div className="absolute top-8 left-8 opacity-20">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="#C89B3C" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                      </svg>
                    </div>

                    <div className="flex justify-center gap-1 mb-8">
                      {[1, 2, 3, 4, 5].map(s => <Award key={s} className="h-5 w-5 text-[#d4a53a]" />)}
                    </div>
                    <p className="text-xl md:text-2xl text-slate-100 mb-8 leading-[1.6] font-light tracking-wide">"{testimonials[currentTestimonial].quote}"</p>
                    <div>
                      <div className="font-bold text-white text-lg tracking-wide">{testimonials[currentTestimonial].author}</div>
                      <div className="text-[#d4a53a] text-sm uppercase tracking-wider opacity-90 mt-1">{testimonials[currentTestimonial].role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute -bottom-16 flex gap-3">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentTestimonial ? 'bg-[#d4a53a] w-8' : 'bg-white/20 w-2 hover:bg-white/40'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Light Theme for Contrast */}
        <section className="py-24 relative overflow-hidden bg-slate-50 border-t border-slate-200">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(200,155,60,0.05)_0%,_transparent_70%)]" />
          </div>

          <div className="container relative z-10 px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-[800] tracking-[-0.02em] text-[#0F172A] leading-tight">
                Be Ready Before the Court Is.
              </h2>
              <p className="text-slate-600 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
                Start your journey toward faster justice. Join the legal tech revolution today.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-5 pt-6">
                <Link to="/register">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto text-[#1E3A5F] font-bold h-14 px-10 rounded-xl shadow-lg hover:shadow-[#C89B3C]/30 transition-all duration-300"
                    style={{ background: '#C89B3C' }} // Gold primary
                  >
                    Create Free Account
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto bg-white border-slate-300 text-slate-700 h-14 px-10 rounded-xl font-medium transition-all duration-300 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-400"
                  >
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Sticky Ask AI Button */}
      <div className="fixed bottom-8 right-8 z-50 group">
        <div className="absolute bottom-16 right-0 w-48 bg-white rounded-lg shadow-2xl border border-slate-200 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto origin-bottom-right transform scale-95 group-hover:scale-100">
          <div className="flex flex-col gap-1">
            <button className="flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded text-sm text-slate-700 text-left">
              <Scan className="h-4 w-4 text-[#d4a53a]" /> Scan FIR / Docs
            </button>
            <button className="flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded text-sm text-slate-700 text-left">
              <Search className="h-4 w-4 text-[#d4a53a]" /> Find Judge
            </button>
            <button className="flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded text-sm text-slate-700 text-left">
              <Calendar className="h-4 w-4 text-[#d4a53a]" /> Track Hearing
            </button>
          </div>
        </div>
        <button className="bg-[#1e3a5f] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-300 border-2 border-[#d4a53a]">
          <MessageSquare className="h-6 w-6" />
        </button>
        <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
      </div>

      <footer className="bg-slate-900 text-slate-400 py-16 relative overflow-hidden">
        {/* Top Gold Gradient Border */}
        <div className="absolute top-0 left-0 w-full h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #C89B3C, transparent)' }}></div>

        {/* Vignette Background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)] pointer-events-none"></div>

        <div className="container relative z-10 px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5 mb-16">
            {/* Brand Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 group cursor-default">
                <Scale className="h-8 w-8 text-[#d4a53a] transition-transform duration-500 group-hover:rotate-12" />
                <span className="font-bold text-2xl text-white">Auchitya</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-300 max-w-xs">
                Innovating India’s justice system with secure, AI-driven solutions.
                <span className="block mt-2 italic text-[#d4a53a] opacity-80">Built for Justice Delivery.</span>
              </p>
              <div className="flex gap-4">
                {[Linkedin, Twitter, Github].map((Icon, i) => (
                  <a key={i} href="#" className="p-2 border border-[#d4a53a]/30 rounded-full hover:bg-[#d4a53a]/10 hover:border-[#d4a53a] transition-all group">
                    <Icon className="h-4 w-4 text-[#d4a53a] group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Platform Column */}
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-6 hover:text-[#d4a53a] transition-colors"><BarChart className="h-4 w-4 text-[#d4a53a]" /> Platform</h4>
              <ul className="space-y-4 text-sm">
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">Advocate Dashboard</Link></li>
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">Case Preparation</Link></li>
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">AI Risk Analysis</Link></li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-6 hover:text-[#d4a53a] transition-colors"><Landmark className="h-4 w-4 text-[#d4a53a]" /> Company</h4>
              <ul className="space-y-4 text-sm">
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">About Auchitya</Link></li>
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">Our Mission</Link></li>
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">Careers</Link></li>
              </ul>
            </div>

            {/* Resources Column (New) */}
            <div>
              <h4 className="flex items-center gap-2 font-bold text-white mb-6 hover:text-[#d4a53a] transition-colors"><FileText className="h-4 w-4 text-[#d4a53a]" /> Resources</h4>
              <ul className="space-y-4 text-sm">
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">Documentation</Link></li>
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">API Access</Link></li>
                <li><Link to="#" className="hover:text-[#d4a53a] hover:underline underline-offset-4 decoration-[#d4a53a]/50 transition-all">Case Guidelines</Link></li>
              </ul>
            </div>

            {/* Legal/Support Column */}
            <div className="space-y-6">
              <div>
                <h4 className="flex items-center gap-2 font-bold text-white mb-6 hover:text-[#d4a53a] transition-colors"><ShieldCheck className="h-4 w-4 text-[#d4a53a]" /> Stay Updated</h4>
                <p className="text-xs text-slate-400 mb-4">Legal-tech updates & new features.</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Email address"
                    className="bg-slate-800/50 border border-[#d4a53a]/30 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#d4a53a] w-full"
                  />
                  <button className="bg-[#d4a53a] text-[#1e3a5f] px-3 py-2 rounded font-bold hover:bg-[#b88d2f] transition-colors">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Trust & Contact Row */}
          <div className="py-8 border-y border-slate-800 grid md:grid-cols-2 gap-8">
            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <CheckCircle className="h-4 w-4 text-green-500" /> ISO/IEC 27001 Compliant
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Lock className="h-4 w-4 text-green-500" /> 256-bit SSL Encryption
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Users className="h-4 w-4 text-[#d4a53a]" /> Trusted by 500+ Professionals
              </div>
            </div>
            <div className="flex flex-wrap gap-6 md:justify-end items-center text-sm text-slate-300">
              <a href="mailto:support@auchitya.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-[#d4a53a]" /> support@auchitya.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-[#d4a53a]" /> +91 98765-43210
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-1">
              &copy; 2025 Auchitya Justice Platform. Made in India <img src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" alt="India" className="h-3 w-4 inline ml-1 shadow-sm" />. All rights reserved.
            </div>
            <div className="flex gap-6">
              <Link to="#" className="hover:text-[#d4a53a] transition-colors">Home</Link>
              <Link to="#" className="hover:text-[#d4a53a] transition-colors">Dashboard</Link>
              <Link to="#" className="hover:text-[#d4a53a] transition-colors">Pricing</Link>
              <Link to="#" className="hover:text-[#d4a53a] transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
