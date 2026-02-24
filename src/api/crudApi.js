
const URL = import.meta.env.VITE_API_URL ; 
const BASE_URL = `${URL}/api/v2`

const addItem = async (item) => {
    const res = await fetch(`${BASE_URL}/add`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(item)
        });
    return res.json();
}
const getData = async () => {
    const res = await fetch(`${BASE_URL}/allitems`,
        {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
    return res.json();
}
const getSingleItem = async (id) => {
    const res = await fetch(`${BASE_URL}/item/${id}`,
        {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
    return res.json();
}
const updateItem = async (id, item) => {
    const res = await fetch(`${BASE_URL}/item/${id}`, 
        {
            method : "PUT", 
            headers : {"Content-Type" : "application/json"},
            body : JSON.stringify(item)
        });
        return res.json()
}
const deleteItem = async (id) => {
    const res = await fetch(`${BASE_URL}/item/${id}`,
        {
            method : "DELETE",
            headers : {"Content-Type" : "application/json"},
        });
        return res.json();
        }

 export {addItem , getData, getSingleItem, updateItem, deleteItem}