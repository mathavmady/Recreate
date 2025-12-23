import React from 'react';
import s1 from '../assets/s1.jpg';
import s2 from '../assets/s2.jpg';
import s3 from '../assets/s3.jpg';
import s4 from '../assets/s4.jpg';
import s5 from '../assets/s5.jpg';
import '../styles/Symbol.css'
const Symbol = () => {
  return (
    <div className='sym-container'>
        <img className='sym-i i1' src={s1} alt='img1' />
        <img className='sym-i i2' src={s2} alt='img2' />
        <img className='sym-i i3' src={s3} alt='img3' />
        <img className='sym-i i5' src={s4} alt='img4' />
        <img className='sym-i i4'  src={s5} alt='img5' />
    </div>
  )
}

export default Symbol;