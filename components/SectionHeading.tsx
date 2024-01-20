import React from "react";

interface SectionHeadingProps {
  title: string;
  description: string;
  titleColor?: string;
}

const SectionHeading = ({
  title,
  description,
  titleColor,
}: SectionHeadingProps) => {
  return (
    <div>
      <h5
        className={`${
          titleColor ? titleColor : "text-brandPrimary "
        } text-brandPrimary text-headingSmall uppercase`}
      >
        {title}
      </h5>
      <h1 className="text-headingMedium  font-IBM  mb-6">{description}</h1>
    </div>
  );
};

export default SectionHeading;
