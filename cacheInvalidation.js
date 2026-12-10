class Cache {
    constructor(){
        this.store = new Map();
    }

    get(key){
        if(!this.store.has(key)){
            return undefined;
        }

        return this.store.get(key);
    }


    set(key, value){
        this.store.set(key, value);
    }

    delete(key){
        return this.store.delete(key);
    }


    clear(){
        this.store.clear();
    }
}

const cache = new Cache();
cache.set("user:101", {
    id: 101,
    name: "Ali",
});

console.log(cache.get("user:101"));

// "user:101" -> internally ref to the object user.
// but a real cache need more than get, set and delete.



class TTLCache {
    constructor (){
        this.store = new Map();
    }

    set(key, value, ttlMs){
        const expiresAt = Date.now() + ttlMs;

        this.store.set(key, { vlue, expiresAt,});
    }

    get(key){
        const entry = this.store.get(key);

        if(entry === undefined){
            return undefined;
        }

        if(Date.now() >= entry.expiresAt){
            this.store.delete(key);
            return undefined;
        }

        return entry.value;
    }

    delete(key){
        return this.store.delete(key);
    }
}

const cache2 = new TTLCache();
cache2.set("session:abc", {userId: 101}, 5000);
console.log(cache.get("session:abc"));

