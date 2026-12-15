
import React from "react";
import ExperienceCard from "./ExperienceCard";
import Timeline from "./Timeline";

const ExperienceSection: React.FC = () => {
  return (
    <section
      className="py-12 px-4 md:px-16 lg:px-24 flex flex-col items-center overflow-x-hidden"
      aria-label="Professional experience timeline"
    >

    <div className="grid lg:flex lg:flex-row relative justify-center items-start gap-10 w-full min-w-0 max-xxs:ps-[55px] sm:ps-[62px] ps-[70px] md:ps-[110px]">
        {/* Left Cards */}
        <div className="contents lg:flex lg:flex-col lg:gap-8 lg:items-end lg:flex-1 lg:w-[380px] lg:min-w-0">
        <ExperienceCard
            className="order-2"
            company="Custellence · Stockholm"
            role="Frontend Developer Intern (LIA)"
            description={[
              "Contributed to more than 10 production features and improvements for a B2B SaaS platform.",
              "Integrated an AI-powered content generator using the OpenAI API.",
              "Worked with React, TypeScript, Material UI, Vue.js and AngularJS in a cross-functional Agile team, focusing on reusable components and accessibility.",
            ]}
            date="Jan 2025 – Jul 2025"
            iconClass="fa-solid fa-building"
            direction="right"
            delay={0.6}
            />
        </div>

        {/* Timeline */}
        <Timeline />

        {/* Right Cards */}
        <div className="contents lg:flex lg:flex-col lg:gap-8 lg:items-start lg:flex-1 lg:w-[380px] lg:min-w-0 lg:mt-24">
            <ExperienceCard
            className="order-1"
            company="BoldWealth · Remote, Atlanta"
            role="Frontend Developer (Part-time)"
            description={[
              "Develop and maintain a bilingual financial services website using Next.js 15, React and TypeScript.",
              "Implement Server Components, reusable layouts, API integrations and localized SEO strategies.",
              "Manage Vercel deployment, custom domain configuration and Google Tag Manager integration.",
            ]}
            date="Jun 2025 – Present"
            iconClass="fa-solid fa-building"
            direction="right"
            delay={0.4}
            />

        <ExperienceCard
            className="order-3"
            company="Independent Development · Stockholm"
            role="Full-Stack & Mobile App Developer"
            description={[
              "Independently develop full-stack web and mobile applications, including Yormio, Parlio and SimpleTask.",
              "Published Yormio and Parlio on iOS and Android, and SimpleTask on Google Play, with its iOS release in preparation.",
              "Build AI-powered features, backend integrations, authentication and subscription workflows.",
              "Additional projects include SkyEducation, RoseTravel, ParkingTime and a personal developer portfolio.",
            ]}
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
