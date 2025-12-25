import { ArrowRight } from "lucide-react";
const RightCard = (props) => {
  return (
    <div className="h-full w-80 overflow-hidden relative rounded-4xl shrink-0">
      <img className="h-full w-full object-cover" src={props.img} alt="" />
      <div className="absolute top-0 left-0 h-full text-amber-50 w-full flex flex-col p-8 justify-between">
        <h1 className="bg-white font-semibold rounded-full h-12 w-12 text-black flex items-center justify-center text-3xl ">
          {props.idx+1}
        </h1>
        <div>
          <p className="text-white font-normal mb-15 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta
            delectus eligendi animi facilis repudiandae minus fuga doloremque
            quibusdam!
          </p>
          <div className="flex justify-between">
            <button style={{backgroundColor:props.color}} className="px-4 py-2.5 font-semibold rounded-full ">
              {props.tag}
            </button>
            <button className="bg-blue-400 h-10 w-10 py-3 px-3 rounded-full  ">
              <ArrowRight size={20} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCard;
