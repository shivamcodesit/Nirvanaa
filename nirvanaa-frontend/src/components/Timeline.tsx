import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { UploadCloud, Search, FileCheck, Gavel } from 'lucide-react';

const steps = [
    {
        title: "Upload Case Files",
        description: "Securely upload FIRs, petitions, and evidence. Our system supports scanned PDFs, images, and text formats.",
        icon: UploadCloud,
    },
    {
        title: "AI Analysis & Extraction",
        description: "Auchitya's AI scans documents to extract dates, parties, and key facts instantly, creating a structured case file.",
        icon: Search,
    },
    {
        title: "Risk Assessment",
        description: "Get immediate alerts on missing documents or procedural risks that could cause adjournments.",
        icon: FileCheck,
    },
    {
        title: "Hearing Readiness",
        description: "Receive a 'Hearing Ready' score and checklist before you step into court. Walk in with confidence.",
        icon: Gavel,
    },
];

export const Timeline = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const lineHeight = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);

    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden" ref={containerRef}>
            {/* Background Elements */}
            <div className="absolute top-10 left-10 w-64 h-64 bg-blue-900/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">How Auchitya Works</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        From chaos to clarity in four simple steps. Streamline your litigation workflow.
                    </p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-1 bg-slate-800 ml-[-0.5px] md:ml-0">
                        <motion.div
                            style={{ height: lineHeight }}
                            className="w-full bg-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.5)] origin-top"
                        />
                    </div>

                    <div className="space-y-12">
                        {steps.map((step, index) => (
                            <TimelineItem key={index} step={step} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const TimelineItem = ({ step, index }: { step: any; index: number }) => {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0 relative ${isEven ? 'md:flex-row-reverse' : ''}`}
        >
            {/* Content Side */}
            <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                <div className={`bg-slate-900/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm hover:border-[#D4AF37]/30 transition-colors duration-300 group`}>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{step.description}</p>
                </div>
            </div>

            {/* Center Dot */}
            <div className="absolute left-[20px] md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-[#D4AF37] flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.2)] z-10">
                    <step.icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
            </div>

            {/* Empty Side for Spacing */}
            <div className="hidden md:block w-1/2" />
        </motion.div>
    );
};
