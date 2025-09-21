import './App.css';
import Displayitems from './components/header';
const userDetails=[
 {
  id:1,
  name:"Aayush bagade",
  age:22,
status :"Active",
 },

 {
  id:2,
  name:"Saras vyas",
  age:32,
  status :"inactive",
 },

 {
  id:3,
  name:"Danny vyas",
  age:30,
 status :"active",
 },

 {
  id:4,
  name:"Kumud desai",
  age:29,
status :"inactive",
 },
 {
  id:5,
  name:"Snehal bagade",
  age:25,
status :"active",
 },{
  id:6,
  name:"Charu hedau",
  age:20,
status :"active",
 },
];
const App =()=>{
  // in components (above return) we can use for loops for list generation but not in return / xml statement,so use map() methos for list generation

      return(
  
  <div   className='d1'>

    <ul  className='ul_cont'>

                        {
                userDetails.map( a =><Displayitems  key={a.id} items={a}/>)       // return html kiya to react component ban gya 
                                                      
                            // only logic from here shifted to another folder{ Header-index.jsx } called as components inside a return statement and called here that function to execute it as well!
                          
                        }
    </ul>

    </div>
    )

}

export default App;


