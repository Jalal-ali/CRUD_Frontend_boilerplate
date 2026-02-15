import React, { useEffect, useRef, useState } from 'react'
import { getData, addItem, getSingleItem, updateItem, deleteItem } from './api/crudApi.js'

const App = () => {
  const [items, setItems] = useState([]);
  const [singleItem, setSingleItem] = useState(null);
  const [titles, setTitles] = useState({ add: "", update: "" });
  const [descriptions, setDescs] = useState({ add: "", update: "" });
  const [ids, setIds] = useState({ get: "", update: "", delete: "" });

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
    try {
      const id = ids.get;
      if (!id || id.length === 0) {
        console.log("No ID is provided !");
        setIds(p => ({ ...p, get: "" }));
        return;
      }
      console.log("ID for single ====> " + " " + id);

      const data = await getSingleItem(id);
      if (!data.item) {
        console.log("No item found !");
        setIds(p => ({ ...p, get: "" }));
        return;
      }
      setSingleItem(data.item);
      console.log(data.item);
      setIds(p => ({ ...p, get: "" }));
    }
    catch (error) {
      console.log("Error:", error.message);

    }
  }
  // ADD Item
  const add = async (title, description) => {

    title = title.trim();
    description = description.trim();
    if (!title || !description) {
      alert("Title and description are required !");
      return;
    }
    const data = await addItem({ title, description })
    setItems([...items, data.data]);
    setTitles(p => ({ ...p, add: "" }));
    setDescs(p => ({ ...p, add: "" }));
  }
  // Update a Item 
  const update = async (title, description) => {
    const id = ids.update;
    if (!id || id.length === 0) {
      console.log("No ID is provided !");
      setIds(p => ({ ...p, update: "" }));
      return;
    }

    title = title.trim();
    description = description.trim();
    if (!title || !description) {
      alert("Title and description are required !");
      return;
    }

    const data = await updateItem(id, { title, description });
    alert(data.message);
    setItems([...items]);
    // reset values 
    setIds(p => ({ ...p, update: "" }));
    setTitles(p => ({ ...p, update: "" }));
    setDescs(p => ({ ...p, update: "" }));
  }
  // delete a Item 
  const deleteById = async () => {
    const id = ids.delete;
    if (!id || id.length === 0) {
      console.log("No ID is provided !");
      setIds(p => ({ ...p, delete: "" }));
      return;
    }
    console.log("ID for delete ====> " + " " + id);
    const data = await deleteItem(id);
    setIds(p => ({ ...p, delete: "" }));
    setItems([...items]);
    alert(data.message);
    console.log(data);


  }

  return (
    <>
      <main className="min-h-screen py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <header className="mb-6">
            <h1 className="text-center text-2xl font-semibold text-gray-900">CRUD Web App</h1>
            <p className="text-center text-sm text-gray-600">Intuitive Full-Stack CRUD Application</p>
          </header>

          {/* all items  */}
          <section aria-label="items-list">
            {items.length === 0 ? (
              <div className="bg-gray-300/20 p-6 rounded-lg shadow-md shadow-gray-200 border-t-3 inset-y-5 border-gray-400/10 text-center">
                <h2 className="text-lg font-medium text-gray-700">No Items Found!</h2>
              </div>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2">
                {items.map((value, index) => (
                  <li key={value._id || index} className="bg-gray-300/20  border-2 border-gray-300/10 shadow-md rounded-lg p-4">
                    <div className="text-sm text-gray-500">#{index + 1}</div>
                    <div className="mt-2 text-xs text-gray-400 break-all"><span className="font-semibold text-gray-700">ID:</span> {value._id}</div>
                    <div className="mt-2"><span className="font-semibold">Title:</span> <span className="ml-1 text-gray-800">{value.title}</span></div>
                    <p className="mt-2 text-gray-600"><span className="font-semibold">Description:</span> <span className="ml-1">{value.description}</span></p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* add item form  */}
          <section id='add' className="mt-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-3">Add Item</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                add(titles.add, descriptions.add)
              }} className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="Title"
                  value={titles.add}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val) setTitles(p => ({ ...p, add: val }));
                  }}
                  required
                  className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
                <textarea
                  placeholder="Description"
                  value={descriptions.add}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val) setDescs(p => ({ ...p, add: val }));
                  }}
                  required
                  className="border rounded-md px-3 py-2 h-28 resize-y focus:outline-none focus:ring-2 focus:ring-emerald-300"
                ></textarea>
                <div>
                  <button type="submit" className="bg-emerald-500 w-full md:w-auto text-white px-4 py-2 rounded hover:bg-emerald-600">Add</button>
                </div>
              </form>
            </div>
          </section>

          {/* search single item form  */}
          <section className="mt-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-3">Search Single Item by ID</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                getItem();
              }} className='flex flex-col sm:flex-row sm:items-center gap-3'>
                <input onChange={(e) => {
                  const val = e.target.value.trim();
                  if (val) setIds(p => ({ ...p, get: val }))
                }}
                  type="text" placeholder="Enter ID" value={ids.get} required className='border rounded-md px-3 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-blue-300' />
                <button type="submit" className='bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500'>Search</button>
              </form>
            </div>
          </section>

          {/* single item display section  */}
          {singleItem !== null && (
            <section className="mt-6">
              <div className='bg-white p-6 rounded-lg shadow'>
                <div className="text-sm text-gray-500 break-all"><b>ID:</b> {singleItem._id}</div>
                <div className="mt-2"><b>Title:</b> <span className="ml-1 text-gray-800">{singleItem.title}</span></div>
                <p className="mt-2 text-gray-600"><b>Description:</b> <span className="ml-1">{singleItem.description}</span></p>
              </div>
            </section>
          )}

          {/* update by id form  */}
          <section className="mt-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-3">Update Item</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                update(titles.update, descriptions.update)
              }} className="flex flex-col gap-3">
                <input onChange={(e) => {
                  const val = e.target.value.trim()
                  if (val) setIds(p => ({ ...p, update: val }))
                }} type="text" placeholder="Enter ID" value={ids.update} className='border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300' />
                <input
                  type="text"
                  placeholder="Title"
                  value={titles.update}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val) setTitles(p => ({ ...p, update: val }));

                  }}
                  required
                  className='border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300'
                />
                <textarea
                  placeholder="Description"
                  value={descriptions.update}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val) setDescs(p => ({ ...p, update: val }));
                  }}
                  required
                  className='border rounded-md px-3 py-2 h-28 resize-y focus:outline-none focus:ring-2 focus:ring-amber-300'
                ></textarea>
                <div>
                  <button type="submit" className="bg-amber-500 w-full md:w-auto text-white px-4 py-2 rounded hover:bg-amber-600">Update</button>
                </div>
              </form>
            </div>
          </section>

          {/* delete a item form  */}
          <section className="mt-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-3">Delete a Item by ID</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                deleteById();
              }} className='flex flex-col sm:flex-row sm:items-center gap-3'>
                <input onChange={(e) => {
                  const val = e.target.value.trim();
                  if (val) setIds(p => ({ ...p, delete: val }))
                }}
                  type="text" placeholder="Enter ID" value={ids.delete} required className='border rounded-md px-3 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-blue-300' />
                <button type="submit" className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'>Delete</button>
              </form>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

export default App
