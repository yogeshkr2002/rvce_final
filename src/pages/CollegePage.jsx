import Navbar from "../components/layout/Navbar/Navbar";
import Admission from "../sections/Admission/Admission";
import Hero from "../sections/Hero/Hero";
import WhyChoose from "../sections/WhyChoose/WhyChoose";
import ManagementQuota from "../sections/ManagementQuota/ManagementQuota";
import Eligibility from "../sections/Eligibility/Eligibility";
import Institute from "../sections/Institute/Institute";
import Process from "../sections/Process/Process";
import FeeStructure from "../sections/FeeStructure/FeeStructure";
import WhyUs from "../sections/WhyUs/WhyUs";
import BookConsultation from "../sections/Bookconsultation/Bookconsultation";
import ComedkQuota from "../sections/ComedkQuota/ComedkQuota";
import KcetQuota from "../sections/KcetQuota/KcetQuota";

function CollegePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Institute />
      <WhyChoose />
      <Admission />
      <ManagementQuota />
      <Eligibility />
      <Process />
      <FeeStructure />
      <WhyUs />
      <BookConsultation />
      <ComedkQuota />
      <KcetQuota />
    </>
  );
}

export default CollegePage;
