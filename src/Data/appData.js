// All Data processes are linked to here
export const Data = {
	
}

export class HashMap {
	loadFactor = 0.75;
	capacity = 16;
	arr = [];

	constructor() {}

	hash(key) {
	  let hashCode = 0;
	
	  const primeNumber = 31;
	  for (let i = 0; i < key.length; i++) {
	    hashCode += primeNumber * (hashCode % this.capacity) + key.charCodeAt(i);
	  }
	
	  return hashCode % this.capacity;
	}

	set(key, value) {
		let hash = this.hash(key);
		let newNode = new Node(key, value)

		if (!this.arr[hash].value) {
			this.arr[hash] = newNode;

			this.updateMapStatus()
			return "Value successfully added";

		}
		else {
			let current = this.arr[hash];
			while(current.next) {
				current = current.next;
			}
			current.next = newNode;

			this.updateMapStatus()
			return "value successfully added and linked";
		}

		throw new Error("Something went wrong with set function")
	}

	updateMapStatus() {
		compArr = this.arr.filter(node => node !== null)
		const condition = compArr.length/capacity >= loadFactor;
		if (condition) {
			this.capacity = this.capacity * 2;
		}
	}
}

class Node {
	constructor(key, value) {
		this.key = key;
		this.value = value;
		this.next = null;
	}
}
