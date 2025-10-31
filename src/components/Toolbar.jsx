import React, { Children, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { createNode, renameNode, deleteNode } from '../features/files/fileSlice';
import { v4 as uuidv4 } from 'uuid';
import { findNodeById } from "../features/files/fileUtils";

export default function Toolbar() {
    const selected = useSelector(s => s.files.selected);
    const dispatch = useDispatch();
    const tree = useSelector(s => s.files.tree)

    const handleCreateFile = () => {
        if (!selected) return alert('Select folder to create inside');
        const parent = findNodeById(tree, selected);
        if(!parent || parent.type !== 'folder') return alert('select a foldert to create inside');

        const newNode = {
            id: uuidv4(),
            name: 'New File.text',
            type: 'file',
            content: ''
        };
        dispatch(createNode({ parentId: selected, node: newNode }));
        dispatch(selectAfterCreate(newNode.id));
    };

    const selectAfterCreate = (id) => (dispatch) => {
        dispatch({type: 'file/selectNode', payload: id});
    };

    const handleCreateFolder = () => {
        if (!selected) return alert('Select a folder to create a folder inside');
        const parent = findNodeById(tree, selected);
        if(!parent || parent.type !== 'folder') return alert('Select a folder to create a folder inside');
        const newNode = {id: uuidv4(), name: 'NewFolder', type : 'folder', Children: []};
        dispatch(createNode({parentId: selected, node: newNode}));
        dispatch(selectAfterCreate(newNode.id));
    }

    const handleRename = () => {
        if (!selected) return alert('Select a item to rename');
        const newName = prompt('Enter new name:');
        if (!newName) return;
        dispatch(renameNode({ id: selected, newName }));
    };

    const handleDelete = () => {
        if (!selected) return alert('Select item to delete');
        if (!window.confirm('Are you sure you want tot delete this item')) return;
        dispatch(deleteNode(selected));
        
    };

    return (
        <>
            {/* <div style={{padding: 9 , borderBottom : '1px soid #bcbabaff',display: 'flex', gap: 8}}>
            <input placeholder="name" value={name} onChange={e=>setName(e.target.value)}/>
            <button onClick={() => {
                if(!name.trim()) return alert('Enter Name');
                const node = {id: uuidv4(), type : 'file', name, content: ''};
                dispatch(createNode({parentId : selected && selected.startsWith('f') ? selected : 'root', node}));
                setName('');
            }}>New File</button>

            <button onClick={() => {
                if(!name.trim() || !selected) return alert('Select and Enter Name to Rename');
                dispatch(renameNode({id : selected, newName: name }));
                setName('');
            }}>
                Rename
            </button>

            <button onClick={() => {
                if(!selected) return alert('Select item to delete');
                if(!confirm('Delete selected item?')) return;
                dispatch(deleteNode(selected));
            }}>
                Delete
            </button>
        </div> */}

            <div style={{padding: '10px', borderBottom: '1px solid #222',  display: 'flex', gap: 8, marginBottom: '10px' }}>
                <button onClick={handleCreateFile}>📄 New File</button>
                <button onClick={handleCreateFolder}>📄 New Folder</button>
                <button onClick={handleRename}> Rename</button>
                <button onClick={handleDelete}>X Delete</button>
                <div style={{marginLeft: 'auto', alignSelf: 'center', color:'#413f3fff'}}>
                    {selected ? `Selected: ${selected}` : 'No selection'}
                    
                </div>

            </div>
        </>
    )

}
