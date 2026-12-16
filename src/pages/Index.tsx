import { Helmet } from "react-helmet-async";
import { RishtaMatrimonyLanding } from "@/components/RishtaMatrimonyLanding";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is my information and photo safe?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, your privacy is our top priority. Your photos stay blurred for visitors and free members — only Premium members can view original photos. We never share your contact details without your permission.",
      },
    },
    {
      "@type": "Question",
      name: "Is registration really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, basic registration is completely free. You can create your profile, and we will post it across our WhatsApp Community, WhatsApp Channel, Facebook Group, and Telegram Group for visibility.",
      },
    },
    {
      "@type": "Question",
      name: "How do I login after verification?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Once your profile is verified by our team, go to Profile Login, enter your registered WhatsApp number, and enter the OTP sent to your registered email.",
      },
    },
    {
      "@type": "Question",
      name: "Will my contact details be visible to everyone?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, your contact details are only visible to Premium members. We prioritize your privacy at every step.",
      },
    },
  ],
};

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Muslim Matrimony in India | Rishta Matrimony — Muslim Marriage Bureau &amp; Rishta</title>
        <meta
          name="description"
          content="Rishta Matrimony is India's trusted Muslim Matrimonial Site & Muslim Marriage Bureau. Find verified Muslim brides and grooms for Halal Islamic Matrimony & Muslim Rishta with free registration."
        />
        <link rel="canonical" href="https://rishtamatrimony.vercel.app/" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <RishtaMatrimonyLanding />
    </>
  );
};

export default Index;
