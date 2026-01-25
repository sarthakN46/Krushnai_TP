import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-200 dark:bg-slate-900 text-slate-600 dark:text-slate-300 py-12 border-t border-slate-300 dark:border-slate-800 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">KRUSHNAI</h3>
                        <p className="mb-4">Nashik's ultimate trampoline park destination for families, friends, and fitness enthusiasts.</p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-brand-blue transition-colors">Home</a></li>
                            <li><a href="#activities" className="hover:text-brand-blue transition-colors">Activities</a></li>
                            <li><a href="#pricing" className="hover:text-brand-blue transition-colors">Packages</a></li>
                            <li><a href="#contact" className="hover:text-brand-blue transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-brand-blue transition-colors">Waiver</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-4">Connect With Us</h4>
                        <p className="mb-2">Pathardi Phata, Nashik, Maharashtra</p>
                        <p className="mb-4">info@krushnaitrampoline.com</p>
                        <div className="flex space-x-4">
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-brand-blue hover:text-white transition-all"><Instagram size={20} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-all"><Facebook size={20} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-sky-500 hover:text-white transition-all"><Twitter size={20} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-red-500 hover:text-white transition-all"><Mail size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
                    &copy; {new Date().getFullYear()} Krushnai Trampoline Park. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
