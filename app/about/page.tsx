import Image from "next/image";
import { DEFAULT_MARGIN } from "../styles/constants";
import { Reveal, Slide } from "@/components/Animations";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

const About = () => {
  return (
    <>
      <div className="bg-bgPureWhite">
        {/* HERO SECTION */}
        <section
          className={`${DEFAULT_MARGIN} mx-auto flex pt-56 pb-40 justify-between items-center`}
        >
          <div className="flex md:flex-row xs:flex-col gap-4">
            <div className="md:w-8/12 ">
              <div className="shadow-defaultBoxShadow rounded-defaultBorderRadius p-4 pb-0">
                <Reveal>
                  <h5
                    className={`${"text-brandPrimary "} text-brandPrimary text-headingSmall uppercase `}
                  >
                    Hello, I am
                  </h5>
                </Reveal>

                <Reveal delay={0.4}>
                  <h1 className="text-headingMedium text-[24px]  font-primary text-textBlack">
                    Abhishek.
                  </h1>
                </Reveal>
              </div>

              <div className="shadow-defaultBoxShadow rounded-defaultBorderRadius  mt-4 p-4">
                <Reveal delay={0.5}>
                  <h5 className={`text-brandPrimary font-primary text-body1`}>
                    I solve design problems for digital products.
                  </h5>
                </Reveal>
                <Reveal delay={0.6}>
                  <p className="text-body3   mt-2 text-textGrey">
                    Armed with an engineering background, I channel my passion
                    for Human-Computer Interaction into crafting highly
                    interactive prototypes, wireframes, and UI designs, I thrive
                    on tackling intricate problems with a solution-oriented
                    approach.
                  </p>
                </Reveal>
              </div>

              <div className="flex mt-4 justify-between gap-4">
                <Link
                  href="mailto:abgautam.design@gmail.com"
                  className=" shadow-defaultBoxShadow rounded-defaultBorderRadius  text-brandPrimary  w-7/12 p-4 bg-bgLight hover:bg-bgDark hover:text-textWhite cursor-pointer border border-brandPrimary"
                >
                  <Reveal delay={0.7}>
                    <div className="flex items-center gap-3">
                      <Image
                        className="mt-1"
                        src="/svgs/openToWork.svg"
                        width={16}
                        height={16}
                        // style={{ width: "100%" }}
                        alt="hero"
                      />
                      <h5 className={`font-primary  text-body1  `}>
                        Open to work for
                      </h5>
                    </div>
                  </Reveal>

                  <Reveal delay={0.8}>
                    <p
                      className="text-body3   text-textGrey mt-2"
                      style={{ wordSpacing: "2px" }}
                    >
                      UI/UX | Product Design | Landing Pages
                    </p>
                  </Reveal>
                </Link>
                <div className="shadow-defaultBoxShadow rounded-defaultBorderRadius  w-5/12 p-4">
                  <Reveal delay={0.9}>
                    <h5 className={` text-brandPrimary font-primary  text-body1`}>
                      Based in
                    </h5>
                  </Reveal>
                  <Reveal delay={1}>
                    <p className="text-body3  text-textGrey mt-2">
                      Ghaziabad, NCR
                    </p>
                  </Reveal>
                </div>
              </div>
            </div>
            <div className="md:w-[40%] shadow-defaultBoxShadow rounded-defaultBorderRadius overflow-hidden">
              <Reveal delay={1.1}>
                <Image
                  src="/images/hero.png"
                  width={0}
                  height={0}
                  style={{ width: "100%" }}
                  alt="hero"
                />
              </Reveal>
            </div>
          </div>
        </section>
      </div>

      <div className="bg-bgDark">
        <section
          className={`${DEFAULT_MARGIN}   mx-auto pt-32 pb-48 text-textWhite`}
        >
          <Reveal>
            <SectionHeading title="Philosophy" description="I believe in" />
          </Reveal>

          <div className="md:grid grid-cols-3 grid-rows-1 gap-6  xs:[&>*]:mb-6 md:[&>*]:mb-0">
            <div className=" bg-UIBlack  p-6 flex flex-col gap-y-2 shadow-defaultBoxShadow rounded-defaultBorderRadius ">
              <Reveal>
                <div>
                  <h1 className="text-subHeading text-textWhite font-primary ">
                    Simplicity
                  </h1>
                  <p className="text-body3 text-textGrey w-11/12">
                    I believe in the beauty of simplicity. My philosophy is
                    crafting solutions that are clean, intuitive, effective and
                    that creates an impact.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-UIBlack  p-6 flex flex-col gap-y-2 shadow-defaultBoxShadow rounded-defaultBorderRadius ">
              <Reveal>
                <div>
                  <h1 className="text-subHeading font-primary text-textWhite ">
                    Usabililty
                  </h1>
                  <p className="text-body3 text-textGrey w-11/12">
                    In order to make sure that the end user's experience is
                    seamless, efficient, and intuitive. I prioritize usability
                    over aesthetics in design tradeoffs.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className=" bg-UIBlack  p-6 flex flex-col gap-y-2 shadow-defaultBoxShadow rounded-defaultBorderRadius ">
              <Reveal>
                <div>
                  <h1 className="text-subHeading font-primary text-textWhite ">
                    Improvement
                  </h1>
                  <p className="text-body3 text-textGrey w-11/12">
                    To continuously uphold design excellence, I remain dedicated
                    to staying current with industry best practices and the
                    latest design trends.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>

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

export default About;
