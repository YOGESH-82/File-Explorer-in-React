import React from "react";
import {useSelector, useDispatch} from 'react-redux';
import {toggleExpand, selectNode } from '../features/files/fileSlice';

export default function FileNode({node, level = 0}){
    const dispatch = useDispatch();
    const expanded = useSelector( s => s.files.expanded?.[node?.id]);
    const selected = useSelector ( s => s.files.selected);

       if(!node) return null;

       const isSelected = selected === node.id;

    return(
        <>
        <div style={{paddingleft: level * 12}}>
            <div onClick={(e) => {
                dispatch(selectNode(node.id));
                if (node.type === 'folder') dispatch(toggleExpand(node.id));
              
               
            }}
            style={{padding: '6px 8px', borderRadius: 5, alignItems: 'center', display:'flex', cursor:'pointer', background: selected === node.id ? '#5c8eebff' : 'transparent'}}
            onMouseEnter={e => {if (!isSelected) e.currentTarget.style.background = '#f5d5d5ff';}}
            onMouseLeave={e => {if (!isSelected) e.currentTarget.style.background = 'transparent';}}


            >
               <span style={{width:22, textAlign: 'center'}}>
                 {node.type == 'folder' ? (expanded ? '📂' : '📂') : '📄'}
               </span>
                <div style={{marginLeft: 8, userSelect: 'none' }}>{node.name}</div>
                {node.children && expanded && (
                    <div>
                        {node.children.map(c => <FileNode key={c.id} node={c} level={level + 1} />)}
                    </div>
                )}
            </div>

        </div>
        </>
    )
}