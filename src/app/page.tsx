import { chooseHome } from "@/data/data";
import Landing from "./_Components/Landing";
import Works from "../Components/Works/Works";
import CallToAction from "./_Components/CallToAction";
import Choose from "../Components/choose/Choose";

export default function Home() {
  return (
    <main>
      <Landing />
      <Choose
        data={chooseHome}
        title={"Why Choose SoulsType ?"}
        text={"Everything You Need To Improve Your Typing ?"}
      />
      <Works />
      <CallToAction/>
    </main>
  );
}