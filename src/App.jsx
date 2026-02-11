import React, { useEffect, useState } from 'react'
import { getData, addItem } from './api/crudApi'

const App = () => {
  const [items, setItems] = useState([]);
  useEffect(() => {
    loadData()
  }, []);
  const loadData = async () => {
    const data = await getData();
    setItems(data.data || data);
    console.log(data.data || data);

  }
  return (
    <>
    <div>
      {items.length === 0 ? (
        <h1>No Items Found !</h1>
      ) : (
        <ul>
          {items.map((value, index) => (
            <li key={value._id || index}>
              <b>{index + 1}</b>. {value.title} <br />
              <p>{value.description}</p>
            </li>
          ))}
        </ul>
      )}
      <h1>hello </h1>
    </div>
    </>
  )
}

export default App
