import React, {useState, useEffect} from "react";
import {useSelector, useDispatch} from 'react-redux';
import {updateFileContent} from '../features/files/fileSlice';
import { findNodeById } from "../features/files/fileUtils";

export default function FileViewer(){
    const tree = useSelector(s => s.files.tree);
    const selectedId = useSelector(s => s.files.selected);
    const [content, setContent] = useState('');
    const dispatch = useDispatch();

    useEffect(() => {
        if(!selectedId) return setContent('');
        const node = findNodeById(tree,selectedId);
        if(node && node.type === 'file') setContent(node.content || '');
        else setContent('');
    },[selectedId, tree])

    if(!selectedId) return <div style={{padding: 16}}>Select a file or folder</div>

    const node = findNodeById(tree, selectedId);
    if(!node) return <div style={{padding: 16}}>Not found</div>;

    if(node.type === 'folder'){
        return <div style={{padding: 16}}>Folder: {node.name} - {node.children?.length || 0 } items</div>;
    }

    return(
        <>
        <div style={{padding:12}}>
            <h3>{node.name}</h3>
            <textarea 
            value={content} 
            onChange={e => setContent(e.target.value)}
            rows={18} 
            style={{width:'100%', fontFamily:'inherit', }}
            />

            <button onClick={() => dispatch(updateFileContent({id: node.id, content}))}>Save</button>
            
        </div>
        </>
    )


}