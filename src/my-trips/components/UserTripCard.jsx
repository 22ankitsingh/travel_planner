import { GetPlacesDetails, PHOTO_REF_URL } from '@/service/GlobalAPI'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function UserTripCard({trip}) {
    const [photoUrl,setPhotoUrl]=useState("")

    useEffect(()=>{
        trip&&GetPlacePhoto()
    },[trip])
    const GetPlacePhoto=async()=>{
        const data={
            textQuery:trip?.userSelection?.location?.label
        }
        const result=await GetPlacesDetails(data).then(resp=>{
            // console.log(resp.data.places[0].photos[1].name)
            // console.log(resp);
            const PhotoUrl=PHOTO_REF_URL
            .replace('{NAME}',resp.data.places[0]?.photos[5]?.name)
            // console.log(PhotoUrl);
            setPhotoUrl(PhotoUrl);
        })
    }
  return (
    <Link to={`/view-trip/`+trip?.id}>
    <div className='mb-5 hover:scale-105 transition-all'>
        <img src={photoUrl?photoUrl:'/placeholder.png'} alt="" className='object-cover rounded-xl h-[300px]' />
        <div>
            <h2 className='font-bold text-lg'>{trip?.userSelection?.location?.label}</h2>
            <h2 className='text-sm text-gray-500'>{trip?.userSelection?.noOfDays} Days trip with {trip?.userSelection?.budget} Budget</h2>
        </div>
    </div>
    </Link>
  )
}

export default UserTripCard