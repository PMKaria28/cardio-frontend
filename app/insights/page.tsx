"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { 
  TrendingUp, 
  Activity, 
  UserCheck, 
  Stethoscope, 
  AlertCircle,
  BarChart,
  ShieldCheck
} from "lucide-react";

export default function InsightsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <Navbar />
      
      <div className="container mx-auto py-16 px-6 max-w-6xl">
        {/* Header Section */}
        <header className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-red-500 to-red-800 bg-clip-text text-transparent"
          >
            Clinical Data Insights
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Going beyond raw numbers to understand the patterns, trends, and clinical relationships 
            that drive cardiovascular risk predictions.
          </p>
        </header>

        {/* Insights Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {/* 1. Risk Factors Insight */}
          <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <TrendingUp className="text-red-500 mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">Top Risk Drivers</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Analysis shows that **Cholesterol** and **Systolic Blood Pressure** are the strongest contributors 
              to risk scores. High values in both categories result in a significantly higher risk probability.
            </p>
          </motion.div>

          {/* 2. Age Demographics */}
          <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <UserCheck className="text-blue-500 mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">Age-Based Correlation</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Cardiovascular risk increases notably after **age 45**. This trend is particularly evident 
              in male patients, where age plays a crucial role in prediction outcomes.
            </p>
          </motion.div>

          {/* 3. Cardiac Response */}
          <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <Activity className="text-green-500 mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">Physical Response</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A lower maximum heart rate achieved during physical exertion is often associated with higher clinical risk, 
              underscoring the importance of cardiac response to exercise.
            </p>
          </motion.div>

          {/* 4. Model Transparency */}
          <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <Stethoscope className="text-purple-500 mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">Interpretable Logic</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Our Decision Tree prioritizes **systolic BP** and **cholesterol** in the early decision nodes, 
              making the model outcomes interpretable and doctor-friendly.
            </p>
          </motion.div>

          {/* 5. Probability Insight */}
          <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <BarChart className="text-amber-500 mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">Probability ≠ Diagnosis</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A prediction of 60% does not mean certainty. It indicates a statistical probability based on 
              historical medical patterns in the training dataset.
            </p>
          </motion.div>

          {/* 6. Professional Disclaimer */}
          <motion.div variants={itemVariants} className="bg-red-900/10 border border-red-900/30 p-8 rounded-3xl">
            <AlertCircle className="text-red-600 mb-6" size={32} />
            <h3 className="text-xl font-bold mb-4">Medical Responsibility</h3>
            <p className="text-gray-400 text-sm leading-relaxed italic">
              AI models serve as assistants, not replacements. These insights should always be 
              validated by a certified medical professional.
            </p>
          </motion.div>
        </motion.div>

        {/* Why Insights Matter Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 p-10 rounded-3xl bg-gradient-to-br from-slate-900 to-black border border-white/10 flex flex-col md:flex-row items-center gap-10"
        >
          <div className="bg-red-600/20 p-6 rounded-2xl">
            <ShieldCheck size={48} className="text-red-500" />
          </div>
          <div>
            <h4 className="text-2xl font-bold mb-4">The Value of Explainable AI</h4>
            <p className="text-gray-400 leading-relaxed">
              By presenting insights instead of just raw accuracy, we provide **transparency**. 
              In healthcare, knowing which factors (like BP or Age) drove a prediction allows 
              doctors to verify the AI's logic against their own clinical expertise.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}