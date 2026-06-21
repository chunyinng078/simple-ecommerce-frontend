import React, { useEffect } from 'react';
import Nav from '../../components/shop/Nav';
import { Carousel  } from 'antd';
 const contentStyle = {
  height: '160px',
  color: '#fff',
  lineHeight: '160px',
  textAlign: 'center',
  background: '#364d79',
  width: '100%',
  margin: '0 auto',
 };

const Home = () => {
    useEffect(() => {
       
    }, []);
    const onChange = (currentSlide) => {
        console.log(currentSlide);
      };

    return (
        <div>
           <div>
            <Nav></Nav>
           </div>
           <div>
           <Carousel afterChange={onChange}>
                <div>
                    <img src="https://via.placeholder.com/540" alt="placeholder" style={contentStyle} />
                </div>
                <div>
                    <img src="https://via.placeholder.com/150" alt="placeholder" style={contentStyle} />

                </div>
                <div>
                    <img src="https://via.placeholder.com/150" alt="placeholder" style={contentStyle} />

                </div>
                <div>
                    <h3 style={contentStyle}>4</h3>
                </div>
            </Carousel>
           </div>
        </div>
    );
};

export default Home;