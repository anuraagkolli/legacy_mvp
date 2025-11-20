import { SportPage } from "./SportPage";
import basketballImage from "@/assets/basketball-action.jpg";

const Basketball = () => {
  return (
    <SportPage
      sportName="Basketball"
      heroImage={basketballImage}
      programs={{
        travel: [
          "Legacy Elite Basketball (Travel)",
          "Legacy Local Basketball Club"
        ],
        youth: [
          "Ages 8-10",
          "Ages 11-13",
          "Ages 14-17"
        ],
        adult: [
          "Men's League",
          "Women's League",
          "Co-Ed League"
        ],
        littles: [
          "Little Dribblers (Ages 2-8)"
        ]
      }}
    />
  );
};

export default Basketball;
