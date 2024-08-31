"use client";

import Image from "next/image";

import { DEFAULT_MARGIN } from "./styles/constants";
import Link from "next/link";

import { Reveal, Scan, Slide } from "@/components/Animations";
import { useEffect, useRef } from "react";
import Carousel from "@/components/Carousel";
import SectionHeading from "@/components/SectionHeading";
import { useRouter } from "next/navigation";
import Typed from "typed.js";

const FIVE_STEP_PROCESS = [
  {
    heading: "Empathize & Research",
    content:
      "My process usually begins with a brief interview with the stakeholders where I understand the product, conduct market research and figure out user’s needs & problem areas.",
  },
  {
    heading: "Ideate",
    content:
      "Once  I’ve got a good understanding of the product, I set up business goals and start ideating on the product features and estimate the scope.",
  },
  {
    heading: "Visual Design & prototype",
    content:
      "After breaking down the early concepts in to wireframes and flows, I start moving towards the look and feel of the product.",
  },
  {
    heading: "Handoff for development",
    content:
      "Once we are done with the visuals, I prepare the final design of the product for development and handoff the deliverables.",
  },
  {
    heading: "Test & Improvise",
    content:
      "The journey of the product doesn’t end here. Once the product gets released, I test and review the product for improvisation which is based on the user’s feedback.",
  },
];

