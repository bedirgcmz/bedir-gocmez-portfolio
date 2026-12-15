
import React from "react";
import ExperienceCard from "./ExperienceCard";
import Timeline from "./Timeline";

const ExperienceSection: React.FC = () => {
  return (
    <section
      className="py-12 min-h-[1020px] md:min-h-[900px] px-4 md:px-16 lg:px-24 flex flex-col items-center overflow-x-hidden"
      aria-label="Professional experience timeline"
    >

    <div className="grid lg:flex lg:flex-row relative justify-center items-start gap-10 w-full min-w-0 max-xxs:ps-[55px] sm:ps-[62px] ps-[70px] md:ps-[110px]">
        {/* Left Cards */}
        <div className="contents lg:flex lg:flex-col lg:gap-36 lg:items-end lg:flex-1 lg:w-[380px] lg:min-w-0">
        <ExperienceCard
            className="order-2"
            company="Custellence · Stockholm"
            role="Frontend Developer Intern (LIA)"
            description="Contributed to more than 10 production features and improvements for a B2B customer journey mapping platform using React, TypeScript, Material UI, Vue.js, and AngularJS. Integrated an AI-powered content generator with the OpenAI API and collaborated with designers and backend developers on accessible interfaces and reusable components."
            date="Jan 2025 – Jul 2025"
            iconClass="fa-solid fa-building"
            direction="right"
            delay={0.6}
            />
        </div>

        {/* Timeline */}
        <Timeline />

        {/* Right Cards */}
        <div className="contents lg:flex lg:flex-col lg:gap-36 lg:items-start lg:flex-1 lg:w-[380px] lg:min-w-0 lg:mt-[160px]">
            <ExperienceCard
            className="order-2"
            company="Boldwealth · Remote, Atlanta"
            role="Frontend Developer (Part-time)"
            description="Develop and maintain a bilingual financial services website using Next.js, React, and TypeScript. Refactored the site with Server Components, modular layouts, and localized SEO metadata; worked on Zoho API integration. Deployed the updated website to Vercel, configured the custom domain, and set up Google Tag Manager."
            date="Jun 2025 – Present"
            iconClass="fa-solid fa-building"
            direction="right"
            delay={0.4}
            />

        <ExperienceCard
            className="order-3"
            company="Freelance · Stockholm"
            role="Frontend Developer (Freelancer)"
            description="Develop independent web and mobile products, including Parlio, Yormio, SimpleTask, SkyEducation, RoseTravel, SkyTake, and ParkingTime, as well as a personal developer portfolio. Focus on independent product development since completing Futuregames and LIA in July 2025, alongside ongoing part-time frontend work. Manage product development from requirements and UI implementation to backend integration, testing, publishing, and maintenance."
            date="Sep 2022 – Present"
            iconClass="fa-solid fa-building"
            direction="left"
            delay={0.2}
            />
        </div>
    </div>

    </section>
  );
};

export default ExperienceSection;
