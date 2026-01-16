import { MapPin, Clock, ShieldCheck, Phone } from 'lucide-react';

const InfoMap = () => {
    return (
        <section id="contact" className="py-20 bg-slate-950">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Info */}
                    <div>
                        <h2 className="text-4xl font-bold text-white mb-6 font-sans">
                            VISIT <span className="text-brand-blue">US</span>
                        </h2>
                        <p className="text-slate-400 mb-8 text-lg">
                            We are open all week for non-stop fun. Come experience the thrill at Nashik's premier trampoline park.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="bg-brand-blue/10 p-3 rounded-xl text-brand-blue mr-4">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-lg">Open 7 Days a Week</h4>
                                    <p className="text-slate-500">11:00 AM - 10:00 PM</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-accent-lime/20 p-3 rounded-xl text-green-700 mr-4">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-lg">Safety Certified</h4>
                                    <p className="text-slate-500">International standard equipment & trained marshals.</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-accent-pink/10 p-3 rounded-xl text-accent-pink mr-4">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-lg">Contact Us</h4>
                                    <p className="text-slate-500">+91 98765 43210</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="h-80 w-full bg-slate-900 rounded-3xl overflow-hidden border-2 border-slate-800 relative group">
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
                            <MapPin size={48} className="mb-2 text-brand-blue animate-bounce" />
                            <p className="font-bold text-lg">Pathardi Phata, Nashik</p>
                            <p className="text-sm">Google Maps Placeholder</p>
                        </div>
                        {/* Interactive hover hint */}
                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-800/20 transition-colors cursor-pointer" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfoMap;
