"use client";

import Image from "next/image";

import { DEFAULT_MARGIN } from "./styles/constants";
import Link from "next/link";

import { Reveal, Scan, Slide } from "@/components/Animations";
import { useEffect } from "react";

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

const CLIENTS_INFO = [
  {
    text: "Abhishek is a self-starter and has a strong understanding of current design best practices.<br/><br/> I would gladly hire him again for future design projects!",
    author: "Aayush T.",
    company: "CTO (Aphelia Innovations)",
    id: 0,
  },
  {
    text: `Abhishek was very open to communication & collaboration. His work was excellent and turned out very well. <br/> <br/> I am definitely going to use his services again in the future. <br/> <br/> Highly Recommend!`,
    author: "Puneet K.",
    company: "SDE (Dealshare)",
    id: 1,
  },
];

const Home = () => {
  useEffect(() => {
    // const carousel = document.getElementsByClassName("slide-track")[0];
    const carousel = Array.from(
      document.getElementsByClassName(
        "slide-track"
      ) as HTMLCollectionOf<HTMLElement>
    )[0];
    const slides = document.querySelectorAll(".slides");
    const slideBadge = document.querySelectorAll(".slideBadge");

    slides.forEach((element) => {
      element.addEventListener("mouseover", () => {
        carousel.style.animationPlayState = "paused";

        slideBadge.forEach((badge: any) => {
          badge.style.color = "#BDD1C2";
        });
      });

      element.addEventListener("mouseout", () => {
        carousel.style.animationPlayState = "running";
        slideBadge.forEach((badge: any) => {
          badge.style.color = "#57705C";
        });
      });
    });
  }, []);
  const originalString =
    "A digital designer driven by a passion for crafting innovative and user-centric experiences in digital products and services.";

  return (
    <>
      <div className="bg-bgLight">
        {/* HERO SECTION */}
        <section className={`${DEFAULT_MARGIN} mx-auto  pt-56 pb-48 `}>
          <div className="flex justify-between ">
            <div className="relative mt-24">
              <div className="flex flex-col justify-start">
                <h1 className="font-IBM text-headingLarge text-brandPrimary relative overflow-hidden whitespace-nowrap   uppercase animate-[typeWriter_1.5s_steps(30,end)_1] inline-block">
                  Simplifying Design<span className="ml-[-0.3rem]">,</span>
                </h1>

                <h1
                  className="font-IBM text-headingLarge text-brandPrimary relative overflow-hidden whitespace-nowrap uppercase animate-[typeWriter_1.5s_steps(30,end)_1] inline-block"
                  style={{
                    animationDelay: "1s",
                    animationFillMode: "backwards",
                  }}
                >
                  Amplifying Impact <span className="ml-[-2rem]">.</span>
                </h1>
              </div>

              <div className="w-[56%] relative">
                <div className="border border-1 mt-4 animate-[typeWriter_350ms_steps(120,end)_1_1900ms_backwards]"></div>
              </div>

              <Reveal delay={2} duration={0.75}>
                <p className="text-body3 mt-6 w-6/12 text-textGrey">
                  {originalString}
                </p>
              </Reveal>
              <Reveal delay={2} duration={0.75}>
                <button
                  className="mt-12 p-2 w-28 text-caption text-brandPrimary bg-brandSecondary2 rounded-sm hover:bg-bgBlack hover:text-textWhite transition"
                  onClick={() => {
                    window.scrollTo(0, 900);
                  }}
                >
                  View work
                </button>
              </Reveal>
            </div>

            <div className="planetContainer">
              <div className="planet"></div>
              <div className="orbit">
                <div className="moon"></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* FEATURED WORK */}

      <div className="bg-bgGrey1 overflow-x-hidden">
        <section className={`${DEFAULT_MARGIN} mx-auto text-textWhite pt-48`}>
          <Reveal>
            <h1 className="text-headingMedium uppercase text-brandPrimary font-IBM text-center mb-12">
              Featured Work
            </h1>
          </Reveal>
        </section>
        {/* new one */}
        <Reveal>
          <div>
            <div className="flex gap-24 mb-32 flex-wrap w-[215rem] relative slide-track">
              <Link href={"/case-studies/merg"}>
                <div className="flex items-center justify-between px-24 ml-24 gap-6 mb-32 bg-bgLight rounded w-[60rem] h-[28.5rem] slides hover:bg-bgBlack hover:text-textWhite">
                  <div className="w-5/12">
                    <h1 className="text-headingMedium font-IBM">MERG</h1>

                    <p className="text-body3 text-textGrey w-9/12 mt-3">
                      A platform for businesses that revolutionize the way of
                      collaboration between the users.
                    </p>

                    <div className="flex gap-4 mt-4">
                      <div className="px-4 py-2 border border-brandSecondary2 text-brandPrimary text-caption rounded-[0.125rem] slideBadge">
                        Fintech
                      </div>
                      <div className="px-4 py-2 border border-brandSecondary2 text-brandPrimary text-caption rounded-[0.125rem] slideBadge">
                        Product Design
                      </div>
                    </div>
                  </div>
                  <div className="w-7/12">
                    <Image
                      src="/images/mergDashboard2.png"
                      width={0}
                      height={0}
                      sizes="100"
                      style={{ width: "100%" }}
                      alt="heroImage"
                    />
                  </div>
                </div>
              </Link>

              <Link href={"/case-studies/worksheets"}>
                <div className="flex items-center justify-between px-24  gap-6 mb-32 bg-bgLight rounded w-[60rem] h-[28.5rem] slides hover:bg-bgBlack hover:text-textWhite">
                  <div className="w-7/12">
                    <Image
                      src="/images/featured2.png"
                      width={0}
                      height={0}
                      sizes="100"
                      style={{ width: "100%" }}
                      alt="heroImage"
                    />
                  </div>
                  <div className="w-5/12 text-right">
                    <h1 className="text-headingMedium font-IBM">WORKSHEETS</h1>

                    <p className="text-body3 text-textGrey  mt-3">
                      An Edutech based startup
                      <br /> that provides a simplified
                      <br /> E-learning experience to <br />
                      students.
                    </p>

                    <div className="flex gap-4 mt-4 justify-end">
                      <div className="px-4 py-2 border border-brandSecondary2 text-brandPrimary text-caption rounded-[0.125rem] slideBadge">
                        Edutech
                      </div>
                      <div className="px-4 py-2 border border-brandSecondary2 text-brandPrimary text-caption rounded-[0.125rem] slideBadge">
                        Web App
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              <Link href={"/case-studies/sportsDapp"}>
                <div className="flex items-center justify-between px-24  gap-6 mb-32 bg-bgLight rounded w-[60rem] h-[28.5rem] slides hover:bg-bgBlack hover:text-textWhite">
                  <div className="w-5/12">
                    <h1 className="text-headingMedium font-IBM">SPORTS DAPP</h1>

                    <p className="text-body3 text-textGrey w-12/12 mt-3">
                      Sports dApp is a decentralized betting, ticketing, and
                      rewards platform that allows sports fans to attend and bet
                      on their favorite professional sporting events.
                    </p>

                    <div className="flex gap-4 mt-4">
                      <div className="px-4 py-2 border border-brandSecondary2 text-brandPrimary text-caption rounded-[0.125rem] slideBadge">
                        Blockchain
                      </div>
                      <div className="px-4 py-2 border border-brandSecondary2 text-brandPrimary text-caption rounded-[0.125rem] slideBadge">
                        Mobile App
                      </div>
                    </div>
                  </div>
                  <div className="w-7/12">
                    <Image
                      src="/images/featured3.png"
                      width={0}
                      height={0}
                      sizes="100"
                      style={{ width: "100%" }}
                      alt="heroImage"
                    />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="bg-bgLight">
        <div className="py-6 flex flex-col justify-center sm:py-12 text-textWhite">
          <Reveal>
            <h1 className="text-headingMedium text-brandPrimary text-center font-IBM mb-16 mt-24 uppercase">
              My 5 step process to make your idea a Reality.
            </h1>
          </Reveal>
          <div className="py-3 sm:max-w-xl sm:mx-auto w-full px-2 sm:px-0 xl:max-w-[75rem]">
            <div className="relative text-gray-700 antialiased text-sm font-semibold">
              <div className="hidden sm:block w-[0.0625rem] bg-brandPrimary absolute h-[74rem] left-1/2 transform -translate-x-1/2"></div>

              <Slide direction="right">
                <div className="mt-6 sm:mt-0 sm:mb-12 h-[16.25rem]">
                  <div className="flex flex-col sm:flex-row ">
                    <div className="flex justify-end w-full mx-auto">
                      <div className="w-full sm:w-1/2 sm:pl-8">
                        <h1 className="text-subHeading uppercase text-textBlack font-IBM mb-2 mt-[-1rem]">
                          Empathize & Research
                        </h1>
                        <p className="text-textGrey text-body3">
                          My process begins with a brief stakeholder interview
                          to gain insights into the product, followed by
                          thorough market research and an in-depth analysis of
                          user needs and pain points.
                        </p>
                      </div>
                    </div>
                    <div className="rounded-full bg-supportOrange outline outline-8 outline-bgLight w-4 h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                  </div>
                </div>
              </Slide>

              <Slide direction="left">
                <div className="mt-6 sm:mt-0 sm:mb-12 h-[16.25rem]">
                  <div className="flex flex-col sm:flex-row ">
                    <div className="flex justify-start w-full mx-auto items-center ">
                      <div className="w-full sm:w-1/2 sm:pr-8">
                        <div className="w-full sm:pl-8 ">
                          <h1 className=" text-subHeading uppercase text-textBlack font-IBM mb-2 text-right mt-[-1rem]">
                            Ideate
                          </h1>
                          <p className="text-textGrey text-body3 text-right">
                            After gaining a deep understanding of the product, I
                            set strategic business objectives, commence ideation
                            for product features, and estimate project scope.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-full bg-supportBlue outline outline-8 outline-bgLight w-4 h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                  </div>
                </div>
              </Slide>

              <Slide direction="right">
                <div className="mt-6 sm:mt-0 h-[16.25rem]">
                  <div className="flex flex-col sm:flex-row ">
                    <div className="flex justify-end w-full mx-auto items-center">
                      <div className="w-full sm:w-1/2 sm:pl-8">
                        <div className="w-full">
                          <h1 className=" text-subHeading uppercase text-textBlack font-IBM mb-2 mt-[-1rem]">
                            Visual Design & prototype
                          </h1>
                          <p className="text-textGrey text-body3 ">
                            After deconstructing initial concepts into detailed
                            wireframes and flows, I refine the product's visual
                            identity to enhance the overall user experience.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-full bg-supportRed outline outline-8 outline-bgLight w-4 h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                  </div>
                </div>
              </Slide>

              <Slide direction="left">
                <div className="mt-6 sm:mt-0 sm:mb-12 h-[16.25rem]">
                  <div className="flex flex-col sm:flex-row ">
                    <div className="flex justify-start w-full mx-auto items-center">
                      <div className="w-full sm:w-1/2 sm:pr-8">
                        <div className="w-full sm:pl-8 ">
                          <h1 className=" text-subHeading uppercase text-textBlack font-IBM mb-2 text-right mt-[-1rem]">
                            Design Handoff
                          </h1>
                          <p className="text-textGrey text-body3 text-right">
                            Once we are done with the visuals, I prepare the
                            final design of the product for development and
                            handoff the deliverables.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-full bg-supportGreen outline outline-8 outline-bgLight w-4  h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                  </div>
                </div>
              </Slide>

              <Slide direction="right">
                <div className="mt-6 sm:mt-0 sm:mb-12 h-[16.25rem]">
                  <div className="flex flex-col sm:flex-row ">
                    <div className="flex justify-end w-full mx-auto items-center ">
                      <div className="w-full sm:w-1/2 sm:pr-8 ">
                        <div className="w-full sm:pl-8">
                          <h1 className=" text-subHeading uppercase text-textBlack font-IBM mb-2 mt-[-1rem]">
                            Test & Improvise
                          </h1>
                          <p className="text-textGrey text-body3 ">
                            After the product launch, my role persists as I
                            rigorously test, review, and enhance the product
                            based on user feedback.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-full bg-supportGreen outline outline-8 outline-bgLight w-4  h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                  </div>
                </div>
              </Slide>
            </div>
          </div>
        </div>
      </div>

      {/* CLIENT SAYS */}

      <div className="bg-brandPrimary">
        <section className={`${DEFAULT_MARGIN} mx-auto pt-32 pb-48 `}>
          <Reveal>
            <h1 className="font-IBM text-center text-headingMedium uppercase text-brandSecondary2">
              Words from past clients
            </h1>
          </Reveal>

          <div className="flex gap-6 mt-24">
            {CLIENTS_INFO.map((currentSlide, idx) => {
              return (
                <div key={idx} className={`p-20 w-8/12  bg-bgPureWhite `}>
                  <div>
                    <Scan>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M3.99998 22.3999C3.36346 22.3999 2.75301 22.147 2.30292 21.697C1.85283 21.2469 1.59998 20.6364 1.59998 19.9999V7.9999C1.59998 6.30252 2.27426 4.67465 3.47449 3.47442C4.67473 2.27418 6.30259 1.5999 7.99998 1.5999V3.1999C6.72694 3.1999 5.50604 3.70561 4.60586 4.60579C3.70569 5.50596 3.19998 6.72686 3.19998 7.9999V12.7999H8.79998C9.4365 12.7999 10.0469 13.0528 10.497 13.5028C10.9471 13.9529 11.2 14.5634 11.2 15.1999V19.9999C11.2 20.6364 10.9471 21.2469 10.497 21.697C10.0469 22.147 9.4365 22.3999 8.79998 22.3999H3.99998ZM15.2 22.3999C14.5635 22.3999 13.953 22.147 13.5029 21.697C13.0528 21.2469 12.8 20.6364 12.8 19.9999V7.9999C12.8 6.30252 13.4743 4.67465 14.6745 3.47442C15.8747 2.27418 17.5026 1.5999 19.2 1.5999V3.1999C17.9269 3.1999 16.706 3.70561 15.8059 4.60579C14.9057 5.50596 14.4 6.72686 14.4 7.9999V12.7999H20C20.6365 12.7999 21.2469 13.0528 21.697 13.5028C22.1471 13.9529 22.4 14.5634 22.4 15.1999V19.9999C22.4 20.6364 22.1471 21.2469 21.697 21.697C21.2469 22.147 20.6365 22.3999 20 22.3999H15.2Z"
                          fill="#272727"
                        />
                      </svg>
                    </Scan>
                    <div className="h-[28rem]">
                      <Scan delay={0.6} duration={0.7}>
                        <p
                          dangerouslySetInnerHTML={{
                            __html: currentSlide.text,
                          }}
                          className="text-black text-body2 mt-6 h-[20rem]"
                        ></p>
                      </Scan>

                      <Scan delay={0.8}>
                        <div className="mt-16">
                          <p className="font-IBM font-bold">
                            {" "}
                            {currentSlide.author}
                          </p>
                          <p className="text-textGrey text-body3">
                            {" "}
                            {currentSlide.company}
                          </p>
                        </div>
                      </Scan>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
