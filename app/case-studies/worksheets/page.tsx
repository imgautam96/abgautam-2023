import { DEFAULT_MARGIN } from "@/app/styles/constants";
import { Reveal } from "@/components/Animations";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";
import React from "react";

const Worksheets = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="pt-16"></div>
      <div
        // style={{
        //   backgroundImage: 'url("/images/mergBG.png")',
        //   backgroundSize: "contain",
        //   backgroundRepeat: "no-repeat",
        //   backgroundPosition: "left",
        //   backgroundColor: "",
        // }}
        className="bg-bgDark"
      >
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex md:flex-row xs:flex-col md:py-64 xs:py-32 justify-between items-center text-textWhite `}
        >
          <div className="md:w-6/12">
            <Reveal>
              <SectionHeading
                title="Worksheets"
                titleColor="text-textGrey"
                titleProps={{
                  lineHeight: "2.25rem",
                  fontSize: "1.5rem",
                  fontWeight: "500",
                  textTransform: "capitalize",
                }}
                headingProps={{ lineHeight: "3rem" }}
                description="An E-Learning platform 
                for school students"
              />
            </Reveal>
          </div>
          <div className="md:w-6/12 relative md:left-12 md:block xs:hidden">
            <Reveal>
              <div>
                <Image
                  src="/images/featured2.png"
                  width={0}
                  height={0}
                  sizes="100"
                  style={{ width: "100%", height: "auto" }}
                  alt="merg1"
                />
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      {/* SUMMARY */}
      <section className={`${DEFAULT_MARGIN} mx-auto pt-32 pb-36  `}>
        <Reveal>
          <SectionHeading title="Summary" description="What is Worksheets?" />
        </Reveal>

        <div className="md:flex md:flex-row justify-between xs:flex-col">
          <div className="md:w-[60%] flex flex-col justify-between">
            <div>
              <Reveal>
                <h1 className="text-subHeading font-primary  uppercase">Intro</h1>
              </Reveal>
              <Reveal>
                <p className="text-body3 mt-3 text-textGrey">
                  Worksheets is an Edutech based startup project by one of the
                  largest book publishers of India, S.Chand Group of
                  Publications. This will be the first of its kind platform
                  which will give students access to the school syllabus in form
                  of worksheets to give an E-learning experience.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <div
                className="md:py-0 xs:py-6"
                style={{ overflow: "hidden", borderRadius: "4px" }}
              >
                <video autoPlay style={{ transform: "scale(1.01)" }} loop>
                  <source src="/videos/intro.webm" type="video/webm" />
                </video>
              </div>
            </Reveal>
          </div>
          <div className="md:w-[36%]">
            <Reveal>
              <h1 className="text-subHeading font-primary  uppercase">My Role</h1>
            </Reveal>

            <Reveal>
              <p className="text-captionSmall text-brandPrimary mt-4">
                UI/UX | Responsive design | IA | Illustrations | Prototyping
              </p>
            </Reveal>
            <Reveal>
              <p className="text-body3 mt-2 text-textGrey">
                As a UI/UX Designer, I designed and managed the UX of worksheets
                and performed ideations, discoveries and interaction design
                through my journey.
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
                    src="/svgs/adobexd.svg"
                    height={24}
                    width={24}
                    alt="figma"
                  />
                  <p className="text-caption pt-2">Adobe XD</p>
                </div>
                <div className="flex flex-col justify-end items-center">
                  <Image
                    src="/svgs/illustrator.svg"
                    height={24}
                    width={24}
                    alt="figma"
                  />
                  <p className="text-caption pt-2">Illustrator</p>
                </div>

                <div className="flex flex-col justify-end items-center">
                  <Image
                    src="/svgs/photoshop.svg"
                    height={24}
                    width={24}
                    alt="figma"
                  />
                  <p className="text-caption pt-2">Photoshop</p>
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

      {/* Experience better */}
      <Reveal>
        <div className="bg-bgLight py-32">
          <section className={`${DEFAULT_MARGIN} mx-auto   mt-12`}>
            <Reveal>
              <SectionHeading title="Diving in" description="The Challenge" />
            </Reveal>

            <Reveal>
              <h1 className="text-subHeading font-primary mt-12 uppercase">
                Architecture
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 text-textGrey mt-2">
                Since the application will be used primarily by students, their
                parents and teachers. We had to make sure that the system is
                designed to be simple and very intuitive.
              </p>
            </Reveal>

            <Reveal>
              <h1 className="text-subHeading font-primary mt-12 uppercase">
                SMall team
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 text-textGrey mt-2">
                As there were only 4 people in the team, we had limited
                resources for documentation, content, testing. I had to wear
                multiple hats for this one.
              </p>
            </Reveal>

            <Reveal>
              <h1 className="text-subHeading font-primary mt-12 uppercase">
                Managing with less content
              </h1>
            </Reveal>
            <Reveal>
              <p className="text-body3 text-textGrey mt-2">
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

      <div className="bg-bgDark text-textWhite">
        <section className={`${DEFAULT_MARGIN} mx-auto py-72 `}>
          <Reveal>
            <SectionHeading title="Diving in" description="Goals" />
          </Reveal>
          <Reveal>
          <div className="shadow-defaultBoxShadow rounded-defaultBorderRadius w-full p-12 bg-UIBlack flex justify-center items-center">
          <p className=" text-headingMedium text-center  mt-6 font-primary italic leading-[48px] w-10/12">
                “Create a space for students, parents, and teachers to learn and
                track student progress”
              </p>
            </div>
          </Reveal>
        </section>
      </div>
      {/* COMPETITOR */}
      <Reveal>
        <div className="bg-bgLight">
          <section className={`${DEFAULT_MARGIN} mx-auto py-36 `}>
            <Reveal>
              <SectionHeading
                title="Diving in"
                description="Competitor analysis"
              />
            </Reveal>

            <Reveal>
              <p className="text-body3 mt-6 text-textGrey ">
                After conducting the market research, We learned about few close
                competitors to worksheets and gained the following insights.
                (Due to confidentiality i cannot include competitors name)
              </p>
            </Reveal>
            <div className="mt-16">
              <Reveal>
                <div>
                  <Image
                    width={0}
                    height={0}
                    sizes="100"
                    style={{ width: "100%", height: "auto" }}
                    alt="mergTemplateFlow"
                    src="/images/worksheetCompetitor.png"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      </Reveal>

      {/* PERSONAS */}
      <Reveal>
        <div className="bg-bgDark py-32 text-textWhite">
          <section className={`${DEFAULT_MARGIN} mx-auto`}>
            <Reveal>
              <SectionHeading title="Diving in" description="User Personas" />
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
              <SectionHeading
                title="Figuring out"
                description="Brainstorming"
              />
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
              <h1 className="text-subHeading text-textBlack font-primary uppercase mt-16">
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
                    <p className="text-captionSmall  mt-1">Iteration 1</p>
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
                    <p className="text-captionSmall  mt-1">Iteration 2</p>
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
                    <p className="text-captionSmall  mt-1">Iteration 3</p>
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
                    <p className="text-captionSmall  mt-1">Iteration 4</p>
                  </Reveal>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <h1 className="text-subHeading text-textBlack font-primary uppercase mt-16">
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
                    <p className="text-captionSmall  mt-1">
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
                    <p className="text-captionSmall  mt-1">Cart ideas</p>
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
                    <p className="text-captionSmall  mt-1">Old flow</p>
                  </Reveal>
                </div>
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
              <SectionHeading
                title="Figuring out"
                description="Working with UI"
              />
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
                  <p className="text-captionSmall  mt-2 text-center">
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
                  <p className="text-captionSmall  mt-2 text-center">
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
                  <p className="text-captionSmall  mt-2 text-center">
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
                  <p className="text-captionSmall  mt-2 text-center">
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

      {/* USER FLOW */}
      <Reveal>
        <div className="bg-bgDark text-textWhite">
          <section className={`${DEFAULT_MARGIN} mx-auto py-24`}>
            <Reveal>
              <SectionHeading title="Figuring out" description="IA" />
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

      {/* THE SOLUTION */}
      <Reveal>
        <div className="bg-bgLight">
          <section className={`${DEFAULT_MARGIN} mx-auto py-32`}>
            <Reveal>
              <SectionHeading
                title="Solution"
                description="E-learning made easier"
              />
            </Reveal>

            <Reveal>
              <p className="text-body3 text-textGrey  mt-6">
                Worksheets provided a bridge between teachers and students where
                students can complete the online assignment via a simple
                interface and teachers can review their progress and comment on
                the go.
              </p>
            </Reveal>

            <div className="flex justify-between gap-x-6 mt-6">
              <div
                style={{
                  overflow: "hidden",
                  borderRadius: "4px",
                  filter: "brightness(.95)",
                }}
              >
                <video
                  autoPlay
                  style={{
                    transform: "scale(1.01)",
                  }}
                  loop
                >
                  <source src="/videos/interactions.webm" type="video/webm" />
                </video>
              </div>
              <div
                style={{
                  overflow: "hidden",
                  borderRadius: "4px",
                  filter: "brightness(.95)",
                }}
              >
                <video autoPlay style={{ transform: "scale(1.01)" }} loop>
                  <source src="/videos/login.webm" type="video/webm" />
                </video>
              </div>
            </div>

            <Reveal>
              <p className="text-body3 text-textGrey  mt-6">
                Responsive desgins were not the part of initial scope, We
                decided to ship that to the later phase.
              </p>
            </Reveal>

            <div className="mt-6">
              <div className="hoverContainer rounded">
                <Image
                  width={0}
                  height={0}
                  sizes="100"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                  alt="mergTemplateFlow"
                  src="/images/worksheetDesignHandoff.png"
                />
              </div>
            </div>
          </section>
        </div>
      </Reveal>

      {/* DESGIN HANDOFF */}
      <Reveal>
        <div className="bg-bgLight">
          <section className={`${DEFAULT_MARGIN} mx-auto py-32`}>
            <Reveal>
              <SectionHeading title="Handoff" description="Working with Devs" />
            </Reveal>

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
          </section>
        </div>
      </Reveal>
    </>
  );
};

export default Worksheets;
