import { SportPage } from "./SportPage";
import heroImage from "@/assets/hero-sports-facility.jpg";

const Cheer = () => {
  return (
    <SportPage
      sportName="Cheer"
      heroImage={heroImage}
      programs={{
        travel: [
          "Legacy Elite Cheer",
          "Legacy All-Star Cheer"
        ],
        youth: [
          "Ages 6-8",
          "Ages 9-12",
          "Ages 13-18"
        ],
        adult: [
          "Adult Cheer Team"
        ],
        littles: [
          "Tiny Cheer (Ages 3-6)"
        ]
      }}
    />
  );
};

export default Cheer;
