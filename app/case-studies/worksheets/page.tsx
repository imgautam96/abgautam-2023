import { DEFAULT_MARGIN } from "@/app/styles/constants";
import { Reveal } from "@/components/Animations";
import Image from "next/image";
import React from "react";

const Worksheets = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="pt-20"></div>
      <div
        // style={{
        //   backgroundImage: 'url("/images/mergBG.png")',
        //   backgroundSize: "contain",
        //   backgroundRepeat: "no-repeat",
        //   backgroundPosition: "left",
        //   backgroundColor: "",
        // }}
        className="bg-caseStudiesWorsksheetsDefault"
      >
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex py-64 justify-between items-center text-textWhite `}
        >
          <div className="w-[24%] ">
            <Reveal>
              <h1 className="text-headingLarge font-extralight font-IBM uppercase">
                Worksheets
              </h1>
            </Reveal>
            <div className="border border-1 mt-6 "></div>
            <Reveal>
              <p
                style={{ opacity: 0.4 }}
                className="text-subHeading uppercase font-IBM mt-6 text-textWhite"
              >
                UI/UX (2020)
              </p>
            </Reveal>
          </div>
          <div className="w-6/12 relative left-12">
            <Image
              src="/images/featured2.png"
              width={0}
              height={0}
              sizes="100"
              style={{ width: "100%", height: "auto" }}
              alt="merg1"
            />
          </div>
        </section>
      </div>

      {/* BRIEF */}
      <Reveal>
        <div className="bg-bgGrey1 py-40">
          <section className={`${DEFAULT_MARGIN} mx-auto `}>
            <Reveal>
              <h1 className="text-brandPrimary text-headingMedium font-IBM text-center">
                PROJECT BRIEF
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 text-textGrey text-center  mx-auto mt-6">
                Worksheets is an Edutech based startup project by one of the
                largest book publishers of India, S.Chand Group of Publications.
                This will be the first of its kind platform which will give
                students access to the school syllabus in form of worksheets to
                give an E-learning experience.
              </p>
            </Reveal>
          </section>
        </div>
      </Reveal>

      {/* MY ROLE */}
      <Reveal>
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
              As a UI/UX Designer, I designed and managed the UX of worksheets
              and performed ideations, discoveries and interaction design
              through my journey.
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
                <p className="text-body3 text-brandPrimary">Prototyping</p>
              </Reveal>
            </div>
            <div className="px-4 py-2 border border-brandSecondary2">
              <Reveal>
                <p className="text-body3 text-brandPrimary">Illustrations</p>
              </Reveal>
            </div>
            <div className="px-4 py-2 border border-brandSecondary2">
              <Reveal>
                <p className="text-body3 text-brandPrimary">
                  Responsive Design
                </p>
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
              Conduct Research, competitive analysis, deliver user flows,
              wireframes and final designs.
            </p>
          </Reveal>

          <Reveal>
            <h1 className="text-subHeading font-IBM mt-24 uppercase">Tools</h1>
          </Reveal>

          <div className="flex gap-24 text-textGrey relative top-[-1rem]">
            <div className="h-[100px] flex flex-col justify-end items-center ">
              <Image
                src="/svgs/adobexd.svg"
                height={40}
                width={40}
                alt="figma"
              />
              <Reveal>
                <p className="text-caption pt-2">XD</p>
              </Reveal>
            </div>

            <div className="h-[100px] flex flex-col justify-end items-center ">
              <Image
                src="/svgs/illustrator.svg"
                height={40}
                width={40}
                alt="figma"
              />
              <Reveal>
                <p className="text-caption pt-2">Illustrator</p>
              </Reveal>
            </div>
            <div className="h-[100px] flex flex-col justify-end items-center">
              <Image
                src="/svgs/photoshop.svg"
                height={40}
                width={40}
                alt="figma"
              />
              <Reveal>
                <p className="text-caption pt-2">Photoshop</p>
              </Reveal>
            </div>
            <div className="h-[100px]  flex flex-col justify-end items-center">
              <Image
                src="/svgs/google.svg"
                height={40}
                width={40}
                alt="figma"
              />
              <Reveal>
                <p className="text-caption pt-2">Workspace</p>
              </Reveal>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Experience better */}
      <Reveal>
        <div className="bg-bgGrey1 py-32">
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
              The Challenge
            </h1>
          </Reveal>
          <section className={`${DEFAULT_MARGIN} mx-auto   mt-12`}>
            <Reveal>
              <h1 className="text-subHeading font-IBM mt-3 uppercase">
                SMall team
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 text-textGrey mt-3">
                As there were only 4 people in the team, we had limited
                resources for documentation, content, testing. I had to wear
                multiple hats for this one.
              </p>
            </Reveal>
            <Reveal>
              <h1 className="text-subHeading font-IBM mt-16 uppercase">
                Architecture
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 text-textGrey mt-3">
                Since the application will be used primarily by students, their
                parents and teachers. We had to make sure that the system is
                designed to be simple and very intuitive.
              </p>
            </Reveal>
            <Reveal>
              <h1 className="text-subHeading font-IBM mt-16 uppercase">
                Managing with less content
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 text-textGrey mt-3">
                As we did not have any content writer in the team, I had to
                manage the content writing part as well and design the sections
                accordingly without compromising the value of the product to the
                client as well as to the users.
              </p>
            </Reveal>
          </section>
        </div>
      </Reveal>

      {/* GOALS */}

      <Reveal>
        <section className={`${DEFAULT_MARGIN} mx-auto py-48`}>
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
              Understanding the Goals
            </h1>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-body3 text-textGrey mt-6 text-center">
                Through multiple round of stakeholder meetings and discussions,
                We learned that the main objective of worksheets is to provide
                students, parents and teachers a platform to communicate,
                analyze, learn and evaluate students progress via daily sheets (
                worksheets ) online and offline.
              </p>
            </Reveal>
          </div>
        </section>
      </Reveal>

      {/* COMPETITOR */}
      <Reveal>
        <div className="bg-bgGrey1">
          <section className={`${DEFAULT_MARGIN} mx-auto pb-36 `}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center pt-36">
                Competitor analysis
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 mt-6 text-textGrey text-center">
                After conducting the market research, We learned about few close
                competitors to worksheets and gained the following insights.
                (Due to confidentiality i cannot include competitors name)
              </p>
            </Reveal>
            <div className="mt-16">
              <Image
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "auto" }}
                alt="mergTemplateFlow"
                src="/images/worksheetCompetitor.png"
              />
            </div>
          </section>
        </div>
      </Reveal>

      {/* PERSONAS */}
      <Reveal>
        <div className="bg-bgLight">
          <section className={`${DEFAULT_MARGIN} mx-auto`}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center pt-24">
                Personas
              </h1>
            </Reveal>

            <div className="mx-auto mt-12">
              <Image
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "auto" }}
                alt="megamerg"
                src="/images/worksheetPersona.png"
              />
            </div>
          </section>
        </div>
      </Reveal>

      {/* FIGURING OUT */}
      <Reveal>
        <div className="bg-bgLight">
          <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center pt-24">
                Figuring out
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey mt-6">
                After getting a good understanding of the product, I grab my pen
                & notebook for the brainstorming and began progressing through
                rough sketches and iterations to make clear picture of the
                product before wireframing.
              </p>
            </Reveal>

            <Reveal>
              <h1 className="text-subHeading text-textBlack font-IBM uppercase mt-16">
                Iterations
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey mt-3">
                Below are the progression of iterations i went through and
                discussed with the stakeholders during the product journey.
              </p>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-4 gap-6 mt-16">
                <div>
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/worksheetFig1.png"
                  />
                  <Reveal>
                    <p className="text-captionSmall text-center mt-1">
                      Iteration 1
                    </p>
                  </Reveal>
                </div>
                <div>
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/worksheetFig2.png"
                  />
                  <Reveal>
                    <p className="text-captionSmall text-center mt-1">
                      Iteration 2
                    </p>
                  </Reveal>
                </div>
                <div>
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/worksheetFig3.png"
                  />
                  <Reveal>
                    <p className="text-captionSmall text-center mt-1">
                      Iteration 3
                    </p>
                  </Reveal>
                </div>
                <div>
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/worksheetFig4.png"
                  />
                  <Reveal>
                    <p className="text-captionSmall text-center mt-1">
                      Iteration 4
                    </p>
                  </Reveal>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <h1 className="text-subHeading text-textBlack font-IBM uppercase mt-16">
                Discarded ideas
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey mt-3">
                These are few decisions which didn’t make it through the final
                designs.
              </p>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-4 gap-6 mt-16">
                <div>
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/worksheetFig5.png"
                  />
                  <Reveal>
                    <p className="text-captionSmall text-center mt-1">
                      Teachers Dashboard
                    </p>
                  </Reveal>
                </div>
                <div>
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/worksheetFig6.png"
                  />
                  <Reveal>
                    <p className="text-captionSmall text-center mt-1">
                      Cart ideas
                    </p>
                  </Reveal>
                </div>
                <div>
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/worksheetFig7.png"
                  />
                  <Reveal>
                    <p className="text-captionSmall text-center mt-1">
                      Old flow
                    </p>
                  </Reveal>
                </div>
              </div>
            </Reveal>
          </section>
        </div>
      </Reveal>

      {/* USER FLOW */}
      <Reveal>
        <div className="bg-bgGrey1">
          <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
                User Flow
              </h1>
            </Reveal>

            <Reveal>
              <div className="mx-auto mt-12">
                <Image
                  width={0}
                  height={0}
                  sizes="100"
                  style={{ width: "100%", height: "auto" }}
                  alt="mergTemplateFlow"
                  src="/images/worksheetFlow.png"
                />
              </div>
            </Reveal>
          </section>
        </div>
      </Reveal>

      {/* WORKING WITH UI */}
      <Reveal>
        <div className="bg-bgLight">
          <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
                WORKING WITH UI
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey  mt-6">
                Since this product is focussed mainly on school students, their
                parents and teachers. The colors pallete should be playful,
                natural and most importantly higly legible. Below is a
                progression of iterations we went through before deciding the
                final theme for the product.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-6 mt-16">
              <div>
                <Image
                  width={0}
                  height={0}
                  sizes="100"
                  style={{ width: "100%", height: "auto" }}
                  alt="mergTemplateFlow"
                  src="/images/worksheetUI1.png"
                />
                <Reveal>
                  <p className="text-captionSmall text-center mt-1">
                    Iteration 1
                  </p>
                </Reveal>
              </div>
              <div>
                <Image
                  width={0}
                  height={0}
                  sizes="100"
                  style={{ width: "100%", height: "auto" }}
                  alt="mergTemplateFlow"
                  src="/images/worksheetUI2.png"
                />
                <Reveal>
                  <p className="text-captionSmall text-center mt-1">
                    Iteration 2
                  </p>
                </Reveal>
              </div>
              <div>
                <Image
                  width={0}
                  height={0}
                  sizes="100"
                  style={{ width: "100%", height: "auto" }}
                  alt="mergTemplateFlow"
                  src="/images/worksheetUI3.png"
                />
                <Reveal>
                  <p className="text-captionSmall text-center mt-1">
                    Iteration 3
                  </p>
                </Reveal>
              </div>
              <div>
                <Image
                  width={0}
                  height={0}
                  sizes="100"
                  style={{ width: "100%", height: "auto" }}
                  alt="mergTemplateFlow"
                  src="/images/worksheetUI4.png"
                />
                <Reveal>
                  <p className="text-captionSmall text-center mt-1">
                    Iteration 4
                  </p>
                </Reveal>
              </div>
            </div>

            <Reveal>
              <p className="text-body3 text-textGrey  mt-6">
                The responsive screens for mobile version were not initially
                part of the scope and therefore created in later phase of the
                product.
              </p>
            </Reveal>
          </section>
        </div>
      </Reveal>

      {/* THE SOLUTION */}
      <Reveal>
        <div className="bg-bgLight">
          <section className={`${DEFAULT_MARGIN} mx-auto py-48`}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
                The Solution
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey text-center mt-6">
                Worksheets provided a bridge between teachers and students where
                students can complete the online assignment via a simple
                interface and teachers can review their progress and comment on
                the go.
              </p>
            </Reveal>

            <div className="mt-16">
              <Image
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "auto" }}
                alt="mergTemplateFlow"
                src="/images/worksheetSolution.png"
              />
            </div>
          </section>
        </div>
      </Reveal>

      {/* DESGIN HANDOFF */}
      <Reveal>
        <div className="bg-bgGrey1">
          <section className={`${DEFAULT_MARGIN} mx-auto py-48`}>
            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center">
                Design handoff
              </h1>
            </Reveal>

            <div className="mx-auto mt-12">
              <Image
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: "100%", height: "auto" }}
                alt="worksheetDesignHandoff"
                src="/images/worksheetDesignHandoff.png"
              />
            </div>
            <div className="mx-auto mt-24">
              <Image
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: "100%", height: "auto" }}
                alt="worksheetDesignHandoff"
                src="/images/worksheetSolution2.png"
              />
            </div>

            <Reveal>
              <h1 className="text-headingMedium text-brandPrimary font-IBM uppercase text-center mt-44">
                Thank you! Any questions?
              </h1>
            </Reveal>
          </section>
        </div>
      </Reveal>
    </>
  );
};

export default Worksheets;
