import Banner from "./components/Banner";
import Header,{Button} from "./components/header";
import  './App.css'




const App = () => {


const styleddata = {
  background:"green",
  padding:"15px",
  color:"whitesmoke"
}



  return (
    <>
      <Header />
      <Button />
      <Banner/>
<div className="logo"  style={{background:"",padding:"10px"}}>
  <div>LOGO</div>
  <div>
  <h3 style={styleddata}>Sample for internal css</h3>
  </div>
</div>

    </>
  );
};

export default App;
