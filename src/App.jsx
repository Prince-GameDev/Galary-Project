import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)


  const getData = async () => {
    try 
    {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=20`)
      setData(response.data)
      console.log(response.data)
    } 
    catch (error) 
    {
      console.error('Error fetching data:', error)
    }
  }
  useEffect(()=>{
    getData()
  },[page])
  

let printUserData = (
  <div className="w-full max-w-4xl mx-auto mb-6 px-6 py-4 bg-gray-800 rounded-xl shadow-md">
    <h3 className="text-center text-lg font-semibold tracking-wide">
      {data.length > 0 
        ? `Showing ${data.length} images` 
        : 'No images to show'}
    </h3>
  </div>
)
  return (
    <div className='bg-black full-screen text-white text-2xl flex items-center justify-between flex-col p-4 '>
      
      {printUserData}
      
      <div className='mb-4 flex flex-wrap items-center justify-center gap-4'>


        {data.map(item => (

          <div key={item.id} className='bg-gray-800 p-4 rounded items-center text-center'>

            <a href={item.download_url} target='_blank' rel='noopener noreferrer'>
            <img src={item.download_url} alt={item.author} className='w-64 h-64 object-cover rounded' />
            </a>

            <p className='text-sm mt-2'>{item.author}</p>

            <p className='text-xs'>{item.width} x {item.height}</p>
 
          </div>

        ))}


      </div>
      <div className='flex items-center justify-center py-4 px-4 gap-4'>
        <button 
        className='bg-gray-800 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-4xl mr-2'
        onClick={() => {
          setPage(page > 1 ? page - 1 : 1);
          setData([]);
         }}>
          Prev
        </button>
        <h4 className='text-white text-center text-lg font-semibold tracking-wide'>Page {page}</h4>        
        <button 
        className='bg-gray-800 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-4xl '
        onClick={() => {
          setPage(page + 1);
          setData([]);
        }}>
          Next
        </button>
    
      </div>
      </div>
    
  )
}

export default App
