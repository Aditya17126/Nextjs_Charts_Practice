import Image from 'next/image'
import React from 'react'

const UserCard = () => {
  return (
    <div className='rounded-2xl odd:bg-lamaPurple even:bg-lamaYellow p-4 flex-1'>
        <div className='flex justify-between items-center'>
            <span className='text-10px'>2024/25</span>
            <Image src="/message.png" alt="more" width={10} height={10}/>
        </div>
    </div>
  )
}

export default UserCard         