import { siteConfig } from "@/config/site";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-primary-dark border-t border-white/10 overflow-hidden pt-24 pb-12">
      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <h3 className="text-3xl font-black text-white mb-6 tracking-tight">Casilica.</h3>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-sm mb-8">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-4">
              {/* Social placeholders */}
              <div className="h-12 w-12 rounded-full bg-primary border border-primary-light/20 flex items-center justify-center text-zinc-300 hover:text-white hover:border-primary-light hover:bg-primary-light/10 transition-all cursor-pointer">
                In
              </div>
              <div className="h-12 w-12 rounded-full bg-primary border border-primary-light/20 flex items-center justify-center text-zinc-300 hover:text-white hover:border-primary-light hover:bg-primary-light/10 transition-all cursor-pointer">
                Tw
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-white font-bold mb-6">Solutions</h4>
              <ul className="space-y-4 flex flex-col">
                {["Dehumidification", "Air Cooling", "Air-Conditioning", "Custom Systems"].map(link => (
                  <Link key={link} href="#" className="text-zinc-400 hover:text-primary-light transition-colors font-medium w-fit">{link}</Link>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4 flex flex-col">
                {["About Us", "Our Facility", "Careers", "Contact"].map(link => (
                  <Link key={link} href="#" className="text-zinc-400 hover:text-primary-light transition-colors font-medium w-fit">{link}</Link>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contact</h4>
              <address className="not-italic flex flex-col space-y-4 text-zinc-400 font-medium">
                <span className="text-white/80">{siteConfig.location}</span>
                <a href="mailto:info@casilica.com" className="hover:text-primary-light transition-colors">info@casilica.com</a>
                <a href="tel:+911234567890" className="hover:text-primary-light transition-colors">+91 123 456 7890</a>
              </address>
            </div>
          </div>

        </div>

        {/* Massive Watermark */}
        <div className="w-full flex justify-center items-center py-12 border-t border-white/5">
           <h1 className="text-[13vw] font-black text-white/[0.02] leading-none select-none pointer-events-none tracking-tighter">
             CASILICA
           </h1>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-sm font-medium text-zinc-500">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
    </footer>
  );
}
