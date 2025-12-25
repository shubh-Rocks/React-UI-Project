import Section1 from "./components/section1/section1.jsx";

const App = () => {
  const user = [
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "royalblue",
      tag: "Satisfied",
    },
    {
      img: "https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "lightbrown",
      tag: " Underserved",
    },

    {
      img: "https://media.istockphoto.com/id/2218333101/photo/confident-mature-man-smiling-in-professional-attire-with-a-calm-background.webp?s=1024x1024&w=is&k=20&c=P4kxU-vYBImzdEThmyTlTLB59P_fwZtXCHT52ZXOik8=",
      intro: "",
      color: "lightcoral",
      tag: "UnderBanked",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1682608388268-d2fe94141e13?q=80&w=1005&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "orange",
      tag: "Newcomer",
    },
    {
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "lightgray",
      tag: "Professional",
    },
    {
      img: "https://images.unsplash.com/photo-1587614298171-a223667e51c2?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: "lightpink",
      tag: "Graduated",
    },
  ];
  return (
    <div>
      <Section1 user={user} />
    </div>
  );
};

export default App;
