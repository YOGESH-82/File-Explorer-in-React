import React from "react";
import {useSelector, useDispatch} from 'react-redux';
import {toggleExpand, selectNode } from '../features/files/fileSlice';
import FileNode from './FileNode';

export default function FileTree() {
    const tree = useSelector( s => s.files.tree);
    return (
        <>
        <aside className="file-tree" style={{width:300, overflow: 'auto'}}>
            {tree.map(node => <FileNode key={node.id} node={node} level={0} />)}

        </aside>
        </>
    );
}