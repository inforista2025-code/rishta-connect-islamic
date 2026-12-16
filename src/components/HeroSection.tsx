import { Button } from "@/components/ui/button";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";
import { BorderBeam } from "@/components/ui/border-beam";
import { MessageCircle, Users, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import heroImage from "@/assets/hero-matrimony.jpg";

interface HeroSectionProps {
  onScrollToHowToJoin: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 90,
      damping: 15,
    },
  },
};

export function HeroSection({ onScrollToHowToJoin }: HeroSectionProps) {
  const navigate = useNavigate();

  const handleWhatsAppClick = () => {
    window.open('https://chat.whatsapp.com/F0Sdw8mYaZ550w7vpcqqLi?mode=ems_wa_t', '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-cream -mt-16 pt-16">
      {/* Background image */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover object-center"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/85 to-cream/40" />
        <div className="absolute inset-0 islamic-pattern opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="py-16 md:py-20 lg:py-28">
          {/* Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0 lg:-mt-7"
          >
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base font-medium text-primary mb-3"
            >
              Assalamualaikum! 🌸
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="text-[2rem] leading-[1.15] sm:text-4xl lg:text-5xl xl:text-[3.4rem] font-bold text-foreground tracking-tight"
            >
              Find Your Life Partner
              <br />
              <span className="text-primary">with Confidence</span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0"
            >
              Trusted Muslim Matrimony in India • Halal Islamic Matrimony &amp; Muslim Marriage Bureau • Verified Muslim Rishta Profiles
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto"
              >
                <MovingBorderButton
                  borderRadius="1.75rem"
                  duration={3000}
                  onClick={handleWhatsAppClick}
                  containerClassName="w-full sm:w-auto h-12 p-[3px] bg-green-900/20 cursor-pointer shadow-button"
                  borderClassName="h-24 w-24 bg-[radial-gradient(#4ade80_35%,#16a34a_65%,transparent_80%)] opacity-100"
                  className="bg-green-500 hover:bg-green-600 text-white border-green-400/40 px-6 sm:px-8 font-semibold text-base gap-2 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>Join WhatsApp Community</span>
                </MovingBorderButton>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto"
              >
                <BorderBeam
                  theme="dark"
                  colorVariant="colorful"
                  brightness={1.6}
                  borderRadius={9999}
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    onClick={() => navigate('/profiles')}
                    className="w-full sm:w-auto h-12 rounded-full cursor-pointer"
                  >
                    <Users className="w-5 h-5" />
                    Browse Verified Profiles
                  </Button>
                </BorderBeam>
              </motion.div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-1 text-sm text-muted-foreground"
            >
              <span>Already a member?</span>
              <button
                onClick={() => navigate('/member/login')}
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline cursor-pointer"
              >
                Login <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>

            <motion.div variants={itemVariants}>
              <button
                onClick={onScrollToHowToJoin}
                className="mt-5 text-xs md:text-sm font-medium text-muted-foreground hover:text-primary transition-colors underline underline-offset-4 cursor-pointer"
              >
                How to Join / Verify
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
