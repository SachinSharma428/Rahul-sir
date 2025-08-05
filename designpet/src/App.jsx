import React ,{ useState}from 'react'
import Navbar from './Component/Navbar';
import Page1 from './Component/Page1';
import Page2 from './Component/Page2';
import Page2data from './Component/Datastructure';
import Page3 from './Component/Page3';



function App() {
  const[Data,setDatamore]= useState(Page2data);
  return (
    <div>
      <Navbar/><br/><br/>
      <Page1/>
      <Page2  data={Data}/>
      <Page3/>
    </div>
  )
}

export default App
