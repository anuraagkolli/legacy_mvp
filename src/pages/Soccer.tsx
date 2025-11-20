import { SportPage } from "./SportPage";
import soccerImage from "@/assets/kids-soccer.jpg";

const Soccer = () => {
  return (
    <SportPage
      sportName="Soccer"
      heroImage={soccerImage}
      programs={{
        travel: [
          "Legacy Elite Soccer (Travel)",
          "Legacy Local Soccer Club"
        ],
        youth: [
          "Ages 6-8",
          "Ages 9-12",
          "Ages 13-17"
        ],
        adult: [
          "Men's League",
          "Women's League"
        ],
        littles: [
          "Little Kickers (Ages 2-8)"
        ]
      }}
    />
  );
};

export default Soccer;