const Home = () => {
  const router = useRouter();

  const originalString =
    "I bring engineer’s precision and creative innovation together to <br/>craft digital experiences that drive business success.";

  return (
    <>
      <div
        style={{
          backgroundImage: 'url("../images/background2.png")',
          backgroundSize: "cover",
          borderBottomLeftRadius:'144px',
          borderBottomRightRadius:'144px',
        }}
        className="shadow-bottomShadowBox mb-24"
      >
        {/* HERO SECTION */}
        <section
          className={`max-w-6xl mx-auto lg:px-8 sm:px-16 xs:w-full gap-10 text-center  md:pt-40 xs:pt-12 pb-52 `}
        >
          <div>
            <Reveal delay={1.1} duration={0.75}>
              <h1 className="font-primary text-headingLarge text-textBlack text-center">
                Unlock 3x growth <br />
                with design that works
              </h1>
            </Reveal>

            <Reveal delay={1.3} duration={0.75}>
              <p
                className="text-body2 mt-8 text-brandPrimary text-center"
                dangerouslySetInnerHTML={{ __html: originalString }}
              ></p>
            </Reveal>
            <div className="flex gap-x-8 text-center justify-center">
              <Reveal delay={1.4} duration={0.75}>
                <button
                  className="mt-12 p-4 w-48 text-caption rounded-defaultBorderRadius border-2 text-textBlack hover:bg-brandPrimary hover:text-textWhite hover:border-brandPrimary transition"
                  onClick={() => {
                    window.scrollTo(0, 950);
                  }}
                >
                  Explore Work
                </button>
              </Reveal>
              <Reveal delay={1.5} duration={0.75}>
                <button
                  className="mt-12 p-4 w-48 text-caption rounded-defaultBorderRadius shadow-defaultBoxShadow bg-bgBlack border-2 border-textBlack text-textWhite hover:bg-brandPrimary hover:border-brandPrimary  transition"
                  onClick={() => {
                    window.scrollTo(0, 950);
                  }}
                >
                  Connect &#9864;
                </button>
              </Reveal>
            </div>
          </div>

          <Reveal delay={1.6} duration={0.75}>
            <p className="text-body3 font-medium text-brandPrimary mt-12">
              Ready when you are — let’s make something great together!
            </p>
          </Reveal>

          <Reveal delay={1.7} duration={0.75}>
            <button
              onClick={() => {
                window.scrollTo(0, 950);
              }}
            >
              <p className="text-body3 font-medium text-brandPrimary mt-12">
                Scroll
              </p>
              <p className="text-body3 font-medium text-brandPrimary mt-2 ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  height="6"
                  className="mx-auto animate-expand"
                  viewBox="0 0 10 6"
                  fill="none"
                >
                  <path
                    d="M1.25 0.801758L5 4.55176L8.75 0.801758"
                    stroke="#B65340"
                    stroke-width="1.125"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </p>
            </button>
          </Reveal>
        </section>
      </div>

      {/* FEATURED PROJECTS */}

      <div className="bg-bgLight ">
        <section className={`${DEFAULT_MARGIN} mx-auto text-textBlack py-24`}>
          <Reveal>
            <SectionHeading title="work" description="Featured projects" />
          </Reveal>

          <div
            className="bg-bgPureWhite rounded mb-16 overflow-hidden border-2 border-[transparent] hover:border-brandPrimary cursor-pointer featureContainer shadow-defaultBoxShadow rounded-defaultBorderRadius"
            onClick={() => {
              router.push("/case-studies/merg");
            }}
          >
            <Reveal>
              <div className="md:flex md:flex-row xs:flex-col-reverse">
                <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                  <div>
                    <h1
                      className="text-subHeading font-primary w-9/12 leading-[1.6875rem]"
                      style={{ textShadow: "rgba(0, 0, 0, 0.1) 0 0 1px " }}
                    >
                      Simplified advisor virtual collaboration
                    </h1>
                    <p className="mt-2 text-textGrey text-body3 md:mb-0 xs:mb-2">
                      A platform for businesses that revolutionize the way of
                      collaboration between the users.
                    </p>
                  </div>
                  <div>
                    <div className="bg-UI1 w-full h-[0.0625rem]"></div>
                    <div className="mt-4 text-captionSmall flex justify-between">
                      <p className="">View Case Study</p>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="11"
                        viewBox="0 0 13 11"
                        fill="none"
                      >
                        <path
                          className="featureArrow"
                          d="M1 5.5L11.6667 5.5M11.6667 5.5L7.66667 1.5M11.6667 5.5L7.66667 9.5"
                          stroke="#272727"
                          stroke-width="1.3"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="md:w-7/12 overflow-hidden xs:w-full">
                  <Image
                    width={560}
                    height={456}
                    // id="featureContainerImg"
                    style={{
                      transform: "scale(1.05)",
                      transition: "0.7s ease",
                      // filter: "saturate(0%)",
                    }}
                    className="featureContainerImg"
                    src="/images/featuredWorkLogoMerg2.png"
                    alt="asdasd"
                  />
                </div>
              </div>
            </Reveal>
          </div>
          <div
            className="bg-bgPureWhite rounded mb-16 overflow-hidden border-2 border-[transparent] hover:border-brandPrimary cursor-pointer featureContainer shadow-defaultBoxShadow rounded-defaultBorderRadius"
            onClick={() => {
              router.push("/case-studies/worksheets");
            }}
          >
            <Reveal>
              <div className="md:flex md:flex-row xs:flex-col-reverse">
                <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                  <div>
                    <h1
                      className="text-subHeading font-primary w-9/12 leading-[1.6875rem]"
                      style={{ textShadow: "rgba(0, 0, 0, 0.1) 0 0 1px " }}
                    >
                      An E-Learning platform for school students
                    </h1>
                    <p className="mt-2 text-textGrey text-body3 md:mb-0 xs:mb-2">
                      A digital space for students, parents, and teachers to
                      learn and track student progress.
                    </p>
                  </div>
                  <div>
                    <div className="bg-UI1 w-full h-[0.0625rem]"></div>
                    <div className="mt-4 text-captionSmall flex justify-between">
                      <p className="">View Case Study</p>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="11"
                        viewBox="0 0 13 11"
                        fill="none"
                      >
                        <path
                          className="featureArrow"
                          d="M1 5.5L11.6667 5.5M11.6667 5.5L7.66667 1.5M11.6667 5.5L7.66667 9.5"
                          stroke="#272727"
                          stroke-width="1.3"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="md:w-7/12 overflow-hidden xs:w-full">
                  <Image
                    width={560}
                    height={456}
                    style={{
                      transform: "scale(1.05)",
                      transition: "0.7s ease",
                      // filter: "saturate(0%)",
                    }}
                    className="featureContainerImg"
                    src="/images/featuredWorkLogoWorksheet2.png"
                    alt="asdasd"
                  />
                </div>
              </div>
            </Reveal>
          </div>
          <div
            className="bg-bgPureWhite rounded mb-16 overflow-hidden border-2 border-[transparent] hover:border-brandPrimary cursor-pointer featureContainer shadow-defaultBoxShadow rounded-defaultBorderRadius"
            onClick={() => {
              router.push("/case-studies/sportsDapp");
            }}
          >
            <Reveal>
              <div className="md:flex md:flex-row xs:flex-col-reverse">
                <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                  <div>
                    <h1
                      className="text-subHeading font-primary w-9/12 leading-[1.6875rem]"
                      style={{ textShadow: "rgba(0, 0, 0, 0.1) 0 0 1px " }}
                    >
                      Refactoring the experience for dApp
                    </h1>
                    <p className="mt-2 text-textGrey text-body3 md:mb-0 xs:mb-2 ">
                      A Decentralized platform for fans to bet, attend, and earn
                      rewards at professional sporting events.
                    </p>
                  </div>
                  <div>
                    <div className="bg-UI1 w-full h-[0.0625rem]"></div>
                    <div className="mt-4 text-captionSmall flex justify-between">
                      <p className="">View Case Study</p>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="11"
                        viewBox="0 0 13 11"
                        fill="none"
                      >
                        <path
                          className="featureArrow"
                          d="M1 5.5L11.6667 5.5M11.6667 5.5L7.66667 1.5M11.6667 5.5L7.66667 9.5"
                          stroke="#272727"
                          stroke-width="1.3"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="md:w-7/12 overflow-hidden xs:w-full">
                  <Image
                    width={560}
                    height={456}
                    style={{
                      transform: "scale(1.05)",
                      transition: "0.7s ease",
                      // filter: "saturate(0%)",
                    }}
                    className="featureContainerImg"
                    src="/images/featuredWorkLogoDapp2.png"
                    alt="asdasd"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        {/* new one */}
      </div>

      {/* TESTIMONIALS SAYS */}

      <div className="bg-bgDark">
        <section
          className={`${DEFAULT_MARGIN}   mx-auto pt-32 pb-48 text-textWhite`}
        >
          <Carousel />
        </section>
      </div>

      {/* DESIGN SERVICES */}

      <div className="bg-bgLight">
        <section
          className={`${DEFAULT_MARGIN}   mx-auto pt-32 pb-48 text-textBlack`}
        >
          <Reveal>
            <SectionHeading
              title="Design Problems"
              description="I can help you with"
            />
          </Reveal>

          <div className="md:grid grid-cols-3 grid-rows-2 gap-6  xs:[&>*]:mb-6 md:[&>*]:mb-0">
            <div className=" bg-bgPureWhite p-8  shadow-defaultBoxShadow rounded-defaultBorderRadius border-2 border-[transparent] hover:border-brandPrimary transition cursor-pointer">
              <Reveal>
                <div>
                <Image
                    width={42}
                    height={48}
                    src="../svgs/designSystem2.png"
                    alt="asdasd"
                  />
                  <h1 className="text-subHeading font-primary text-textBlack  mt-1">
                    Product Design
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    Providing a 0-1 , Digital product with a focus on
                    functionality, aesthetics, and user experience.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-bgPureWhite p-8  shadow-defaultBoxShadow rounded-defaultBorderRadius border-2 border-[transparent] hover:border-brandPrimary transition cursor-pointer">
              <Reveal>
                <div>
                  <Image
                    width={42}
                    height={48}
                    src="../svgs/designSystem.png"
                    alt="asdasd"
                  />
                  <h1 className="text-subHeading font-primary text-textBlack  mt-1">
                    Design systems
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    Building guidelines and components that ensure consistency
                    and efficiency in creating user interfaces.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-bgPureWhite p-8  shadow-defaultBoxShadow rounded-defaultBorderRadius border-2 border-[transparent] hover:border-brandPrimary transition cursor-pointer">
              <Reveal>
                <div>
                <Image
                    width={38}
                    height={48}
                    src="../svgs/designSystem3.png"
                    alt="asdasd"
                  />
                  <h1 className="text-subHeading font-primary text-textBlack  mt-1">
                    Consultation
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    A collaborative exercise where i provide advice on various
                    design-related projects or challenges.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-bgPureWhite p-8  shadow-defaultBoxShadow rounded-defaultBorderRadius border-2 border-[transparent] hover:border-brandPrimary transition cursor-pointer">
              <Reveal>
                <div>
                <Image
                    width={32}
                    height={48}
                    src="../svgs/designSystem4.png"
                    alt="asdasd"
                  />
                  <h1 className="text-subHeading font-primary text-textBlack  mt-1">
                    UI/UX
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    Designing user focused experiences & creating visually
                    appealing and intuitive interfaces.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-bgPureWhite p-8  shadow-defaultBoxShadow rounded-defaultBorderRadius border-2 border-[transparent] hover:border-brandPrimary transition cursor-pointer">
              <Reveal>
                <div>
                <Image
                    width={48}
                    height={48}
                    src="../svgs/designSystem5.png"
                    alt="asdasd"
                  />
                  <h1 className="text-subHeading font-primary text-textBlack  mt-1">
                    Prototyping
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    Creating interactive models to refine UI and gathering
                    feedback before the final development.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
