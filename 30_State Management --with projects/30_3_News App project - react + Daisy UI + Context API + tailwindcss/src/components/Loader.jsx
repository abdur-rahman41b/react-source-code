import React from 'react'
import Wrapper from './Wrapper';

function Loader() {
  return (
    <Wrapper>
      <div className="h-145 bg-base-100 flex justify-center items-center">
        <span className="loading loading-spinner text-warning"></span>
      </div>
    </Wrapper>
  );
}

export default Loader
