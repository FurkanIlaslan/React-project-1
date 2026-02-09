import { useEffect, useState } from "react";

const Counter = ({ productId }) => {
  const [count, setCount] = useState(() => {
    const stored = localStorage.getItem(`counter-${productId}`);
    return stored ? Number(stored) : 1;
  });

  const increase = () => {
    setCount(prev => prev + 1);
  };

  const decrease = () => {
    if (count > 1) {
      setCount(prev => prev - 1);
    }
  };

  useEffect(() => {
    localStorage.setItem(`counter-${productId}`, count);
  }, [count, productId]);

  return (
    <div className="my-3">
      <button onClick={decrease} className="btn btn-danger btn-sm">
        -
      </button>

      <button className="btn btn-secondary btn-sm mx-2" disabled>
        {count}
      </button>

      <button onClick={increase} className="btn btn-primary btn-sm">
        +
      </button>
    </div>
  );
};

export default Counter;
