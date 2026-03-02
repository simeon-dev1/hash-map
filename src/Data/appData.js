// All Data processes are linked to here

//NB: This file was largely refactored by Deepseek AI
//model and works just as expected of it.
export class HashMap {
    constructor(capacity = 16, loadFactor = 0.75) {
        this.capacity = capacity;
        this.loadFactor = loadFactor;
        this.arr = []
    }

    hash(key) {
      let hashCode = 0;
    
      const primeNumber = 31;
      for (let i = 0; i < key.length; i++) {
        hashCode = primeNumber * hashCode + key.charCodeAt(i);
      }
    
      return hashCode % this.capacity;
    } 
    

    set(key, value) {
        let hash = this.hash(key);
        let bucket = this.arr[hash]

        if (!bucket) {
            // Empty bucket: create new node
            this.arr[hash] = new BucketNode(key, value);
            this.updateMapStatus();
            return "Value successfully added";
        }
        else {
            // Bucket exists: traverse to find if key exists or append
            let current = bucket;
            while (current) {
                if (current.key === key) {
                    // Update existing key
                    current.value = value;
                    return "Value updated";
                }
                if (!current.next) break;
                current = current.next;
            }
            // Key not found, append to end
            current.next = new BucketNode(key, value);
            this.updateMapStatus();
            return "Value successfully added and linked";
        }

        throw new Error("Something went wrong with set function")
    }

    get(key) {
        const hash = this.hash(key);
        let current = this.arr[hash];
        
        while (current) {
            if(current.key === key) { return current };
            current = current.next;
        }
        return null;
    }

    has(key) {
      return this.get(key) !== null;
    }

    remove(key) {
        const hash = this.hash(key);
        let current = this.arr[hash];
        
        if (!current) return false;
        
        // If first node matches
        if (current.key === key) {
            this.arr[hash] = current.next || null;
            return true;
        }
        
        // Search for node to remove
        while (current.next) {
            if (current.next.key === key) {
                let removed = current.next;
                current.next = current.next.next || null;
                return true;
            }
            current = current.next;
        }
        
        return false;
    }

	length() {
		return this.arr.length;
	}

	clear() {
		this.arr = [];
	}

	keys() {
		const nodeArray = this.getAllNodes();
		let keysArr = [];
		for (let node of nodeArray) {
			keysArr.push(node.key);
		}
		return keysArr;
	}

	values() {
		const nodeArray = this.getAllNodes();
		let valuesArr = [];
		for (let node of nodeArray) {
			valuesArr.push(node.value)
		}
		return valuesArr;
	}

	entries() {
		const nodeArray = this.getAllNodes();
		let entriesArr = []
		for (let node of nodeArray) {
			entriesArr.push([node.key, node.value])
		}
		return entriesArr;
	}
   
    //HELPERS
    updateMapStatus() {
        // Count non-empty buckets
        let usedBuckets = 0;
        for (let i = 0; i < this.arr.length; i++) {
            if (this.arr[i]) usedBuckets++;
        }
        
        const condition = (usedBuckets / this.capacity) >= this.loadFactor;
        if (condition) {
            this.capacity = this.capacity * 2;
            this.rehash();
        }
        return usedBuckets/this.capacity;
    }

    getAllNodes() {
        const nodeArray = [];
        for (let i = 0; i < this.arr.length; i++) {
            let current = this.arr[i];
            while (current) {
                nodeArray.push(current);
                current = current.next;
            }
        }
        return nodeArray;
    }

    rehash() {
        if (this._rehashing) return;  // Prevent re-entry
        this._rehashing = true;
        
        const nodes = this.getAllNodes();
        this.clear();
        nodes.forEach(node => {
            this.set(node.key, node.value);
        });
        
        this._rehashing = false;
    }
    
    // For debugging
    printMap() {
        console.log(`Capacity: ${this.capacity}, Buckets: ${this.arr.length}`);
        for (let i = 0; i < this.arr.length; i++) {
            if (this.arr[i]) {
                let current = this.arr[i];
                let str = `${i}: `;
                while (current) {
                    str += `[${current.key}:${current.value}] → `;
                    current = current.next;
                }
                console.log(str + 'null');
            }
        }
    }
}

class BucketNode {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
    }
}
