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
    "A Product designer driven by a passion for crafting innovative and user<br />centric experiences in digital products and services.";

  const textRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(textRef.current, {
      strings: ["Simple", "Iterative", "Usable"],
      typeSpeed: 70,
      backSpeed: 15,
      loop: true,
      backDelay: 1400,
      showCursor: false,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return (
    <>
      <div className="bg-bgDark heroBox">
        {/* HERO SECTION */}
        <section
          className={`${DEFAULT_MARGIN} mx-auto  md:pt-56 xs:pt-12 pb-52 `}
        >
          <div className="relative mt-24 md:w-9/12 xs:w-full">
            <Reveal delay={1.1} duration={0.75}>
              <h1
                style={{ wordSpacing: "-10px" }}
                className="font-IBM text-headingLarge xs:text-[50px] text-textGrey relative  inline-block"
              >
                Shaping your business
                <br /> growth journey through
                <br />{" "}
                <span className="text-textWhite " ref={textRef}>
                  {" "}
                </span>{" "}
                design.
              </h1>
            </Reveal>

            <Reveal delay={1.3} duration={0.75}>
              <p
                className="text-body2 mt-6  text-textGrey"
                dangerouslySetInnerHTML={{ __html: originalString }}
              ></p>
            </Reveal>
            <Reveal delay={1.3} duration={0.75}>
              <button
                className="mt-12 p-2 w-28 text-caption text-textWhite bg-brandPrimary rounded-sm hover:bg-bgLight hover:text-textBlack  transition"
                onClick={() => {
                  window.scrollTo(0, 900);
                }}
              >
                View work
              </button>
            </Reveal>
          </div>
        </section>
      </div>

      {/* FEATURED PROJECTS */}

      <div className="bg-bgLight ">
        <section className={`${DEFAULT_MARGIN} mx-auto text-textBlack py-24`}>
          <Reveal>
            <SectionHeading title="work" description="Featured projects" />
          </Reveal>

          <div
            className="bg-bgPureWhite rounded mb-16 overflow-hidden hover:bg-bgDark hover:text-textWhite cursor-pointer featureContainer"
            onClick={() => {
              router.push("/case-studies/merg");
            }}
          >
            <Reveal>
              <div className="md:flex md:flex-row xs:flex-col-reverse">
                <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                  <div>
                    <h1
                      className="text-subHeading font-IBM w-9/12 leading-[1.6875rem]"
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
                      filter: "saturate(0%)",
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
            className="bg-bgPureWhite rounded mb-16 overflow-hidden hover:bg-bgDark hover:text-textWhite cursor-pointer featureContainer"
            onClick={() => {
              router.push("/case-studies/worksheets");
            }}
          >
            <Reveal>
              <div className="md:flex md:flex-row xs:flex-col-reverse">
                <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                  <div>
                    <h1
                      className="text-subHeading font-IBM w-9/12 leading-[1.6875rem]"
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
                      filter: "saturate(0%)",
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
            className="bg-bgPureWhite rounded mb-16 overflow-hidden hover:bg-bgDark hover:text-textWhite cursor-pointer featureContainer"
            onClick={() => {
              router.push("/case-studies/sportsDapp");
            }}
          >
            <Reveal>
              <div className="md:flex md:flex-row xs:flex-col-reverse">
                <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                  <div>
                    <h1
                      className="text-subHeading font-IBM w-9/12 leading-[1.6875rem]"
                      style={{ textShadow: "rgba(0, 0, 0, 0.1) 0 0 1px " }}
                    >
                      An E-Learning platform for school students
                    </h1>
                    <p className="mt-2 text-textGrey text-body3 md:mb-0 xs:mb-2">
                      An Edutech based startup that provides a simplified
                      E-learning experience to students.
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
                      filter: "saturate(0%)",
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
            <div className=" bg-bgPureWhite p-8  ">
              <Reveal>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="57"
                    height="56"
                    viewBox="0 0 57 56"
                    fill="none"
                  >
                    <path
                      d="M51.8327 16.3332L28.4994 4.6665L5.16602 16.3332V39.6665L28.4994 51.3332L51.8327 39.6665V16.3332Z"
                      stroke="#57705C"
                      stroke-width="2.625"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M5.16602 16.3333L28.4994 28M28.4994 28V51.3333M28.4994 28L51.8327 16.3333M40.166 10.5L16.8327 22.1667"
                      stroke="#57705C"
                      stroke-width="2.625"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <h1 className="text-subHeading font-IBM text-textBlack  mt-1">
                    Product Design
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    Providing a 0-1 , Digital product with a focus on
                    functionality, aesthetics, and user experience.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-bgPureWhite p-8  ">
              <Reveal>
                <div>
                  <Image
                    width={50}
                    height={0}
                    src="svgs/designSystem.png"
                    alt="asdasd"
                  />
                  <h1 className="text-subHeading font-IBM text-textBlack  mt-1">
                    Design systems
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    Building guidelines and components that ensure consistency
                    and efficiency in creating user interfaces.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-bgPureWhite p-8  ">
              <Reveal>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="45"
                    height="45"
                    viewBox="0 0 49 50"
                    fill="none"
                  >
                    <path
                      d="M4.51544 20.5575C6.95314 25.8745 10.3796 30.7574 14.7932 35.206L14.7936 35.2064C19.2441 39.6569 24.1116 43.0933 29.396 45.5137C34.6804 47.9341 39.9549 49.1458 45.2182 49.1458H47.5455H47.6913V49V36.1622V36.0428L47.5743 36.0192L36.6652 33.82L36.5869 33.8042L36.5314 33.8617L29.0105 41.659C26.5566 40.302 24.3689 38.9268 22.4471 37.5336C20.5027 36.1226 18.7562 34.6059 17.2073 32.9837L17.2073 32.9836L17.2045 32.9809C15.6683 31.4562 14.1922 29.7463 12.7765 27.8509L12.7765 27.8509C11.3794 25.9812 10.0269 23.9182 8.71898 21.6618L16.4797 14.4391L16.5399 14.3831L16.5231 14.3027L14.0533 2.42486L14.0292 2.30871H13.9105H1H0.854167V2.45455V4.78182C0.854167 9.98157 2.07579 15.2405 4.51544 20.5575ZM4.51544 20.5575L4.648 20.4967L4.51544 20.5575ZM44.7148 24.1711L44.7232 24.308H44.8604H47.7695H47.9224L47.9151 24.1553C47.765 20.9861 47.0607 18.018 45.8018 15.2523L45.8018 15.2523C44.5439 12.4907 42.8719 10.0674 40.786 7.98338C38.702 5.89748 36.2787 4.22556 33.5172 2.96765L33.5171 2.96763C30.7514 1.70871 27.7833 1.0045 24.6142 0.85433L24.4614 0.847093V1V3.90909V4.04628L24.5984 4.05465C30.0499 4.38802 34.6795 6.46003 38.494 10.2726C42.3085 14.0871 44.3814 18.7176 44.7148 24.1711ZM33.0798 24.1838L33.0984 24.308H33.224H36.1331H36.2958L36.2781 24.1463C35.939 21.0592 34.6833 18.4182 32.513 16.2283L32.513 16.2282C30.342 14.0395 27.7096 12.7932 24.6215 12.4912L24.4614 12.4756V12.6364V15.5455V15.6731L24.588 15.69C26.794 15.9844 28.6766 16.9209 30.2403 18.5018C31.8029 20.0836 32.7488 21.9762 33.0798 24.1838ZM11.4563 5.50947L13.0961 13.2659L7.22145 18.6576C6.24083 16.4225 5.48762 14.2149 4.96141 12.0349C4.43668 9.84346 4.14087 7.66836 4.07371 5.50947H11.4563ZM37.8637 45.1108C35.6858 44.6255 33.7305 43.9569 31.9969 43.1057L37.7383 37.2602L44.4905 38.6033V45.9078C42.2754 45.8676 40.0665 45.6019 37.8637 45.1108Z"
                      fill="#57705C"
                      stroke="#57705C"
                      stroke-width="0.291667"
                    />
                  </svg>
                  <h1 className="text-subHeading font-IBM text-textBlack  mt-1">
                    Consultation
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    A collaborative exercise where i provide advice on various
                    design-related projects or challenges.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-bgPureWhite p-8  ">
              <Reveal>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="34"
                    height="52"
                    viewBox="0 0 34 52"
                    fill="none"
                  >
                    <path
                      d="M2 43.08L2.66667 49L6.98666 44.8933L14.3733 24.6267C12.56 24.1733 10.96 23.2667 9.65333 22.0133L2 43.08ZM24.4267 22.0133C23.12 23.2667 21.4933 24.1733 19.7067 24.6267L27.0933 44.8933L31.4133 49L32.1067 43.08L24.4267 22.0133ZM25.04 14.3333C25.04 10.8667 22.8 7.93333 19.7067 6.81333V1H14.3733V6.81333C11.28 7.93333 9.04 10.8667 9.04 14.3333C9.04 18.76 12.6133 22.3333 17.04 22.3333C21.4667 22.3333 25.04 18.76 25.04 14.3333ZM17.04 17C15.5733 17 14.3733 15.8 14.3733 14.3333C14.3733 12.8667 15.5733 11.6667 17.04 11.6667C18.5067 11.6667 19.7067 12.8667 19.7067 14.3333C19.7067 15.8 18.5067 17 17.04 17Z"
                      fill="#57705C"
                      stroke="white"
                      stroke-width="2"
                    />
                  </svg>
                  <h1 className="text-subHeading font-IBM text-textBlack  mt-1">
                    UI/UX
                  </h1>
                  <p className="text-body3 text-textGrey mt-1">
                    Designing user focused experiences & creating visually
                    appealing and intuitive interfaces.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-bgPureWhite p-8  ">
              <Reveal>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="52"
                    height="52"
                    viewBox="0 0 52 52"
                    fill="none"
                  >
                    <path
                      d="M2 13.0548H50M46.3077 2H5.69231C4.71305 2 3.77389 2.38901 3.08145 3.08145C2.38901 3.77389 2 4.71305 2 5.69231V46.3077C2 47.287 2.38901 48.2261 3.08145 48.9185C3.77389 49.611 4.71305 50 5.69231 50H46.3077C47.287 50 48.2261 49.611 48.9185 48.9185C49.611 48.2261 50 47.287 50 46.3077V5.69231C50 4.71305 49.611 3.77389 48.9185 3.08145C48.2261 2.38901 47.287 2 46.3077 2Z"
                      stroke="#57705C"
                      stroke-width="2.625"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <h1 className="text-subHeading font-IBM text-textBlack  mt-1">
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
