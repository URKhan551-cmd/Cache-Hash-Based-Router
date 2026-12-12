function hashKey(key) {
    let hash =0;
    for(let i=0; i<key.length;i++){
        hash = (Math.imul(hash, 31) + key.charCodeAt(i)) >>> 0;
    }
    return hash;
}

function getShard(key, serverCount) {
    if(!Number.isInteger(serverCount) || serverCount <= 0){
        throw new Error("Server Count must be posistive integer.");
    }

    return hashKey(key) % serverCount;
}

console.log(getShard("user:101", 3));
// pass the user id and 3 server are there
// hashKey will create a hash for the passed key
// thenn pass the hash to the sard func.
