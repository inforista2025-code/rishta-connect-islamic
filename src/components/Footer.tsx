import { MessageCircle, Users, Mail, Phone, Send, ShieldCheck, Heart, Lock, LogIn, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer({ minimal = false }: { minimal?: boolean }) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "WhatsApp Channel",
      icon: MessageCircle,
      url: "https://www.whatsapp.com/channel/0029Vb6AIqPC1FuDwWaJVx0B",
      bgHover: "hover:bg-emerald-600",
    },
    {
      name: "WhatsApp Community",
      icon: Users,
      url: "https://chat.whatsapp.com/F0Sdw8mYaZ550w7vpcqqLi?mode=ems_wa_t",
      bgHover: "hover:bg-emerald-700",
    },
    {
      name: "Telegram Channel",
      icon: Send,
      url: "https://t.me/Rishtamatrimony",
      bgHover: "hover:bg-sky-500",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/rishtamatrimony786?stkn=MXBjajltZWFwMXdrdQ==",
      bgHover: "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-600 hover:to-purple-600",
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#2A0F1A] via-[#1F0A13] to-[#16060D] text-pink-100/90 border-t border-pink-900/40">
      <div className="container max-w-7xl mx-auto px-4 py-8 sm:py-12 md:py-14">
        {minimal ? (
          <div className="flex flex-col items-center text-center gap-4 max-w-md mx-auto">
            <div>
              <div className="text-xl font-serif text-pink-300/90 mb-0.5">
                ﷽
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Rishta Matrimony</h3>
              <p className="text-xs text-pink-200/70 mt-0.5">
                Connecting Muslim hearts with authentic Islamic values
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-pink-200/80">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span className="text-pink-900/80">•</span>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span className="text-pink-900/80">•</span>
              <Link to="/contact" className="hover:text-white transition-colors">
                Support
              </Link>
            </div>

            <div className="text-[11px] text-pink-300/50">
              <p>© {currentYear} Rishta Matrimony. All rights reserved.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              
              {/* Column 1: Brand & Islamic Mission (Full width on mobile, 1 col on desktop) */}
              <div className="col-span-2 lg:col-span-1 space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-serif text-pink-300/90">﷽</span>
                  <h3 className="text-lg font-extrabold text-white tracking-tight">
                    Rishta Matrimony
                  </h3>
                </div>
                <p className="text-xs text-pink-300 font-medium">
                  Halal Islamic Matchmaking Platform
                </p>
                <p className="text-xs text-pink-200/70 leading-relaxed max-w-md lg:max-w-none">
                  Helping practicing Muslims find righteous life partners according to Quran & Sunnah with complete privacy.
                </p>
                <div className="pt-0.5 text-xs text-pink-300/90 font-serif italic">
                  مسلم دلوں کو اسلامی اقدار کے ساتھ جوڑنا
                </div>
              </div>

              {/* Column 2: Quick Rishta Services */}
              <div className="col-span-1 space-y-2.5">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white border-l-2 border-primary pl-2">
                  Matrimonial
                </h4>
                <ul className="space-y-1.5 text-xs text-pink-200/75">
                  <li>
                    <Link to="/profiles" className="hover:text-pink-300 transition-colors">
                      All Profiles
                    </Link>
                  </li>
                  <li>
                    <Link to="/profiles?gender=Female" className="hover:text-pink-300 transition-colors">
                      Brides (Dulhan)
                    </Link>
                  </li>
                  <li>
                    <Link to="/profiles?gender=Male" className="hover:text-pink-300 transition-colors">
                      Grooms (Dulha)
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="hover:text-white transition-colors font-medium text-pink-300">
                      Free Registration
                    </Link>
                  </li>
                  <li>
                    <Link to="/pricing" className="hover:text-pink-300 transition-colors">
                      Membership Plans
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Member Portal & Resources */}
              <div className="col-span-1 space-y-2.5">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white border-l-2 border-primary pl-2">
                  Portal & Links
                </h4>
                <ul className="space-y-1.5 text-xs text-pink-200/75">
                  <li>
                    <Link to="/member/login" className="hover:text-white transition-colors flex items-center gap-1 font-medium text-pink-200">
                      <LogIn className="w-3 h-3 text-primary shrink-0" />
                      <span>Profile Login</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/about-us" className="hover:text-pink-300 transition-colors">
                      About Mission
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="hover:text-pink-300 transition-colors">
                      Marriage Guide
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy-policy" className="hover:text-pink-300 transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className="hover:text-pink-300 transition-colors">
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link to="/auth" className="hover:text-pink-200 text-pink-300/60 text-[11px] transition-colors">
                      Admin Portal
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: Contact & Official Communities */}
              <div className="col-span-2 lg:col-span-1 space-y-3 pt-2 lg:pt-0 border-t border-pink-900/30 lg:border-t-0">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white border-l-2 border-primary pl-2">
                  Contact & Community
                </h4>
                
                {/* Contact Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-xs text-pink-100">
                  <a 
                    href="https://wa.me/919128719875?text=Assalamu%20Alaikum%2C%20I%20have%20an%20inquiry%20regarding%20Rishta%20Matrimony."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>WhatsApp: +91 9128719875</span>
                  </a>
                  
                  <a 
                    href="mailto:info.rista2025@gmail.com"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="truncate">info.rista2025@gmail.com</span>
                  </a>
                </div>

                {/* Social Community Buttons */}
                <div className="space-y-1.5 pt-0.5">
                  <p className="text-[11px] text-pink-300/80 uppercase tracking-wider font-semibold">Join Official Community:</p>
                  <div className="flex gap-2">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-pink-950/60 border border-pink-900/50 flex items-center justify-center text-pink-200 hover:text-white ${social.bgHover} transition-all duration-300 shadow-xs`}
                        title={social.name}
                      >
                        <social.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* National City & Category SEO Links */}
            <div className="border-t border-pink-900/30 mt-6 pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-pink-200/80 mb-2">
                Muslim Matrimony Across India
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-pink-200/70">
                <Link to="/muslim-brides" className="hover:text-pink-300 transition-colors">Muslim Brides in India</Link>
                <span>•</span>
                <Link to="/muslim-grooms" className="hover:text-pink-300 transition-colors">Muslim Grooms in India</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-delhi" className="hover:text-pink-300 transition-colors">Delhi</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-mumbai" className="hover:text-pink-300 transition-colors">Mumbai</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-kolkata" className="hover:text-pink-300 transition-colors">Kolkata</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-hyderabad" className="hover:text-pink-300 transition-colors">Hyderabad</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-lucknow" className="hover:text-pink-300 transition-colors">Lucknow</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-patna" className="hover:text-pink-300 transition-colors">Patna</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-ranchi" className="hover:text-pink-300 transition-colors">Ranchi</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-dhanbad" className="hover:text-pink-300 transition-colors">Dhanbad</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-bangalore" className="hover:text-pink-300 transition-colors">Bangalore</Link>
                <span>•</span>
                <Link to="/muslim-matrimony-chennai" className="hover:text-pink-300 transition-colors">Chennai</Link>
              </div>
            </div>

            {/* Bottom Bar: Trust & Copyright */}
            <div className="border-t border-pink-900/30 mt-6 sm:mt-10 pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-pink-200/70">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 text-[11px] sm:text-xs">
                <span className="flex items-center gap-1 text-pink-200/80">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>100% Verified Profiles</span>
                </span>
                <span className="flex items-center gap-1 text-pink-200/80">
                  <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Complete Photo Privacy</span>
                </span>
              </div>

              <div className="text-center sm:text-right text-[11px] text-pink-300/50">
                <p>© {currentYear} Rishta Matrimony. All rights reserved.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </footer>
  );
}