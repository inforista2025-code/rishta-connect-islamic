import { Helmet } from "react-helmet-async";
import { MemberDashboardHome } from "@/components/member/MemberDashboardHome";

export default function PremiumDashboard() {
  return (
    <>
      <Helmet>
        <title>Premium Dashboard - Rishta Matrimony</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <MemberDashboardHome />
    </>
  );
}
