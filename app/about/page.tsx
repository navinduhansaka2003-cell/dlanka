"use client";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

import { 
  Eye, Target, Leaf, Globe, Layers, CheckCircle, 
  DollarSign, RefreshCw, Smile, Handshake, ChevronRight
} from "lucide-react";

export default function AboutPage() {
  
  // 8 Value Factors Grid
  const valueFactors = [
    { icon: <Globe size={28} />, title: "Global Sourcing Expertise", desc: "Direct manufacturing partnerships globally ensuring top-tier virgin grade material allocation." },
    { icon: <Layers size={28} />, title: "Complete Industrial Solutions", desc: "One-stop integration spanning raw polymers, heavy automated machineries, and adhesive configurations." },
    { icon: <CheckCircle size={28} />, title: "Quality Assured Products", desc: "Strict verification parameters applied systematically onto all operational product outputs." },
    { icon: <DollarSign size={28} />, title: "Competitive Pricing", desc: "Direct-to-factory corporate financial architectures optimized for maximizing partner margins." },
    { icon: <RefreshCw size={28} />, title: "Reliable Supply Chain", desc: "Consistent material flow and asset delivery protocols avoiding pipeline downtimes." },
    { icon: <Leaf size={28} />, title: "Sustainable & Eco Focus", desc: "Active focus on embedding circular economy parameters across high-output conversion cycles." },
    { icon: <Smile size={28} />, title: "Customer-Centric Approach", desc: "Dedicated corporate support channels customized for precise technical modifications." },
    { icon: <Handshake size={28} />, title: "Trusted Business Partner", desc: "A definitive track-record of industrial consistency powering enterprise players nationwide." }
  ];

  // Framer Motion Variants for Smooth Animations (Explicitly typed with Variants)
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24 overflow-x-hidden selection:bg-brand-emerald selection:text-white">
      
      {/* 1. EXECUTIVE CORPORATE PROFILE HERO */}
      <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 text-white pt-24 pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Decorative Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-emerald/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-brand-emerald font-extrabold tracking-widest text-xs uppercase bg-emerald-500/10 px-4 py-1.5 rounded-full inline-block mb-4 border border-brand-emerald/20 animate-pulse">
              Corporate Dossier
            </span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Executive Corporate Profile
            </h1>
          </motion.div>

          {/* Top Graphic Asset Full Object-Contain Layout with Smooth Hover */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-full h-[320px] sm:h-[480px] md:h-[560px] bg-slate-900/60 rounded-3xl border border-slate-800/80 overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-sm group"
          >
            <Image
              src="/about.png"
              alt="Corporate Executive Group Profile Graphic"
              fill
              quality={100}
              unoptimized={true}
              className="object-contain transform group-hover:scale-[1.01] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Verbatim Official Company Overview Copy Web Typography */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto space-y-6 text-slate-300 leading-relaxed text-base sm:text-lg bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-8 sm:p-10 rounded-2xl border border-slate-800/60 shadow-xl backdrop-blur-md relative"
          >
            <div className="absolute top-0 left-0 w-16 h-[2px] bg-brand-emerald" />
            <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-brand-emerald first-letter:mr-2 first-letter:float-left">
              <strong>Deyon Lanka Holdings (Pvt) Ltd</strong> operating as a premier enterprise-grade corporate entity, commands a reliable stance within the industrial horizons of Sri Lanka and global networks. Strategically anchored with its administrative Head Office at Kelaniya and centralized distribution warehousing facilities stationed at Ja-Ela, the company spearheads the synchronized supply, import, export, and systemized delivery matrices of heavy manufacturing setups.
            </p>
            <p>
              Our production competencies extend fluidly into end-to-end setups, managing vast output lines of polyethene formulations, flexible packaging mediums, and raw polymer resources. Built to address high-capacity industrial demands, our distribution framework covers essential commercial commodities including heavy Blown Film Extruders, multi-axis Flexographic Printing Systems, High-Precision Slitting layouts, and fully automated Bag Making heavy-machinery pipelines.
            </p>
            <p className="text-slate-200 font-medium">
              By driving robust logistical architectures and ensuring rigorous verification matrices across technical supplies, Deyon Lanka Holdings guarantees non-stop continuous factory operation. We empower businesses to move away from fragmented supply dependencies and instead embrace structurally stable, integrated production flows.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. IDENTITY STATEMENTS MODULE (3-Column Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Vision Card */}
          <motion.div 
            variants={fadeInUp}
            className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-slate-200/60 flex flex-col items-center text-center group hover:border-brand-emerald hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 to-brand-emerald opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-4 bg-emerald-50 rounded-2xl mb-6 group-hover:bg-brand-emerald group-hover:text-white transition-all duration-300 text-brand-emerald shadow-inner transform group-hover:rotate-6">
              <Eye size={30} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Our Vision</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium italic">
              "To lead the transition towards sustainable packaging and industrial solutions by delivering innovative, environmentally responsible products that create a better future for generations to come."
            </p>
          </motion.div>

          {/* Mission Card */}
          <motion.div 
            variants={fadeInUp}
            className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-slate-200/60 flex flex-col items-center text-center group hover:border-brand-emerald hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 to-brand-emerald opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-4 bg-emerald-50 rounded-2xl mb-6 group-hover:bg-brand-emerald group-hover:text-white transition-all duration-300 text-brand-emerald shadow-inner transform group-hover:rotate-6">
              <Target size={30} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Our Mission</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium italic">
              "To provide high-quality packaging materials, raw materials, and industrial solutions while promoting environmental sustainability, reducing waste, supporting circular economy practices, and creating long-term value for our customers, communities, and the planet."
            </p>
          </motion.div>

          {/* Sustainability Banner Card */}
          <motion.div 
            variants={fadeInUp}
            className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-slate-200/60 flex flex-col items-center text-center group hover:border-brand-emerald hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 to-brand-emerald opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-4 bg-emerald-50 rounded-2xl mb-6 group-hover:bg-brand-emerald group-hover:text-white transition-all duration-300 text-brand-emerald shadow-inner transform group-hover:rotate-6">
              <Leaf size={30} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Sustainability</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium italic">
              "At Deyon Lanka Holdings, we are committed to promoting environmentally friendly solutions through sustainable materials, responsible sourcing, efficient manufacturing, and innovative packaging technologies that minimize environmental impact while maximizing product performance."
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. WHY CHOOSE US (8 Value Factors Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Why Corporate Leaders Choose Deyon Lanka
          </h2>
          <div className="w-24 h-1 bg-brand-emerald mx-auto mt-4 rounded-full" />
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            An overview of the unique structural values and operational parameters that anchor our enterprise business partnerships.
          </p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {valueFactors.map((factor, index) => (
            <motion.div 
              key={index} 
              variants={fadeInUp}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start group"
            >
              <div className="mb-5 bg-slate-50 p-3 rounded-xl border border-slate-100 text-brand-emerald group-hover:bg-brand-emerald group-hover:text-white group-hover:border-brand-emerald transition-colors duration-300 shadow-sm">
                {factor.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight group-hover:text-brand-emerald transition-colors">
                {factor.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">{factor.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. COMPANY STRENGTHS & LOGISTICS MAP PANEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900 rounded-3xl text-white overflow-hidden p-8 sm:p-14 border border-slate-800 shadow-2xl relative"
        >
          {/* Decorative Ring Background */}
          <div className="absolute -right-16 -bottom-16 w-64 h-64 border-8 border-brand-emerald/10 rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center relative z-10">
            
            {/* Core Stats Block */}
            <div className="space-y-8 lg:col-span-1">
              <div className="border-l-4 border-brand-emerald pl-5">
                <h3 className="text-3xl font-extrabold tracking-tight">Global Logistics Footprint</h3>
                <p className="text-slate-400 text-sm mt-1.5">Our production strengths & trade networks</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-2">
                <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800/80 hover:border-brand-emerald/40 transition-colors shadow-inner">
                  <span className="text-4xl sm:text-5xl font-black text-brand-emerald block tracking-tight">120+</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-widest block mt-1">Active Global Clients</span>
                </div>
                <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800/80 hover:border-brand-emerald/40 transition-colors shadow-inner">
                  <span className="text-4xl sm:text-5xl font-black text-brand-emerald block tracking-tight">100%</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-widest block mt-1">Virgin Polymer Sourcing</span>
                </div>
              </div>
            </div>

            {/* Network Countries Text Card Blocks */}
            <div className="lg:col-span-2 bg-slate-900/40 p-6 sm:p-10 rounded-2xl border border-slate-800/60 space-y-6 backdrop-blur-sm">
              <h4 className="text-xl font-bold text-white tracking-wide flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-emerald animate-ping" />
                Established Export & Sourcing Networks
              </h4>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Deyon Lanka Holdings maintains continuous container logistics and raw material import-export pipelines connecting major global manufacturing zones directly with our domestic infrastructure.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-4">
                {["United Kingdom", "China", "Bangladesh", "Hong Kong", "Malaysia"].map((country, cIdx) => (
                  <div 
                    key={cIdx} 
                    className="bg-slate-950 border border-slate-800/80 px-4 py-3.5 rounded-xl text-center text-xs font-bold tracking-wider text-slate-200 hover:border-brand-emerald/60 hover:text-white transition-all duration-300 shadow-md flex items-center justify-center gap-1 group"
                  >
                    {country}
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-emerald" />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </section>

    </div>
  );
}