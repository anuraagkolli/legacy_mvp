import { SportPage } from "./SportPage";
import heroImage from "@/assets/hero-sports-facility.jpg";

const Softball = () => {
  return (
    <SportPage
      sportName="Softball"
      heroImage={heroImage}
      programs={{
        travel: [
          "Legacy Elite Softball",
          "Legacy Local Softball Club"
        ],
        youth: [
          "Ages 8-10",
          "Ages 11-13",
          "Ages 14-18"
        ],
        adult: [
          "Women's League",
          "Co-Ed League"
        ],
        littles: [
          "Little Sluggers (Ages 4-8)"
        ]
      }}
    />
  );
};

export default Softball;
