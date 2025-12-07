import { Card,Badge } from 'antd'
import FormItemLabel from 'antd/es/form/FormItemLabel'
import React from 'react'

function RapCard(props) {
  return (
    <>
        <Badge.Ribbon
            text={props.c}
            className="font-medium bg-gray-400! px-5! text-black/50! py-1! mastShadow"                
        >
            <Card hoverable className='shadow-sm mb-5!'>
            {/* top div  */}
            <div className='flex gap-3'>
                {/* img  */}
                <div className='bg-linear-to-br from-indigo-300 to-indigo-300 via-orange-200 w-[60px] h-[60px] rounded-md'></div>
                {/* text  */}
                <div>
                    <h1 className='text-2xl font-bold'>{props.songName}</h1>
                    <p>{props.date}</p>
                </div>    
            </div>

            {/* buttom div  */}
            <div className='mt-2 h-[100px]'>
                <p className='py-2 text-neutral-400'>{props.hook}</p>
            </div>

        </Card>
        </Badge.Ribbon>
    </>
  )
}

export default RapCard