import { SportPage } from "./SportPage";
import footballImage from "@/assets/54512367_l-scaled.jpg";

const Football = () => {
  return (
    <SportPage
      sportName="Football"
      heroImage={footballImage}
      programs={{
        travel: [
          "Legacy Lions 7v7",
          "NFL Flag Football"
        ],
        youth: [
          "Youth Leagues (Ages 5-18)"
        ],
        adult: [
          "Adult Flag Football Leagues (Ages 18+)"
        ],
        littles: [
          "Little Gridiron (Ages 4-8)"
        ]
      }}
    />
  );
};

export default Football;
