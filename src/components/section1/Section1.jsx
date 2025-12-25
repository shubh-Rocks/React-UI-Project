import Navbar from "./Navbar";
import Page1content from "./page1content";
const Section1 = (props) => {
  return (
    <div className="h-screen w-full bg-white">
      <Navbar />
      <Page1content user={props.user} />
    </div>
  );
};

export default Section1;
