import { SportPage } from "./SportPage";
import volleyballImage from "@/assets/2H3A3056-scaled.jpg";

const Volleyball = () => {
  return (
    <SportPage
      sportName="Volleyball"
      heroImage={volleyballImage}
      programs={{
        travel: [
          "Legacy Heat Volleyball Club"
        ],
        youth: [
          "Youth Leagues (Ages 5-18)"
        ],
        adult: [
          "Adult Leagues (Ages 18+)"
        ],
        littles: [
          "Little Spikers (Ages 4-8)"
        ]
      }}
    />
  );
};

export default Volleyball;
