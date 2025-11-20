import { SportPage } from "./SportPage";
import volleyballImage from "@/assets/volleyball-action.jpg";

const Volleyball = () => {
  return (
    <SportPage
      sportName="Volleyball"
      heroImage={volleyballImage}
      programs={{
        travel: [
          "Legacy Elite Volleyball",
          "Legacy Local Volleyball Club"
        ],
        youth: [
          "Ages 10-12",
          "Ages 13-15",
          "Ages 16-18"
        ],
        adult: [
          "Men's League",
          "Women's League",
          "Co-Ed League"
        ],
        littles: [
          "Little Spikers (Ages 6-8)"
        ]
      }}
    />
  );
};

export default Volleyball;
