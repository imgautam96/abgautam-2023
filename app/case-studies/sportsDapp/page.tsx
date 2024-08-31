import { DEFAULT_MARGIN } from "@/app/styles/constants";
import { Reveal } from "@/components/Animations";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
import React from "react";

const SportsDapp = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="pt-16"></div>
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
          className={`${DEFAULT_MARGIN} mx-auto flex md:py-96 xs:py-40 justify-between items-center text-textWhite `}
        >
          <div className="md:w-5/12 relative">
            <Reveal>
              <SectionHeading
                title="Sports d app"
                titleColor="text-textGrey"
                titleProps={{
                  lineHeight: "2.25rem",
                  fontSize: "1.5rem",
                  fontWeight: "500",
                  textTransform: "capitalize",
                }}
                headingProps={{ lineHeight: "3rem" }}
                description="Refactoring the experience for dApp"
              />
            </Reveal>
          </div>
        </section>
      </div>

      {/* SUMMARY */}
      <section className={`${DEFAULT_MARGIN} mx-auto pt-32 pb-36  `}>
        <Reveal>
          <SectionHeading title="Summary" description="What is Sports dApp?" />
        </Reveal>

        <div className="md:flex md:flex-row justify-between xs:flex-col">
          <div className="md:w-[60%] flex flex-col justify-between">
            <div>
              <Reveal>
                <h1 className="text-subHeading font-primary  uppercase">Intro</h1>
              </Reveal>
              <Reveal>
                <p className="text-body3 mt-3 text-textGrey">
                  Sports dApp is a decentralized betting, ticketing, and rewards
                  platform that aims to revolutionize the way fans can attend
                  and bet on their favorite professional sporting events.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <div className="w-full bg-[#000]">
                <div className="w-[27%] mx-auto ">
                  <video autoPlay loop>
                    <source src="/videos/sportsdapp.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="md:w-[36%]">
            <Reveal>
              <h1 className="text-subHeading font-primary uppercase">My Role</h1>
            </Reveal>

            <Reveal>
              <p className="text-captionSmall text-brandPrimary mt-4">
                UI/UX | Mobile design | IA | Illustrations | Prototyping
              </p>
            </Reveal>
            <Reveal>
              <p className="text-body3 mt-2 text-textGrey">
                In this project i was collaborating with another designer and
                later on became the lead. My work consisted of conducting
                stakeholder interviews, taking feedback, design & prototype
              </p>
            </Reveal>

            <Reveal>
              <h1 className="text-subHeading font-primary mt-12 uppercase">
                Time frame
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 mt-3 text-textGrey">
                Within a span of 2-3 Weeks, We conducted market analysis,
                reworked on the architechure, enhanced the UI, prototyped the
                final designs and added dark mode.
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
      </section>

      {/* THE PROBLEM */}
      <Reveal>
        <div className="bg-bgLight py-56">
          <section
            className={`${DEFAULT_MARGIN} mx-auto flex md:flex-row xs:flex-col justify-between gap-48 items-center  mt-12`}
          >
            <div className="md:w-6/12">
              <Reveal>
                <SectionHeading title="Diving in" description="The Problem" />
              </Reveal>
              <Reveal>
                <h1 className="text-subHeading font-primary mt-3 uppercase">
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

            <div className="md:w-2/12">
              <Reveal>
                <Image
                  width={0}
                  height={0}
                  sizes="100"
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "20px",
                  }}
                  alt="sportsProblem"
                  src="/images/sportsProblem.jpg"
                />
              </Reveal>
            </div>
          </section>
        </div>
      </Reveal>

      {/* FINDINGS */}

      <div className="bg-bgDark text-textWhite">
        <Reveal>
          <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
            <SectionHeading
              title="Discoveries"
              description="Initial Findings"
            />
            <div>
              <Reveal>
                <p className="text-body3 text-textGrey mt-6 ">
                  We did a thorough testing of the old application on our side
                  and found following key problem areas:
                </p>
              </Reveal>

              <Reveal>
                <p className="text-body3 mt-6 text-textGrey  ">
                  &#x2022; <span className="text-textWhite">Outdated UI</span>:
                  The app's design was reminiscent of a bygone era, making it
                  frustrating and difficult to use.
                </p>
              </Reveal>
              <Reveal>
                <p className="text-body3  text-textGrey  ">
                  &#x2022;{" "}
                  <span className="text-textWhite">Navigation Nightmares</span>:
                  Navigating through the app was overwhelming and confusing
                  leading to wrong actions.
                </p>
              </Reveal>
              <Reveal>
                <p className="text-body3  text-textGrey  ">
                  &#x2022;{" "}
                  <span className="text-textWhite">Frustrating UX</span>: Bad UX
                  leading to increase in the number of taps to complete an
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
      </div>

      {/* FIGURING OUT */}
      <section className={`${DEFAULT_MARGIN} mx-auto py-48`}>
        <Reveal>
          <SectionHeading title="Figuring out" description="Exploring the UI" />
        </Reveal>
        <div>
          <Reveal>
            <p className="text-body3 text-textGrey mt-6 ">
              After conducting market research, Without wasting any more time on
              wireframing, We started out early on visual mockups since we had
              very limited time constraints for the project.
              <br />
              <br /> Below are the progression of design iterations for new
              visual style.
            </p>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal>
            <Image
              src="/images/sportsFiguring.png"
              width={0}
              height={0}
              sizes="100"
              style={{ width: "100%", height: "auto" }}
              alt="sportsFindings"
            />
          </Reveal>
        </div>
      </section>

      {/* OLD/NEW UI */}

      <Reveal>
        <div className="flex md:flex-row xs:flex-col ">
          <div className="flex flex-col  md:w-6/12 py-32 justify-center md:items-end xs:items-center md:pr-36">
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
                <h1 className="text-headingMedium font-primary text-textBlack text-center mt-6">
                  Old UI
                </h1>
              </Reveal>
              <Reveal>
                <p className="text-textGrey text-body3 mt-2 text-center">
                  Lack of information management leading to confusion and bad
                  UX.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="flex flex-col bg-bgDark   md:w-6/12 py-32 justify-center md:items-start xs:items-center md:pl-36">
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
                <h1 className="text-headingMedium font-primary text-textWhite text-center mt-6">
                  New UI
                </h1>
              </Reveal>
              <Reveal>
                <p className="text-textGrey text-body3 mt-2 text-center">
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
          className="bg-bgLight pt-24 md:py-[30rem] xs:py-[12rem] md:bg-contain md:h-auto xs:h-[60rem] xs:bg-cover"
          style={{
            backgroundImage: 'url("/images/sportsdarkmode.png")',

            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom",
          }}
        >
          <section className={`${DEFAULT_MARGIN} mx-auto `}>
            <Reveal>
              <SectionHeading
                title="Add-ons"
                description="Introduced dark mode"
              />
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey mt-6 ">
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
          className="bg-bgLight pt-24 md:py-[30rem] xs:py-[12rem] md:bg-contain md:h-auto xs:h-[70rem] xs:bg-cover"
          style={{
            backgroundImage: 'url("/images/sportsSolution.png")',
            // backgroundPositionY: "0",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom",
          }}
        >
          <section className={`${DEFAULT_MARGIN} mx-auto `}>
            <Reveal>
              <SectionHeading title="Solution" description="The Reborn" />
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey  mt-6">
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
    </>
  );
};

export default SportsDapp;
