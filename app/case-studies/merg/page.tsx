import { DEFAULT_MARGIN } from "@/app/styles/constants";
import Image from "next/image";
import React from "react";

const Merg = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div
        style={{
          backgroundImage: 'url("/images/mergeBackdrop.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex pt-56 pb-56 justify-between items-center text-textWhite `}
        >
          <div className="w-7/12 mr-6">
            <h1 className="text-[3.5rem] font-extralight leading-[3.5rem] tracking-[-0.105rem] font-karla uppercase">
              Virtual COllaboration experience (2022)
            </h1>
            <div className="border border-1 mt-6 "></div>
            <p className="text-[1.5rem] leading-[1.5rem] tracking-[-0.045rem] font-karla mt-6 text-textGrey">
              MERG
            </p>
          </div>
          <div>
            <Image
              src="/images/mergDashboard2.png"
              width={521.55}
              height={369.52}
              alt="heroImage"
            />
          </div>
        </section>
      </div>

      {/* MY ROLE */}
      <section className={`${DEFAULT_MARGIN} mx-auto pt-16 pb-56  `}>
        <h1 className="text-heading3 font-karla">My Role</h1>
        <div className="flex gap-6 mt-12">
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body3 text-caseStudiesMergDefault">Research</p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body3 text-caseStudiesMergDefault">IA</p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body3 text-caseStudiesMergDefault">UX </p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body3 text-caseStudiesMergDefault">UX Writing</p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body3 text-caseStudiesMergDefault">
              Prototyping
            </p>
          </div>
          <div className="px-4 py-2 bg-caseStudiesMergLight">
            <p className="text-body3 text-caseStudiesMergDefault">
              Product Design
            </p>
          </div>
        </div>
        <p className="text-body3 text-textBlack mt-12">
          As a designer with multiple hats, I was working closely with
          developers, business analysts, testers, marketing team and also the
          business owners.
        </p>
        <p className="text-body3 text-textBlack mt-12">
          My work consisted of conducting research, taking feedback, document,
          design, prototype and test the requirements for the templates
          experience.
        </p>

        <h1 className="text-heading3 font-karla mt-24">Key Responsibilities</h1>

        <ol className="mt-8 list-disc ml-5">
          <li className="text-body3">
            High and low level design requirements.
          </li>
          <li className="text-body3">
            Conducting market research and propose possible design solutions.
          </li>
          <li className="text-body3">
            Improving the existing IA for the product
          </li>
          <li className="text-body3">Improving the existing design system.</li>
          <li className="text-body3">
            Created lo-fi wireframes based on initial feedback from
            stakeholders.
          </li>
          <li className="text-body3">
            Designed mockups and created highly interactive prototypes for User
            testing.
          </li>
        </ol>

        <h1 className="text-heading3 font-karla mt-24">Time frame</h1>

        <p className="text-body3 mt-8">
          Facilitated multiple design sprints in the span of 5 weeks and
          iterating on the flows to achieve the best scenarios.
        </p>

        <h1 className="text-heading1 font-karla mt-24">Tools</h1>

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

        <p className="mt-48 text-center text-supportRed text-body3">
          Note: Due to non-disclosure agreement, I am limited in the amount of
          work I can present.
        </p>
      </section>

      {/* Experience better */}
      <div className="bg-bgGrey1 py-32">
        <h1 className="text-textBlack text-heading2 font-karla text-center">
          The Challenge
        </h1>
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex justify-center items-center gap-24 mt-12`}
        >
          <div className="flex flex-col justify-center items-center ">
            <h1 className="font-karla text-caseStudiesMergDefault text-heading1 font-light">
              How can we
              <br /> make advisors
              <br /> experience
              <br /> better?
            </h1>
          </div>
          <div className="flex justify-center items-center  w-4/12">
            <div>
              <p className="text-black text-body2  font-robotoMono">
                Creating meetings, managing <br /> agendas, rewriting similar{" "}
                <br />
                content again and again can be <br /> a very frustrating
                practice for
                <br />
                an advisor on a daily basis.
              </p>
              <p className="text-black text-body2  mt-6 font-robotoMono">
                Come up something that makes <br /> their lives easier.
                <br /> (Stakeholder session summary)
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* GOALS */}
      <section className={`${DEFAULT_MARGIN} mx-auto py-56`}>
        <h1 className="text-textBlack text-heading2 font-karla text-center">
          Goals
        </h1>
        <div>
          <p className="text-black text-[3.5rem] font-extralight tracking-[-0.105rem] leading-[4rem] mt-24 font-karla text-center mx-auto w-10/12 ">
            “Create an experience that reduces manual effort and saves advisor
            time.”
          </p>
        </div>

        <h1 className="text-heading3 font-karla mt-72">Discoveries</h1>

        <p className="text-body3 mt-8 text-textBlack">
          Based on multiple rounds of stakeholder interview sessions and
          competitor research, We discovered that we need to accommodate an
          experience which enables the advisors to save time in doing repetitive
          tasks such as scheduling weekly meetings and agendas and managing
          content in a more efficient way.
        </p>

        <h1 className="text-heading3 font-karla mt-48">Key Findings</h1>

        <div className=" border border-dashed border-textGrey flex justify-between items-center p-12 mt-24 gap-12">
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

        <h1 className="text-heading3 font-karla mt-48">Figuring out</h1>

        <div className="flex gap-12 justify-between mt-24">
          <div className="w-7/12">
            <Image
              src="/images/mergInitial.png"
              width={0}
              height={0}
              sizes="100"
              style={{ width: "100%", height: "auto" }}
              alt="merg1"
            />
          </div>
          <div className="w-5/12">
            <h2 className="text-heading4 font-karla">Initial Concept</h2>
            <p className="text-body3 mt-6 ">
              We started with creating a foundation to start with.
            </p>
            <p className="text-body3 mt-6">
              Based on the foundation, We began to iterate the initial concept
              to figure out the possibilities.
            </p>
          </div>
        </div>

        <div className="flex gap-12 justify-between mt-24">
          <div className="w-5/12">
            <h2 className="text-heading4 font-karla">Flow-1</h2>
            <p className="text-body3 mt-6 ">This flow mainly focuses on the</p>
          </div>
          <div className="w-7/12">
            <Image
              src="/images/merg1.png"
              width={0}
              height={0}
              sizes="100"
              style={{ width: "100%", height: "auto" }}
              alt="merg1"
            />
          </div>
        </div>

        <div className="flex gap-12 justify-between mt-24">
          <div className="w-7/12">
            <Image
              src="/images/merg2.png"
              width={0}
              height={0}
              sizes="100"
              style={{ width: "100%", height: "auto" }}
              alt="merg1"
            />
          </div>
          <div className="w-5/12">
            <h2 className="text-heading4 font-karla">Flow-2</h2>
            <p className="text-body3 mt-6 ">
              We began to ideate on the initial concepts and came up with few
              flows to work with.
            </p>
          </div>
        </div>

        <div className="flex gap-12 justify-between mt-24">
          <div className="w-5/12">
            <h2 className="text-heading4 font-karla">Flow-3</h2>
            <p className="text-body3 mt-6 ">
              We began to ideate on the initial concepts and came up with few
              flows to work with.
            </p>
          </div>
          <div className="w-7/12">
            <Image
              src="/images/merg3.png"
              width={0}
              height={0}
              sizes="100"
              style={{ width: "100%", height: "auto" }}
              alt="merg1"
            />
          </div>
        </div>

        <h1 className="text-heading3 font-karla mt-48">User Testing</h1>

        <p className="text-body3 mt-6">
          We tested the above flows with our initial test users via prototype
          and later on in the UAT environment and learned that most of them were
          able to easily use flow 1 and 2.
        </p>
        <p className="text-body3 mt-12">
          To simplify things even further, We combined flow 1 and 2 and created
          an intermediate flow which we called it as “flow 1.5” and tested it
          again with the users.
        </p>

        <div className="mx-auto mt-12">
          <Image
            width={0}
            height={0}
            sizes="100"
            style={{ width: "100%", height: "auto" }}
            alt="megamerg"
            src="/images/mergMega.png"
          />
        </div>

        <h1 className="text-heading3 font-karla mt-48">Templates Flow</h1>

        <p className="text-body3 mt-6">
          Below is an overview map for templates scenario.
        </p>

        <div className="mx-auto mt-12">
          <Image
            width={0}
            height={0}
            sizes="100"
            style={{ width: "100%", height: "auto" }}
            alt="mergTemplateFlow"
            src="/images/mergTemplateFlow.png"
          />
        </div>

        <h1 className="text-heading3 font-karla mt-48">The Solution</h1>

        <p className="text-body3 mt-6">
          Templates allows the advisors to save huge amount of time in doing
          repetitive tasks such as scheduling weekly meetings and agendas and
          also managing the content.
        </p>

        <div className="mx-auto mt-12">
          <Image
            width={0}
            height={0}
            sizes="100"
            style={{ width: "100%", height: "auto" }}
            alt="mergTemplateFlow"
            src="/images/featured1.png"
          />
        </div>

        <h1 className="text-heading3 font-karla mt-48">Achievements</h1>

        <ol className="mt-8 list-decimal ml-8">
          <li className="text-body3">Achieved a time efficient experience.</li>
          <li className="text-body3">
            Vastly reduced the amount of Repetitive actions.
          </li>
          <li className="text-body3">
            Simplified the management of meetings and agenda items.
          </li>
        </ol>

        <h1 className="text-heading3 font-karla mt-48">Design handoff</h1>

        <p className="text-body3 mt-6">
          To keep design and development aligned, I worked closely with testing
          team to validate the design quality and we keep weekly demo meetings
          with product team for feedback.
        </p>
        <p className="text-body3 mt-6">
          In order to maintain consistency, We maintained a design system for
          the product which we update regularly whenever there was any feedback
          or any new requirement was proposed.
        </p>

        <div className="mx-auto mt-12">
          <Image
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "100%", height: "auto" }}
            alt="mergTemplateFlow"
            src="/images/mergLive.png"
          />
        </div>
      </section>
      <h1 className="text-heading1 font-karla m-72 text-center">
        Thank you! Any questions?
      </h1>
    </>
  );
};

export default Merg;
