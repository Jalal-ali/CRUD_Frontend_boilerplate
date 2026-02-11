import React, { useEffect, useRef, useState } from 'react'
import { getData, addItem, getSingleItem } from './api/crudApi'

const App = () => {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState([]);
  const [description, setDesc] = useState([]);
  const [singleItem, setSingleItem] = useState(null);
  const idVal = useRef()

  useEffect(() => {

    loadData()
  }, []);
  // get all data 
  const loadData = async () => {
    const data = await getData();
    setItems(data.data || data);
    console.log(data.data || data);
  }
  // get single item 
  const getItem = async (event) => {
    event.preventDefault();
    
    const id = await idVal.current.value;
    console.log("ID ====> " + " " + id);
    const data = await getSingleItem(id);
    setSingleItem(data.item || data);
    // console.log(data.data || data);
    console.log( data.item);
  }
  // ADD 
  const add = async (item) => {
    console.log(item);
    const data = await addItem(item)
    setItems([data.data, ...items]);
    title = ""
    description = ""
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
        <form onSubmit={getItem} className='flex justify-center gap-2'>
          <input ref={idVal} type="text" placeholder="Enter ID" className='border rounded-md px-2 '/>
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
            add({title , description})}}>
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
    </>
  )
}

export default App
