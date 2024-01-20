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
      strings: ["simple", "iterative", "usable"],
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
            <div>
              <h1
                style={{ wordSpacing: "-10px" }}
                className="font-IBM text-headingLarge xs:text-[50px] text-textGrey relative  inline-block"
              >
                Elevating digital experiences through <br />{" "}
                <span className="text-textWhite " ref={textRef}>
                  {" "}
                </span>{" "}
                design.
              </h1>

              {/* <h1
                  className="font-IBM text-headingLarge text-brandPrimary relative overflow-hidden whitespace-nowrap uppercase animate-[typeWriter_1.5s_steps(30,end)_1] inline-block"
                  style={{
                    animationDelay: "1s",
                    animationFillMode: "backwards",
                  }}
                >
                  Amplifying Impact <span className="ml-[-2rem]">.</span>
                </h1> */}
            </div>

            <Reveal delay={2} duration={0.75}>
              <p
                className="text-body2 mt-6  text-textGrey"
                dangerouslySetInnerHTML={{ __html: originalString }}
              ></p>
            </Reveal>
            <Reveal delay={2} duration={0.75}>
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
          <SectionHeading title="work" description="Featured projects" />
          <div
            className="bg-bgPureWhite rounded mb-16 overflow-hidden hover:bg-bgDark hover:text-textWhite cursor-pointer featureContainer"
            onClick={() => {
              router.push("/case-studies/merg");
            }}
          >
            <div className="md:flex md:flex-row xs:flex-col-reverse">
              <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                <div>
                  <h1 className="text-subHeading font-IBM w-9/12">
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
                  id="featureContainerImg"
                  style={{ transform: "scale(1.05)", transition: "0.7s ease" }}
                  src="/images/featuredWorkLogoMerg2.png"
                  alt="asdasd"
                />
              </div>
            </div>
          </div>
          <div
            className="bg-bgPureWhite rounded mb-16 overflow-hidden hover:bg-bgDark hover:text-textWhite cursor-pointer featureContainer"
            onClick={() => {
              router.push("/case-studies/worksheets");
            }}
          >
            <div className="md:flex md:flex-row xs:flex-col-reverse">
              <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                <div>
                  <h1 className="text-subHeading font-IBM w-9/12">
                    Refactoring the experience for dApp
                  </h1>
                  <p className="mt-2 text-textGrey text-body3 md:mb-0 xs:mb-2">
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
                  id="featureContainerImg"
                  style={{ transform: "scale(1.05)", transition: "0.7s ease" }}
                  src="/images/featuredWorkLogoWorksheet2.png"
                  alt="asdasd"
                />
              </div>
            </div>
          </div>
          <div
            className="bg-bgPureWhite rounded mb-16 overflow-hidden hover:bg-bgDark hover:text-textWhite cursor-pointer featureContainer"
            onClick={() => {
              router.push("/case-studies/sportsDapp");
            }}
          >
            <div className="md:flex md:flex-row xs:flex-col-reverse">
              <div className="p-8 flex flex-col justify-between md:w-5/12 xs:w-full">
                <div>
                  <h1 className="text-subHeading font-IBM w-9/12">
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
                  id="featureContainerImg"
                  style={{ transform: "scale(1.05)", transition: "0.7s ease" }}
                  src="/images/featuredWorkLogoDapp2.png"
                  alt="asdasd"
                />
              </div>
            </div>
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
          <SectionHeading
            title="Design Problems"
            description="I can help you with"
          />

          <div className="md:grid grid-cols-3 grid-rows-2 gap-6  xs:[&>*]:mb-6 md:[&>*]:mb-0">
            <div className=" bg-bgPureWhite p-8  ">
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
                Providing a 0-1 , Digital product with a focus on functionality,
                aesthetics, and user experience.
              </p>
            </div>
            <div className=" bg-bgPureWhite p-8  ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
              >
                <path
                  d="M24.0006 7.0391L23.7506 6.8652C21.0851 5.01101 18.469 3.51631 16.0224 2.43779C13.3556 1.2665 10.7913 0.544056 8.51717 0.447859C6.23768 0.353946 4.04754 0.886533 2.46969 2.46653L2.46927 2.46695C0.886824 4.04725 0.354426 6.23521 0.450596 8.5142C0.546767 10.791 1.26706 13.3554 2.44048 16.0196L2.44062 16.0199C3.51671 18.4685 5.01132 21.0821 6.86574 23.7503L7.03935 24.0001L6.86564 24.2498C5.01132 26.9156 3.51664 29.5293 2.43818 31.9781C1.26688 34.645 0.544442 37.2093 0.448288 39.4835C0.352123 41.7624 0.886761 43.9527 2.46696 45.5307L2.4676 45.5314C4.04543 47.1135 6.23544 47.646 8.51464 47.5498C10.7914 47.4537 13.3559 46.7334 16.02 45.56L16.0203 45.5598C18.469 44.4837 21.0849 42.9891 23.7504 41.1326L24.0004 40.9585L24.2505 41.1326C26.916 42.9891 29.5319 44.4837 31.9805 45.5598L31.9809 45.56C34.6451 46.7334 37.2093 47.4559 39.4858 47.5521C41.7651 47.6461 43.9533 47.1136 45.5337 45.5333C47.114 43.9529 47.6465 41.7625 47.5526 39.4854C47.4563 37.2089 46.7339 34.6447 45.5626 31.9803C44.4841 29.5291 42.9918 26.9154 41.1353 24.2476L40.9614 23.9977L41.1352 23.7479C42.9896 21.0821 44.4842 18.4685 45.5602 16.0199L45.5604 16.0196C46.7336 13.3558 47.454 10.7915 47.5526 8.51464C47.6465 6.23529 47.1141 4.0471 45.5337 2.46674C43.9534 0.886477 41.7654 0.35396 39.4838 0.447856C37.2073 0.544042 34.6454 1.26645 31.9785 2.43774L24.0006 7.0391ZM24.0006 7.0391L24.2505 6.86506M24.0006 7.0391L24.2505 6.86506M45.9608 16.1959C47.1472 13.5022 47.8881 10.8824 47.9897 8.53266C48.0866 6.18059 47.5396 3.85391 45.8431 2.15738L45.9608 16.1959ZM45.9608 16.1959C44.8713 18.675 43.3617 21.3132 41.4944 23.9977C43.364 26.6845 44.8713 29.3227 45.9631 31.8041C47.1472 34.4978 47.8904 37.1176 47.9897 39.4673C48.0866 41.8171 47.5396 44.1461 45.8431 45.8426C44.1465 47.5392 41.8198 48.0862 39.4678 47.9893C37.118 47.89 34.4982 47.1468 31.8045 45.9603C29.3255 44.8709 26.6849 43.3613 24.0004 41.4916C21.316 43.3613 18.6754 44.8709 16.1964 45.9603M45.9608 16.1959L16.1964 45.9603M16.1964 45.9603C13.5027 47.1468 10.8829 47.8877 8.5331 47.987M16.1964 45.9603L8.5331 47.987M24.2505 6.86506C26.9158 5.00876 29.5293 3.51643 31.9781 2.43792L24.2505 6.86506ZM30.5377 17.4634C28.5633 15.483 26.4704 13.6244 24.2706 11.8978L24.0005 11.6858L23.7304 11.8978C21.5299 13.6243 19.4364 15.4828 17.4612 17.4631C15.4818 19.4369 13.6263 21.5289 11.9006 23.7276L11.6886 23.9976L11.9005 24.2677C13.6263 26.4682 15.4842 28.5619 17.4639 30.5373C19.4383 32.5165 21.531 34.3741 23.7304 36.0999L24.0004 36.3118L24.2705 36.0999C26.4702 34.374 28.5632 32.5161 30.5378 30.5365C32.5172 28.5614 34.3748 26.468 36.1004 24.2677L36.3122 23.9976L36.1003 23.7276C34.3746 21.5289 32.517 19.437 30.5377 17.4634ZM30.5377 17.4634C30.5377 17.4635 30.5378 17.4635 30.5378 17.4635L30.228 17.7724L30.5369 17.4626C30.5372 17.4629 30.5374 17.4632 30.5377 17.4634ZM8.5331 47.987C6.18103 48.0862 3.85204 47.5392 2.15782 45.8403L8.5331 47.987ZM27.655 9.07972L27.16 9.40776L43.3756 8.33877L43.8127 8.35736C43.8127 8.35734 43.8127 8.35732 43.8127 8.3573C43.8828 6.70882 43.4773 5.70105 42.887 5.11258C42.2984 4.52107 41.29 4.11768 39.6411 4.18774C37.991 4.25545 35.9019 4.80032 33.4864 5.86323L33.483 5.86474C31.4566 6.77693 29.5075 7.85212 27.655 9.07972ZM6.50649 24C4.63915 21.3132 3.12957 18.675 2.0401 16.1959C0.853675 13.5022 0.112739 10.8824 0.0134855 8.53266C-0.0857677 6.18059 0.461279 3.85391 2.16012 2.15738C3.85435 0.460841 6.18334 -0.0862061 8.53541 0.0107389L6.50649 24ZM9.08259 20.3433L9.41077 20.8379L9.7861 20.3781C11.3673 18.4407 13.046 16.585 14.8158 14.8183L14.8164 14.8177C16.5845 13.0462 18.4417 11.3659 20.3808 9.78335L20.8408 9.40796L20.346 9.07981C18.4939 7.85141 16.5446 6.77614 14.5177 5.86467L14.5177 5.86466L14.5145 5.86324C12.099 4.80034 10.0099 4.25547 8.3599 4.18774C6.71023 4.11763 5.70038 4.52372 5.11227 5.11183C4.52427 5.69984 4.11803 6.70731 4.18819 8.35736C4.25824 10.0092 4.80291 12.0981 5.8636 14.5115L5.86359 14.5115L5.86513 14.515C6.77732 16.5429 7.8534 18.4906 9.08259 20.3433ZM9.78616 27.6174L9.41092 27.1574L9.08264 27.652C7.8524 29.5055 6.77555 31.4563 5.86282 33.485L5.86129 33.4885C4.80041 35.9023 4.25833 37.9908 4.18591 39.6397L4.18586 39.641C4.11818 41.2895 4.52145 42.3002 5.11302 42.8889C5.70113 43.4765 6.70846 43.8824 8.3578 43.8122C10.0073 43.7422 12.0985 43.1976 14.512 42.1369L14.5155 42.1353C16.5441 41.2225 18.4949 40.1457 20.3484 38.9155L20.8432 38.5871L20.383 38.2119C18.4439 36.6309 16.5868 34.9522 14.8186 33.1822L14.8182 33.1818C13.0475 31.4136 11.368 29.5564 9.78616 27.6174ZM43.8127 39.641C43.7451 37.9909 43.2002 35.9017 42.1372 33.486L42.1357 33.4827C41.2236 31.4549 40.1476 29.5049 38.9183 27.6521L38.59 27.1573L38.2147 27.6174C36.6329 29.5564 34.9534 31.4136 33.1827 33.1818L33.1822 33.1822C31.4141 34.953 29.5569 36.6325 27.6178 38.2143L26.6659 38.9908H27.7652C29.585 40.1897 31.4979 41.2412 33.4854 42.1353L33.4889 42.1368L43.8127 39.641ZM22.5013 22.1316H26.252V25.8823H22.5013V22.1316Z"
                  fill="#57705C"
                  stroke="white"
                  stroke-width="0.875"
                />
              </svg>
              <h1 className="text-subHeading font-IBM text-textBlack  mt-1">
                Design systems
              </h1>
              <p className="text-body3 text-textGrey mt-1">
                Building guidelines and components that ensure consistency and
                efficiency in creating user interfaces.
              </p>
            </div>
            <div className=" bg-bgPureWhite p-8  ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="49"
                height="50"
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
            <div className=" bg-bgPureWhite p-8  ">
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
                Designing user focused experiences & creating visually appealing
                and intuitive interfaces.
              </p>
            </div>
            <div className=" bg-bgPureWhite p-8  ">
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
                Creating interactive models to refine UI and gathering feedback
                before the final development.
              </p>
            </div>
          </div>

          {/* <div className="flex  gap-6 flex-wrap">
            <div className=" bg-bgDark text-center w-72 py-24 px-16 flex flex-col gap-y-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="57"
                height="56"
                className="mx-auto"
                viewBox="0 0 57 56"
                fill="none"
              >
                <path
                  d="M13.1002 18.8998C13.1002 17.2289 13.7639 15.6265 14.9454 14.445C16.1269 13.2636 17.7293 12.5998 19.4002 12.5998C21.0711 12.5998 22.6735 13.2636 23.855 14.445C25.0364 15.6265 25.7002 17.2289 25.7002 18.8998C25.7002 20.5707 25.0364 22.1731 23.855 23.3546C22.6735 24.5361 21.0711 25.1998 19.4002 25.1998C17.7293 25.1998 16.1269 24.5361 14.9454 23.3546C13.7639 22.1731 13.1002 20.5707 13.1002 18.8998ZM19.4002 9.7998C16.9867 9.7998 14.6721 10.7586 12.9655 12.4651C11.2589 14.1717 10.3002 16.4863 10.3002 18.8998C10.3002 21.3133 11.2589 23.6279 12.9655 25.3345C14.6721 27.0411 16.9867 27.9998 19.4002 27.9998C21.8137 27.9998 24.1283 27.0411 25.8349 25.3345C27.5414 23.6279 28.5002 21.3133 28.5002 18.8998C28.5002 16.4863 27.5414 14.1717 25.8349 12.4651C24.1283 10.7586 21.8137 9.7998 19.4002 9.7998ZM35.3238 42.4058C36.8302 43.0218 38.7258 43.3998 41.1002 43.3998C46.367 43.3998 49.279 41.5294 50.8134 39.3846C51.6139 38.2591 52.1158 36.9489 52.2722 35.5766C52.2862 35.4491 52.2955 35.3212 52.3002 35.193V34.9998C52.3002 34.4483 52.1916 33.9021 51.9805 33.3925C51.7694 32.883 51.4601 32.42 51.07 32.03C50.68 31.64 50.217 31.3306 49.7075 31.1195C49.1979 30.9084 48.6517 30.7998 48.1002 30.7998H35.1362C35.8082 31.6118 36.3122 32.561 36.6062 33.5998H48.1002C48.4715 33.5998 48.8276 33.7473 49.0901 34.0099C49.3527 34.2724 49.5002 34.6285 49.5002 34.9998V35.151L49.4862 35.291C49.379 36.1788 49.0517 37.0257 48.5342 37.755C47.6186 39.0402 45.6306 40.5998 41.1002 40.5998C39.0506 40.5998 37.5218 40.2806 36.3766 39.813C36.147 40.597 35.8138 41.4818 35.3238 42.4058ZM4.7002 36.3998C4.7002 34.9146 5.29019 33.4902 6.3404 32.44C7.3906 31.3898 8.81498 30.7998 10.3002 30.7998H28.5002C29.9854 30.7998 31.4098 31.3898 32.46 32.44C33.5102 33.4902 34.1002 34.9146 34.1002 36.3998V36.635C34.1002 36.663 34.1002 36.6994 34.0946 36.747C34.0605 37.3014 33.9809 37.8521 33.8566 38.3934C33.6186 39.4238 33.1454 40.8014 32.1906 42.1846C30.2278 45.0238 26.4366 47.5998 19.4002 47.5998C12.3638 47.5998 8.5726 45.0238 6.6098 42.1846C5.5761 40.6789 4.93157 38.9406 4.7338 37.125C4.71706 36.9621 4.70586 36.7987 4.7002 36.635V36.3998ZM7.5002 36.5678V36.6182L7.5198 36.8506C7.67151 38.1929 8.15032 39.4773 8.9142 40.5914C10.2778 42.5626 13.1366 44.7998 19.4002 44.7998C25.6638 44.7998 28.5226 42.5626 29.8862 40.5914C30.6503 39.4775 31.1291 38.1929 31.2806 36.8506C31.2898 36.7734 31.2954 36.6959 31.2974 36.6182L31.3002 36.5706V36.3998C31.3002 35.6572 31.0052 34.945 30.4801 34.4199C29.955 33.8948 29.2428 33.5998 28.5002 33.5998H10.3002C9.55759 33.5998 8.8454 33.8948 8.3203 34.4199C7.79519 34.945 7.5002 35.6572 7.5002 36.3998V36.5678ZM36.9002 20.9998C36.9002 19.8859 37.3427 18.8176 38.1303 18.03C38.918 17.2423 39.9863 16.7998 41.1002 16.7998C42.2141 16.7998 43.2824 17.2423 44.07 18.03C44.8577 18.8176 45.3002 19.8859 45.3002 20.9998C45.3002 22.1137 44.8577 23.182 44.07 23.9697C43.2824 24.7573 42.2141 25.1998 41.1002 25.1998C39.9863 25.1998 38.918 24.7573 38.1303 23.9697C37.3427 23.182 36.9002 22.1137 36.9002 20.9998ZM41.1002 13.9998C39.2437 13.9998 37.4632 14.7373 36.1504 16.0501C34.8377 17.3628 34.1002 19.1433 34.1002 20.9998C34.1002 22.8563 34.8377 24.6368 36.1504 25.9496C37.4632 27.2623 39.2437 27.9998 41.1002 27.9998C42.9567 27.9998 44.7372 27.2623 46.0499 25.9496C47.3627 24.6368 48.1002 22.8563 48.1002 20.9998C48.1002 19.1433 47.3627 17.3628 46.0499 16.0501C44.7372 14.7373 42.9567 13.9998 41.1002 13.9998Z"
                  fill="#57705C"
                />
              </svg>
              <h1 className="text-subHeading font-IBM text-textWhite uppercase">
                User testing
              </h1>
              <p className="text-captionSmall text-textGrey">
                From concept to launch, I specialize in providing top-notch
                product design services.{" "}
              </p>
            </div>
            <div className=" bg-bgDark text-center w-72 py-24 px-16 flex flex-col gap-y-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="57"
                height="56"
                viewBox="0 0 57 56"
                className="mx-auto"
                fill="none"
              >
                <path
                  d="M50.3233 20.1085C51.5226 17.3855 52.2716 14.7372 52.3743 12.3619C52.4723 9.98418 51.9193 7.63218 50.2043 5.91718C48.4893 4.20218 46.1373 3.64918 43.7573 3.74718L50.3233 20.1085ZM50.3233 20.1085C49.2219 22.6145 47.6959 25.2815 45.8083 27.9952C47.6983 30.7112 49.2219 33.3782 50.3256 35.8865C51.5226 38.6095 52.2739 41.2579 52.3743 43.6332C52.4723 46.0085 51.9193 48.3629 50.2043 50.0779C48.4893 51.7929 46.1373 52.3459 43.7596 52.2479C41.3843 52.1475 38.7359 51.3962 36.0129 50.1969C33.5069 49.0955 30.8376 47.5695 28.1239 45.6795C25.4103 47.5695 22.7409 49.0955 20.2349 50.1969M50.3233 20.1085L20.2349 50.1969M20.2349 50.1969C17.5119 51.3962 14.8636 52.1452 12.4883 52.2455M20.2349 50.1969L12.4883 52.2455M34.729 21.3932C32.7332 19.3914 30.6177 17.5126 28.3941 15.7674L28.124 15.5554L27.8539 15.7673C25.6297 17.5125 23.5134 19.3911 21.5169 21.3928C19.516 23.388 17.6406 25.5026 15.8961 27.7251L15.6842 27.9951L15.896 28.2652C17.6405 30.4895 19.5185 32.6059 21.5196 34.6025C23.5154 36.6032 25.6307 38.4809 27.8539 40.2254L28.1239 40.4373L28.394 40.2254C30.6175 38.4808 32.7331 36.6028 34.729 34.6018C36.7298 32.6054 38.6076 30.4893 40.3519 28.2652L40.5637 27.9951L40.3518 27.7251C38.6073 25.5026 36.7296 23.3881 34.729 21.3932ZM34.729 21.3932C34.729 21.3932 34.7291 21.3932 34.7291 21.3933L34.4193 21.7022L34.7282 21.3924C34.7284 21.3926 34.7287 21.3929 34.729 21.3932ZM12.4883 52.2455C10.1106 52.3459 7.75627 51.7929 6.0436 50.0755L12.4883 52.2455ZM31.8209 12.9188L31.3259 13.2469L47.7099 12.1659L48.147 12.1844C48.147 12.1844 48.147 12.1844 48.147 12.1844C48.2179 10.5182 47.8079 9.5008 47.2121 8.90728C46.6182 8.31093 45.6004 7.90363 43.935 7.9744C42.2678 8.04282 40.1566 8.59338 37.7151 9.66773L37.7117 9.66924C35.6634 10.5912 33.6933 11.678 31.8209 12.9188ZM27.8741 10.6723L28.1241 10.8462L28.374 10.6722C31.0685 8.79554 33.7108 7.28681 36.1865 6.19642C38.8829 5.01214 41.4734 4.28158 43.7755 4.1843C46.0828 4.08935 48.2962 4.62781 49.8949 6.22654C51.4937 7.82537 52.0321 10.0389 51.9371 12.3438C51.8375 14.6463 51.109 17.2391 49.9229 19.9322L49.9227 19.9325C48.8348 22.408 47.3238 25.0504 45.4491 27.7454L45.2753 27.9952L45.4492 28.2451C47.326 30.9421 48.8347 33.5845 49.9251 36.0626C51.1092 38.7563 51.8398 41.3491 51.9371 43.6512C52.0321 45.9539 51.4937 48.1697 49.8949 49.7685C48.2961 51.3673 46.0826 51.9057 43.7776 51.8107C41.4756 51.7134 38.8829 50.9828 36.1893 49.7965L36.189 49.7963C33.7134 48.7084 31.0687 47.1973 28.374 45.3205L28.1239 45.1464L27.8739 45.3205C25.1792 47.1973 22.5345 48.7084 20.0589 49.7963L20.0586 49.7965C17.3651 50.9828 14.7722 51.7112 12.4698 51.8084C10.165 51.9057 7.94966 51.3672 6.35338 49.7666L6.35275 49.766C4.75409 48.1695 4.21347 45.9538 4.31071 43.6493C4.40795 41.3495 5.13854 38.7565 6.32284 36.0601C7.41317 33.5845 8.92421 30.9421 10.7988 28.2473L10.9725 27.9976L10.7989 27.7478C8.92412 25.0504 7.41308 22.408 6.32513 19.9325L6.32499 19.9322C5.13866 17.2387 4.4103 14.6458 4.31305 12.3434C4.2158 10.0388 4.75415 7.82552 6.35509 6.22675L6.35551 6.22633C7.95178 4.62788 10.1673 4.08934 12.4723 4.1843C14.772 4.28158 17.3648 5.01211 20.061 6.19629C22.5346 7.28669 25.1793 8.79782 27.8741 10.6723ZM13.0477 24.2984L13.3759 24.793L13.7512 24.3331C15.3497 22.3745 17.0468 20.4986 18.836 18.7125L18.8366 18.7119C20.6241 16.921 22.5016 15.2223 24.4619 13.6225L24.9219 13.2471L24.4271 12.9189C22.555 11.6773 20.5848 10.5904 18.536 9.66917L18.536 9.66916L18.5328 9.66774C16.0913 8.5934 13.9801 8.04283 12.313 7.9744C10.6462 7.90357 9.62683 8.3139 9.03358 8.90716C8.44042 9.50031 8.02994 10.5173 8.10083 12.1844C8.17161 13.8535 8.72198 15.9645 9.79408 18.4039L9.79406 18.4039L9.79561 18.4073C10.7176 20.4571 11.8053 22.4258 13.0477 24.2984ZM13.7513 31.6573L13.376 31.1973L13.0478 31.6919C11.8043 33.5653 10.7158 35.5371 9.79327 37.5877L9.79175 37.5912C8.71945 40.031 8.1717 42.1416 8.09852 43.8077L8.09847 43.8089C8.0301 45.4742 8.43741 46.4944 9.03395 47.0883C9.62716 47.6812 10.644 48.0915 12.3109 48.0206C13.9775 47.9499 16.0908 47.3995 18.5303 46.3274L18.5338 46.3258C20.5843 45.4032 22.5561 44.3148 24.4295 43.0714L24.9243 42.743L24.4641 42.3678C22.5038 40.7695 20.6263 39.0723 18.8388 37.283L18.8384 37.2826C17.0483 35.4951 15.3504 33.6175 13.7513 31.6573ZM48.1471 43.8089C48.0787 42.1417 47.5282 40.0303 46.4537 37.5886L46.4523 37.5854C45.5303 35.5357 44.4427 33.5647 43.2002 31.692L42.8719 31.1972L42.4966 31.6573C40.8975 33.6175 39.1996 35.4951 37.4095 37.2826L37.409 37.2831C35.6215 39.0732 33.744 40.7711 31.7837 42.3702L30.8318 43.1467H31.9311C33.7708 44.3589 35.7047 45.422 37.7141 46.3259L37.7176 46.3274C40.157 47.3995 42.2704 47.9499 43.937 48.0206L48.1471 43.8089ZM26.6038 26.104H30.4048V29.905H26.6038V26.104Z"
                  fill="#57705C"
                  stroke="black"
                  stroke-width="0.875"
                />
              </svg>
              <h1 className="text-subHeading font-IBM text-textWhite uppercase">
                DESIGN SYSTEMS
              </h1>
              <p className="text-captionSmall text-textGrey">
                From concept to launch, I specialize in providing top-notch
                product design services.{" "}
              </p>
            </div>
          </div> */}
        </section>
      </div>
    </>
  );
};

export default Home;
