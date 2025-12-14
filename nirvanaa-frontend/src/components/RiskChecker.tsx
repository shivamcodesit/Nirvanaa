import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const RiskChecker = () => {
    const [caseType, setCaseType] = useState('');
    const [duration, setDuration] = useState('');
    const [isCalculating, setIsCalculating] = useState(false);
    const [result, setResult] = useState<{ risk: string; score: number; color: string } | null>(null);

    const calculateRisk = () => {
        setIsCalculating(true);
        setResult(null);

        // Simulate calculation
        setTimeout(() => {
            let score = 0;
            let risk = "Low";
            let color = "text-emerald-500"; // Muted green for low risk

            if (caseType === 'criminal' || caseType === 'property') score += 40;
            if (caseType === 'civil') score += 20;

            const years = parseInt(duration) || 0;
            if (years > 2) score += 30;
            if (years > 5) score += 20;

            if (score > 70) {
                risk = "High Risk";
                color = "text-red-700"; // Deep red
            } else if (score > 40) {
                risk = "Moderate Risk";
                color = "text-amber-600"; // Amber
            } else {
                risk = "Low Risk";
                color = "text-emerald-600"; // Muted green
            }

            setResult({ risk, score, color });
            setIsCalculating(false);
        }, 1500);
    };

    return (
        <section className="py-24 relative overflow-hidden bg-[#F9FAFB]">
            {/* Background Decorations - simpler or removed as per request for clean look, preserving subtle ones if needed, but request said "Off-White... less eye strain". keeping it clean. */}

            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 relative">
                    {/* Divider Line Removed */}

                    {/* Text / Intro */}
                    <div className="lg:w-1/2 space-y-6 text-center lg:text-right pr-0 lg:pr-12">
                        {/* Text alignment changed to right to hug the center line? Or keep left?
                            User said "Thin gold line separating left content & form."
                            Usually implies left content is text.
                            I will keep text left aligned or right aligned towards the center. Left aligned looks better usually.
                         */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-left"
                        >
                            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1F2937] leading-[1.1] tracking-[-0.02em] mb-4">
                                Is Your Case <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-full after:h-[3px] after:bg-gradient-to-r after:from-[#C89B3C] after:to-[#E6C16D] after:rounded-[2px]">at Risk?</span>
                            </h2>
                            <p className="text-lg text-[#6B7280] mb-8 leading-relaxed">
                                Use our AI-powered preliminary risk assessment tool to get an instant analysis of potential delays and complications based on historical data.
                            </p>
                            <div className="flex items-center justify-start space-x-6">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.8 }}
                                    className="flex items-center space-x-2 text-sm text-[#4B5563]"
                                >
                                    <ShieldAlert className="w-5 h-5 text-[#C89B3C]" />
                                    <span>Instant Analysis</span>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 0.5, duration: 0.8 }}
                                    className="flex items-center space-x-2 text-sm text-[#4B5563]"
                                >
                                    <Calculator className="w-5 h-5 text-[#C89B3C]" />
                                    <span>Data-Driven</span>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Interactive Card */}
                    <div className="lg:w-1/2 w-full max-w-md pl-0 lg:pl-12">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, ease: "easeOut", type: "spring", bounce: 0 }} // slideFade 0.4s ease-out approx
                            whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
                            className="relative transform transition-all duration-300"
                        >
                            <Card className="border-none shadow-2xl relative overflow-hidden" style={{ background: 'linear-gradient(145deg, #2C2F36, #1F2937)' }}>
                                <CardHeader>
                                    <CardTitle className="text-2xl text-white">Case Risk Checker</CardTitle>
                                    <CardDescription className="text-gray-400">Get a preliminary risk score in seconds.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-5">
                                    <div className="space-y-2 group">
                                        <Label className="text-gray-300">Case Category</Label>
                                        <Select onValueChange={setCaseType}>
                                            <SelectTrigger className="bg-[#374151] border-[#374151] text-white focus:ring-[1.5px] focus:ring-[#C89B3C] focus:border-[#C89B3C] transition-all duration-200">
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-[#1F2937] border-gray-700 text-white">
                                                <SelectItem value="criminal">Criminal Defense</SelectItem>
                                                <SelectItem value="property">Property Dispute</SelectItem>
                                                <SelectItem value="civil">Civil Litigation</SelectItem>
                                                <SelectItem value="family">Family/Divorce</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2 group">
                                        <Label className="text-gray-300">Expected Duration (Years)</Label>
                                        <Input
                                            type="number"
                                            placeholder="e.g. 2"
                                            value={duration}
                                            onChange={(e) => setDuration(e.target.value)}
                                            className="bg-[#374151] border-[#374151] text-white placeholder:text-gray-500 focus-visible:ring-[#C89B3C] focus-visible:border-[#C89B3C] transition-all duration-200"
                                        />
                                    </div>

                                    <Button
                                        className="w-full bg-[#C89B3C] hover:bg-[#B8892E] text-white font-bold mt-2 shadow-lg hover:shadow-[#C89B3C]/20 transition-all duration-300 h-11"
                                        onClick={calculateRisk}
                                        disabled={isCalculating || !caseType || !duration}
                                    >
                                        {isCalculating ? (
                                            <span className="flex items-center gap-2">
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                                    className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full"
                                                />
                                                Analyzing case history...
                                            </span>
                                        ) : "Check Risk Score"}
                                    </Button>

                                    {/* Confidence Line */}
                                    <p className="text-[10px] text-gray-500 text-center font-medium">Preliminary assessment. Not legal advice.</p>

                                    <AnimatePresence>
                                        {result && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="mt-6 pt-6 border-t border-gray-700"
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-gray-400 text-sm">Estimated Risk Level</span>
                                                    <span className={`font-bold text-lg ${result.color}`}>{result.risk}</span>
                                                </div>
                                                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${result.score}%` }}
                                                        transition={{ duration: 1, ease: "easeOut" }}
                                                        className={`h-full ${result.score > 70 ? 'bg-red-700' : result.score > 40 ? 'bg-amber-600' : 'bg-emerald-600'}`}
                                                    />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
