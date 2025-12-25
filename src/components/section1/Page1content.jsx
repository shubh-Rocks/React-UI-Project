import Leftcontent from "./Leftcontent";
import Rightcontent from "./Rightcontent";

const Page1content = (props) => {
  return (
    <div className="py-10 h-[90vh]  px-15 gap-10 flex justify-between items-center">
      <Leftcontent />
      <Rightcontent user={props.user} />
    </div>
  );
};

export default Page1content;
