import React from "react";

interface SectionHeadingProps {
  title: string;
  description: string;
  titleColor?: string;
  headingProps?: object;
  titleProps?: object;
}

const SectionHeading = ({
  title,
  description,
  titleColor,
  headingProps,
  titleProps = {},
}: SectionHeadingProps) => {
  return (
    <div>
      <h5
        style={titleProps}
        className={`${
          titleColor ? titleColor : "text-brandPrimary "
        } text-brandPrimary text-headingSmall uppercase`}
      >
        {title}
      </h5>
      <h1 style={headingProps} className="text-headingMedium  font-primary  mb-6">
        {description}
      </h1>
    </div>
  );
};

export default SectionHeading;
