import Image from "next/image";
import DoctorsImg from "@/images/doctors_team.png";
import { Icon } from "@gravity-ui/uikit";
import { ShieldCheck, CrownDiamond, HeartPulse } from "@gravity-ui/icons";

const features = [
  {
    icon: ShieldCheck,
    title: "22 Years' Experience",
  },
  {
    icon: CrownDiamond,
    title: "Medical Excellence",
  },
  {
    icon: HeartPulse,
    title: "In-person or online care",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="max-w-7xl my-8 sm:my-12 md:my-16 lg:my-20 rounded-2xl bg-white shadow-2xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16 py-8 sm:py-12 md:py-16 border-2 dark:border-slate-700">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">

        {/* Left */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-blue-500 uppercase mb-4">
            Why MediCare Connect
          </p>

          <h2 className="text-4xl font-bold text-[#0B1F3A] leading-tight mb-10 dark:text-slate-50">
            Simple, supportive <br /> healthcare
          </h2>

          <div className="space-y-3">
            {features.map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-4 bg-slate-100 rounded-xl px-5 py-5 hover:bg-blue-50 transition-all duration-200 cursor-pointer dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <div className="text-[#3B3F8C] dark:text-cyan-300">
                  <Icon data={f.icon} size={22} />
                </div>
                <p className="font-semibold text-[#0B1F3A] text-base dark:text-slate-100">
                  {f.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Image */}
        <div>
          <Image
            src={DoctorsImg}
            alt="Medical team"
            width={700}
            height={500}
            className="w-full h-64 sm:h-80 md:h-[420px] lg:h-[480px] object-cover rounded-2xl"
          />
        </div>

      </div>
    </section>
  );
}