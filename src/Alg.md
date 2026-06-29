# Though process to capture

Step 1: ItemHeight, ContainerHeigh, ScrollTop

Step 2: StartIndex, EndIndex, Visbile

Step 3: Slice with Start and End Index followed by CSS Property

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
