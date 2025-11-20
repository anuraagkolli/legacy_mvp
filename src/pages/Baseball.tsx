import { SportPage } from "./SportPage";
import heroImage from "@/assets/hero-sports-facility.jpg";

const Baseball = () => {
  return (
    <SportPage
      sportName="Baseball"
      heroImage={heroImage}
      programs={{
        travel: [
          "Legacy Elite Baseball",
          "Legacy Local Baseball Club"
        ],
        youth: [
          "Ages 8-10",
          "Ages 11-13",
          "Ages 14-18"
        ],
        adult: [
          "Men's League"
        ],
        littles: [
          "Little Sluggers (Ages 4-8)"
        ]
      }}
    />
  );
};

export default Baseball;
