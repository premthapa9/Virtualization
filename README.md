# Though process to capture

Step 1: Have the static or const Data such as containerHeight, ItemHeight, data.

Step 2. Have useState for the visibledata you want to render rather than all data using slice from 0, Math.ceil(containerHeight / ItemHeight)

Step 3: Prepare the Mock UI, you need three Div, One outDiv with containerHeight, inner Div with height = data.length \* ItemHeight and thied actual div where we render the sliced data or state value. Also keep not of few things overflow and onScroll event handler auto for outDiv, postion relative for innerdiv and absolute and top for actual render data

Step 4: Work on onScroll event handler function. Key thing to remember, have scrollTop with e.target.scrollTop which is need to calcualte the startIndex, calculate Endindex for slice and visibleItem. Create new array using slice and set state to that new array.

# Implemenation

```javascript
// Creating dummy data for the test and constat value
const data = Array.from({ length: 50000 }).map((_, ind) => ({
  Task: `Task name ${ind + 1}`,
  index: ind,
}));

const ContHeight = 500;
const ItemHeight = 35;

// We need one state which we want to render on our UI
// Initial
const [visibleData, setVisibleData] = useState(() => {
  return data.slice(0, Math.ciel(contHeight / ItemHeight));
});

// We need Two div one will be the container where we want to display it, other will the scroll cont
// where we will render our acutal visibiledata.
```

```JSX
<div className='outCont' style={{height:ContHeight + 'px', overflow:'auto'}} onScroll={handleScroll}>
<div className='inCont' style={{height:`${data.length * ItemHeight}px`, position:'relative'}}>
{/*  Here i display the content  */}
{visibleData.map((el,ind) => )
<div key={el.index} style={{position:'absolute', top: (ItemHeight * el.index)+'px'}}>
{el.Task}
</div>}
</div>

</div>
```

```javascript
const handleScroll = (e) => {
  const scrollTop = e.target.scrollTop;
  const startInd = Math.floor(scrollTop / ItemHeight);
  const vis = Math.ciel(ContHeight / ItemHeight);
  const endInd = Math.min(startInd + vis, data.length);

  const Itemone = data.slice(startInd, endInd);
  setVisibleData(Itemone);
};
```
