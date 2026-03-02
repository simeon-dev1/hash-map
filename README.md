# Hash Map

A JavaScript implementation of a hash map data structure with collision handling via chaining and dynamic resizing.

## Features

- `set(key, value)` - adds or updates a key-value pair
- `get(key)` - retrieves value by key
- `has(key)` - checks if key exists
- `remove(key)` - deletes a key-value pair
- `length()` - returns number of stored keys
- `clear()` - removes all entries
- `keys()` - returns array of all keys
- `values()` - returns array of all values
- `entries()` - returns array of [key, value] pairs
- Automatic resizing when load factor exceeds 0.75
- Collision resolution using separate chaining

## Architecture

Follows my standard application structure with Data/, Ui/, and appRunners/ folders.

## Usage

```javascript
import { HashMap } from './src/Data/appData.js';

const map = new HashMap();
map.set('apple', 'red');
map.set('banana', 'yellow');
console.log(map.get('apple')); // 'red'
console.log(map.has('banana')); // true
```

## Credit

HashMap implementation refactored with assistance from Deepseek AI.
