"use client";

import { useState } from 'react';
import Image from 'next/image';

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState<'raw' | 'machinery'>('raw');

  const getWhatsAppLink = (productName: string) => {
    return `https://wa.me/94771234567?text=I%20am%20interested%20in%20${encodeURIComponent(productName)}`;
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      
      {/* =========================================================================
          TABS NAVIGATION BUTTONS (GREEN COLOR)
         ========================================================================= */}
      <div className="flex justify-center space-x-4 border-b border-slate-200 pb-6">
        <button
          onClick={() => setActiveTab('raw')}
          className={`px-6 py-3 font-bold rounded-lg text-sm transition-all duration-200 ${
            activeTab === 'raw' 
              ? 'bg-green-600 text-white shadow-md transform scale-105' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Raw Materials
        </button>
        <button
          onClick={() => setActiveTab('machinery')}
          className={`px-6 py-3 font-bold rounded-lg text-sm transition-all duration-200 ${
            activeTab === 'machinery' 
              ? 'bg-green-600 text-white shadow-md transform scale-105' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Machinery
        </button>
      </div>

      {/* =========================================================================
          TAB 1: RAW MATERIALS (Items 2, 3, 4, 5)
         ========================================================================= */}
      {activeTab === 'raw' && (
        <div className="space-y-12 animate-fadeIn">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-extrabold text-slate-900">Industrial Raw Materials & Solutions</h2>
            <p className="text-slate-500 text-xs mt-1">Premium processing materials and commercial solutions.</p>
          </div>

          {/* ITEM 2: MASTER BATCH */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Segment 2: Premium Raw Materials */}
          <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
            <div className="relative w-full h-60 bg-slate-100"><Image src="/Premium Raw Materials.png" alt="Premium Raw Materials" fill unoptimized={true} className="object-contain" /></div>
            <div className="p-6 bg-white flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-2 mb-3">Premium Raw Materials</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">Direct allocation of high-grade commercial polymer options. We stock premium virgin raw granules ensuring optimal melt strength, extreme tensile resistance, and clean processing profiles across machinery setups.</p>
                <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-700">
                  {["LDPE", "HDPE", "PP Polypropylene", "BOPP Film Sourcing", "PET Capabilities"].map((rm, idx) => (
                    <span key={idx} className="bg-slate-100 px-3 py-1 rounded border border-slate-200">{rm}</span>
                  ))}
                </div>
              </div>
              <a href={getWhatsAppLink("Premium Raw Materials Portfolio")} className="block text-center w-full bg-brand-emerald text-white font-bold py-3 rounded-lg text-sm mt-6 transition-all">Order via WhatsApp</a>
            </div>
          </div>

          {/* Segment 3: Masterbatch Solutions */}
          <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
            <div className="relative w-full h-60 bg-slate-100"><Image src="/need Industrial Raw Materials 'Masterbatch Solutions.png" alt="Masterbatch Solutions" fill unoptimized={true} className="object-contain" /></div>
            <div className="p-6 bg-white flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-2 mb-3">Masterbatch Solutions</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">Our compounds offer exceptional color dispersion, uniform thermal consistency, and unmatched heat stability during high-speed blow processes.</p>
                <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] font-bold text-slate-600">
                  {["White", "Black", "Red", "Yellow", "Blue", "Green", "Orange", "Violet", "Brown", "Grey", "Pink", "Gold"].map((color, idx) => (
                    <span key={idx} className="bg-slate-50 border border-slate-200/80 py-1 rounded shadow-sm">{color}</span>
                  ))}
                </div>
              </div>
              <a href={getWhatsAppLink("Masterbatch Solutions Range")} className="block text-center w-full bg-brand-emerald text-white font-bold py-3 rounded-lg text-sm mt-6 transition-all">Order via WhatsApp</a>
            </div>
          </div>

        </section>

        {/* =========================================================================
            SEGMENT 4: COMPLETE PACKAGING MATERIALS PORTFOLIO
           ========================================================================= */}
        <section className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
          <div className="relative w-full h-64 bg-slate-100"><Image src="/Complete Packaging Materials Portfolio (3).png" alt="Packaging Materials Portfolio" fill unoptimized={true} className="object-contain" /></div>
          <div className="p-6 bg-white space-y-4">
            <h3 className="text-2xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-3">Complete Packaging Materials Portfolio</h3>
            <p className="text-slate-600 text-sm max-w-4xl">Ready-to-ship, high-grade stock items optimized for immediate commercial dispatch and freight distribution.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-slate-800 pt-2">
              {["PP Strapping Tape", "Stretch Film", "Bubble Wrap", "Courier Bags", "Cling Film", "Shrink Film", "Mulch Film", "Vacuum Packaging Bags"].map((pkg, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 p-2.5 rounded text-center shadow-sm">{pkg}</div>
              ))}
            </div>
            <a href={getWhatsAppLink("Complete Packaging Materials Portfolio")} className="block text-center w-full bg-brand-emerald text-white font-bold py-3 rounded-lg text-sm transition-all mt-4">Order via WhatsApp</a>
          </div>
        </section>

        {/* =========================================================================
            SEGMENT 5: PREMIUM ADHESIVE TAPES & TECHNICAL SPECIFICATIONS
           ========================================================================= */}
        <section className="space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-3 tracking-tight">
            Premium Adhesive Tapes & Technical Data Specs
          </h2>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            
            {/* Tape 1 */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-48 bg-slate-100"><Image src="/BOPP Carton Sealing Tape (Clear  Tan).png" alt="BOPP Carton Sealing Tape" fill unoptimized={true} className="object-contain" /></div>
              <div className="p-5 bg-white flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">1. BOPP Carton Sealing Tape (Clear / Tan)</h3>
                  <p className="text-xs text-slate-600 mt-1">Engineered for medium & heavy-duty industrial carton sealing, intense warehouse inventory management, and overseas freight shipping.</p>
                  <div className="overflow-x-auto mt-3"><table className="w-full text-[11px] text-left border-collapse border border-slate-200"><thead><tr className="bg-slate-100">
                    <th className="p-1.5 border border-slate-200">Base Film</th><th className="p-1.5 border border-slate-200">Adhesive Type</th><th className="p-1.5 border border-slate-200">Available Widths</th><th className="p-1.5 border border-slate-200">Roll Length</th>
                  </tr></thead><tbody><tr>
                    <td className="p-1.5 border border-slate-200 font-medium">BOPP Film</td><td className="p-1.5 border border-slate-200">Emulsion Acrylic</td><td className="p-1.5 border border-slate-200">24, 36, 48, 60, 72 mm</td><td className="p-1.5 border border-slate-200">50m to 1000m</td>
                  </tr></tbody></table></div>
                </div>
                <a href={getWhatsAppLink("BOPP Carton Sealing Tape")} className="w-full bg-brand-emerald text-white text-xs font-bold py-2.5 rounded text-center block">Order via WhatsApp</a>
              </div>
            </div>

            {/* Tape 2 */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-48 bg-slate-100"><Image src="/Premium Masking Tape (General Purpose & High-Temp).png" alt="Premium Masking Tape" fill unoptimized={true} className="object-contain" /></div>
              <div className="p-5 bg-white flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">2. Premium Masking Tape (General Purpose & High-Temp)</h3>
                  <p className="text-xs text-slate-600 mt-1">Perfect for high-precision industrial masking, automotive paint spraying protection layouts, and architectural bundling operations.</p>
                  <div className="overflow-x-auto mt-3"><table className="w-full text-[11px] text-left border-collapse border border-slate-200"><thead><tr className="bg-slate-100">
                    <th className="p-1.5 border border-slate-200">Base Type</th><th className="p-1.5 border border-slate-200">Adhesive</th><th className="p-1.5 border border-slate-200">Thickness</th><th className="p-1.5 border border-slate-200">Width Range</th>
                  </tr></thead><tbody><tr>
                    <td className="p-1.5 border border-slate-200 font-medium">Crepe Paper</td><td className="p-1.5 border border-slate-200">Natural Rubber</td><td className="p-1.5 border border-slate-200">135 ± 10 mic</td><td className="p-1.5 border border-slate-200">12mm to 48mm</td>
                  </tr></tbody></table></div>
                </div>
                <a href={getWhatsAppLink("Premium Masking Tape")} className="w-full bg-brand-emerald text-white text-xs font-bold py-2.5 rounded text-center block">Order via WhatsApp</a>
              </div>
            </div>

            {/* Tape 3 */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-48 bg-slate-100"><Image src="/Double-Sided Foam Tapes (EVA  PE High-Bond).png" alt="Double-Sided Foam Tapes" fill unoptimized={true} className="object-contain" /></div>
              <div className="p-5 bg-white flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">3. Double-Sided Foam Tapes (EVA / PE High-Bond)</h3>
                  <p className="text-xs text-slate-600 mt-1">Designed for structural sound dampening, heavy shock absorption, industrial mirror mounting, and electronics structural sealing panels.</p>
                  <div className="overflow-x-auto mt-3"><table className="w-full text-[11px] text-left border-collapse border border-slate-200"><thead><tr className="bg-slate-100">
                    <th className="p-1.5 border border-slate-200">Core Base</th><th className="p-1.5 border border-slate-200">Adhesive Mix</th><th className="p-1.5 border border-slate-200">Foam Density</th>
                  </tr></thead><tbody><tr>
                    <td className="p-1.5 border border-slate-200 font-medium">EVA / PE Foam</td><td className="p-1.5 border border-slate-200">Acrylic / Hot Melt</td><td className="p-1.5 border border-slate-200">65 - 95 kg/m³</td>
                  </tr></tbody></table></div>
                </div>
                <a href={getWhatsAppLink("Double-Sided Foam Tapes")} className="w-full bg-brand-emerald text-white text-xs font-bold py-2.5 rounded text-center block">Order via WhatsApp</a>
              </div>
            </div>

            {/* Tape 4 */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-48 bg-slate-100"><Image src="/PVC Electrical Insulation Tape.png" alt="PVC Electrical Insulation Tape" fill unoptimized={true} className="object-contain" /></div>
              <div className="p-5 bg-white flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">4. PVC Electrical Insulation Tape</h3>
                  <p className="text-xs text-slate-600 mt-1">Heavy-grade commercial wire wrapping and premium insulation protection of heavy-current joints certified up to 600V parameters.</p>
                  <div className="overflow-x-auto mt-3"><table className="w-full text-[11px] text-left border-collapse border border-slate-200"><thead><tr className="bg-slate-100">
                    <th className="p-1.5 border border-slate-200">Base Material</th><th className="p-1.5 border border-slate-200">Adhesive Base</th><th className="p-1.5 border border-slate-200">Thickness</th><th className="p-1.5 border border-slate-200">Voltage Breakdown</th>
                  </tr></thead><tbody><tr>
                    <td className="p-1.5 border border-slate-200 font-medium">PVC Film</td><td className="p-1.5 border border-slate-200">Rubber Base Compound</td><td className="p-1.5 border border-slate-200">0.13 mm</td><td className="p-1.5 border border-slate-200">&gt;= 5.0 kV</td>
                  </tr></tbody></table></div>
                </div>
                <a href={getWhatsAppLink("PVC Electrical Insulation Tape")} className="w-full bg-brand-emerald text-white text-xs font-bold py-2.5 rounded text-center block">Order via WhatsApp</a>
              </div>
            </div>

            {/* Tape 5 */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-48 bg-slate-100"><Image src="/Heavy-Duty Duct Cloth Tape.png" alt="Heavy-Duty Duct Cloth Tape" fill unoptimized={true} className="object-contain" /></div>
              <div className="p-5 bg-white flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">5. Heavy-Duty Duct Cloth Tape</h3>
                  <p className="text-xs text-slate-600 mt-1">High tensile strength pipe wrapping, industrial moisture sealing, and structural reinforcement systems for heavy-duty carton packing.</p>
                  <div className="overflow-x-auto mt-3"><table className="w-full text-[11px] text-left border-collapse border border-slate-200"><thead><tr className="bg-slate-100">
                    <th className="p-1.5 border border-slate-200">Carrier Material</th><th className="p-1.5 border border-slate-200">Adhesive Type</th><th className="p-1.5 border border-slate-200">Width Widths</th><th className="p-1.5 border border-slate-200">Available Colors</th>
                  </tr></thead><tbody><tr>
                    <td className="p-1.5 border border-slate-200 font-medium">PE-Coated Cloth</td><td className="p-1.5 border border-slate-200">Natural Rubber</td><td className="p-1.5 border border-slate-200">48mm, 60mm</td><td className="p-1.5 border border-slate-200">Silver, Black, Red</td>
                  </tr></tbody></table></div>
                </div>
                <a href={getWhatsAppLink("Heavy-Duty Duct Cloth Tape")} className="w-full bg-brand-emerald text-white text-xs font-bold py-2.5 rounded text-center block">Order via WhatsApp</a>
              </div>
            </div>

            {/* Tape 6 */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-48 bg-slate-100"><Image src="/Fiberglass Filament & Mesh Tape.png" alt="Fiberglass Filament Tape" fill unoptimized={true} className="object-contain" /></div>
              <div className="p-5 bg-white flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">6. Fiberglass Filament & Mesh Tape</h3>
                  <p className="text-xs text-slate-600 mt-1">Extreme structural load anchoring, appliance pallet stabilization strapping, and cross-weave break-free bundle management.</p>
                  <div className="overflow-x-auto mt-3"><table className="w-full text-[11px] text-left border-collapse border border-slate-200"><thead><tr className="bg-slate-100">
                    <th className="p-1.5 border border-slate-200">Filament Type</th><th className="p-1.5 border border-slate-200">Total Thickness</th><th className="p-1.5 border border-slate-200">Holding Performance</th>
                  </tr></thead><tbody><tr>
                    <td className="p-1.5 border border-slate-200 font-medium">Mono/Bi-directional Strands</td><td className="p-1.5 border border-slate-200">130 ± 10 mic</td><td className="p-1.5 border border-slate-200">High Structural Tensile</td>
                  </tr></tbody></table></div>
                </div>
                <a href={getWhatsAppLink("Fiberglass Filament & Mesh Tape")} className="w-full bg-brand-emerald text-white text-xs font-bold py-2.5 rounded text-center block">Order via WhatsApp</a>
              </div>
            </div>

            {/* Tape 7 */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-48 bg-slate-100"><Image src="/Kraft Paper Eco Sealing Tape.png" alt="Kraft Paper Eco Sealing Tape" fill unoptimized={true} className="object-contain" /></div>
              <div className="p-5 bg-white flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">7. Kraft Paper Eco Sealing Tape</h3>
                  <p className="text-xs text-slate-600 mt-1">100% bio-degradable, eco-friendly sustainable corporate packaging operations. High performance clean circular footprint.</p>
                  <div className="overflow-x-auto mt-3"><table className="w-full text-[11px] text-left border-collapse border border-slate-200"><thead><tr className="bg-slate-100">
                    <th className="p-1.5 border border-slate-200">Base Component</th><th className="p-1.5 border border-slate-200">Adhesive Option</th><th className="p-1.5 border border-slate-200">Available Widths</th><th className="p-1.5 border border-slate-200">Stock Color</th>
                  </tr></thead><tbody><tr>
                    <td className="p-1.5 border border-slate-200 font-medium">Kraft Paper Profile</td><td className="p-1.5 border border-slate-200">Rubber / Starch Activated</td><td className="p-1.5 border border-slate-200">48mm, 60mm</td><td className="p-1.5 border border-slate-200">Kraft Brown Natural</td>
                  </tr></tbody></table></div>
                </div>
                <a href={getWhatsAppLink("Kraft Paper Eco Sealing Tape")} className="w-full bg-brand-emerald text-white text-xs font-bold py-2.5 rounded text-center block">Order via WhatsApp</a>
              </div>
            </div>

            {/* Tape 8 */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-48 bg-slate-100"><Image src="/Stationery Office Tape.png" alt="Stationery Office Tape" fill unoptimized={true} className="object-contain" /></div>
              <div className="p-5 bg-white flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">8. Stationery Office Tape</h3>
                  <p className="text-xs text-slate-600 mt-1">Crystal clear high-transparency bonding tape for office systems, premium commercial retail gift wrapping, and light box sealing profiles.</p>
                  <div className="overflow-x-auto mt-3"><table className="w-full text-[11px] text-left border-collapse border border-slate-200"><thead><tr className="bg-slate-100">
                    <th className="p-1.5 border border-slate-200">Base Film</th><th className="p-1.5 border border-slate-200">Adhesive Component</th><th className="p-1.5 border border-slate-200">Total Thickness</th>
                  </tr></thead><tbody><tr>
                    <td className="p-1.5 border border-slate-200 font-medium">BOPP Ultra Clear</td><td className="p-1.5 border border-slate-200">Crystal Clear Acrylic</td><td className="p-1.5 border border-slate-200">40 ± 5 mic</td>
                  </tr></tbody></table></div>
                </div>
                <a href={getWhatsAppLink("Stationery Office Tape")} className="w-full bg-brand-emerald text-white text-xs font-bold py-2.5 rounded text-center block">Order via WhatsApp</a>
              </div>
            </div>

          </div>
        </section>
        </div>
      )}

      {/* =========================================================================
          TAB 2: MACHINERY (Items 1, 6, 7, 8, 9)
         ========================================================================= */}
      {activeTab === 'machinery' && (
        <div className="space-y-12 animate-fadeIn">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-extrabold text-slate-900">Heavy Industrial Machinery Lines</h2>
            <p className="text-slate-500 text-xs mt-1">High-end hardware setups and continuous manufacturing lines.</p>
          </div>

          {/* ITEM 1: POLYBAG PRODUCTION MACHINE */}
         <section className="space-y-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-3 tracking-tight">
            Polybag Production & Plastic Industrial Machinery
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* A. Blown Film Extruder Machine Range */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-64 bg-slate-100">
                <Image src="/Blown Film Extruder Machine.png" alt="Blown Film Extruder Machine" fill unoptimized={true} className="object-contain" />
              </div>
              <div className="p-6 bg-white flex-grow space-y-4">
                <h3 className="text-xl font-bold text-brand-navy">Blown Film Extruder Machine Range</h3>
                <p className="text-slate-600 text-sm leading-relaxed">Converts LDPE, LLDPE, HDPE, and Recycled PE granules into high-quality plastic film rolls through a continuous high-output extrusion process.</p>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-1.5">Machine Sub-Types:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["Mono Layer Blown Film Extruder", "ABA Film Blowing Machine", "Double Layer Co-Extrusion Machine", "Three Layer Co-Extrusion Machine", "Agriculture Film Extruder", "High-Speed Blown Film Extruder"].map((chip, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded">{chip}</span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600"><strong>Raw Materials:</strong> LDPE, LLDPE, HDPE, Recycled PE</p>
                <p className="text-xs text-slate-600"><strong>Key Benefits:</strong> High output production, Uniform film thickness, Energy efficient operation, Automatic temperature control, Easy maintenance.</p>
                <p className="text-xs text-slate-600"><strong>Manufactured End-Products:</strong> Shopping Bags, Garbage Bags, Courier Bags, Packaging Bags, Agriculture Film.</p>
                <a href={getWhatsAppLink("Blown Film Extruder Machine Range")} className="block text-center w-full bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-3 rounded-lg text-sm mt-4 transition-all">Order via WhatsApp</a>
              </div>
            </div>

            {/* B. Flexographic Printing Machine Range */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-64 bg-slate-100">
                <Image src="/Flexographic Printing Machine.png" alt="Flexographic Printing Machine" fill unoptimized={true} className="object-contain" />
              </div>
              <div className="p-6 bg-white flex-grow space-y-4">
                <h3 className="text-xl font-bold text-brand-navy">Flexographic Printing Machine Range</h3>
                <p className="text-slate-600 text-sm leading-relaxed">Engineered for high-speed printing with excellent quality and vibrant color accuracy. Prints custom logos, branding elements, and product information.</p>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-1.5">Machine Sub-Types:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["2 Colour Flexo Printer", "4 Colour Flexo Printer", "6 Colour Flexo Printer", "8 Colour Flexo Printer", "CI Flexo Printer"].map((chip, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded">{chip}</span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600"><strong>Raw Materials Used:</strong> Printed LDPE Film, HDPE Film, BOPP Film, CPP Film</p>
                <p className="text-xs text-slate-600"><strong>Key Benefits:</strong> High speed & high precision printing, Vibrant color with consistent quality, Easy change of printing plates, Low ink consumption.</p>
                <p className="text-xs text-slate-600"><strong>Manufactured End-Products:</strong> Printed Shopping Bags, Food Packaging, Courier Bags, Industrial Packaging.</p>
                <a href={getWhatsAppLink("Flexographic Printing Machine Range")} className="block text-center w-full bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-3 rounded-lg text-sm mt-4 transition-all">Order via WhatsApp</a>
              </div>
            </div>

            {/* C. Film Slitting Machine Range */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-64 bg-slate-100">
                <Image src="\Film Slitting Machine.png" alt="Film Slitting Machine" fill unoptimized={true} className="object-contain" />
              </div>
              <div className="p-6 bg-white flex-grow space-y-4">
                <h3 className="text-xl font-bold text-brand-navy">Film Slitting Machine Range</h3>
                <p className="text-slate-600 text-sm leading-relaxed">Cuts wide Jumbo rolls into smaller precise widths according to strict client specifications while maintaining perfect edge quality.</p>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-1.5">Machine Sub-Types:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["Duplex Slitter", "Center Surface Slitter", "High Speed Slitter", "Automatic Tension Slitter", "Turret Slitter"].map((chip, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded">{chip}</span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600"><strong>Raw Materials Used:</strong> LDPE Film, HDPE Film, BOPP Film, CPP Film</p>
                <p className="text-xs text-slate-600"><strong>Key Benefits:</strong> Accurate slitting with smooth edges, Automatic tension control system, High speed and high productivity, Minimum wastage.</p>
                <p className="text-xs text-slate-600"><strong>Manufactured End-Products:</strong> Packaging Film Rolls, Printed Film Rolls, Lamination Film, Label Film, Stretch Film Rolls.</p>
                <a href={getWhatsAppLink("Film Slitting Machine Range")} className="block text-center w-full bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-3 rounded-lg text-sm mt-4 transition-all">Order via WhatsApp</a>
              </div>
            </div>

            {/* D. Bag Making Machine Range */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative w-full h-64 bg-slate-100">
                <Image src="/Bag Making Machine Range.png" alt="Bag Making Machine" fill unoptimized={true} className="object-contain" />
              </div>
              <div className="p-6 bg-white flex-grow space-y-4">
                <h3 className="text-xl font-bold text-brand-navy">Bag Making Machine Range</h3>
                <p className="text-slate-600 text-sm leading-relaxed">High-speed bag making solutions that convert plastic film rolls into finished commercial bags through automated sealing, cutting, and punching operations.</p>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-1.5">Machine Sub-Types:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["Bottom Seal Bag Making Machine", "Side Seal Bag Making Machine", "T-Shirt Bag Making Machine", "Courier Bag Making Machine", "Zip Lock Bag Making Machine", "Roll Bag Making Machine"].map((chip, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded">{chip}</span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600"><strong>Raw Materials Used:</strong> Printed Film Rolls, LDPE Film, HDPE Film, Biodegradable Film</p>
                <p className="text-xs text-slate-600"><strong>Key Benefits:</strong> Fully automatic operation, High speed & high output, Accurate sealing & cutting, PLC control with responsive touch screen.</p>
                <p className="text-xs text-slate-600"><strong>Manufactured End-Products:</strong> T-Shirt Bags, Garbage Bags, Courier Bags, Bottom Seal Bags, Side Seal Bags, Wicket Bags, Roll Bags.</p>
                <a href={getWhatsAppLink("Bag Making Machine Range")} className="block text-center w-full bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-3 rounded-lg text-sm mt-4 transition-all">Order via WhatsApp</a>
              </div>
            </div>

          </div>

          {/* E. Heavy-Duty Industrial Molding & Packaging Lines */}
          <div className="pt-6">
            <h3 className="text-lg font-bold text-slate-700 mb-6 uppercase tracking-wider">Heavy-Duty Industrial Molding & Packaging Lines</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Product 6 */}
              <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden flex flex-col">
                <div className="relative w-full h-48 bg-slate-100"><Image src="/Pet Bottle Blowing Machine & Water Bottle Molds (Famous Brand).png" alt="Pet bottle Blowing Machine" fill unoptimized={true} className="object-contain" /></div>
                <div className="p-4 bg-white flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-brand-navy text-base">6. Pet Bottle Blowing Machine & Water Bottle Molds (Famous Brand)</h4>
                    <ul className="text-xs text-slate-600 mt-2 space-y-1 list-disc pl-4">
                      <li>Explaining — 11.12.27</li>
                      <li>Blowing Machine — 11.18.02</li>
                      <li>Pet Bottle Blowing & Preform Making Machine — 11.22.00</li>
                    </ul>
                    <span className="inline-block mt-3 bg-slate-100 text-slate-500 text-[10px] font-medium px-2 py-0.5 rounded">Ref ID: 11.26.46</span>
                  </div>
                  <a href={getWhatsAppLink("Pet Bottle Blowing Machine & Molds")} className="block text-center w-full bg-brand-emerald text-white text-xs font-bold py-2 rounded mt-4">Order via WhatsApp</a>
                </div>
              </div>

              {/* Product 7 */}
              <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden flex flex-col">
                <div className="relative w-full h-48 bg-slate-100"><Image src="/Injection Molding Machines.png" alt="Injection Molding Machine" fill unoptimized={true} className="object-contain" /></div>
                <div className="p-4 bg-white flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-brand-navy text-base">7. Injection Molding Machines</h4>
                    <ul className="text-xs text-slate-600 mt-2 space-y-1 list-disc pl-4">
                      <li>Explaining — 10.46.20</li>
                      <li>Machine Range — 11.39.22</li>
                    </ul>
                  </div>
                  <a href={getWhatsAppLink("Injection Molding Machines")} className="block text-center w-full bg-brand-emerald text-white text-xs font-bold py-2 rounded mt-4">Order via WhatsApp</a>
                </div>
              </div>

              {/* Product 8 */}
              <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden flex flex-col">
                <div className="relative w-full h-48 bg-slate-100"><Image src="/Blow Molding Machines Line.png" alt="Blow Molding Machines Line" fill unoptimized={true} className="object-contain" /></div>
                <div className="p-4 bg-white flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-brand-navy text-base">8. Blow Molding Machines Line</h4>
                    <ul className="text-xs text-slate-600 mt-2 space-y-1 list-disc pl-4">
                      <li>Explaining — 10.20.29</li>
                      <li>Machine Range — 11.58.58</li>
                      <li>Blow Molding Moulds — 12.05.32</li>
                    </ul>
                  </div>
                  <a href={getWhatsAppLink("Blow Molding Machines Line")} className="block text-center w-full bg-brand-emerald text-white text-xs font-bold py-2 rounded mt-4">Order via WhatsApp</a>
                </div>
              </div>

              {/* Product 9 - Part 1: Packing Machines */}
              <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden flex flex-col">
                <div className="relative w-full h-48 bg-slate-100"><Image src="/Packing Machines.png" alt="Commercial Packing Machines" fill unoptimized={true} className="object-contain" /></div>
                <div className="p-4 bg-white flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-brand-navy text-base">9. Packing Machines</h4>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Printed Roll form feeding to Machine, Sealing and packing products like <strong>Cookies, Buttons / Chocolates, and Soap</strong>.
                    </p>
                  </div>
                  <a href={getWhatsAppLink("Packing Machines")} className="block text-center w-full bg-brand-emerald text-white text-xs font-bold py-2 rounded mt-4">Order via WhatsApp</a>
                </div>
              </div>

              {/* Product 9 - Part 2: Liquid Filling */}
              <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden flex flex-col">
                <div className="relative w-full h-48 bg-slate-100"><Image src="/Liquid Filling Machines.png" alt="Liquid filling Machine" fill unoptimized={true} className="object-contain" /></div>
                <div className="p-4 bg-white flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-brand-navy text-base">9. Liquid Filling Machines</h4>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      Specially optimized for <strong>Oil products, Shampoo, Shower Gel, Cream</strong>, and similar high-viscosity fluids.
                    </p>
                  </div>
                  <a href={getWhatsAppLink("Liquid Filling Machines")} className="block text-center w-full bg-brand-emerald text-white text-xs font-bold py-2 rounded mt-4">Order via WhatsApp</a>
                </div>
              </div>

              {/* Product 9 - Part 3: Specialized Auxiliary Hardware */}
              <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden flex flex-col">
                <div className="relative w-full h-48 bg-slate-100"><Image src="/Specialized Auxiliary Machinery.png" alt="Specialized Hardware Lines" fill unoptimized={true} className="object-contain" /></div>
                <div className="p-4 bg-white flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-brand-navy text-base">9. Specialized Auxiliary Machinery</h4>
                    <ul className="text-xs text-slate-600 mt-2 space-y-1 list-disc pl-4">
                      <li>Quoring Machine — Heat Shrinking Machine</li>
                      <li>Bottle Labeling Machines</li>
                    </ul>
                  </div>
                  <a href={getWhatsAppLink("Specialized Auxiliary Hardware")} className="block text-center w-full bg-brand-emerald text-white text-xs font-bold py-2 rounded mt-4">Order via WhatsApp</a>
                </div>
              </div>

            </div>
          </div>
        </section>

          {/* ITEM 6: PET BOTTLE BLOWING MACHINE */}
          {/* =========================================================================
    SEGMENT 6: PET BOTTLE BLOWING MACHINE & WATER BOTTLE MOLDS
   ========================================================================= */}
<section className="space-y-6">
  <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-3 tracking-tight">
    Pet Bottle Blowing Machine & Water Bottle Molds (Famous Brand)
  </h2>
  <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col md:flex-row">
    {/* Image Container */}
    <div className="relative w-full md:w-80 h-56 bg-slate-100 flex-shrink-0">
      <Image 
        src="/Pet Bottle Blowing Machine & Water Bottle Molds (Famous Brand) (2).png" 
        alt="Pet Bottle Blowing Machine" 
        fill 
        unoptimized={true} 
        className="object-contain" 
      />
    </div>
    {/* Content Container */}
    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
      <div>
        <p className="text-sm text-slate-600 mb-3">High-efficiency blowing solutions and premium molds designed for top-tier industrial water bottle production lines.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold text-slate-800">
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded shadow-sm">
            <span className="block text-slate-400 uppercase text-[9px] mb-0.5">Explaining</span>
            <span className="font-bold text-brand-navy">11.12.27</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded shadow-sm">
            <span className="block text-slate-400 uppercase text-[9px] mb-0.5">Blowing Machine</span>
            <span className="font-bold text-brand-navy">11.18.02</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded shadow-sm">
            <span className="block text-slate-400 uppercase text-[9px] mb-0.5">Blowing & Preform Making</span>
            <span className="font-bold text-brand-navy">11.22.00</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <span className="inline-block bg-slate-100 text-slate-500 text-[10px] font-medium px-2 py-0.5 rounded w-max">Ref ID: 11.26.46</span>
        <a href={getWhatsAppLink("Pet Bottle Blowing Machine & Water Bottle Molds")} className="text-center bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-2.5 px-6 rounded-lg text-sm transition-all">Inquire via WhatsApp</a>
      </div>
    </div>
  </div>
</section>

{/* =========================================================================
    SEGMENT 7: INJECTION MOLDING MACHINES
   ========================================================================= */}
<section className="space-y-6">
  <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-3 tracking-tight">
    Injection Molding Machines
  </h2>
  <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col md:flex-row">
    {/* Image Container */}
    <div className="relative w-full md:w-80 h-56 bg-slate-100 flex-shrink-0">
      <Image 
        src="/Injection Molding Machines (2).png" 
        alt="Injection Molding Machine" 
        fill 
        unoptimized={true} 
        className="object-contain" 
      />
    </div>
    {/* Content Container */}
    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
      <div>
        <p className="text-sm text-slate-600 mb-3">Heavy-duty machinery for precision plastic injection molding across various industrial applications.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-800">
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded shadow-sm">
            <span className="block text-slate-400 uppercase text-[9px] mb-0.5">Explaining</span>
            <span className="font-bold text-brand-navy">10.46.20</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded shadow-sm">
            <span className="block text-slate-400 uppercase text-[9px] mb-0.5">Machine Range</span>
            <span className="font-bold text-brand-navy">11.39.22</span>
          </div>
        </div>
      </div>
      <a href={getWhatsAppLink("Injection Molding Machines")} className="text-center bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-2.5 px-6 rounded-lg text-sm transition-all self-end w-full sm:w-auto">Inquire via WhatsApp</a>
    </div>
  </div>
</section>

{/* =========================================================================
    SEGMENT 8: BLOW MOLDING MACHINES
   ========================================================================= */}
<section className="space-y-6">
  <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-3 tracking-tight">
    Blow Molding Machines
  </h2>
  <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col md:flex-row">
    {/* Image Container */}
    <div className="relative w-full md:w-80 h-56 bg-slate-100 flex-shrink-0">
      <Image 
        src="/Blow Molding Machines.png" 
        alt="Blow Molding Machine" 
        fill 
        unoptimized={true} 
        className="object-contain" 
      />
    </div>
    {/* Content Container */}
    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
      <div>
        <p className="text-sm text-slate-600 mb-3">Advanced blow molding machine setups and specialized molds for hollow plastic product manufacturing.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold text-slate-800">
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded shadow-sm">
            <span className="block text-slate-400 uppercase text-[9px] mb-0.5">Explaining</span>
            <span className="font-bold text-brand-navy">10.20.29</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded shadow-sm">
            <span className="block text-slate-400 uppercase text-[9px] mb-0.5">Machine Range</span>
            <span className="font-bold text-brand-navy">11.58.58</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded shadow-sm">
            <span className="block text-slate-400 uppercase text-[9px] mb-0.5">Blow Molding Moulds</span>
            <span className="font-bold text-brand-navy">12.05.32</span>
          </div>
        </div>
      </div>
      <a href={getWhatsAppLink("Blow Molding Machines")} className="text-center bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-2.5 px-6 rounded-lg text-sm transition-all self-end w-full sm:w-auto">Inquire via WhatsApp</a>
    </div>
  </div>
</section>

{/* =========================================================================
    SEGMENT 9: PACKING & FILLING MACHINES RANGE
   ========================================================================= */}
<section className="space-y-6">
  <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy border-l-4 border-brand-emerald pl-3 tracking-tight">
    Packing & Filling Machines Range
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    
    {/* Packing Machines */}
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
      <div className="relative w-full h-48 bg-slate-100">
        <Image 
          src="/Commercial Packing Machines.png" 
          alt="Commercial Packing Machines" 
          fill 
          unoptimized={true} 
          className="object-contain" 
        />
      </div>
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-lg font-bold text-brand-navy">Commercial Packing Machines</h3>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Automated printed roll form feeding mechanism with sealing functions. Optimized for packaging products like <strong>Cookies, Buttons / Chocolates, and Soap</strong>.
          </p>
        </div>
        <a href={getWhatsAppLink("Commercial Packing Machines")} className="block text-center w-full bg-brand-emerald text-white font-bold py-2.5 rounded-lg text-xs hover:bg-emerald-600 transition-colors">Inquire via WhatsApp</a>
      </div>
    </div>

    {/* Liquid Filling Machines */}
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col">
      <div className="relative w-full h-48 bg-slate-100">
        <Image 
          src="/Liquid Filling Machines (2).png" 
          alt="Liquid filling Machine" 
          fill 
          unoptimized={true} 
          className="object-contain" 
        />
      </div>
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-lg font-bold text-brand-navy">Liquid Filling Machines</h3>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Industrial fluid management pipelines built for handling products such as <strong>Oil products, Shampoo, Shower Gel, and Creams</strong>.
          </p>
        </div>
        <a href={getWhatsAppLink("Liquid Filling Machines")} className="block text-center w-full bg-brand-emerald text-white font-bold py-2.5 rounded-lg text-xs hover:bg-emerald-600 transition-colors">Inquire via WhatsApp</a>
      </div>
    </div>

    {/* Auxiliary Hardware Line */}
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col md:col-span-2 lg:col-span-1">
      <div className="relative w-full h-48 bg-slate-100">
        <Image 
          src="/Specialized Auxiliary Layouts.png" 
          alt="Auxiliary Machinery" 
          fill 
          unoptimized={true} 
          className="object-contain" 
        />
      </div>
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-lg font-bold text-brand-navy">Specialized Auxiliary Layouts</h3>
          <div className="space-y-2 mt-2 text-xs text-slate-600">
            <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
              <strong className="text-brand-navy block mb-0.5">Quoring & Heat Shrinking Machine</strong> 
              Continuous heat shrink protection systems engineered for workflow layouts.
            </div>
            <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
              <strong className="text-brand-navy block mb-0.5">Bottle Labeling Machines</strong> 
              Automated surface-label applicator setups for production line configurations.
            </div>
          </div>
        </div>
        <a href={getWhatsAppLink("Specialized Auxiliary Packing Machinery")} className="block text-center w-full bg-brand-emerald text-white font-bold py-2.5 rounded-lg text-xs hover:bg-emerald-600 transition-colors">Inquire via WhatsApp</a>
      </div>
    </div>

  </div>
</section>
        </div>
      )}
    </main>
  );
}