import { DEFAULT_MARGIN } from "@/app/styles/constants";
import { Reveal } from "@/components/Animations";
import Image from "next/image";
import React from "react";

const Merg = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="pt-20"></div>
      <div
        style={{
          backgroundImage: 'url("/images/mergBG.png")',
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "left",
          backgroundColor: "",
        }}
        className="bg-caseStudiesMergDefault"
      >
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex h-[60rem] justify-between items-center text-textWhite `}
        >
          <div className="w-4/12 relative left-[44rem]">
            <Reveal>
              <div>
                <h1 className="text-headingLarge font-extralight font-IBM uppercase">
                  Merg(Templates)
                </h1>
                <div className="border border-1 mt-6 "></div>
                <p
                  style={{ opacity: 0.4 }}
                  className="text-subHeading uppercase font-IBM mt-6 text-textWhite"
                >
                  PRODUCT DESIGN
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      {/* BRIEF */}
      <div className="bg-bgGrey1 py-40">
        <Reveal>
          <h1 className="text-brandPrimary text-headingMedium font-IBM text-center">
            PROJECT BRIEF
          </h1>
        </Reveal>
        <Reveal>
          <p className="text-body3 text-textGrey text-center w-7/12 mx-auto mt-6">
            Templates experience is an all-encompassing solution meticulously
            crafted to streamline tasks, reclaim valuable time, and, most
            importantly, elevate the client-advisor relationship to its fullest
            potential.
          </p>
        </Reveal>
      </div>

      {/* MY ROLE */}
      <section className={`${DEFAULT_MARGIN} mx-auto pt-16 pb-56  `}>
        <Reveal>
          <h1 className="text-brandPrimary text-headingMedium font-IBM text-center my-16">
            MY CONTRIBUTIONS
          </h1>
        </Reveal>
        <Reveal>
          <h1 className="text-subHeading text-textBlack font-IBM uppercase">
            My Role
          </h1>
        </Reveal>

        <Reveal>
          <p className="text-body3 text-textGrey mt-3">
            As a designer with multiple hats, I was working closely with
            developers, business analysts, testers, marketing team and also the
            business owners.
          </p>
        </Reveal>

        <Reveal>
          <p className="text-body3 text-textGrey mt-6">
            My work consisted of conducting research, taking feedback, document,
            design, prototype and test the requirements for the templates
            experience.
          </p>
        </Reveal>

        <Reveal>
          <div className="flex gap-6 mt-12">
            <div className="px-4 py-2 border border-brandSecondary2">
              <p className="text-body3 text-brandPrimary ">Product Design</p>
            </div>
            <div className="px-4 py-2 border border-brandSecondary2">
              <p className="text-body3 text-brandPrimary">UX </p>
            </div>
            <div className="px-4 py-2 border border-brandSecondary2">
              <p className="text-body3 text-brandPrimary">Research</p>
            </div>
            <div className="px-4 py-2 border border-brandSecondary2">
              <p className="text-body3 text-brandPrimary">IA</p>
            </div>
            <div className="px-4 py-2 border border-brandSecondary2">
              <p className="text-body3 text-brandPrimary">UX Writing</p>
            </div>
            <div className="px-4 py-2 border border-brandSecondary2">
              <p className="text-body3 text-brandPrimary">Prototyping</p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <h1 className="text-subHeading font-IBM mt-24 uppercase">
            Key Responsibilities
          </h1>
        </Reveal>

        <Reveal>
          <ol className="mt-3 list-disc ml-5 text-textGrey">
            <li className="text-body3">
              High and low level design requirements.
            </li>
            <li className="text-body3">
              Conducting market research and propose possible design solutions.
            </li>
            <li className="text-body3">
              Improving the existing IA for the product
            </li>
            <li className="text-body3">
              Improving the existing design system.
            </li>
            <li className="text-body3">
              Created lo-fi wireframes based on initial feedback from
              stakeholders.
            </li>
            <li className="text-body3">
              Designed mockups and created highly interactive prototypes for
              User testing.
            </li>
          </ol>
        </Reveal>

        <Reveal>
          <h1 className="text-subHeading font-IBM mt-24 uppercase">
            Time frame
          </h1>
        </Reveal>
        <Reveal>
          <p className="text-body3 mt-3 text-textGrey">
            Facilitated multiple design sprints in the span of 5 weeks and
            iterating on the flows to achieve the best scenarios.
          </p>
        </Reveal>

        <Reveal>
          <h1 className="text-subHeading font-IBM mt-24 uppercase">Tools</h1>
        </Reveal>

        <Reveal>
          <div className="flex gap-24 text-textGrey mt-6">
            <div className="flex flex-col justify-end items-center ">
              <Image src="/svgs/figma.svg" height={40} width={40} alt="figma" />
              <p className="text-caption pt-2">Figma</p>
            </div>
            <div className="flex flex-col justify-end items-center">
              <Image
                src="/svgs/whimsical.svg"
                height={40}
                width={53}
                alt="figma"
              />
              <p className="text-caption pt-2">Whimsical</p>
            </div>
            <div className="flex flex-col justify-end items-center ">
              <Image src="/svgs/miro.svg" height={40} width={40} alt="figma" />
              <p className="text-caption pt-2">Miro</p>
            </div>
            <div className="flex flex-col justify-end items-center">
              <Image src="/svgs/jira.svg" height={40} width={40} alt="figma" />
              <p className="text-caption pt-2">Jira</p>
            </div>
            <div className="flex flex-col justify-end items-center">
              <Image
                src="/svgs/google.svg"
                height={40}
                width={40}
                alt="figma"
              />
              <p className="text-caption pt-2">Workspace</p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-48 text-center text-supportRed text-body3">
            Note: Due to non-disclosure agreement, I am limited in the amount of
            work I can present.
          </p>
        </Reveal>
      </section>

      {/* Experience better */}
      <div className="bg-bgGrey1 py-32">
        <Reveal>
          <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
            The Challenge
          </h1>
        </Reveal>

        <Reveal>
          <section
            className={`${DEFAULT_MARGIN} mx-auto flex justify-between items-center gap-24 mt-12`}
          >
            <div className="w-4/12">
              <Reveal>
                <h1 className="font-IBM text-textBlack text-body2  uppercase">
                  How can we make advisors experience better?
                </h1>
              </Reveal>

              <Reveal>
                <p className="text-textGrey text-body3 mt-6">
                  Creating meetings, managing agendas, rewriting similar content
                  again and again can be a very frustrating practice for an
                  advisor on a daily basis.
                  <br />
                  <br /> Come up something that makes their lives easier.
                  <br /> (Stakeholder session summary)
                </p>
              </Reveal>
            </div>

            <div>
              <Image
                src="/svgs/illustration-mountain.svg"
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "auto" }}
                alt="merg1"
              />
            </div>
          </section>
        </Reveal>
      </div>

      {/* GOALS */}

      <section className={`${DEFAULT_MARGIN} mx-auto py-48`}>
        <Reveal>
          <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
            Goals
          </h1>
        </Reveal>
        <Reveal>
          <div>
            <p className="text-textBlack text-subHeading  mt-6 font-IBM text-center mx-auto w-10/12 uppercase">
              “Create an experience that reduces manual effort and saves advisor
              time.”
            </p>
          </div>
        </Reveal>
      </section>

      {/* RESEARCH */}
      <div className="bg-bgGrey1">
        <Reveal>
          <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center pt-24">
            Research
          </h1>
        </Reveal>
        <section className={`${DEFAULT_MARGIN} mx-auto py-24 `}>
          <Reveal>
            <h1 className="text-subHeading font-IBM uppercase">Discoveries</h1>
          </Reveal>

          <Reveal>
            <p className="text-body3 mt-3 text-textGrey">
              Based on multiple rounds of stakeholder interview sessions and
              competitor research, We discovered that we need to accommodate an
              experience which enables the advisors to save time in doing
              repetitive tasks such as scheduling weekly meetings and agendas
              and managing content in a more efficient way.
            </p>
          </Reveal>

          <Reveal>
            <h1 className="text-subHeading font-IBM mt-48 uppercase">
              Key Findings
            </h1>
          </Reveal>

          <Reveal>
            <div className=" border-2 border-dashed  border-textGrey flex justify-between items-center p-12 mt-3 gap-12">
              <div className="h-[220px] w-[220px] bg-bgGrey2 flex justify-center text-center items-center text-brandPrimary">
                Inefficient use of advisor’s time.
              </div>
              <div className="h-[220px] w-[220px] bg-bgGrey2 flex justify-center text-center items-center text-brandPrimary">
                Repetitive unnecessary actions leading to frustrations.
              </div>
              <div className="h-[220px] w-[220px] bg-bgGrey2 flex justify-center text-center items-center text-brandPrimary">
                Difficulty in managing multiple meetings, agendas and content.
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      {/* USER TESTING */}
      <div className="bg-bgLight">
        <Reveal>
          <section className={`${DEFAULT_MARGIN} mx-auto`}>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center pt-24">
              User Testing
            </h1>

            <p className="text-body3 text-textGrey mt-12">
              We tested the above flows with our initial test users via
              prototype and later on in the UAT environment and learned that
              most of them were able to easily use flow 1 and 2.
            </p>

            <p className="text-body3 text-textGrey mt-12">
              To simplify things even further, We combined flow 1 and 2 and
              created an intermediate flow which we called it as “flow 1.5” and
              tested it again with the users.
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
          </section>
        </Reveal>
      </div>

      {/* FIGURING OUT */}
      <div className="bg-bgLight">
        <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center pt-24">
              Figuring out
            </h1>
          </Reveal>

          <Reveal>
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
                <h2 className="text-subHeading font-IBM uppercase">
                  Initial Concept
                </h2>
                <p className="text-body3 text-textGrey mt-6 ">
                  We started with creating a foundation to start with.
                </p>
                <p className="text-body3 text-textGrey mt-6">
                  Based on the foundation, We began to iterate the initial
                  concept to figure out the possibilities.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex gap-12 justify-between mt-24">
              <div className="w-5/12">
                <h2 className="text-subHeading font-IBM uppercase">Flow-1</h2>
                <p className="text-body3 text-textGrey mt-6 ">
                  Steps included in flow 1: <br />
                  <br />
                  1. User click “Schedule Meeting” button.
                  <br />
                  2. User selects a template.
                  <br />
                  3. User Clicks “Create Meeting” and schedule a meeting.
                  <br />
                  4. User clicks “View Agenda” to design his/her meeting.
                </p>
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
          </Reveal>

          <Reveal>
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
                <h2 className="text-subHeading font-IBM uppercase">Flow-2</h2>
                <p className="text-body3 mt-6 text-textGrey">
                  Steps included in flow 2:
                  <br />
                  <br />
                  1. User click “Schedule Meeting” button.
                  <br />
                  2. User selects a template.
                  <br />
                  3. User Clicks “Preview Meeting” and make any final changes.
                  <br />
                  4. User clicks “Create Meeting” to Schedule.
                  <br />
                  5. User Clicks “View Agenda” to design his/her meeting.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex gap-12 justify-between mt-24">
              <div className="w-5/12">
                <h2 className="text-subHeading font-IBM uppercase">Flow-3</h2>
                <p className="text-body3 mt-6 text-textGrey">
                  Steps included in flow 2:
                  <br />
                  <br />
                  1. User click “Schedule Meeting” button. <br />
                  2. User selects a template.
                  <br />
                  3. User clicks “Create Meeting” and schedule a meeting.
                  <br />
                  4. User can click “Preview Meeting” or “Create Meeting”
                  directly make any final changes.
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
          </Reveal>
        </section>
      </div>

      {/* TEMPLATES FLOW */}
      <div className="bg-bgGrey1">
        <Reveal>
          <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
              Templates Flow
            </h1>

            <p className="text-body3 text-textGrey mt-6 text-center">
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
          </section>
        </Reveal>
      </div>

      {/* THE SOLUTION */}
      <div className="bg-bgLight">
        <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
              The Solution
            </h1>
          </Reveal>

          <Reveal>
            <p className="text-body3 text-textGrey text-center mt-6">
              Templates allows the advisors to save huge amount of time in doing
              repetitive tasks such as scheduling weekly meetings and agendas
              and also managing the content.
            </p>
          </Reveal>

          <Reveal>
            <div className="flex justify-between items-center gap-6 mt-6">
              <div>
                <h1 className="text-subHeading font-IBM  uppercase">
                  Achievements
                </h1>

                <ol className="mt-3 list-decimal ml-8 text-textGrey">
                  <li className="text-body3">
                    Achieved a time efficient experience.
                  </li>
                  <li className="text-body3">
                    Vastly reduced the amount of Repetitive actions.
                  </li>
                  <li className="text-body3">
                    Simplified the management of meetings and agenda items.
                  </li>
                </ol>
              </div>
              <div className="w-7/12 ">
                <div
                  style={{
                    background:
                      "lightgray 0px -0.946px / 100% 100.332% no-repeat",
                  }}
                  className=" border-[16px] border-collapse rounded-[16px] border-['black']"
                >
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/mergDashboard2.png"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      {/* DESGIN HANDOFF */}
      <div className="bg-bgGrey1">
        <section className={`${DEFAULT_MARGIN} mx-auto py-48`}>
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
              Design handoff
            </h1>
          </Reveal>

          <Reveal>
            <p className="text-body3 text-textGrey mt-6 text-center">
              To keep design and development aligned, I worked closely with
              testing team to validate the design quality and we keep weekly
              demo meetings with product team for feedback.
            </p>
          </Reveal>
          <Reveal>
            <p className="text-body3  text-textGrey  mt-6 text-center">
              In order to maintain consistency, We maintained a design system
              for the product which we update regularly whenever there was any
              feedback or any new requirement was proposed.
            </p>
          </Reveal>

          <Reveal>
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
          </Reveal>

          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center mt-24">
              Thank you! Any questions?
            </h1>
          </Reveal>
        </section>
      </div>
    </>
  );
};

export default Merg;
