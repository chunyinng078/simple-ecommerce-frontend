import React from 'react';
import { Card } from 'antd';



const { Meta } = Card;
const App = () => (
  <Card
    hoverable
    style={{
      width: 240,
    }}
    cover={<img alt="example" src="" />}
  >
    <Meta title="" description="" />
  </Card>
);
export default App;