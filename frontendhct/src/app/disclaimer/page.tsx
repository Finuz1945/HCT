"use client";
import Footer from "../components/footer";
import Navbar from "../components/navbar";

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-golden flex flex-col items-center justify-center p-6">
        <div className="bg-green-600 max-w-7xl w-full rounded-t-xl">
          <h1 className="text-3xl font-medium tracking-widest my-6 mx-10">DISCLAIMER</h1>
        </div>
        <div className="bg-white text-black text-justify p-8 rounded-b-xl shadow-lg max-w-7xl w-full">
          <p className="mb-4">
            The information provided on this website is for general informational purposes only and <span className="font-semibold">is not intended to serve as technical, legal, or professional advice.</span> HCT Co., Ltd., a South Korean
            compliance testing and equipment calibration company founded in 2000 as Hyundai Calibration & Certification Technologies Co., strives to ensure the accuracy and reliability of the content presented. However, we make no
            guarantees regarding its completeness, timeliness, or suitability for any specific purpose.
          </p>
          <p className="mb-4">
            HCT Co., Ltd. operates testing and calibration facilities in Korea, the United States, and China, and is also involved in the development of particle counters and antennas. Any references to the company&quot;s history,
            capabilities, or services are provided as an overview and may be <span className="font-semibold">subject to updates</span> or changes <span className="font-semibold">without prior notice.</span>
          </p>
          <p className="mb-4">
            By using this website, you acknowledge that <span className="font-semibold">HCT Co., Ltd. is not liable for any losses, damages, or issues arising from reliance on the information contained herein</span> or from the use of
            linked external resources. For the most accurate and up-to-date details about our services, certifications, and operations, please contact us directly
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
