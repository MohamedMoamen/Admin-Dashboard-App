import React from 'react'
import {ColorPickerComponent} from '@syncfusion/ej2-react-inputs';
import {Header} from '../components';
const change=(args)=>{
  document.getElementById('preview').style.backgroundColor=args.currentValue.hex;
}
const ColorPicker = () => {
  return (
    <div className="mt-20 md:mt-8 pt-6 bg-white rounded-3xl">
      <Header category="App" title="Color Picker" />
      <div className="text-center">
          <div id="preview" />
          <div className="flex justify-center items-center gap-20 flex-wrap mb-2">
            <div>
              <p className="text-2xl font-semibold mt-2 mb-4">Inline Palette</p>
              <ColorPickerComponent id="inline-palette" mode="Palette"
               modeSwitcher={false} inline showButtons={false} change={change} />
            </div>
            <div>
              <p className="text-2xl font-semibold mt-2 mb-4">Inline Picker</p>
              <ColorPickerComponent id="inline-picker" mode="Picker"
               modeSwitcher={false} inline showButtons={false} change={change} />
            </div>
          </div>
      </div>
    </div>
  )
}

export default ColorPicker