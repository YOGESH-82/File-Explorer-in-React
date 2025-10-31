import { useState } from 'react'
import Toolbar from './components/Toolbar'
import FileViewer from './components/FileViewer'
import FileTree from './components/FileTree'
import { Provider, useSelector } from 'react-redux'
import { store } from './app/store'
import { findNodeById } from './features/files/fileUtils'

function App() {

  function SelectedStatus(){
    const selectedId = useSelector(s => s.files.selected);
    const tree = useSelector(s => s.files.tree);
    if(!selectedId) return <div style={{padding:'8', color:'#666'}}>No selection</div>;
    const node = findNodeById(tree, selectedId);
    if(!node) return <div style={{padding:'8', color:'#666'}}>Selected: (not found)</div>;
    return <div style={{padding: 8}}>Selected: <strong>{node.name}</strong> - {node.type}</div>;
  }

  return (
  <Provider store={store}>
    <div style={{display: 'flex', height: '100vh', flexDirection: 'column'}}>
      <Toolbar/>
      <SelectedStatus/>
      <div style={{display : 'flex', flex: 1}}>
        <div style={{width: 320, borderRight: '1px solid #eee', overflow:'auto'}}>
          <FileTree/>
        </div>
        <div style={{flex: 1}}>
          <FileViewer/>
        </div>

      </div>
    </div>
  </Provider>
  )
}

export default App
