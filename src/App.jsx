import React, { useEffect, useRef, useState } from 'react';
import { getData, addItem, getSingleItem, updateItem, deleteItem } from './api/crudApi.js' ;

const App = () => {

  const [items, setItems] = useState([]);
  const [singleItem, setSingleItem] = useState(null);
  const [titles, setTitles] = useState({ add: "", update: "" });
  const [descriptions, setDescs] = useState({ add: "", update: "" });
  const [ids, setIds] = useState({ get: "", update: "", delete: "" });
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    loadData();
  }, [refresh]);


  // Get all data 
  const loadData = async () => {
    const data = await getData();
    console.log("Loaded data:", data.data);
    setItems(data.data);
  }
  // ADD Item
  const add = async (title, description) => {

    title = title.trim();
    description = description.trim();
    if (!title || !description) {
      alert("Title and description are required !");
      setTitles(p => ({ ...p, add: "" }));
      setDescs(p => ({ ...p, add: "" }));
      return;
    }
    const data = await addItem({ title, description })
    setItems([...items, data.data]);
    setTitles(p => ({ ...p, add: "" }));
    setDescs(p => ({ ...p, add: "" }));
  }
  // Get single item 
  const getItem = async (id) => {
    try {
      // const id = ids.get.trim();
      // const id = id.trim();
      //  alert(id);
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
      if (error.response?.status === 400) {
        console.log("Invalid ID format");
      } else if (error.response?.status === 404) {
        console.log("Item not found");
      } else {
        console.log("Something went wrong");
      }
    }
  }

  // Update a Item 
  const update = async (title, description) => {
    try {
      const id = ids.update.trim();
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
      if (!data.message) {
        setIds(p => ({ ...p, update: "" }));
        alert("Invalid Item ID");
        return;
      }
      alert(data.message);
      if (id === singleItem._id) {
        //  alert(id);
        getItem(id);
      }
      console.log(data.item);

      // setItems([...items]);
      setRefresh(prev => !prev);
      // reset values 
      setIds(p => ({ ...p, update: "" }));
      setTitles(p => ({ ...p, update: "" }));
      setDescs(p => ({ ...p, update: "" }));
    } catch (error) {
      console.log("Error : ", error.message);
    }
  }
  // delete a Item 
  const deleteById = async () => {
    try {
      const id = ids.delete.trim();
      if (!id || id.length === 0) {
        console.log("No ID is provided !");
        setIds(p => ({ ...p, delete: "" }));
        return;
      }
      console.log("ID for delete ====> " + " " + id);
      const data = await deleteItem(id);
      setIds(p => ({ ...p, delete: "" }));
      alert(data.message);
      if (id === singleItem._id) {
         alert(id);
         setSingleItem(null)
        // getItem(id);
      }
      setRefresh(prev => !prev)
      console.log(data);
    } catch (error) {
      alert("Error : ", error.message);
    }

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
                    <div className="text-sm text-white "><span className='bg-gray-600 rounded px-2 py-0.5'>{index + 1}</span></div>
                    <div className="mt-4 text-xs text-gray-400 break-all"><span className="font-semibold text-gray-700">ID:</span> {value._id}</div>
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
                    setTitles(p => ({ ...p, add: e.target.value }));
                  }}
                  required
                  className="border-2 border-gray-400/20 rounded px-3 py-2 focus:outline-none focus:border-emerald-400/30 focus:bg-emerald-50/30 transition"
                />
                <textarea
                  placeholder="Description"
                  value={descriptions.add}
                  onChange={(e) => {
                    setDescs(p => ({ ...p, add: e.target.value }));
                  }}
                  required
                  className="border-2 border-gray-400/20 rounded px-3 py-2 h-28 resize-y focus:outline-none focus:border-emerald-400/30 focus:bg-emerald-50/30 transition"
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
                getItem(ids.get.trim());
              }} className='flex flex-col sm:flex-row sm:items-center gap-3'>
                <input onChange={(e) => {
                  setIds(p => ({ ...p, get: e.target.value }))
                }}
                  type="text" placeholder="Enter ID" value={ids.get} required className='border-2 border-gray-400/20 rounded px-3 py-2 w-full sm:w-auto focus:outline-none  focus:border-blue-400/30 focus:bg-blue-50/40 transition' />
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
                  setIds(p => ({ ...p, update: e.target.value }))
                }} type="text" placeholder="Enter ID" value={ids.update} className='border-2 border-gray-400/20 rounded px-3 py-2 focus:outline-none focus:border-amber-400/30 focus:bg-amber-50/30 transition' />
                <input
                  type="text"
                  placeholder="Title"
                  value={titles.update}
                  onChange={(e) => {
                    setTitles(p => ({ ...p, update: e.target.value }));

                  }}
                  required
                  className='border-2 border-gray-400/20 rounded px-3 py-2 focus:outline-none focus:border-amber-400/30 focus:bg-amber-50/30 transition'
                />
                <textarea
                  placeholder="Description"
                  value={descriptions.update}
                  onChange={(e) => {
                    setDescs(p => ({ ...p, update: e.target.value }));
                  }}
                  required
                  className='border-2 border-gray-400/20 rounded px-3 py-2 h-28 resize-y focus:outline-none focus:border-amber-400/30 focus:bg-amber-50/30 transition'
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
                  setIds(p => ({ ...p, delete: e.target.value }))
                }}
                  type="text" placeholder="Enter ID" value={ids.delete} required className='border-2 border-gray-400/20 rounded px-3 py-2 w-full sm:w-auto focus:outline-none focus:border-red-500/30 focus:bg-red-50/40 transition' />
                <button type="submit" className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'>Delete</button>
              </form>
            </div>
          </section>
          {/* delete confirmation Modal */}
          <div className="hidden fixed inset-0 z-40 min-h-full overflow-y-auto overflow-x-hidden transition flex items-center">
            {/* overlay */}
            <div
              aria-hidden="true"
              className="fixed inset-0 w-full h-full bg-black/50 cursor-pointer"
            ></div>
            {/* Modal */}
            <div className="hidden relative w-full cursor-pointer pointer-events-none transition my-auto p-4">
              <div className="hidden w-full py-2 bg-white/30 backdrop-blur-lg shadow-2xl border-2 border-gray-600/10 cursor-default pointer-events-auto  relative rounded-xl mx-auto max-w-sm">
                <button
                  tabIndex={-1}
                  type="button"
                  className="absolute top-2 right-2 rtl:right-auto rtl:left-2"
                >
                  <svg
                    title="Close"
                    tabIndex={-1}
                    className="h-4 w-4 cursor-pointer text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="sr-only">Close</span>
                </button>
                <div className="space-y-2 p-2">
                  <div className="p-4 space-y-2 text-center dark:text-white">
                    <h2
                      className="text-xl font-bold tracking-tight"
                      id="page-action.heading"
                    >
                      Delete John Doe
                    </h2>
                    <p className="text-gray-500">
                      Are you sure you would like to do this?
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div
                    aria-hidden="true"
                    className="border-t dark:border-gray-700 px-2"
                  />
                  <div className="px-6 py-2">
                    <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
                      <button
                        type="button"
                        className="inline-flex items-center justify-center py-1 gap-1 font-medium rounded-lg border transition-colors outline-none focus:ring-offset-2 focus:ring-2 focus:ring-inset dark:focus:ring-offset-0 min-h-[2.25rem] px-4 text-sm text-gray-800 bg-white border-gray-300 hover:bg-gray-50 focus:ring-primary-600 focus:text-primary-600 focus:bg-primary-50 focus:border-primary-600 dark:bg-gray-800 dark:hover:bg-gray-700 dark:border-gray-600 dark:hover:border-gray-500 dark:text-gray-200 dark:focus:text-primary-400 dark:focus:border-primary-400 dark:focus:bg-gray-800"
                      >
                        <span className="flex items-center gap-1">
                          <span className="">Cancel</span>
                        </span>
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center py-1 gap-1 font-medium rounded-lg border transition-colors outline-none focus:ring-offset-2 focus:ring-2 focus:ring-inset dark:focus:ring-offset-0 min-h-[2.25rem] px-4 text-sm text-white shadow focus:ring-white border-transparent bg-red-600 hover:bg-red-500 focus:bg-red-700 focus:ring-offset-red-700"
                      >
                        <span className="flex items-center gap-1">
                          <span className="">Confirm</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </>
  )
}

export default App
