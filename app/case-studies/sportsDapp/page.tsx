import { DEFAULT_MARGIN } from "@/app/styles/constants";
import { Reveal } from "@/components/Animations";
import Image from "next/image";
import React from "react";

const SportsDapp = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="pt-20"></div>
      <div
        style={{
          backgroundImage: 'url("/images/sportsBG.png")',
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          // backgroundPosition: "left",
          backgroundColor: "",
        }}
        className="bg-caseStudiesSportsDapp"
      >
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex py-96 justify-between items-center text-textWhite `}
        >
          <div className="w-4/12 ">
            <Reveal>
              <h1 className="text-headingLarge font-extralight font-IBM uppercase">
                Sports d app
              </h1>
            </Reveal>

            <div className="border border-1 mt-6 "></div>
            <Reveal>
              <p
                style={{ opacity: 0.4 }}
                className="text-subHeading uppercase font-IBM mt-6 text-textWhite"
              >
                UI/UX Refactoring (2021)
              </p>
            </Reveal>
          </div>
        </section>
      </div>

      {/* BRIEF */}
      <div className="bg-bgGrey1 py-40">
        <section className={`${DEFAULT_MARGIN} mx-auto `}>
          <Reveal>
            <h1 className="text-brandPrimary text-headingMedium font-IBM text-center">
              PROJECT BRIEF
            </h1>
          </Reveal>
          <Reveal>
            <p className="text-body3 text-textGrey text-center  mx-auto mt-6">
              Sports dApp is a decentralized betting, ticketing, and rewards
              platform that aims to revolutionize the way fans can attend and
              bet on their favorite professional sporting events.
            </p>
          </Reveal>
        </section>
      </div>

      {/* MY ROLE */}
      <section className={`${DEFAULT_MARGIN} mx-auto pt-16 pb-56  `}>
        <Reveal>
          <h1 className="text-brandPrimary text-headingMedium font-IBM text-center mt-16 mb-24">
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
            In this project i was collaborating with another designer and later
            on became the lead. My work consisted of conducting stakeholder
            interviews, taking feedback, design & prototype
          </p>
        </Reveal>

        <div className="flex gap-6 mt-6">
          <div className="px-4 py-2 border border-brandSecondary2">
            <Reveal>
              <p className="text-body3 text-brandPrimary">UX </p>
            </Reveal>
          </div>
          <div className="px-4 py-2 border border-brandSecondary2">
            <Reveal>
              <p className="text-body3 text-brandPrimary">IA</p>
            </Reveal>
          </div>

          <div className="px-4 py-2 border border-brandSecondary2">
            <Reveal>
              <p className="text-body3 text-brandPrimary">Mobile Design</p>
            </Reveal>
          </div>
          <div className="px-4 py-2 border border-brandSecondary2">
            <Reveal>
              <p className="text-body3 text-brandPrimary">Illustrations</p>
            </Reveal>
          </div>
        </div>
        <Reveal>
          <h1 className="text-subHeading font-IBM mt-24 uppercase">
            Responsibilities & Duration
          </h1>
        </Reveal>
        <Reveal>
          <p className="text-body3 text-textGrey mt-3">
            Within a span of 2-3 Weeks, We conducted market analysis, reworked
            on the architechure, enhanced the UI, prototyped the final designs
            and added dark mode.
          </p>
        </Reveal>

        <Reveal>
          <h1 className="text-subHeading font-IBM mt-24 uppercase">Tools</h1>
        </Reveal>

        <div className="flex gap-24 text-textGrey relative top-[-1rem]">
          <div className="h-[100px] flex flex-col justify-end items-center ">
            <Image src="/svgs/figma.svg" height={40} width={40} alt="figma" />
            <Reveal>
              <p className="text-caption pt-2">Figma</p>
            </Reveal>
          </div>

          <div className="h-[100px] flex flex-col justify-end items-center ">
            <Image
              src="/svgs/whimsical.svg"
              height={40}
              width={40}
              alt="figma"
            />
            <Reveal>
              <p className="text-caption pt-2">Whimsical</p>
            </Reveal>
          </div>

          <div className="h-[100px]  flex flex-col justify-end items-center">
            <Image src="/svgs/google.svg" height={40} width={40} alt="figma" />
            <Reveal>
              <p className="text-caption pt-2">Workspace</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <Reveal>
        <div className="bg-bgGrey1 py-32">
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
              The Problem
            </h1>
          </Reveal>
          <section
            className={`${DEFAULT_MARGIN} mx-auto flex justify-center gap-48 items-center  mt-12`}
          >
            <div className="w-[28%]">
              <Reveal>
                <h1 className="text-subHeading font-IBM mt-3 uppercase">
                  Dated Interface with Navigation issues
                </h1>
              </Reveal>
              <Reveal>
                <p className="text-body3 text-textGrey mt-3">
                  Based on our client’s response, We learned that the older
                  application have navigation issues, Lack of organization of
                  the content, and dated visuals.
                </p>
              </Reveal>
            </div>

            <div className="w-2/12">
              <Image
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "auto", borderRadius: "20px" }}
                alt="sportsProblem"
                src="/images/sportsProblem.jpg"
              />
            </div>
          </section>
        </div>
      </Reveal>

      {/* FINDINGS */}

      <Reveal>
        <section className={`${DEFAULT_MARGIN} mx-auto py-48`}>
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
              Findings
            </h1>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-body3 text-textGrey mt-6 ">
                We did a thorough testing of the old application on our side and
                found following key problem areas:
              </p>
            </Reveal>

            <Reveal>
              <p className="text-body3 mt-6 text-textGrey  ">
                &#x2022; <span className="text-brandPrimary">Outdated UI</span>:
                The app's design was reminiscent of a bygone era, making it
                frustrating and difficult to use.
              </p>
            </Reveal>
            <Reveal>
              <p className="text-body3  text-textGrey  ">
                &#x2022;{" "}
                <span className="text-brandPrimary">Navigation Nightmares</span>
                : Navigating through the app was overwhelming and confusing
                leading to wrong actions.
              </p>
            </Reveal>
            <Reveal>
              <p className="text-body3  text-textGrey  ">
                &#x2022;{" "}
                <span className="text-brandPrimary">Frustrating UX</span>: Bad
                UX leading to increase in the number of taps to complete an
                action.
              </p>
            </Reveal>
          </div>

          <div className="mt-16">
            <Image
              src="/images/sportsFindings.png"
              width={0}
              height={0}
              sizes="100"
              style={{ width: "100%", height: "auto" }}
              alt="sportsFindings"
            />
          </div>
        </section>
      </Reveal>

      {/* FIGURING OUT */}
      <Reveal>
        <section className={`${DEFAULT_MARGIN} mx-auto py-48`}>
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
              Figuring out
            </h1>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-body3 text-textGrey mt-6 text-center ">
                After conducting market research, Without wasting any more time
                on wireframing, We started out early on visual mockups since we
                had very limited time constraints for the project.
                <br />
                <br /> Below are the progression of design iterations for new
                visual style.
              </p>
            </Reveal>
          </div>

          <div className="mt-16">
            <Image
              src="/images/sportsFiguring.png"
              width={0}
              height={0}
              sizes="100"
              style={{ width: "100%", height: "auto" }}
              alt="sportsFindings"
            />
          </div>
        </section>
      </Reveal>

      {/* OLD/NEW UI */}

      <Reveal>
        <div className="flex ">
          <div className="flex flex-col bg-bgGrey1 w-6/12 py-32 justify-center items-end pr-36">
            <div className="w-72">
              <Image
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "auto" }}
                alt="mergTemplateFlow"
                src="/images/sportsOLD.png"
              />
              <Reveal>
                <h1 className="text-headingMedium text-textBlack text-center mt-6">
                  Old UI
                </h1>
              </Reveal>
              <Reveal>
                <p className="text-textGrey text-body3 mt-3 text-center">
                  Lack of information management leading to confusion and bad
                  UX.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="flex flex-col bg-bgLight w-6/12 py-32 justify-center items-start pl-36">
            <div className="w-72">
              <Image
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100rem", height: "auto" }}
                alt="mergTemplateFlow"
                src="/images/sportsNEW.png"
              />
              <Reveal>
                <h1 className="text-headingMedium text-textBlack text-center mt-6">
                  New UI
                </h1>
              </Reveal>
              <Reveal>
                <p className="text-textGrey text-body3 mt-3 text-center">
                  Simplified experience with reduces number of taps .
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </Reveal>

      {/* DARK MODE */}

      <Reveal>
        <div
          className="bg-bgLight pt-24 py-[30rem]"
          style={{
            backgroundImage: 'url("/images/sportsdarkmode.png")',
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom",
          }}
        >
          <section className={`${DEFAULT_MARGIN} mx-auto `}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
                Introduced Dark Mode
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey text-center mt-6 w-10/12 mx-auto">
                Initially, Dark Mode wasn't within the original project scope.
                However, at the client's insistence and after sharing the
                numerous benefits, we decided to include it.
              </p>
            </Reveal>
          </section>
        </div>
      </Reveal>

      {/* THE SOLUTION */}
      <Reveal>
        <div
          className="bg-bgGrey1 pt-24 py-[30rem]"
          style={{
            backgroundImage: 'url("/images/sportsSolution.png")',
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom",
          }}
        >
          <section className={`${DEFAULT_MARGIN} mx-auto `}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
                The Solution
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey text-center mt-6">
                The new experience of the app was very welcoming and easy to use
                and following key achievements were made:
              </p>
            </Reveal>

            <div className="ml-9">
              <Reveal>
                <p className="text-body3 mt-6 text-textGrey  ">
                  1. Refined the navigation system.
                </p>
              </Reveal>
              <Reveal>
                <p className="text-body3  text-textGrey  ">
                  2. Simplified content & information management.
                </p>
              </Reveal>
              <Reveal>
                <p className="text-body3  text-textGrey  ">
                  3. Reduced the number of taps needed to complete a task.
                </p>
              </Reveal>
              <Reveal>
                <p className="text-body3  text-textGrey  ">
                  4. Improved the overall visual feel as per modern standards.
                </p>
              </Reveal>
            </div>
          </section>
        </div>
      </Reveal>

      {/* THANK YOU */}
      <div className="bg-bgGrey1 py-32">
        <Reveal>
          <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center ">
            Thank you! Any questions?
          </h1>
        </Reveal>
      </div>
    </>
  );
};

export default SportsDapp;
