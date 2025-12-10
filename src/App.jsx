import { useState } from 'react'
import './App.css'
import LogoImage from './components/LogoImage';
import TotalLinesSelectBox from './components/TotalLinesSelectBox';
import ItemsInLine from './components/ItemsInLine';
import SelectBox from './components/SelectBox';
import Bars from './components/Bars';

function App() {
  const [color, setColor] = useState("blue");
  const [totalLines, setTotalLines] = useState("5");
  const [itemsInLines, setItemsInLine] = useState("2");
  return (
    <>
      <div class="app-container">
        <LogoImage />
        <div className='controls-section'>
          <div className='form-group'>
            <SelectBox color={color} setColor={setColor} />
          </div>
          <div className='input-group'>
            <TotalLinesSelectBox setTotalLines={setTotalLines} totalLines={totalLines} />
            <ItemsInLine setItemsInLine={setItemsInLine} itemsInLines={itemsInLines} />
          </div>
          <Bars itemsInLines={itemsInLines} totalLines={totalLines} color={color} />
        </div>
      </div>
    </>
  )
}

export default App
