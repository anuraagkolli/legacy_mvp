import { SportPage } from "./SportPage";
import basketballImage from "@/assets/2H3A3056-scaled.jpg";

const Basketball = () => {
  return (
    <SportPage
      sportName="Basketball"
      heroImage={basketballImage}
      programs={{
        travel: [
          "Legacy Legends",
          "Legacy Ice / Legacy Force AAU"
        ],
        youth: [
          "Youth Leagues (Ages 5-18)"
        ],
        adult: [
          "Adult Leagues (Ages 18+)"
        ],
        littles: [
          "Little Dribblers (Ages 2-8)"
        ]
      }}
    />
  );
};

export default Basketball;
