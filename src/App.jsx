import React, { useEffect, useRef, useState } from 'react'
import { getData, addItem, getSingleItem, updateItem } from './api/crudApi.js'

const App = () => {
  const [items, setItems] = useState([]);
  const [singleItem, setSingleItem] = useState(null);
  const [titles, setTitles] = useState({ add: "", update: "" });
  const [descriptions, setDescs] = useState({ add: "", update: "" });
  const [ids, setIds] = useState({ get: "", update: "", delete: "" });

  useEffect(() => {
    loadData();
  }, [items]);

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
    console.log({ title, description });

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
    console.log("ID for update ====> " + " " + id);
    const data = await updateItem(id, { title, description });
    alert(data.message);
    setItems([...items]);
  }

  return (
    <>
      <main className="min-h-screen py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <header className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">CRUD Demo</h1>
            <p className="text-sm text-gray-600">List of items and simple CRUD helpers</p>
          </header>

          {/* all items  */}
          <section aria-label="items-list">
            {items.length === 0 ? (
              <div className="bg-white p-6 rounded-lg shadow text-center">
                <h2 className="text-lg font-medium text-gray-700">No Items Found!</h2>
              </div>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2">
                {items.map((value, index) => (
                  <li key={value._id || index} className="bg-white border rounded-lg p-4 shadow-sm">
                    <div className="text-sm text-gray-500">#{index + 1}</div>
                    <div className="mt-2 text-xs text-gray-400 break-all"><span className="font-semibold text-gray-700">ID:</span> {value._id}</div>
                    <div className="mt-2"><span className="font-semibold">Title:</span> <span className="ml-1 text-gray-800">{value.title}</span></div>
                    <p className="mt-2 text-gray-600"><span className="font-semibold">Description:</span> <span className="ml-1">{value.description}</span></p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* search single item form  */}
          <section className="mt-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-3">Search single by ID</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                getItem();
              }} className='flex flex-col sm:flex-row sm:items-center gap-3'>
                <input onChange={(e) => {
                  const val = e.target.value.trim();
                  if (val) setIds(p => ({ ...p, get: val }))
                }}
                  type="text" placeholder="Enter ID" value={ids.get} required className='border rounded-md px-3 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-amber-300' />
                <button type="submit" className='bg-amber-400 text-white px-4 py-2 rounded hover:bg-amber-500'>Search</button>
              </form>
            </div>
          </section>

          {/* single item  */}
          {singleItem !== null && (
            <section className="mt-6">
              <div className='bg-white p-6 rounded-lg shadow'>
                <div className="text-sm text-gray-500 break-all"><b>ID:</b> {singleItem._id}</div>
                <div className="mt-2"><b>Title:</b> <span className="ml-1 text-gray-800">{singleItem.title}</span></div>
                <p className="mt-2 text-gray-600"><b>Description:</b> <span className="ml-1">{singleItem.description}</span></p>
              </div>
            </section>
          )}

          {/* add item form  */}
          <section className="mt-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-3">Add Item</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                add(titles.add, descriptions.add)
              }} className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="Title"
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    if (val) setTitles(p => ({ ...p, add: val }));
                  }}
                  required
                  className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <textarea
                  placeholder="Description"
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    if (val) setDescs(p => ({ ...p, add: val }));
                  }}
                  required
                  className="border rounded-md px-3 py-2 h-28 resize-y focus:outline-none focus:ring-2 focus:ring-amber-300"
                ></textarea>
                <div>
                  <button type="submit" className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600">Add</button>
                </div>
              </form>
            </div>
          </section>

          {/* update by id form  */}
          <section className="mt-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-3">Update Item</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                update( titles.update, descriptions.update )
              }} className="flex flex-col gap-3">
                <input onChange={(e) => {
                  const val = e.target.value.trim()
                  if (val) setIds(p => ({ ...p, update: val }))
                }} type="text" placeholder="Enter ID" className='border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300' />
                <input
                  type="text"
                  placeholder="Title"
                  // value={titles.update}
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    if (val) setTitles(p => ({ ...p, update: val }));

                  }}
                  required
                  className='border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300'
                />
                <textarea
                  placeholder="Description"
                  // value={descriptions.update}
                  onChange={(e) => {
                    const val = e.target.value.trim();
                    if (val) setDescs(p => ({ ...p, update: val }));
                  }}
                  required
                  className='border rounded-md px-3 py-2 h-28 resize-y focus:outline-none focus:ring-2 focus:ring-amber-300'
                ></textarea>
                <div>
                  <button type="submit" className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600">Update</button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

export default App
