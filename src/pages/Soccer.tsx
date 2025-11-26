import { SportPage } from "./SportPage";
import soccerImage from "@/assets/54512367_l-scaled.jpg";

const Soccer = () => {
  return (
    <SportPage
      sportName="Soccer"
      heroImage={soccerImage}
      programs={{
        travel: [
          "LFL (Lafayette Football League)",
          "Legacy Blaze FC"
        ],
        youth: [
          "Youth Leagues (Ages 5-18)"
        ],
        adult: [
          "Adult Leagues (Ages 18+)"
        ],
        littles: [
          "Little Kickers (Ages 2-8)"
        ]
      }}
    />
  );
};

export default Soccer;
