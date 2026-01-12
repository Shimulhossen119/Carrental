import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
     <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500'>
            <div className='flex flex-wrap justify-between gap-8 pb-6 border-borderColor items-start border-b'>
                <div>
                    <img src={assets.logo} alt="logo" className=' h-8 md:h-9' />
                    <p className='max-w-80 mt-3'>
                        Premium car rental service offering a wide range of vehicles for all your travel needs, ensuring comfort, style, and affordability.

                    </p>
                    <div className='flex items-center gap-3 mt-6'>
                        <a href=""><img src={assets.instagram_logo} className='w-5 h-5' alt="Instagram" /></a>
                        <a href=""><img src={assets.facebook_logo} className='w-5 h-5'  alt="Facebook" /></a>
                        <a href=""><img src={assets.twitter_logo} className='w-5 h-5' alt="Twitter" /></a>
                       
                    </div>
                </div>

                <div>
                    <h2 className='text-base font-medium uppercase text-gray-800'>COMPANY</h2>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">List Your Car</a></li>
                        <li><a href="#">Browse Cars</a></li>
                        
                    </ul>
                </div>

                <div>
                    <h2 className='text-base font-medium uppercase text-gray-800'>SUPPORT</h2>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="/help">Help Center</a></li>
                        <li><a href="#">Safety Information</a></li>
                        <li><a href="#">Cancellation Options</a></li>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">Accessibility</a></li>
                    </ul>
                </div>

                <div>
                    <h2 className='text-base font-medium uppercase text-gray-800'>Contact</h2>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li>5487 Luxury Drives</li>
                        <li>Los Angeles, CA 90001</li>
                        <li>Email: support@carrental.com</li>
                        <li>Phone: (123) 456-7890</li>
                    </ul>
                </div>

                
            </div>
            
            <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
                <p>© {new Date().getFullYear()} Brand . All rights reserved.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href="#">Privacy</a> </li>
                    <li> | </li>
                    <li><a href="#">Terms</a> </li>
                    <li> | </li>
                    <li><a href="#">Sitemap</a> </li>
                    <li> | </li>
                </ul>
            </div>
        </div>
  )
}

export default Footer