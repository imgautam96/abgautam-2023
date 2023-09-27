import Image from "next/image";
import { DEFAULT_MARGIN } from "./styles/constants";
import Link from "next/link";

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
          className={`${DEFAULT_MARGIN} mx-auto flex pt-56 pb-40 justify-between`}
        >
          <div className="w-5/12">
            <h1 className="text-decorative3 font-crimsonText">
              Xperience Design for <span className="font-bold">Businesses</span>
            </h1>
            <p className="text-body1 pt-4">
              A self taught designer who loves to design innovative and user
              centric experiences for digital products and services.
            </p>
            <button className="mt-6 p-4 w-36 text-button text-textWhite bg-brandPrimary">
              Let&apos;s work
            </button>
          </div>
          <div>
            <Image
              src="/svgs/heroImage.svg"
              width={421.55}
              height={369.52}
              alt="heroImage"
            />
          </div>
        </section>
      </div>

      {/* FEATURED WORK */}
      <section className={`${DEFAULT_MARGIN} mx-auto`}>
        <h1 className="text-heading1 font-crimsonText text-center mb-12">
          Featured Work
        </h1>

        <div className="flex px-32 py-24 border border-bgGrey2 gap-12">
          <div>
            <h1 className="text-heading1 font-crimsonText pb-4">
              Virtual Collaboration Platform
            </h1>
            <p className="text-body2 w-10/12">
              A platform for businesses that revolutionize the way of
              collaboration between the users.
            </p>
          </div>
          <Link href={"/case-studies/merg"} className="shadow-defaultBoxShadow">
            <Image
              src="/images/featured1.png"
              width={629}
              height={500}
              alt="heroImage"
            />
          </Link>
        </div>
        <div className="flex mt-6 gap-6">
          <div className="flex px-8 py-16 border border-bgGrey2 gap-12 items-center ">
            <div>
              <h1 className="text-heading1 font-crimsonText pb-4">
                Online Study Portal
              </h1>
              <p className="text-body2">
                An edutech startup that provides an E-learning experience to
                students.
              </p>
            </div>
            <Link
              href={"/case-studies/merg"}
              className="shadow-defaultBoxShadow"
            >
              <Image
                src="/images/featured2.png"
                width={629}
                height={0}
                alt="heroImage"
              />
            </Link>
          </div>
          <div className="flex px-8 py-16 border items-center border-bgGrey2 gap-12 w-9/12">
            <div>
              <h1 className="text-heading1 font-crimsonText pb-4">
                Blockchain App UX Rework
              </h1>
              <p className="text-body2">
                A mobile gaming app based on blockchain technology.
              </p>
            </div>
            <Link
              href={"/case-studies/merg"}
              className="shadow-defaultBoxShadow"
            >
              <Image
                src="/images/featured3.png"
                width={229}
                height={0}
                alt="heroImage"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* CLIENT SAYS */}
      <section className="flex h-[50rem]">
        <div className="bg-brandPrimary w-6/12 flex justify-center items-center">
          <h1 className="font-crimsonText text-textWhite text-decorative1 w-3/12">
            What My Clients Say
          </h1>
        </div>
        <div className="bg-bgGrey1 w-6/12 flex justify-center items-center ">
          <div className={`p-20 w-8/12  bg-bgPureWhite `}>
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
            <p className="text-black mt-6">
              Abhishek is a self-starter and has a strong understanding of
              current design best practices. I would gladly hire him again for
              future design projects!
            </p>

            <div className="mt-16">
              <p className="font-crimsonText font-bold">Aayush T.</p>
              <p className="text-black text-body2">Aphelia Innovations</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 STEP PROCESS */}
      <section className={`${DEFAULT_MARGIN} mx-auto mt-32 text-center `}>
        <h1 className="text-textBlack text-heading1 font-crimsonText mb-16">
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
                <h1 className="bg-bgBlack font-crimsonText text-decorative6 w-32 h-32 rounded-full flex justify-center items-center">
                  {index + 1}
                </h1>
              </div>
              <div className="w-8/12">
                <h1 className="text-black text-heading3 font-crimsonText mb-4">
                  {heading}
                </h1>
                <p className="text-black text-body2 ">{content}</p>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
};

export default Home;
