import React from "react";


interface CardProps {
  headerText?: string;
  sectionText?: string;
  footerText?: string;
  headerFontSize?: number;
  sectionFontSize?: number;
  footerFontSize?: number;
  headerAlign?: "left" | "center" | "right";
  sectionAlign?: "left" | "center" | "right";
  footerAlign?: "left" | "center" | "right";
  headerColor?: string;
  sectionColor?: string;
  footerColor?: string;
  cardColor?: string;
  cardRadius?: number;
}

const Card: React.FC<CardProps> = ({
  headerText = "",
  sectionText = "",
  footerText = "",
  headerFontSize = 20,
  sectionFontSize = 16,
  footerFontSize = 12,
  headerAlign = "left",
  sectionAlign = "left",
  footerAlign = "left",
  headerColor = "#000000",
  sectionColor = "#000000",
  footerColor = "#000000",
  cardColor = "#ffffff",
  cardRadius = 8,
}) => {
  const shouldShowHeader = headerText.length > 0;
  const shouldShowSection = sectionText.length > 0;
  const shouldShowFooter = footerText.length > 0;
  const isEmpty = !shouldShowHeader && !shouldShowSection && !shouldShowFooter;


  return (
    <div className="">
      <div
        className="w-full  shadow-lg p-4 flex flex-col gap-4"
        style={{
          backgroundColor: cardColor,
          borderRadius: `${cardRadius}px`,
          minWidth: "200px",
          minHeight: "58px",
          maxHeight: "100%",
          maxWidth: "100%",
          resize: "both",
          overflow: "auto",
        }}
      >
        {isEmpty && (
          <div className="text-center text-gray-500">Enter text to show </div>
        )}

        {shouldShowHeader && (
          <header
            style={{
              fontSize: `${headerFontSize}px`,
              textAlign: headerAlign,
              color: headerColor,
            }}
            className="font-bold"
          >
            {headerText}
          </header>
        )}

        {shouldShowSection && (
          <section
            style={{
              fontSize: `${sectionFontSize}px`,
              textAlign: sectionAlign,
              color: sectionColor,
            }}
          >
            {sectionText}
          </section>
        )}

        {shouldShowFooter && (
          <footer
            style={{
              fontSize: `${footerFontSize}px`,
              textAlign: footerAlign,
              color: footerColor,
            }}
            className="mt-auto"
          >
            {footerText}
          </footer>
        )}
      </div>
    </div>
  );
};

export default Card;
