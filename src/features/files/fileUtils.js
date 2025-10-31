export function findNodeById(nodes, id){
    if (!nodes) return null;
   for (const n of nodes){
    if(n.id === id ) return n;
    if (n.children){
        const found = findNodeById(n.children, id);
        if (found) return found;
    }
   }

   return null;
}


export function updateNodeById(nodes, id, updater){
    if (!nodes) return false;
    for (const n of nodes){
        if(n.id === id) {
            updater(n);
            return true;
        }
        if(n.children) {
            if(updateNodeById(n.children, id, updater)) return true
        }
    }

    return false;
}

export function deleteNodeById(nodes, id){
    if(!nodes) return nodes;
    const result = [];
    for(const n of nodes){
        if(n.id === id) {
            continue;
        }

        if (n.children){
            n.children = deleteNodeById(n.children, id);
        }
        result.push(n);
    }
    return result
}

export function addNodeAt(nodes, parentId, node){
   if (!parentId){
    nodes.push(node);
    return true;
   }
   const parent = findNodeById(nodes, parentId);
   if (parent && parent.type === 'folder'){
    parent.children = parent.children || [];
    parent.children.push(node);
    return true;
   }

   return false;

}

export function getParent(nodes, id, parent = null){
    if(!nodes) return null;
    for(const n of nodes){
        if(n.id === id) return {parent, node: n};
        if(n.children){
            const found = getParent(n.children, id, n);
            if(found) return found;
        }
    }  
    return null;
}