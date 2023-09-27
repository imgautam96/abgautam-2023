import { DEFAULT_MARGIN } from "@/app/styles/constants";
import Image from "next/image";
import React from "react";

const Merg = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="bg-caseStudiesMergDefault">
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex pt-56 pb-56 justify-between text-textWhite`}
        >
          <div>
            <Image
              src="/images/featured1.png"
              width={521.55}
              height={369.52}
              alt="heroImage"
            />
          </div>
          <div className="w-5/12">
            <h1 className="text-decorative3 font-crimsonText uppercase">
              Virtual COllaboration experience (2022)
            </h1>
            <p className="text-decorative7 pt-4">MERG</p>
          </div>
        </section>
      </div>

      {/* MY ROLE */}
      <section className={`${DEFAULT_MARGIN} mx-auto pt-16 pb-56  `}>
        <h1 className="text-heading3 font-crimsonText">My Role</h1>
        <div className="flex gap-6 mt-12">
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body1 text-caseStudiesMergDefault">Research</p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body1 text-caseStudiesMergDefault">IA</p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body1 text-caseStudiesMergDefault">UX </p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body1 text-caseStudiesMergDefault">UX Writing</p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body1 text-caseStudiesMergDefault">
              Prototyping
            </p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body1 text-caseStudiesMergDefault">
              Product Design
            </p>
          </div>
        </div>
        <p className="text-body1 mt-12">
          As a designer with multiple hats, I was working closely with
          developers, business analysts, testers, marketing team and also the
          business owners.
        </p>
        <p className="text-body1 mt-12">
          My work consisted of conducting research, taking feedback, document,
          design, prototype and test the requirements for the templates
          experience.
        </p>

        <h1 className="text-heading3 font-crimsonText mt-24">
          Key Responsibilities
        </h1>

        <ol className="mt-8 list-disc ml-5">
          <li className="text-body1">
            High and low level design requirements.
          </li>
          <li className="text-body1">
            Conducting market research and propose possible design solutions.
          </li>
          <li className="text-body1">
            Improving the existing IA for the product
          </li>
          <li className="text-body1">Improving the existing design system.</li>
          <li className="text-body1">
            Created lo-fi wireframes based on initial feedback from
            stakeholders.
          </li>
          <li className="text-body1">
            Designed mockups and created highly interactive prototypes for User
            testing.
          </li>
        </ol>

        <h1 className="text-heading3 font-crimsonText mt-24">Time frame</h1>

        <p className="text-body1 mt-8">
          Facilitated multiple design sprints in the span of 5 weeks and
          iterating on the flows to achieve the best scenarios.
        </p>

        <h1 className="text-heading1 font-crimsonText mt-24">Tools</h1>

        <div className="flex gap-24 ">
          <div className="h-[100px] flex flex-col justify-end items-center ">
            <Image src="/svgs/figma.svg" height={40} width={40} alt="figma" />
            <p className="text-caption pt-2">Figma</p>
          </div>
          <div className="h-[100px] flex flex-col justify-end items-center">
            <Image
              src="/svgs/whimsical.svg"
              height={40}
              width={53}
              alt="figma"
            />
            <p className="text-caption pt-2">Whimsical</p>
          </div>
          <div className="h-[100px] flex flex-col justify-end items-center ">
            <Image src="/svgs/miro.svg" height={40} width={40} alt="figma" />
            <p className="text-caption pt-2">Miro</p>
          </div>
          <div className="h-[100px] flex flex-col justify-end items-center">
            <Image src="/svgs/jira.svg" height={40} width={40} alt="figma" />
            <p className="text-caption pt-2">Jira</p>
          </div>
          <div className="h-[100px]  flex flex-col justify-end items-center">
            <Image src="/svgs/google.svg" height={40} width={40} alt="figma" />
            <p className="text-caption pt-2">Workspace</p>
          </div>
        </div>

        <p className="mt-48 text-center text-supportRed">
          Note: Due to non-disclosure agreement, I am limited in the amount of
          work I can present.
        </p>
      </section>

      {/* Experience better */}
      <div className="bg-bgGrey1">
        <section className={`${DEFAULT_MARGIN} mx-auto flex py-32`}>
          <div className="flex flex-col justify-center items-center ">
            <div>
              <h1 className="text-textGrey text-decorative7 ">The Challenge</h1>
              <h1
                className="font-crimsonText text-caseStudiesMergDefault text-decorative2 mt-6 font-bold"
                style={{ lineHeight: "5rem" }}
              >
                How can we make advisors experience better?
              </h1>
            </div>
          </div>
          <div className="flex justify-center items-center ml-32">
            <div>
              <p className="text-black text-decorative6 mt-12 font-crimsonText">
                Creating meetings, managing agendas, rewriting similar content
                again and again can be a very frustrating practice for an
                advisor on a daily basis.
              </p>
              <p className="text-black text-decorative6  mt-6 font-crimsonText">
                Come up something that makes their lives easier. (Stakeholder
                session summary)
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* GOALS */}
      <section className={`${DEFAULT_MARGIN} mx-auto py-32`}>
        <div>
          <h1 className="text-textGrey text-decorative7 ">Goals</h1>
          <p className="text-black text-decorative3 mt-12 font-crimsonText">
            Create an experience that reduces manual effort and saves advisor
            time.
          </p>
        </div>

        <h1 className="text-heading3 font-crimsonText mt-72">Discoveries</h1>

        <p className="text-body1 mt-8">
          Based on multiple rounds of stakeholder interview sessions and
          competitor research, We discovered that we need to accommodate an
          experience which enables the advisors to save time in doing repetitive
          tasks such as scheduling weekly meetings and agendas and managing
          content in a more efficient way.
        </p>

        <h1 className="text-heading3 font-crimsonText mt-48">Key Findings</h1>

        <div className=" border border-collapse flex justify-between items-center p-12 mt-24 gap-12">
          <div className="h-[220px] w-[220px] bg-caseStudiesMergLight flex justify-center text-center items-center text-caseStudiesMergDefault">
            Inefficient use of advisor’s time.
          </div>
          <div className="h-[220px] w-[220px] bg-caseStudiesMergLight flex justify-center text-center items-center text-caseStudiesMergDefault">
            Repetitive unnecessary actions leading to frustrations.
          </div>
          <div className="h-[220px] w-[220px] bg-caseStudiesMergLight flex justify-center text-center items-center text-caseStudiesMergDefault">
            Difficulty in managing multiple meetings, agendas and content.
          </div>
        </div>
      </section>
    </>
  );
};

export default Merg;
