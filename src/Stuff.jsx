// Stuff.jsx
import { useEffect, useRef } from 'react';
import '../src/css/stuff.css';

function Stuff() {
  const boxRefs = useRef([]);

  const getRandomPosition = () => {
    return Math.floor(Math.random() * 31) - 15; // Random between -15 and 15
  };

  useEffect(() => {
    boxRefs.current.forEach((box, index) => {
      if (box) {
        // Generate random positions for multiple keyframes to create bouncing effect
        const pos0Top = getRandomPosition();
        const pos0Left = getRandomPosition();
        const pos25Top = getRandomPosition();
        const pos25Left = getRandomPosition();
        const pos50Top = getRandomPosition();
        const pos50Left = getRandomPosition();
        const pos75Top = getRandomPosition();
        const pos75Left = getRandomPosition();

        // Set CSS custom properties for this specific box
        box.style.setProperty('--pos-0-top', `${pos0Top}px`);
        box.style.setProperty('--pos-0-left', `${pos0Left}px`);
        box.style.setProperty('--pos-25-top', `${pos25Top}px`);
        box.style.setProperty('--pos-25-left', `${pos25Left}px`);
        box.style.setProperty('--pos-50-top', `${pos50Top}px`);
        box.style.setProperty('--pos-50-left', `${pos50Left}px`);
        box.style.setProperty('--pos-75-top', `${pos75Top}px`);
        box.style.setProperty('--pos-75-left', `${pos75Left}px`);
      }
    });
  }, []);

  return (
    <>
      <div
        className='box box1'
        ref={el => boxRefs.current[0] = el}
      ></div>
      <div
        className='box box2'
        ref={el => boxRefs.current[1] = el}
      ></div>
      <div
        className='box box3'
        ref={el => boxRefs.current[2] = el}
      ></div>
      <div
        className='box box4'
        ref={el => boxRefs.current[3] = el}
      ></div>
      <div
        className='box box5'
        ref={el => boxRefs.current[4] = el}
      ></div>
    </>
  );
}

export default Stuff;