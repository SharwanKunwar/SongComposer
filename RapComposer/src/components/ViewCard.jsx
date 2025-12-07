import { Card, Tooltip } from 'antd'
import { Copy, Delete, LucideDelete } from 'lucide-react'
import React from 'react'
import 'remixicon/fonts/remixicon.css'

function ViewCard(props) {
  return (
    <>
        <div className='w-full h-[80vh] flex flex-col gap-3'>
            <div className='flex justify-between'>
                <div>
                    <h1 className='font-bold tracking-wide text-2xl'>{props.title}</h1>
                    <p>CreatedAt: {props.date}</p>
                </div>
               
            </div>
            
            {/* hook  */}
            <div className='mt-3'>
                {/* <h1 className='border-r-3 border-indigo-500/30 border-l-3 border-t-3 text-xl rounded-t-sm px-10 ml-5 inline'>Hook</h1> */}
                <Card className='shadow rounded-md!'>
                    <h1 className='font-medium'>{props.hook}</h1>
                </Card>
            </div>
            {/* song  */}
            <div className=' h-full py-5 overflow-y-scroll hide-scrollbar px-1 text-center bg-gray-800 text-white rounded-t-md'>
                <pre>
                    {props.lyric}
                </pre>
            </div>
        </div>
    </>
  )
}

export default ViewCard