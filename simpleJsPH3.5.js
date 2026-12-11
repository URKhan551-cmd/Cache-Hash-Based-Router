class IncrementalHashMap {
    constructor(){
        this.table = Array(4).fill(null);
        this.nextTable  = null;
        this.rehashIndex = -1;
        this.size = 0;
    }

    hash(key){
        let hash = 0;
        for(let i=0; i<key.length; i++){
            hash = (Math.imul(hash, 31) + key.charCodeAt(i)) >>> 0; 
        }
        return hash;
    }


    find(table, key){
        if(!table) return null;
        const index = this.hash(key) % table.length;

        let node = table[index];

        while(node){
            if(node.key === key) return node;

            node = node.next;
        }

        return null;
    }

    insertInto(table, key, value){
        const index = this.hash(key) % table.length;

        let node = table[index];

        while(node){
            if(node.key === key){
                node.value = value;
                return;
            }
            
            node = node.next;
        }

        table[index] = {
            key, value, next: table[index],
        };
    }


    startRehash(){
        if(this.nextTable) return;
        this.nextTable = Array(this.table.length * 2).fil(null);
        this.rehashIndex = 0;
    }

    rehashStep(bucketCount = 1){
        if(!this.nextTable) return;

        while(bucketCount > 0 && this.rehashIndex < this.table.length){
            let node = this.table[this.rehashIndex];

            while(node){
                const next = node.next;

                this.insertInto(this.nextTable, node.key, node.value);

                node = next;
            }

            this.table[this.rehashIndex] = null;
            this.rehashIndex++;
            bucketCount--;
        }

        if(this.rehashIndex >= this.table.length){
            this.table = this.nextTable;
            this.nextTable = null;
            this.rehashIndex = -1;
        }
    }

    set(key, value){
        this.rehashStep();

        const existing = this.find(this.nextTable, key) ?? this.find(this.table, key);

        if(existing){
            existing.value = value;
            return;
        }

        const destination = this.nextTable ?? this.table;
        this.insertInto(destination, key, value);
        this.size++;

        if(!this.nextTable && this.size > this.table.length * 0.75){
            this.startRehash();
        }
    }


    get(key){
        this.rehashStep();

        const node = this.find(this.nextTable, key) ?? this.find(this.table, key);

        return node ? node.value: undefined;
    }
}

