import CareerSection from "components/career/CareerSection";
import { SeoMeta } from "components/common/Seo/SeoMeta";
import { CAREER_LISTING_URL } from "constants/api";
import { Layout } from "layouts/Layout/Layout";
import React, { useEffect, useState } from "react";
import { Script, graphql, type HeadFC, type PageProps } from "gatsby";
import type { IGatsbyImageData } from "gatsby-plugin-image";
import type { TAsset } from "types/asset";
import { groupBy } from "utils/groupBy";
import { SITE_URL } from "utils/seo/constants";

type CareersPageData = {
  heroImage: {
    publicURL: string;
    childImageSharp: { gatsbyImageData: IGatsbyImageData };
  };
};

const CareersPage: React.FC<PageProps<CareersPageData>> = ({ data }) => {
  const heroAsset = {
    title: "Career | Hero long Image",
    file: { contentType: "image/png", url: data.heroImage.publicURL },
    gatsbyImageData: data.heroImage.childImageSharp.gatsbyImageData,
  } as unknown as TAsset;

  const [careers, setCareers] = useState({});
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const listingURL =
    process.env.GATSBY_CAREER_LISTING_URI ?? CAREER_LISTING_URL;

  useEffect(() => {
    (async () => {
      try {
        const rawResponse = await fetch(listingURL);
        if (rawResponse.status === 200) {
          const content = (await rawResponse.json()) as Array<
            Record<string, string>
          >;

          const sortedJobs = groupBy(content, "department");

          setCareers(sortedJobs);
        }
      } catch (error: unknown) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  return (
    <Layout>
      <CareerSection
        heroAsset={heroAsset}
        careers={careers}
        isLoading={isLoading}
        canShowHeroAssetAtSideWall
      />
    </Layout>
  );
};

export default React.memo(CareersPage);

export const query = graphql`
  query CareersPage {
    heroImage: file(
      sourceInstanceName: { eq: "images" }
      relativePath: { eq: "careers-hero.png" }
    ) {
      publicURL
      childImageSharp {
        gatsbyImageData(placeholder: BLURRED, layout: CONSTRAINED)
      }
    }
  }
`;

const CAREERS_TITLE = "Careers - Join the Phil Team";
const CAREERS_DESC =
  "We are a rapidly growing team changing the specialty pharmaceutical industry. View a list of open roles at Phil and apply to join our team.";
const CAREERS_PATH = "/careers/";
// 1200x630 crop of the hero image, served from static/images/.
const CAREERS_OG_IMAGE = `${SITE_URL}/images/careers-og.webp`;

export const Head: HeadFC = () => (
  <>
    <SeoMeta
      title={CAREERS_TITLE}
      description={CAREERS_DESC}
      path={CAREERS_PATH}
      image={CAREERS_OG_IMAGE}
    />
    <Script
      strategy="idle"
      charSet="utf-8"
      type="text/javascript"
      src="//js.hsforms.net/forms/embed/v2.js"
    ></Script>
  </>
);
