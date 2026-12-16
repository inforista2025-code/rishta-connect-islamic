import { Helmet } from "react-helmet-async";
import { MemberDashboardHome } from "@/components/member/MemberDashboardHome";

export default function MemberDashboard() {
  return (
    <>
      <Helmet>
        <title>Member Dashboard - Rishta Matrimony</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <MemberDashboardHome />
    </>
  );
}
