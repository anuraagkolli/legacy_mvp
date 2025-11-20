import { SportPage } from "./SportPage";
import heroImage from "@/assets/hero-sports-facility.jpg";

const Football = () => {
  return (
    <SportPage
      sportName="Football"
      heroImage={heroImage}
      programs={{
        travel: [
          "Legacy Elite Football",
          "Legacy Local Football Club"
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
          "Little Gridiron (Ages 5-8)"
        ]
      }}
    />
  );
};

export default Football;
