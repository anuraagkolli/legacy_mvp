import { SportPage } from "./SportPage";
import baseballImage from "@/assets/54512367_l-scaled.jpg";

const Baseball = () => {
  return (
    <SportPage
      sportName="Baseball / Softball"
      heroImage={baseballImage}
      programs={{
        travel: [],
        youth: [
          "Training Programs (All Ages)"
        ],
        adult: [],
        littles: [
          "Little Sluggers (Ages 3-8)"
        ]
      }}
    />
  );
};

export default Baseball;
