import React from 'react'
import Item from './Item';

function Page2({ data }) {
  // now data is the array
  return (
    <div className="page2-parent">
      {data.map(item => <Item key={item.id} {...item} />)}
    </div>
  );
}

export default Page2
