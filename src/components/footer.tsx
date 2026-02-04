import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-bold text-white tracking-tight">
              AO<span className="text-primary">+</span> Growth
            </Link>
            <p className="text-white/60 leading-relaxed">
              Simplified ERP implementation for Indian MSMEs. Making enterprise-grade automation accessible to small businesses.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary">AO+ Growth</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Services & Pricing</Link></li>
              <li><Link href="#how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="#about" className="hover:text-white transition-colors">About AO+</Link></li>
              <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary">AO+ Family</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="https://prodory.com" target="_blank" className="hover:text-white transition-colors">Prodory.com (FinOps)</Link></li>
              <li><Link href="https://digiads.click" target="_blank" className="hover:text-white transition-colors">DigiAds.click (Marketing)</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">AO+ Solutions (Parent)</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary">Contact & Support</h4>
            <ul className="space-y-4 text-white/60">
              <li>growth@aoplus.in</li>
              <li>Mumbai, Maharashtra, India</li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/40 text-sm space-y-1 text-center md:text-left">
            <p>AO+ Growth is a division of AO+ Solutions Pvt Ltd</p>
            <p>CIN: U72900MH2019PTC330056 | GSTIN: 27AASCA6842P2ZQ</p>
          </div>
          <div className="text-white/40 text-sm">
            © {currentYear} AO+ Solutions Pvt Ltd. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}