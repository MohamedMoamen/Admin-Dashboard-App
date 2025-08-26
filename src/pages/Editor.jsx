import React from 'react'
import {HtmlEditor,Image,Inject,Link,QuickToolbar,RichTextEditorComponent,Toolbar} from '@syncfusion/ej2-react-richtexteditor';
import {EditorData} from '../data/dummy';
import {Header} from '../components';
const Editor = () => {
  return (
    <div className="mt-20 md:mt-8 pt-6 bg-white rounded-3xl">
      <Header category="App" title="Editor" />
      <RichTextEditorComponent>
        <EditorData/>
        <Inject services={[HtmlEditor,Toolbar,Image,Link,QuickToolbar]} />
      </RichTextEditorComponent>
    </div>
  )
}

export default Editor