import './index.css';

const Displayitems=( prop)=>{ 
    
    // {prop} will collect/Store all data of [items={a}] and behave like object to access the data here.

    //  Prop is a (obj) and items is (property) of prop    /    items is also (obj) and data inside a items is a (properties) !
   
    // console.log(prop);    to check the values 
    // console.log(prop.items.age);

    const {name,age,status}=prop.items;   // destructure done here / and a smart work to access a items value from object !



return(

   <li  className='list_item'>
                          
                        <div className='first_Word'> <h2>{name[0]}</h2></div>
                        
                        <div className='li_data'> 
                          
                        <h3>{name}</h3>

                        <b>{age}</b>
                        <p>{status}</p>
                        
                        </div>
                        
                        
                         </li>
)
}
export default Displayitems;