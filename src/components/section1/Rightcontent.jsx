import RightCard from "./RightCard";

const Rightcontent = (props) => {
  return (
    <div
      id="right"
      className="bg-blue-100 h-full  scroll-smooth flex overflow-x-auto flex-nowrap gap-10 rounded-4xl w-3/4 p-10"
    >
      {props.user.map(function (elem, idx) {
        return (
          <RightCard
            idx={idx}
            color={elem.color}
            img={elem.img}
            tag={elem.tag}
          />
        );
      })}
    </div>
  );
};

export default Rightcontent;
