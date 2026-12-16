import { RESOURCES_DATA, TOPICS, TYPES } from "../../pages/resources/_data";
import { PRESS_DATA } from "../../pages/press/_data";

describe("RESOURCES_DATA: pharma DTP research report (MRTG-1461)", () => {
  const rows = RESOURCES_DATA.filter((item) => item.url === "/pharma-dtp-research/");

  it("lists the report exactly once, with the ticket's tags (Reports, Direct-to-Patient)", () => {
    expect(rows).toHaveLength(1);
    expect(rows[0]).toEqual({
      title: "Pharma Perspectives on Direct-to-Patient: The Future of DTP Success",
      topics: ["direct"],
      type: "report",
      url: "/pharma-dtp-research/",
      buttonLabel: "Download",
    });
  });

  it("uses a type and topics the page's filters know", () => {
    const typeKeys = TYPES.map((t) => t.key as string);
    const topicKeys = TOPICS.map((t) => t.key as string);

    expect(typeKeys).toContain(rows[0]?.type);
    rows[0]?.topics.forEach((topic) => expect(topicKeys).toContain(topic));
  });
});

describe("RESOURCES_DATA: Drug Channels and Fierce Pharma coverage (MRTG-1474)", () => {
  it.each([
    "https://www.drugchannels.net/2026/11/the-direct-to-patient-opportunity.html",
    "https://www.fiercepharma.com/marketing/direct-patient-pharma-programs-transform-drug-access-survey",
  ])("lists %s once in the resources hub as Press and once in the press library", (url) => {
    expect(RESOURCES_DATA.filter((item) => item.url === url && item.type === "press")).toHaveLength(1);
    expect(PRESS_DATA.filter((item) => item.url === url)).toHaveLength(1);
  });
});

describe("PRESS_DATA: pharmaphorum coverage (MRTG-1483)", () => {
  const url = "https://pharmaphorum.com/sales-marketing/how-direct-patient-reshaping-pharmas-commercial-strategy";

  it("lists the article once in each hub, credited to PharmaPhorum", () => {
    expect(RESOURCES_DATA.filter((item) => item.url === url && item.type === "press")).toHaveLength(1);
    expect(PRESS_DATA.filter((item) => item.url === url).map((item) => item.outlet)).toEqual(["PharmaPhorum"]);
  });
});

describe("PRESS_DATA: Pharmaceutical Commerce trade and channel coverage (MRTG-1485)", () => {
  const url = "https://www.pharmaceuticalcommerce.com/view/trade-and-channel-2026-where-direct-to-patient-programs-fit-best";

  it("lists the article once in each hub", () => {
    expect(RESOURCES_DATA.filter((item) => item.url === url && item.type === "press")).toHaveLength(1);
    expect(PRESS_DATA.filter((item) => item.url === url)).toHaveLength(1);
  });
});

describe("PRESS_DATA: 2026 affordable access press release (MRTG-1486)", () => {
  const url = "https://www.businesswire.com/news/home/20261215060185/en/PHIL-Helps-Pharma-with-2026-Transformation-to-Expand-Affordable-Access-for-U.S.-Patients";

  it("lists the release once in each hub, first in the press library", () => {
    expect(RESOURCES_DATA.filter((item) => item.url === url && item.type === "press")).toHaveLength(1);
    expect(PRESS_DATA.filter((item) => item.url === url)).toHaveLength(1);
    expect(PRESS_DATA[0].url).toBe(url);
  });
});
