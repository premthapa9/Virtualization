import { useState } from "react";

const data = Array.from({ length: 500000 }).map((_, ind) => {
  return {
    name: `Item ${ind + 1}`,
    index: ind,
  };
});

const containerHeight = 500;
const itemHeight = 35;

const App = () => {
  const [VisibleData, setVisibileData] = useState(() => {
    return data.slice(0, Math.ceil(containerHeight / itemHeight) - 1);
  });
  const handleScroll = (e) => {
    const scrollTop = e.target.scrollTop;
    const startInd = Math.floor(scrollTop / itemHeight);
    const visibleone = Math.ceil(containerHeight / itemHeight);
    const endInd = Math.min(startInd + visibleone, data.length);
    const viewData = data.slice(startInd, endInd);

    setVisibileData(viewData);
  };
  return (
    <div>
      <h1>Simple Application to Implement Virtulization</h1>

      <div
        className="outContainer"
        style={{
          height: containerHeight + "px",
          overflow: "auto",
          border: "1px solid green",
          borderRadius: "10px",
          width: "50%",
          margin: "auto",
        }}
        onScroll={handleScroll}
      >
        <div
          className="innerContainer"
          style={{
            height: `${data.length * itemHeight}px`,
            position: "relative",
          }}
        >
          {/* Here we will display the visibleList without causing issue on render */}
          {VisibleData.map((el, ind) => (
            <div
              key={el.index}
              style={{
                height: itemHeight,
                border: "1px solid orange",
                margin: "5px auto",
                display: "flex",
                width: "99.6%",
                justifyContent: "center",
                alignItems: "center",
                position: "absolute",
                top: `${itemHeight * el.index}px`,
              }}
            >
              {el.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
