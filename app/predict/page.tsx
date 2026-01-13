"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";

// helper component for inputs
const Input = ({ label, ...props }: any) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-gray-300">{label}</label>
    <input 
      {...props} 
      required 
      className="bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-red-500 transition-colors" 
    />
  </div>
);

// helper component for selects
const Select = ({ label, name, options }: any) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-gray-300">{label}</label>
    <select 
      name={name} 
      required 
      className="bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-red-500 transition-colors"
    >
      {options.map((o: any) => (
        <option key={o.v} value={o.v} className="bg-slate-900">{o.l}</option>
      ))}
    </select>
  </div>
);

// --- MAIN PAGE COMPONENT ---
export default function PredictPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  
  // Reference for auto-scroll
  const resultRef = useRef<HTMLDivElement>(null);

  // Auto-scroll when result arrives
  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  const handlePredict = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setResult(null); 

    const formData = new FormData(e.currentTarget);
    const rawData = Object.fromEntries(formData.entries());
    
    // Explicitly parse everything to numbers for the Flask API
    const payload = {
        age: parseFloat(rawData.age as string),
        gender: parseInt(rawData.gender as string),
        height: parseFloat(rawData.height as string),
        weight: parseFloat(rawData.weight as string),
        ap_hi: parseFloat(rawData.ap_hi as string),
        ap_lo: parseFloat(rawData.ap_lo as string),
        cholesterol: parseInt(rawData.cholesterol as string),
        gluc: parseInt(rawData.gluc as string),
        smoke: parseInt(rawData.smoke as string),
        alco: parseInt(rawData.alco as string),
        active: parseInt(rawData.active as string),
    };

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await response.json();
      setResult(json);
    } catch (err) {
      alert("Error: Backend is likely waking up. Please try again in 30 seconds.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <Navbar />
      
      <div className="container mx-auto py-12 px-6 max-w-4xl">
        {/* --- FORM SECTION --- */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }} 
           animate={{ opacity: 1, y: 0 }}
           className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md"
        >
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-red-500">
             <span className="w-2 h-8 bg-red-600 rounded-full" /> Patient Clinical Data
          </h2>
          
          <form onSubmit={handlePredict} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Age (Years)" name="age" type="number" placeholder="e.g. 45" />
            <Select label="Gender" name="gender" options={[{v:0, l:"Female"}, {v:1, l:"Male"}]} />
            <Input label="Height (cm)" name="height" type="number" placeholder="e.g. 170" />
            <Input label="Weight (kg)" name="weight" type="number" placeholder="e.g. 70" />
            <Input label="Systolic BP (ap_hi)" name="ap_hi" type="number" placeholder="e.g. 120" />
            <Input label="Diastolic BP (ap_lo)" name="ap_lo" type="number" placeholder="e.g. 80" />
            <Select label="Cholesterol Level" name="cholesterol" options={[{v:1, l:"Normal"}, {v:2, l:"Above Normal"}, {v:3, l:"Well Above Normal"}]} />
            <Select label="Glucose Level" name="gluc" options={[{v:1, l:"Normal"}, {v:2, l:"Above Normal"}, {v:3, l:"Well Above Normal"}]} />
            <Select label="Smoking Status" name="smoke" options={[{v:0, l:"No"}, {v:1, l:"Yes"}]} />
            <Select label="Alcohol Intake" name="alco" options={[{v:0, l:"No"}, {v:1, l:"Yes"}]} />
            <Select label="Physical Activity" name="active" options={[{v:0, l:"Inactive"}, {v:1, l:"Active"}]} />

            <div className="md:col-span-2 pt-6">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-red-600 hover:bg-red-700 rounded-xl font-bold transition-all disabled:opacity-50 shadow-lg shadow-red-900/20"
              >
                {loading ? "Waking up AI Engine..." : "Analyze Cardiovascular Risk"}
              </button>
            </div>
          </form>
        </motion.div>

        {/* --- RESULT SECTION --- */}
        <AnimatePresence>
          {result && (
            <motion.div 
              ref={resultRef}
              initial={{ opacity: 0, y: 50 }} 
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-12 p-10 rounded-3xl border border-white/20 bg-gradient-to-br from-slate-900 to-black shadow-2xl"
            >
              <div className="text-center">
                <h3 className="text-sm text-gray-500 uppercase tracking-[0.2em] mb-4 font-semibold">Clinical Analysis Complete</h3>
                
                <div className={`text-7xl font-black mb-2 tracking-tighter ${result.prediction === 1 ? 'text-red-500' : 'text-green-500'}`}>
                  {result.prediction === 1 ? "HIGH RISK" : "LOW RISK"}
                </div>

                {/* Probability Score */}
                <div className="mt-6 py-4 border-y border-white/5 flex flex-col items-center justify-center gap-2">
                  <div className="text-xs text-gray-400 uppercase tracking-widest font-medium">Statistical Probability Score</div>
                  <div className={`text-5xl font-mono font-bold ${result.prediction === 1 ? 'text-red-400' : 'text-green-400'}`}>
                    {(result.probability * 100).toFixed(1)}%
                  </div>
                </div>

                <p className="mt-8 text-gray-400 max-w-lg mx-auto leading-relaxed text-lg">
                  {result.prediction === 1 
                    ? "Our Decision Tree model identifies clinical patterns consistent with cardiovascular distress. Immediate consultation with a healthcare professional is advised."
                    : "The analyzed clinical parameters indicate a stable cardiovascular profile. Continue maintaining your current physical activity and heart-healthy habits."}
                </p>
                
                <button 
                  onClick={() => window.print()}
                  className="mt-10 text-xs text-gray-500 hover:text-red-500 transition-colors underline underline-offset-4 decoration-gray-700"
                >
                  Print Clinical Summary Report
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );



}



// "use client";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Navbar from "@/components/Navbar";

// export default function PredictPage() {
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState<any>(null);

//   const handlePredict = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setLoading(true);
//     const formData = new FormData(e.currentTarget);
//     const data = Object.fromEntries(formData.entries());
    
//     // Map numerical values
//     const payload = Object.keys(data).reduce((acc: any, key) => {
//       acc[key] = parseFloat(data[key] as string);
//       return acc;
//     }, {});

//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/predict`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });
//       const json = await response.json();
//       setResult(json);
//     } catch (err) {
//       alert("Error connecting to server. Please check your Render logs.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white">
//       <Navbar />
//       <div className="container mx-auto py-12 px-6 max-w-4xl">
//         <motion.div 
//            initial={{ opacity: 0 }} 
//            animate={{ opacity: 1 }}
//            className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md"
//         >
//           <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
//              <span className="w-2 h-8 bg-red-600 rounded-full" /> Medical Analysis Form
//           </h2>
          
//           <form onSubmit={handlePredict} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Age, Gender, Height, Weight, BP High/Low, Cholesterol, Glucose, Smoke, Alco, Active */}
//             <Input label="Age (Years)" name="age" type="number" placeholder="e.g. 45" />
//             <Select label="Gender" name="gender" options={[{v:0, l:"Female"}, {v:1, l:"Male"}]} />
//             <Input label="Height (cm)" name="height" type="number" placeholder="e.g. 170" />
//             <Input label="Weight (kg)" name="weight" type="number" placeholder="e.g. 70" />
//             <Input label="Systolic BP (ap_hi)" name="ap_hi" type="number" placeholder="e.g. 120" />
//             <Input label="Diastolic BP (ap_lo)" name="ap_lo" type="number" placeholder="e.g. 80" />
//             <Select label="Cholesterol Level" name="cholesterol" options={[{v:1, l:"Normal"}, {v:2, l:"Above Normal"}, {v:3, l:"Well Above Normal"}]} />
//             <Select label="Glucose Level" name="gluc" options={[{v:1, l:"Normal"}, {v:2, l:"Above Normal"}, {v:3, l:"Well Above Normal"}]} />
//             <Select label="Smoking Status" name="smoke" options={[{v:0, l:"No"}, {v:1, l:"Yes"}]} />
//             <Select label="Alcohol Intake" name="alco" options={[{v:0, l:"No"}, {v:1, l:"Yes"}]} />
//             <Select label="Physical Activity" name="active" options={[{v:0, l:"Inactive"}, {v:1, l:"Active"}]} />

//             <div className="md:col-span-2 pt-6">
//               <button 
//                 type="submit" 
//                 disabled={loading}
//                 className="w-full py-4 bg-red-600 hover:bg-red-700 rounded-xl font-bold transition-all disabled:opacity-50"
//               >
//                 {loading ? "Analyzing Clinical Data..." : "Analyze Heart Risk"}
//               </button>
//             </div>
//           </form>
//         </motion.div>

//         {/* Result Overlay */}
//         <AnimatePresence>
//           {result && (
//             <motion.div 
//               initial={{ opacity: 0, scale: 0.9 }} 
//               animate={{ opacity: 1, scale: 1 }}
//               className="mt-12 p-8 rounded-3xl border border-white/20 bg-gradient-to-br from-slate-900 to-black text-center"
//             >
//               <h3 className="text-xl text-gray-400 mb-2">Analysis Result</h3>
//               <div className={`text-6xl font-black mb-4 ${result.prediction === 1 ? 'text-red-500' : 'text-green-500'}`}>
//                 {result.prediction === 1 ? "HIGH RISK" : "LOW RISK"}
//               </div>
//               <p className="text-gray-400 max-w-md mx-auto italic">
//                 {result.prediction === 1 
//                   ? "Moderate to High risk detected. We strongly recommend scheduling a clinical checkup and monitoring your blood pressure."
//                   : "Based on the clinical parameters provided, your current cardiovascular risk level is low. Maintain a healthy lifestyle!"}
//               </p>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// // Helper Components
// function Input({ label, ...props }: any) {
//   return (
//     <div className="flex flex-col gap-2">
//       <label className="text-sm font-semibold text-gray-300">{label}</label>
//       <input {...props} required className="bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-red-500 transition-colors" />
//     </div>
//   );
// }

// function Select({ label, name, options }: any) {
//   return (
//     <div className="flex flex-col gap-2">
//       <label className="text-sm font-semibold text-gray-300">{label}</label>
//       <select name={name} required className="bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-red-500 transition-colors">
//         {options.map((o: any) => <option key={o.v} value={o.v} className="bg-slate-900">{o.l}</option>)}
//       </select>
//     </div>
//   );
// }