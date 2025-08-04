import React from 'react'
import CompanyImage from "../../assets/company.jpg"
import Image1 from "../../assets/employee1.jpg"
const Content = () => {
  return (
    <>
      <div className='flex flex-col-reverse md:flex-row justify-between items-center
      p-5 gap-2'
      //style={{ height: "calc(100vh - 80px)" }}
      >

        <div className='p-3'
          data-aos="zoom-in" data-aos-delay="1100">
          <img className='rounded-2xl' src={CompanyImage} alt="" />
        </div>

        <div className='text-center'>
          <h1 className='text-2xl text-gray-800 font-medium mt-1'
            data-aos="fade-right" data-aos-delay="1400">
            Our Purose
          </h1>
          <p className='max-w-sm font-bold text-center md:text-left mt-2'
            data-aos="fade-left" data-aos-delay="1700">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis ipsum sit beatae quisquam sunt distinctio eligendi, architecto assumenda sapiente eum. Iste laboriosam delectus pariatur assumenda corrupti, quod quia veritatis itaque?
          </p>
        </div>
      </div>

      <div className='text-center mb-[50px]'>
        <h1 className='text-[30px] my-2.5 bg-gray-200 p-1'>Our Team</h1>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-8'>
          <div className='flex flex-col items-center justify-center gap-3.5 bg-gray-400 p-2 rounded-4xl'>
            <img src={Image1} alt="" data-aos="zoom-in-up" data-aos-delay="1850"
              className='w-[150px] rounded-full h-[150px]' />
            <h2 className='tracking-wide text-2xl text-blue-700'
              data-aos="fade-right" data-aos-delay="2000">Obai Khsara</h2>
            <h4 className='text-[20px]'
              data-aos="fade-left" data-aos-delay="2000">React Front-end Web Developer</h4>
          </div>

          <div
            className='flex flex-col items-center justify-center gap-3.5 bg-gray-400 p-2 rounded-4xl'>
            <img src={Image1} alt="" className='w-[150px] rounded-full h-[150px]'
              data-aos="zoom-in-up" data-aos-delay="1850" />
            <h2 className='tracking-wide text-2xl text-blue-700'
              data-aos="fade-right" data-aos-delay="2000">Omran</h2>
            <h4 className='text-[20px]'
              data-aos="fade-left" data-aos-delay="2000">Laravel Back-end Web Developer</h4>
          </div>

          <div
            className='flex flex-col items-center justify-center gap-3.5 bg-gray-400 p-2 rounded-4xl'>
            <img src={Image1} className='w-[150px] rounded-full h-[150px]'
              data-aos="zoom-in-up" data-aos-delay="1850" />
            <h2 className='tracking-wide text-2xl text-blue-700'
              data-aos="fade-right" data-aos-delay="2000">Arfan</h2>
            <h4 className='text-[20px]'
              data-aos="fade-left" data-aos-delay="2000">Network Engineer</h4>
          </div>
        </div>
      </div>

    </>
  )
}

export default Content