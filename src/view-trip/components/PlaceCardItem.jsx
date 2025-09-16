import { Button } from '@/components/ui/button'
import { GetPlacesDetails, PHOTO_REF_URL } from '@/service/GlobalAPI';
import React, { useEffect, useState } from 'react'
import { FaMapLocationDot } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';

function PlaceCardItem({ place }) {
    const [photoUrl,setPhotoUrl]=useState("")

    useEffect(()=>{
        place&&GetPlacePhoto()
    },[place])
    const GetPlacePhoto=async()=>{
        const data={
            textQuery:place.PlaceName
        }
        const result=await GetPlacesDetails(data).then(resp=>{
            // console.log(resp.data.places[0].photos[1].name)
            // console.log(resp);
            const PhotoUrl=PHOTO_REF_URL
            .replace('{NAME}',resp.data.places[0]?.photos[3]?.name)
            // console.log(PhotoUrl);
            setPhotoUrl(PhotoUrl);
        })
    }
    return (
        <Link to={`https://www.google.com/maps/search/?api=1&query=` + place?.PlaceName} target='_blank'>
            <div className='border rounded-xl p-3 mt-2 flex gap-5 hover:scale-105 transition-all hover:shadow-md cursor-pointer'>
                <img src={photoUrl?photoUrl:'/placeholder.png'} className='w-[130px] h-[130px] rounded-xl' alt="" />
                <div>
                    <h2 className='font-bold text-lg'>{place?.PlaceName}</h2>
                    <p className='text-sm text-gray-400'>{place?.PlaceDetails}</p>
                    <h2 className='mt-2'>🕙{place?.TimeToTravel}</h2>
                    <h2>Ticket Pricing: <span className='text-yellow-500'>🏷️{place?.TicketPricing}</span></h2>
                    <Button size="sm"><IoLocationOutline /></Button>
                </div>
            </div>
        </Link>
    )
}

export default PlaceCardItem