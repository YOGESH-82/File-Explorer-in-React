import {createSlice} from '@reduxjs/toolkit'
import mockFs from '../../data/mockFs.json'
import { findNodeById, updateNodeById, deleteNodeById, addNodeAt } from './fileUtils';

const initialState = {
    tree: mockFs,
    selected : null,
    expanded : {}

};

const fileSlice = createSlice({
    name:'file',
    initialState,
    reducers:{
        toggleExpand(state, action){
            const id = action.payload;
            state.expanded[id] = !state.expanded[id];

        },
        selectNode(state, action){
            state.selected = action.payload;
        },

        createNode(state, action){
            const {parentId, node} = action.payload;
            addNodeAt(state.tree, parentId, node);
        },

        renameNode(state, action){
            const{id, newName} = action.payload;
            updateNodeById(state.tree, id, n => {n.name = newName;});

        },

        deleteNode(state, action){
            const id = action.payload;
            state.tree = deleteNodeById(state.tree, id);
            if(state.selected === id) state.selected = null;
        },

        updateFileContent(state, action){
            const {id, content} = action.payload;
            updateNodeById(state.tree, id, n => {if (n.type === 'file') n.content = content; });
        }
    }
})
export const {toggleExpand, selectNode, createNode, renameNode, deleteNode, updateFileContent } = fileSlice.actions; 
export default fileSlice.reducer