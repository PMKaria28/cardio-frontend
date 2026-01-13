"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { BarChart3, BrainCircuit, Database, Microscope } from "lucide-react";

// --- Sub-Component: Model Explorer Section ---
function ModelExplorer() {
  return (
    <section id="model-explorer" className="py-24 bg-slate-950 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Model Architecture</h2>
          <p className="text-gray-400">Inside the Decision Tree Classifier engine</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Technical Specs Table */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-red-500 flex items-center gap-2">
              <Microscope /> Hyperparameters
            </h3>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Algorithm</span>
                <span className="font-mono text-red-400">Decision Tree</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Splitting Criterion</span>
                <span className="font-mono text-red-400">Gini Impurity</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Max Depth</span>
                <span className="font-mono text-red-400">5 Levels</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Min Samples Split</span>
                <span className="font-mono text-red-400">50 Samples</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 italic">
              *Tuned via GridSearchCV to balance bias and variance, preventing overfitting.
            </p>
          </motion.div>

          {/* Performance Visualization */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="p-6 bg-red-600/10 border border-red-600/20 rounded-2xl text-center">
              <BarChart3 className="mx-auto mb-2 text-red-500" />
              <div className="text-3xl font-bold">72.8%</div>
              <div className="text-xs uppercase text-gray-400">Accuracy</div>
            </div>
            <div className="p-6 bg-blue-600/10 border border-blue-600/20 rounded-2xl text-center">
              <BrainCircuit className="mx-auto mb-2 text-blue-500" />
              <div className="text-3xl font-bold">77.4%</div>
              <div className="text-xs uppercase text-gray-400">Precision</div>
            </div>
            <div className="col-span-2 p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-6">
              <Database className="text-gray-400" size={40} />
              <div>
                <div className="text-lg font-bold text-white">70,000 Patient Records</div>
                <div className="text-sm text-gray-400">Dataset cleaned of outliers in Blood Pressure and Height.</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Why Decision Tree Card */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-red-900/20 to-transparent border border-red-900/30">
          <h4 className="text-xl font-bold mb-4">Why use a Decision Tree for Healthcare?</h4>
          <p className="text-gray-400 leading-relaxed">
            Unlike "Black Box" models (like Deep Learning), Decision Trees are **interpretable**. 
            Each prediction follows a clear logical path. This allows doctors to verify the AI's reasoning, making it a transparent assistant in clinical settings.
          </p>
        </div>
      </div>
    </section>
  );
}

// --- Main Page Component ---
export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <Navbar />
      
      {/* Hero Content Section */}
      <section className="relative z-10 flex flex-col items-center justify-center pt-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            AI-Powered <span className="text-red-600">Heart Disease</span> <br />
            Risk Prediction
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Early insights. Smarter decisions. Better heart care. Leveraging Decision Tree logic for interpretable medical analysis.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/predict">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-800 rounded-full font-bold shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center gap-2"
              >
                Start Analysis
              </motion.button>
            </Link>
            
            <button 
              onClick={() => document.getElementById('model-explorer')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all"
            >
              Explore Model
            </button>
          </div>
        </motion.div>

        {/* Quick Stats Cards */}
        <section className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
          {[
            { title: "Decision Tree", desc: "Interpretability for doctors", val: "73% Accuracy" },
            { title: "Medical Dataset", desc: "Trained on 70k records", val: "Cleaned Data" },
            { title: "Interpretable AI", desc: "Logic-based decisions", val: "Doctor Friendly" }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl"
            >
              <h3 className="text-red-500 font-bold mb-2">{item.title}</h3>
              <p className="text-2xl font-bold mb-1">{item.val}</p>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </section>
      </section>

      {/* The Explorer Section we defined above */}
      <ModelExplorer />

      {/* Footer Animation */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-red-900/20 to-transparent pointer-events-none opacity-50" />
    </main>
  );
}





// "use client";
// import { motion } from "framer-motion";
// import Link from "next/link";
// import Navbar from "@/components/Navbar";

// export default function Home() {
//   return (
//     <main className="relative min-h-screen bg-slate-950 text-white overflow-hidden">
//       <Navbar />
      
//       {/* Hero Content */}
//       <section className="relative z-10 flex flex-col items-center justify-center pt-32 px-6 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
//             AI-Powered <span className="text-red-600">Heart Disease</span> <br />
//             Risk Prediction
//           </h1>
//           <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
//             Early insights. Smarter decisions. Better heart care. Leveraging Decision Tree logic for interpretable medical analysis.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link href="/predict">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-800 rounded-full font-bold shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center gap-2"
//               >
//                 Start Analysis
//               </motion.button>
//             </Link>
//             {/* <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all">
//               Explore Model
//             </button> */}
//             <button 
//               onClick={() => document.getElementById('model-explorer')?.scrollIntoView({ behavior: 'smooth' })}
//               className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all"
//             >
//               Explore Model
//             </button>
//           </div>
//         </motion.div>

//         {/* Model Stats Section */}
//         <section className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
//           {[
//             { title: "Decision Tree", desc: "Interpretability for doctors", val: "73% Accuracy" },
//             { title: "Medical Dataset", desc: "Trained on 70k records", val: "Cleaned Data" },
//             { title: "Interpretable AI", desc: "Logic-based decisions", val: "Doctor Friendly" }
//           ].map((item, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ y: -10 }}
//               className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl"
//             >
//               <h3 className="text-red-500 font-bold mb-2">{item.title}</h3>
//               <p className="text-2xl font-bold mb-1">{item.val}</p>
//               <p className="text-sm text-gray-400">{item.desc}</p>
//             </motion.div>
//           ))}
//         </section>
//       </section>

//       {/* Background Pulse Line Animation */}
//       <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-red-900/20 to-transparent pointer-events-none opacity-50" />
//     </main>
//   );
// }




