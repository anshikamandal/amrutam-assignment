import Header from "../components/Header";
import OptionPanel from "../components/OptionsPanel";

function Home(){
  return(
    <>
     <div style={{ backgroundColor: "rgba(6, 6, 6, 0.13)", width:"100vw" , height:"400vh"}}>
      <Header/>
      <OptionPanel/>
     </div>
    </>
  );
}

export default Home;