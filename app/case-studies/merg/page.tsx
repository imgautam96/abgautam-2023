import { DEFAULT_MARGIN } from "@/app/styles/constants";
import { Reveal } from "@/components/Animations";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
import React from "react";

const Merg = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="pt-16"></div>
      <div
        style={{
          backgroundImage: 'url("/images/mergBG.png")',
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "left",
          backgroundColor: "",
        }}
        className="bg-caseStudiesMergDefault md:block xs:hidden"
      >
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex md:h-[60rem] xs:h-full justify-between items-center text-textWhite `}
        >
          <div className="md:w-5/12  relative md:left-[36rem] xs:w-full xs:left-0">
            <Reveal>
              <SectionHeading
                title="Merg"
                titleColor="text-textGrey"
                titleProps={{
                  lineHeight: "2.25rem",
                  fontSize: "1.5rem",
                  fontWeight: "500",
                  textTransform: "capitalize",
                }}
                headingProps={{ lineHeight: "3rem" }}
                description="Simplified advisor virtual collaboration "
              />
            </Reveal>
          </div>
        </section>
      </div>

      {/* HIDDEN AT MD AND VISIBLE AT XS */}
      <div className="bg-caseStudiesMergDefault md:hidden xs:block">
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex h-[30rem]  justify-between items-center text-textWhite `}
        >
          <div className="md:w-5/12  relative md:left-[36rem] xs:w-full xs:left-0">
            <Reveal>
              <SectionHeading
                title="Merg"
                titleColor="text-textGrey"
                description="Simplified advisor virtual collaboration "
              />
            </Reveal>
          </div>
        </section>
      </div>

      {/* SUMMARY */}
      <section className={`${DEFAULT_MARGIN} mx-auto pt-32 pb-36  `}>
        <Reveal>
          <SectionHeading title="Summary" description="What is Merg?" />
        </Reveal>

        <div className="md:flex md:flex-row justify-between xs:flex-col">
          <div className="md:w-[60%] flex flex-col justify-between">
            <div>
              <Reveal>
                <h1 className="text-subHeading font-primary  uppercase">
                  Intro
                </h1>
              </Reveal>
              <Reveal>
                <p className="text-body3 mt-3 text-textGrey">
                  Merg is an all-encompassing solution meticulously crafted to
                  streamline tasks, reclaim valuable time, and, most
                  importantly, elevate the client-advisor relationship to its
                  fullest potential.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <div style={{ overflow: "hidden" }}>
                <Image
                  width={0}
                  height={0}
                  className="md:py-0 xs:py-6 rounded-[8px] shadow-defaultBoxShadow"
                  sizes="100"
                  style={{
                    width: "100%",
                    height: "auto",
                    transform: "scale(1.003)",
                  }}
                  alt="mergTemplateFlow"
                  src="/gifs/mergPreview.gif"
                />
              </div>
            </Reveal>
          </div>
          <div className="md:w-[36%]">
            <Reveal>
              <h1 className="text-subHeading font-primary uppercase">
                My Role
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-captionSmall text-brandPrimary mt-4">
                Product Design | IA | UX Copy | Prototyping
              </p>
            </Reveal>
            <Reveal>
              <p className="text-body3 mt-2 text-textGrey">
                My work consisted of conducting research, taking feedback,
                document, design, prototype and test the requirements for the
                templates experience. Designed an end-to -end product experience
                while wearing multiple hats, closely worked with devs,
                designers, marketing and external teams.
              </p>
            </Reveal>

            <Reveal>
              <h1 className="text-subHeading font-primary mt-12 uppercase">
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
              <h1 className="text-subHeading font-primary mt-12 uppercase">
                Tools
              </h1>
            </Reveal>

            <Reveal>
              <div className="flex gap-7 text-textGrey mt-6 justify-start">
                <div className="flex flex-col justify-end items-center ">
                  <Image
                    src="/svgs/figma.svg"
                    height={24}
                    width={24}
                    alt="figma"
                  />
                  <p className="text-caption pt-2">Figma</p>
                </div>
                <div className="flex flex-col justify-end items-center">
                  <Image
                    src="/svgs/whimsical.svg"
                    height={32}
                    width={32}
                    alt="figma"
                  />
                  <p className="text-caption pt-2">Whimsical</p>
                </div>
                <div className="flex flex-col justify-end items-center ">
                  <Image
                    src="/svgs/miro.svg"
                    height={24}
                    width={24}
                    alt="figma"
                  />
                  <p className="text-caption pt-2">Miro</p>
                </div>
                <div className="flex flex-col justify-end items-center">
                  <Image
                    src="/svgs/jira.svg"
                    height={24}
                    width={24}
                    alt="figma"
                  />
                  <p className="text-caption pt-2">Jira</p>
                </div>
                <div className="flex flex-col justify-end items-center">
                  <Image
                    src="/svgs/google.svg"
                    height={24}
                    width={24}
                    alt="figma"
                  />
                  <p className="text-caption pt-2">Workspace</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <p className="mt-48  text-brandPrimary text-body3 text-center">
            Note: Due to non-disclosure agreement, I am limited in the amount of
            work I can present.
          </p>
        </Reveal>
      </section>

      {/* Experience better */}
      <div className="bg-bgLight py-44">
        <div>
          <section
            className={`max-w-5xl lg:px-8 sm:px-16 xs:w-full mx-auto xs:p-6 md:p-0`}
          >
            <Reveal>
              <SectionHeading title="Diving in" description="The Challenge" />
            </Reveal>
          </section>
          <section
            className={`${DEFAULT_MARGIN} mx-auto flex md:flex-row xs:flex-col justify-between items-center gap-24 mt-3`}
          >
            <div className="md:w-[28%]">
              <Reveal>
                <h1 className="font-primary text-textBlack text-body2  uppercase">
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
                  (Stakeholder session summary)
                </p>
              </Reveal>
            </div>

            <Reveal>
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
            </Reveal>
          </section>
        </div>
      </div>

      {/* GOALS */}

      <div className="bg-bgDark text-textWhite">
        <section className={`${DEFAULT_MARGIN} mx-auto py-72 `}>
          <Reveal>
            <SectionHeading title="Diving in" description="Goals" />
          </Reveal>
          <Reveal>
            <div className="shadow-defaultBoxShadow rounded-defaultBorderRadius w-full p-12 bg-UIBlack flex justify-center items-center">
              <p className=" text-headingMedium text-center  mt-6 font-primary italic leading-[48px] w-10/12">
                “Create an experience that reduces manual effort and saves
                advisor time.”
              </p>
            </div>
          </Reveal>
        </section>
      </div>

      {/* RESEARCH */}
      <div className="">
        <section className={`${DEFAULT_MARGIN} mx-auto py-24 `}>
          <Reveal>
            <SectionHeading title="Figuring out" description="Research" />
          </Reveal>
          <Reveal>
            <h1 className="text-subHeading font-primary uppercase mt-4">
              Initial Discoveries
            </h1>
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
            <h1 className="text-subHeading font-primary mt-12 uppercase">
              Key Findings
            </h1>
          </Reveal>

          <Reveal>
            <div
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='%23A6A6A6FF' stroke-width='2' stroke-dasharray='6%2c 14' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
              }}
              className=" flex md:flex-row justify-between items-center p-12 mt-3 gap-12 xs:flex-col xs:gap-y-6 "
            >
              <div className="h-[220px] shadow-defaultBoxShadow rounded-defaultBorderRadius md:w-[210px] xs:w-full px-4 bg- flex justify-center  items-center text-body3 text-textBlack text-center">
                Inefficient use of advisor’s time.
              </div>
              <div className="h-[220px] shadow-defaultBoxShadow rounded-defaultBorderRadius md:w-[210px] xs:w-full px-4 bg-bgLight flex justify-center  items-center text-body3 text-textBlack text-center">
                Repetitive unnecessary actions leading to frustrations.
              </div>
              <div className="h-[220px] shadow-defaultBoxShadow rounded-defaultBorderRadius md:w-[210px] xs:w-full px-4 bg-bgLight flex justify-center  items-center text-body3 text-textBlack text-center">
                Difficulty in managing multiple meetings, agendas and content.
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      {/* FIGURING OUT */}
      <div className="bg-bgLight">
        <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
          <Reveal>
            <SectionHeading title="Figuring out" description="Brainstorming" />
          </Reveal>

          <Reveal>
            <div className="flex md:flex-row xs:flex-col-reverse gap-12 justify-between mt-12">
              <div className="md:w-7/12">
                <Image
                  src="/images/mergInitial.png"
                  width={0}
                  height={0}
                  sizes="100"
                  style={{ width: "100%", height: "auto" }}
                  alt="merg1"
                />
              </div>
              <div className="md:w-5/12">
                <h2 className="text-subHeading font-primary uppercase">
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
            <div className="flex md:flex-row xs:flex-col gap-12 justify-between mt-24">
              <div className="md:w-5/12">
                <h2 className="text-subHeading font-primary uppercase">
                  Flow-1
                </h2>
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
              <div className="md:w-7/12">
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
            <div className="flex md:flex-row xs:flex-col-reverse gap-12 justify-between mt-24">
              <div className="md:w-7/12">
                <Image
                  src="/images/merg2.png"
                  width={0}
                  height={0}
                  sizes="100"
           
                  style={{ width: "100%", height: "auto" }}
                  alt="merg1"
                />
              </div>
              <div className="md:w-5/12">
                <h2 className="text-subHeading font-primary uppercase">
                  Flow-2
                </h2>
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
            <div className="flex md:flex-row xs:flex-col gap-12 justify-between mt-24">
              <div className="md:w-5/12">
                <h2 className="text-subHeading font-primary uppercase">
                  Flow-3
                </h2>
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
              <div className="md:w-7/12">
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

      {/* USER TESTING */}
      <div className="bg-bgLight">
        <Reveal>
          <section className={`${DEFAULT_MARGIN} mx-auto mb-24`}>
            <Reveal>
              <SectionHeading title="Figuring out" description="User Testing" />
            </Reveal>

            <p className="text-body3 text-textGrey mt-12">
              We tested the above flows with our initial test users via
              prototype and later on in the UAT environment and learned that
              most of them were able to easily use flow 1 and 2. To simplify
              things even further, We combined flow 1 and 2 and created an
              intermediate flow which we called it as “flow 1.5” and tested it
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
          </section>
        </Reveal>
      </div>

      {/* TEMPLATES FLOW */}
      <div className="bg-bgDark text-textWhite">
        <Reveal>
          <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
            <Reveal>
              <SectionHeading title="Figuring out" description="IA" />
            </Reveal>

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
            <SectionHeading
              title="Solution"
              description="Templates Experience"
            />
          </Reveal>

          <Reveal>
            <div>
              <Image
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "auto" }}
                alt="mergTemplateFlow"
                src="/images/templateExperience.png"
              />
            </div>
          </Reveal>
        </section>
      </div>

      {/* DESGIN HANDOFF */}
      <div className="">
        <section className={`${DEFAULT_MARGIN} mx-auto py-56`}>
          <Reveal>
            <SectionHeading title="Handoff" description="Working with Devs" />
          </Reveal>
          <Reveal>
            <p className="text-body3 text-textGrey mt-6 ">
              To keep design and development aligned, I worked closely with
              testing team to validate the design quality and we keep weekly
              demo meetings with product team for feedback. In order to maintain
              consistency, We maintained a design system for the product which
              we update regularly whenever there was any feedback or any new
              requirement was proposed.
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
        </section>
      </div>
    </>
  );
};

export default Merg;
