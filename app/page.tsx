import Image from "next/image";
import { DEFAULT_MARGIN } from "./styles/constants";
import Link from "next/link";
import ClientCarousel from "@/components/ClientCarousel";

const Home = () => {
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

  return (
    <>
      <div className="bg-bgGrey1">
        {/* HERO SECTION */}
        <section
          className={`${DEFAULT_MARGIN} mx-auto text-center pt-56 pb-48 `}
        >
          <Image
            src="/images/landingAnimation.gif"
            width={0}
            height={0}
            sizes="100"
            style={{
              width: "45rem",
              height: "auto",
              mixBlendMode: "exclusion",
              position: "absolute",
              opacity: ".12",

              top: "3rem",
              left: 0,
              right: 0,
              marginLeft: "auto",
              marginRight: "auto",
            }}
            alt="heroImage"
          />
          <div>
            <h1 className="font-karla text-[6rem] tracking-[-0.18rem] font-extralight leading-[6rem] ">
              Simplifying Design,
              <br />
              Amplifying <span className="font-bold text-[7rem] ">Impact.</span>
            </h1>
            <p className="text-[1.25rem] pt-12 w-9/12 mx-auto font-light">
              Abhishek is a digital designer who loves to design innovative and
              user centric experiences for digital products and services.
            </p>
            <button className="mt-12 p-3 w-36 text-button text-textWhite bg-brandPrimary rounded-sm">
              View work
            </button>
          </div>
        </section>
      </div>

      {/* FEATURED WORK */}
      <section className={`${DEFAULT_MARGIN} mx-auto mt-24`}>
        <h1 className="text-heading1 font-karla text-center mb-12">
          Featured Work
        </h1>

        <div className="flex px-24 py-12 border border-bgGrey2 gap-12 items-center justify-between">
          <div className="w-6/12">
            <h1 className="text-heading1 font-karla pb-4">
              Virtual Collaboration Experience
            </h1>
            <div className="flex gap-2">
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Research</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">IA</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Product Design</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Prototyping</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">UX</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Copywriting</p>
              </div>
            </div>
          </div>
          <div className="w-6/12">
            <Link href={"/case-studies/merg"}>
              <Image
                src="/images/featured1.png"
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "100%" }}
                alt="heroImage"
              />
            </Link>
          </div>
        </div>
        <div className="flex px-24 py-12 border border-bgGrey2 gap-12 items-center mt-6 justify-between">
          <div className="w-6/12">
            <Link href={"/case-studies/merg"}>
              <Image
                src="/images/featured2.png"
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "100%" }}
                alt="heroImage"
              />
            </Link>
          </div>
          <div className="w-5/12">
            <h1 className="text-heading1 font-karla pb-4">
              Online Study Platform
            </h1>
            <div className="flex gap-2">
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Research</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">IA</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Product Design</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Prototyping</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">UX</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Copywriting</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex px-24 py-12 border border-bgGrey2 gap-12 items-center mt-6">
          <div className="w-6/12">
            <h1 className="text-heading1 font-karla pb-4">
              Blockchain Mobile App
            </h1>
            <div className="flex gap-2">
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Illustration</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">IA</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Mobile Design</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Prototyping</p>
              </div>
              <div className="px-4 py-2 border border-brandSecondary2 rounded-[0.125rem]">
                <p className="text-caption text-brandPrimary">Fantasy App</p>
              </div>
            </div>
          </div>
          <div className="w-6/12">
            <Link href={"/case-studies/merg"}>
              <Image
                src="/images/featured3.png"
                width={0}
                height={0}
                sizes="100"
                style={{ width: "100%", height: "100%" }}
                alt="heroImage"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* CLIENT SAYS */}
      <section className="flex h-[50rem]">
        <div className="bg-brandPrimary w-6/12 flex justify-center items-center">
          <h1 className="font-karla text-textWhite w-3/12 text-[5rem] tracking-[-0.15rem] font-light leading-[5rem]">
            What My Clients Say
          </h1>
        </div>
        <div className="bg-bgGrey1 w-6/12 flex flex-col justify-center items-center pt-12">
          <ClientCarousel />
        </div>
      </section>

      {/* 5 STEP PROCESS */}
      {/* <section className={`${DEFAULT_MARGIN} mx-auto mt-32 text-center `}>
        <h1 className="text-textBlack text-heading1 font-karla mb-16">
          My 5 step process to make your idea a{" "}
          <span className="text-brandPrimary">Reality.</span>
        </h1>

        {FIVE_STEP_PROCESS.map(({ heading, content }, index) => {
          return (
            <div
              key={index}
              className="flex items-center justify-center text-left mb-24"
            >
              <div className={` text-textWhite  rounded-full w-2/12 `}>
                <h1 className="bg-bgBlack font-karla text-temp w-32 h-32 rounded-full flex justify-center items-center">
                  {index + 1}
                </h1>
              </div>
              <div className="w-8/12">
                <h1 className="text-black text-heading3 font-karla mb-4">
                  {heading}
                </h1>
                <p className="text-black text-body2 ">{content}</p>
              </div>
            </div>
          );
        })}
      </section> */}

      <div className="bg-bgBlack">
        <div className="py-6 flex flex-col justify-center sm:py-12 text-textWhite">
          <h1 className="text-heading1 text-center font-karla mb-16 mt-24">
            My 5 step process to make your idea a{" "}
            <span className="text-brandSecondary1">Reality.</span>
          </h1>
          <div className="py-3 sm:max-w-xl sm:mx-auto w-full px-2 sm:px-0 xl:max-w-[75rem]">
            <div className="relative text-gray-700 antialiased text-sm font-semibold">
              <div className="hidden sm:block w-[0.0625rem] bg-brandPrimary absolute h-[74rem] left-1/2 transform -translate-x-1/2"></div>

              <div className="mt-6 sm:mt-0 sm:mb-12 h-[16.25rem]">
                <div className="flex flex-col sm:flex-row ">
                  <div className="flex justify-end w-full mx-auto">
                    <div className="w-full sm:w-1/2 sm:pl-8">
                      <h1 className="text-heading3 font-karla mb-4 mt-[-1rem]">
                        Empathize & Research
                      </h1>
                      <p className="text-textGrey text-body3 ">
                        My process begins with a brief stakeholder interview to
                        gain insights into the product, followed by thorough
                        market research and an in-depth analysis of user needs
                        and pain points.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-full bg-supportOrange outline outline-8 outline-[#272727] w-4 h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                </div>
              </div>

              <div className="mt-6 sm:mt-0 sm:mb-12 h-[16.25rem]">
                <div className="flex flex-col sm:flex-row ">
                  <div className="flex justify-start w-full mx-auto items-center ">
                    <div className="w-full sm:w-1/2 sm:pr-8">
                      <div className="w-full sm:pl-8 ">
                        <h1 className=" text-heading3 font-karla mb-4 text-right mt-[-1rem]">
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
                  <div className="rounded-full bg-supportBlue outline outline-8 outline-[#272727] w-4 h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                </div>
              </div>

              <div className="mt-6 sm:mt-0 h-[16.25rem]">
                <div className="flex flex-col sm:flex-row ">
                  <div className="flex justify-end w-full mx-auto items-center">
                    <div className="w-full sm:w-1/2 sm:pl-8">
                      <div className="w-full">
                        <h1 className=" text-heading3 font-karla mb-4 mt-[-1rem]">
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
                  <div className="rounded-full bg-supportRed outline outline-8 outline-[#272727] w-4 h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                </div>
              </div>

              <div className="mt-6 sm:mt-0 sm:mb-12 h-[16.25rem]">
                <div className="flex flex-col sm:flex-row ">
                  <div className="flex justify-start w-full mx-auto items-center">
                    <div className="w-full sm:w-1/2 sm:pr-8">
                      <div className="w-full sm:pl-8 ">
                        <h1 className=" text-heading3 font-karla mb-4 text-right mt-[-1rem]">
                          Design Handoff
                        </h1>
                        <p className="text-textGrey text-body3 text-right">
                          Once we are done with the visuals, I prepare the final
                          design of the product for development and handoff the
                          deliverables.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-full bg-supportGreen outline outline-8 outline-[#272727] w-4  h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                </div>
              </div>

              <div className="mt-6 sm:mt-0 sm:mb-12 h-[16.25rem]">
                <div className="flex flex-col sm:flex-row ">
                  <div className="flex justify-end w-full mx-auto items-center ">
                    <div className="w-full sm:w-1/2 sm:pr-8 ">
                      <div className="w-full sm:pl-8">
                        <h1 className=" text-heading3 font-karla mb-4 mt-[-1rem]">
                          Test & Improvise
                        </h1>
                        <p className="text-textGrey text-body3 ">
                          After the product launch, my role persists as I
                          rigorously test, review, and enhance the product based
                          on user feedback.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-full bg-supportGreen outline outline-8 outline-[#272727] w-4  h-4 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
