import {
  type GradientLayer,
  type OhImgBaseTemplateProps,
  type PatternLayer,
} from "./types";
import { getGradientStyle, getPatternStyle } from "./helpers";
import { cn } from "@repo/shadverse/lib/utils";

export const ohimgConfig: OhImgBaseTemplateProps = {
  content: {
    title: "rjv.im",
    description:
      "work, open source projects, thoughts, ideas, commentary and opinions.",
    website: "rjv.im",
    // tags: ["personal", "website"],
    // logoSrc: "/avatar.png",
  },
  gradient: {
    startColor: "#e2e8f0",
    endColor: "#f1f5f9",
    direction: "to bottom",
    opacity: 0.95,
  },
  pattern: {
    type: "dots",
    color: "#000000",
    opacity: 0.15,
    size: 15,
    backgroundSize: 30,
    mask: {
      enabled: true,
      direction: "circle at center",
      visibleRadius: 55,
      fadeWidth: 20,
    },
  },
  layout: {
    layoutContainer:
      "relative w-full h-full flex flex-col items-center justify-center",
    contentContainer:
      "relative flex flex-col w-full min-h-screen mx-auto px-[40px] py-[40px]",
    logoContainer: "flex items-center justify-center mx-auto",
    logo: "h-[70px] mt-3",
    tagContainer: "flex justify-between mx-auto mt-6 items-center w-[300px]",
    tag: "px-3 py-2 rounded-full text-white bg-gray-700 text-base font-medium",
    title:
      "flex-1 h-full text-6xl font-semibold text-center w-[830px] mx-auto items-center justify-center leading-tight text-gray-900",
    description:
      "flex h-16 items-center justify-center text-3xl font-semibold text-center text-gray-900",
    website:
      "flex h-16 items-center justify-center text-3xl font-semibold text-gray-700",
  },
};

export function OhImgBaseTemplate({
  content,
  background,
  pattern,
  gradient,
  layout,
}: OhImgBaseTemplateProps) {
  const mergedLayout = layout;
  const mergedGradient = gradient;
  const mergedPattern = pattern;

  return (
    <div
      className={cn(
        "relative flex w-full h-full",
        "flex flex-col",
        mergedLayout?.layoutContainer
      )}
    >
      {background?.imageSrc && (
        <img
          className="absolute inset-0"
          alt="Background image"
          src={background.imageSrc}
          width={1200}
          height={630}
        />
      )}

      {/* Background Gradient layer */}
      {mergedGradient && mergedGradient.direction !== "none" && (
        <div
          className="absolute inset-0"
          style={getGradientStyle(mergedGradient as GradientLayer)}
        />
      )}

      {/* Pattern Overlay layer */}
      {mergedPattern && mergedPattern.type !== "none" && (
        <div
          className="absolute inset-0"
          style={getPatternStyle(mergedPattern as PatternLayer)}
        />
      )}

      {/* Content container */}
      <div className={cn("flex", mergedLayout?.contentContainer)}>
        {content?.logoSrc && (
          <div className={cn("flex", mergedLayout?.logoContainer)}>
            <img
              alt={content.title || "Logo"}
              src={content.logoSrc}
              className={mergedLayout?.logo}
            />
          </div>
        )}

        {content.tags && content.tags?.length > 0 && (
          <div className={cn("flex", mergedLayout?.tagContainer)}>
            {content.tags.map((tag, index) => (
              <div key={index} className={mergedLayout?.tag}>
                {tag}
              </div>
            ))}
          </div>
        )}

        <div
          className={cn("flex-1", mergedLayout?.title)}
          style={{
            fontFamily: "Inter_18pt-Bold",
          }}
        >
          {content.title}
        </div>

        {content.description && (
          <div
            className={mergedLayout?.description}
            style={{
              fontFamily: "Inter_18pt-Regular",
            }}
          >
            {content.description}
          </div>
        )}

        {content.website && (
          <div
            className={mergedLayout?.website}
            style={{
              fontFamily: "Inter_18pt-Regular",
            }}
          >
            {content.website}
          </div>
        )}
      </div>
    </div>
  );
}
