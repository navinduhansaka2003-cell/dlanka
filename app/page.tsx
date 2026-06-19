"use client";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

import { 
  Briefcase, ShieldCheck, ArrowRight, 
  ChevronRight, Play
} from "lucide-react";

export default function HomePage() {
  
  // 6 Core Business Sectors
  const sectors = [
    { title: "Polyethene Raw Materials", desc: "Premium grade plastic polymer granules for high-output industrial applications." },
    { title: "Industrial Packaging Material", desc: "Heavy-duty films, protective wraps, and commercial grade containment systems." },
    { title: "Manufacturing Machinery", desc: "Advanced high-speed automated machinery engineered for enterprise lines." },
    { title: "Industrial Accessories", desc: "Precision components, replacement hardware, and optimization tools." },
    { title: "Global Sourcing & Import", desc: "Direct access to 100% virgin quality materials from verified international networks." },
    { title: "Export Operations", desc: "Seamless supply chain pipelines serving global hubs across the UK, China, and Asia." }
  ];

  // 6 Corporate Pillars
  const pillars = [
    "Global Reach", "Premium Quality", "Reliable Partner", 
    "Innovative Solutions", "Sustainable Practices", "Customer Focused"
  ];

  // Workflow Production Steps
  const steps = [
    { num: "01", name: "Raw Material", desc: "Inspection of 100% virgin polymer inputs" },
    { num: "02", name: "Extrusion", desc: "Melting and feeding through precision dies" },
    { num: "03", name: "Bubble Formation", desc: "Controlled air-cooling vertical inflation" },
    { num: "04", name: "Film Winding", desc: "High-speed automated tension roll winding" },
    { num: "05", name: "Printing", desc: "Multi-color brand flexographic layout graphics" },
    { num: "06", name: "Slitting", desc: "Precision razor cutting to custom width specs" },
    { num: "07", name: "Bag Making", desc: "Automated heat sealing, cutting & punching" },
    { num: "08", name: "Dispatch", desc: "Strict quality clearance and global logistics" }
  ];

  // Animation Constants (Explicitly typed with Variants)
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
      
  return (
    <div className="w-full min-h-screen bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 text-white pt-24 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative Background Light Leak Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-emerald/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-[-100px] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          
          {/* Left Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-brand-emerald/20 px-4 py-1.5 rounded-full backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse" />
              <span className="text-brand-emerald font-extrabold tracking-widest text-xs uppercase">
                Deyon Lanka Holdings (Pvt) Ltd
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              YOUR TRUSTED PARTNER IN <span className="text-brand-emerald underline decoration-brand-emerald/30 underline-offset-8">IMPORT | EXPORT | MANUFACTURING</span>
            </h1>
            
            <p className="text-slate-300 text-lg sm:text-xl max-w-xl leading-relaxed font-normal">
              We supply top-tier polyethene raw materials, industrial packaging solutions, cutting-edge manufacturing machinery, and technical accessories to scale your commercial production.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.a 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/94777537538"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-emerald hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-xl shadow-[0_20px_40px_-10px_rgba(16,185,129,0.3)] transition-all text-center flex items-center justify-center gap-2 group"
              >
                Inquire via WhatsApp
                <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </motion.a>
              
              <motion.a 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="tel:0777537538"
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-xl border border-slate-800 transition-all text-center shadow-lg"
              >
                Call Hotline
              </motion.a>
            </div>
          </motion.div>

          {/* Right Image Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative w-full h-[380px] sm:h-[480px] bg-slate-950/60 rounded-3xl border border-slate-800/80 overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-sm group"
          >
            <Image
              src="/ChatGPT Image Jun 14, 2026, 11_59_51 PM.png"
              alt="Industrial Manufacturing Banner"
              fill
              quality={100}
              unoptimized={true}
              className="object-contain transform group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* 2. CORE VALUES RIBBON */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-emerald-500 to-brand-emerald py-6 shadow-2xl rounded-2xl border border-emerald-400/20"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center text-white font-black text-xs sm:text-sm tracking-wider uppercase">
            {pillars.map((pillar, index) => (
              <div key={index} className="flex items-center justify-center gap-2.5 border-r last:border-0 border-white/20 px-3">
                <ShieldCheck size={18} className="shrink-0 text-slate-950" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. CORE BUSINESS SECTORS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Our Core Business Sectors
          </h2>
          <div className="w-20 h-1 bg-brand-emerald mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Delivering robust excellence and integrated operations across six foundational industrial channels.
          </p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {sectors.map((sector, index) => (
            <motion.div 
              key={index} 
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-200/60 overflow-hidden flex flex-col group"
            >
              {/* Top Graphic Panel Header */}
              <div className="bg-gradient-to-r from-slate-950 to-slate-900 p-6 flex justify-between items-center text-white border-b border-slate-800">
                <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-brand-emerald group-hover:bg-brand-emerald group-hover:text-white transition-colors duration-300 shadow-inner">
                  <Briefcase size={24} />
                </div>
                <span className="text-xs font-mono font-bold tracking-widest text-slate-500 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800/80">
                  SECTOR 0{index + 1}
                </span>
              </div>
              
              {/* Card Details Body */}
              <div className="p-7 flex-grow flex flex-col justify-between bg-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full pointer-events-none -z-10 group-hover:bg-emerald-50/40 transition-colors" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-emerald transition-colors tracking-tight">
                    {sector.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    {sector.desc}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-brand-emerald font-extrabold text-xs tracking-widest">
                  <span>ENTERPRISE GRADE</span>
                  <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. PRODUCTION PROCESS SECTION */}
      <section className="bg-gradient-to-b from-slate-950 to-slate-900 text-white py-24 my-16 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-emerald/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              End-to-End Production Process Line
            </h2>
            <div className="w-20 h-1 bg-brand-emerald mx-auto mt-4 rounded-full" />
            <p className="text-slate-400 mt-4 text-base sm:text-lg">
              A comprehensive technical overview of our streamlined, automated production line mechanisms.
            </p>
          </div>

          {/* Top Asset Workflow Overview Graphic */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full h-[280px] sm:h-[450px] md:h-[520px] bg-slate-900/40 rounded-3xl border border-slate-800/80 overflow-hidden mb-16 shadow-2xl backdrop-blur-sm"
          >
            <Image
              src="/production-process.png"
              alt="Production Line Overview Graphic Asset"
              fill
              quality={100}
              unoptimized={true}
              className="object-contain"
            />
          </motion.div>

          {/* Bottom Grid for Steps */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
          >
            {steps.map((step, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp}
                whileHover={{ scale: 1.02, borderColor: "#10b98150" }}
                className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between hover:bg-slate-900/80 transition-all duration-300 relative group"
              >
                <div>
                  <span className="text-brand-emerald font-mono font-black block text-xs tracking-widest mb-1.5 bg-emerald-500/10 px-2 py-0.5 rounded w-max border border-brand-emerald/10">
                    STEP {step.num}
                  </span>
                  <h4 className="text-lg font-bold text-white mb-1 group-hover:text-brand-emerald transition-colors tracking-tight">{step.name}</h4>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mt-4 pt-3 border-t border-slate-800 font-medium">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. MEDIA & INDUSTRY UPDATES HUB */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Media & Industry Updates Hub
          </h2>
          <div className="w-20 h-1 bg-brand-emerald mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Real-time insights from our manufacturing floors and premium industrial material supply chains.
          </p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          
          {/* Card 1 (Video): Production Reels 1 */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl shadow-md hover:shadow-2xl border border-slate-200/60 overflow-hidden flex flex-col group transition-all duration-300">
            <div className="relative w-full h-56 bg-slate-50 border-b border-slate-100 flex items-center justify-center overflow-hidden">
              <Image 
                src="/Bag Making Machine Range.png" 
                alt="Production Reels 1 Thumbnail" 
                fill 
                quality={100}
                unoptimized={true} 
                className="object-contain transform group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-slate-900 shadow-xl transform group-hover:scale-110 transition-transform">
                  <Play size={18} className="fill-slate-900 ml-0.5" />
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between bg-white">
              <div>
                <span className="bg-red-50 text-red-600 border border-red-200/50 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest inline-block mb-3">
                  Production Video Reel
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight group-hover:text-brand-emerald transition-colors">High-Speed Extrusion Reel 1</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  Experience our premium automated extrusion line running at continuous optimal output parameters.
                </p>
              </div>
              <motion.a 
                whileTap={{ scale: 0.98 }}
                href="https://www.facebook.com/share/r/1B7tZZ9Y8G/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-6 inline-block text-center w-full bg-slate-950 hover:bg-slate-900 text-white font-bold py-3 rounded-xl text-sm transition-all shadow-md"
              >
                Watch Reel on Facebook
              </motion.a>
            </div>
          </motion.div>

          {/* Card 2 (Video): Factory Machinery Overview */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl shadow-md hover:shadow-2xl border border-slate-200/60 overflow-hidden flex flex-col group transition-all duration-300">
            <div className="relative w-full h-56 bg-slate-50 border-b border-slate-100 flex items-center justify-center overflow-hidden">
              <Image 
                src="/Blow Molding Machines Line.png" 
                alt="Factory Machinery Overview Thumbnail" 
                fill 
                quality={100}
                unoptimized={true} 
                className="object-contain transform group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-slate-900 shadow-xl transform group-hover:scale-110 transition-transform">
                  <Play size={18} className="fill-slate-900 ml-0.5" />
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between bg-white">
              <div>
                <span className="bg-blue-50 text-blue-600 border border-blue-200/50 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest inline-block mb-3">
                  Machinery Overview
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight group-hover:text-brand-emerald transition-colors">Factory Floor Machinery Operations</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  A multi-angle look into our heavy blowing, printing, and slitting industrial manufacturing layout plants.
                </p>
              </div>
              <motion.a 
                whileTap={{ scale: 0.98 }}
                href="https://www.facebook.com/share/v/18p7tHMwAh/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-6 inline-block text-center w-full bg-slate-950 hover:bg-slate-900 text-white font-bold py-3 rounded-xl text-sm transition-all shadow-md"
              >
                Watch Full Video
              </motion.a>
            </div>
          </motion.div>

          {/* Card 3 (Premium Facebook Post Card): Textual box card */}
          <motion.div variants={fadeInUp} className="bg-gradient-to-br from-slate-950 to-slate-900 rounded-2xl shadow-md hover:shadow-2xl border border-slate-800 p-6 sm:p-7 flex flex-col justify-between text-white group transition-all duration-300 relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-brand-emerald/5 rounded-full pointer-events-none" />
            <div>
              <span className="bg-brand-emerald text-slate-950 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest inline-block mb-4 border border-brand-emerald/20">
                Premium Product Update
              </span>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-brand-emerald transition-colors">
                Premium Filler Masterbatch Supply (PP, PE, HDPE, LDPE)
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                Direct distribution of elite additive compounds ensuring maximum dispersion capability for heavy-duty setups.
              </p>
              
              {/* 4 Emerald Color HTML Text Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {["High Loading Rate", "High Whiteness", "Ready to Ship", "Factory Price"].map((badge, bIdx) => (
                  <span key={bIdx} className="bg-emerald-950/50 border border-brand-emerald/20 text-brand-emerald text-[11px] px-2.5 py-1 rounded-lg font-bold tracking-wide">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://www.facebook.com/share/1LxY9BYjTx/?mibextid=wwXIfr"
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl text-center text-sm transition-all shadow-lg shadow-emerald-500/10 block"
            >
              View Full Post & Get a Quote
            </motion.a>
          </motion.div>

        </motion.div>
      </section>
    </div>
  );
}