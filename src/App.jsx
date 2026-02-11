import React, { useEffect, useRef, useState } from 'react'
import { getData, addItem, getSingleItem, updateItem } from './api/crudApi.js'

const App = () => {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState([]);
  const [description, setDesc] = useState([]);
  const [singleItem, setSingleItem] = useState(null);
  const [ids, setIds] = useState({get : "" , update : "" , delete : ""});

  useEffect(() => {
    loadData();
  }, []);
  
  // Get all data 
  const loadData = async () => {
    const data = await getData();
    setItems(data.data || data);
    console.log(data.data || data);
  }
  // Get single item 
  const getItem = async () => {
    try{
      const id = ids.get ;
      if(!id || id.length === 0){
        console.log("No ID is provided !");
        return ;
      }
      console.log("ID for single ====> " + " " + id);
      console.log(id.length);
      
      const data = await getSingleItem(id);
      if(!data.item){
        console.log("No item found !");
        return ;
      }
      setSingleItem(data.item);
      // console.log(data.data || data);
      console.log(data.item);
    }
    catch(error){
      console.log("Error:", error.message );
      
    }
  }
  // ADD Item
  const add = async (item) => {
    console.log(item);
    const data = await addItem(item)
    setItems([data.data, ...items]);
    title = ""
    description = ""
  }
  // Update a Item 
  const update = async () => {
    const id = ids.update ;
    if(!id || id.length === 0){
        console.log("No ID is provided !");
        return ;
      }
    console.log("ID for update ====> " + " " + id);
    const data = await getSingleItem(id)
     if(!data.item){
        console.log("No item found !");
        return ;
      }
    setSingleItem(data.item)


  }
  return (
    <>
      {/* all items  */}
      <div className='container text-center flex justify-center '>
        {items.length === 0 ? (
          <h1>No Items Found !</h1>
        ) : (
          <ul >
            {items.map((value, index) => (
              <li key={value._id || index} className='border-b'>
                <b>{index + 1}</b>. <br />
                <span><b>ID:</b> {value._id}</span><br />
                <span><b>Title: </b>{value.title}</span>
                <p><b>Description: </b>{value.description}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* search single item form  */}
      <div className='container text-center content-center mt-5 p-8 bg-gray-500'>
        <h1>Search single by id</h1>
        <form onSubmit={(e) => {
          e.preventDefault();
          getItem();         
        }} className='flex justify-center gap-2'>
          <input onChange={(e) =>{
            const val =  e.target.value.trim();
            if(val) setIds(p => ({...p , get : val}))}} 
            type="text" placeholder="Enter ID" required className='border rounded-md px-2 ' />
          <button type="submit" className='border rounded-md px-2 hover:bg-amber-300 cursor-pointer'>Search</button>
        </form>

        {/* <h1>{singleItem.title}</h1>
        <p>{singleItem.description}</p> */}
      </div>
      {/* single item  */}

      {singleItem !== null && (<div className='container text-center mt-5 p-8 bg-slate-500'>
        <span><b>ID:</b> {singleItem._id}</span><br />
        <span><b>Title: </b>{singleItem.title}</span>
        <p><b>Description: </b>{singleItem.description}</p>
      </div>)}
      {/* add item form  */}
      <form onSubmit={(e) => {
        e.preventDefault();
        add({ title, description })
      }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDesc(e.target.value)}
          required
        ></textarea>
        <button type="submit">Add</button>
      </form>

      {/* update by if form  */}
      <div className='container text-center content-center mt-5 p-8 bg-gray-500'>
        <h1>Update single by id</h1>
        <form onSubmit={(e) => {
          e.preventDefault();
          update()
        }} className='flex justify-center gap-2'>
          <input onChange={(e) => {
            const val = e.target.value.trim()
            if(val) setIds(p => ({...p, update : val}))
          }} type="text" placeholder="Enter ID" className='border rounded-md px-2 ' />
          <button type="submit" className='border rounded-md px-2 hover:bg-amber-300 cursor-pointer'>Search</button>
        </form>

        {/* <h1>{singleItem.title}</h1>
        <p>{singleItem.description}</p> */}
      </div>
    </>
  )
}

export default App
