import { GetPlacesDetails, PHOTO_REF_URL } from '@/service/GlobalAPI'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function HotelCardItem({ hotel, index }) {
    const [photoUrl,setPhotoUrl]=useState("")

    useEffect(()=>{
        hotel&&GetPlacePhoto()
    },[hotel])
    const GetPlacePhoto=async()=>{
        const data={
            textQuery:hotel?.HotelName
        }
        const result=await GetPlacesDetails(data).then(resp=>{
            // console.log(resp.data.places[0].photos[1].name)
            // console.log(resp);
            const PhotoUrl=PHOTO_REF_URL
            .replace('{NAME}',resp.data.places[0].photos[3].name)
            // console.log(PhotoUrl);
            setPhotoUrl(PhotoUrl);
        })
    }
    return (
        <div>
            <Link to={`https://www.google.com/maps/search/?api=1&query=` + hotel?.HotelName + "," + hotel.HotelAddress} target='_blank' key={index}>
                <div key={index} className='hover:scale-105 transition-all cursor-pointer'>
                    <img src={photoUrl?photoUrl:'/placeholder.png'} alt="" className='rounded-xl h-[180px] w-full object-cover' />
                    <div className='my-2 flex flex-col gap-2'>
                        <h2 className='font-medium'>🏩 {hotel?.HotelName}</h2>
                        <h2 className='text-xs text-gray-500'>📍{hotel?.HotelAddress}</h2>
                        <h2 className='text-sm'>💵 {hotel?.Price}</h2>
                        <h2 className='text-sm'>⭐ {hotel?.Rating}</h2>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default HotelCardItem