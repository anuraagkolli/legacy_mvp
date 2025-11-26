import { SportPage } from "./SportPage";
import cheerImage from "@/assets/2H3A3056-scaled.jpg";

const Cheer = () => {
  return (
    <SportPage
      sportName="Cheer"
      heroImage={cheerImage}
      programs={{
        travel: [
          "Legacy Ultimate Cheer",
          "Legacy League Cheerleading"
        ],
        youth: [
          "Cheer Classes (Ages 5-18)"
        ],
        adult: [],
        littles: [
          "Little Cheer (Ages 3-8)"
        ]
      }}
    />
  );
};

export default Cheer;
