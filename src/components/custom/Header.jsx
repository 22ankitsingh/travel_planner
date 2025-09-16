import React, { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader
} from "@/components/ui/dialog";
import { googleLogout, useGoogleLogin } from '@react-oauth/google';
import { FcGoogle } from "react-icons/fc";
import axios from 'axios';

function Header() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    // console.log(user);
  }, []);

  const login = useGoogleLogin({
    onSuccess: (codeResp) => {
      GetUserProfile(codeResp);
    },
    onError: (error) => console.log(error)
  });

  const GetUserProfile = (tokenInfo) => {
    axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`,
      {
        headers: {
          Authorization: `Bearer ${tokenInfo?.access_token}`,
          Accept: 'Application/json'
        }
      }).then((resp) => {
        console.log(resp);
        localStorage.setItem('user', JSON.stringify(resp.data));
        setOpenDialog(false);
        window.location.reload();
      });
  };

  return (
    <div className='p-2 shadow-sm flex  sm:flex-row justify-between items-center px-4 sm:px-5'>
      <a href="/" className='cursor-pointer'>
        <img src="/logo.svg" alt="logo" className='w-8 h-8 sm:w-10 sm:h-10' />
      </a>
      <div className='mt-4 sm:mt-0'>
        {user ?
          <div className='flex sm:flex-row items-center gap-2 sm:gap-3'>
            <a href="/create-trip">
              <Button variant='outline' className='rounded-full text-sm sm:text-base'>➕ Create Trips</Button>
            </a>
            <a href="/my-trips">
              <Button variant='outline' className='rounded-full text-sm sm:text-base'>My Trips</Button>
            </a>
            <Popover>
              <PopoverTrigger>
                <img src={user?.picture} alt="" className='h-5 w-5 sm:h-10 sm:w-10 rounded-full cursor-pointer' />
              </PopoverTrigger>
              <PopoverContent className='text-center'>
                <Button onClick={() => {
                  googleLogout();
                  localStorage.removeItem('user');
                  window.location.reload();
                }} className='text-sm sm:text-base'>Log Out</Button>
              </PopoverContent>
            </Popover>
          </div>
          :
          <Button onClick={() => setOpenDialog(true)} className='text-sm sm:text-base'>Sign In</Button>
        }
      </div>
      <Dialog open={openDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogDescription>
              <img src="/logo.svg" alt="logo" className='w-8 h-8 sm:w-10 sm:h-10' />
              <h2 className='font-bold text-lg sm:text-xl mt-5'>Sign In With Google</h2>
              <p className='text-sm sm:text-base'>Sign in to the App with Google authentication securely</p>
              <Button 
                onClick={login}
                className="w-full mt-4 sm:mt-5 flex gap-3 items-center">
                <FcGoogle className='h-6 w-6 sm:h-7 sm:w-7' />
                Sign In With Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Header;
