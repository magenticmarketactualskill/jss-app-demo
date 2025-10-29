// Mock implementation of JssStore for demo purposes
// In a real app, this would be the actual JssStore library

class JssStoreImpl {
    constructor() {
        this.storage = {};
        this.metadata = new Map();
    }

    createProxy(path = []) {
        const self = this;
        
        return new Proxy(function(...args) {
            // Function call = PUT operation
            if (args.length > 0) {
                self.set(path, args[0]);
                return self.createProxy(path);
            }
            // Function call with no args = GET operation
            return self.get(path);
        }, {
            get(target, prop) {
                if (typeof prop === 'string') {
                    // Special methods
                    if (prop === 'has') return (pathStr) => self.has(pathStr);
                    if (prop === 'delete') return (pathStr) => self.delete(pathStr);
                    if (prop === 'clear') return () => self.clear();
                    if (prop === 'keys') return () => self.keys();
                    if (prop === 'toJSON') return () => self.toJSON();
                    if (prop === 'fromJSON') return (data) => self.fromJSON(data);
                    if (prop === 'find') return (predicate) => self.find(predicate);
                    if (prop === 'getMetadata') return (pathStr) => self.getMetadata(pathStr);
                    if (prop === 'getRawStore') return () => self.storage;
                    
                    // Property access = navigate deeper or GET operation
                    const newPath = [...path, prop];
                    const value = self.get(newPath);
                    
                    if (value !== undefined && typeof value === 'object' && value !== null) {
                        // Return a proxy that allows both navigation and direct access
                        const proxy = self.createProxy(newPath);
                        // Copy properties from the stored object
                        Object.keys(value).forEach(key => {
                            Object.defineProperty(proxy, key, {
                                get: () => value[key],
                                enumerable: true
                            });
                        });
                        return proxy;
                    }
                    
                    return value !== undefined ? value : self.createProxy(newPath);
                }
                return target[prop];
            }
        });
    }

    set(path, value) {
        let current = this.storage;
        
        // Create intermediate objects
        for (let i = 0; i < path.length - 1; i++) {
            if (!current[path[i]] || typeof current[path[i]] !== 'object') {
                current[path[i]] = {};
            }
            current = current[path[i]];
        }
        
        // Set the value
        current[path[path.length - 1]] = value;
        
        // Store metadata
        this.metadata.set(path.join('.'), {
            path: [...path],
            timestamp: Date.now(),
            type: typeof value
        });
    }

    get(path) {
        let current = this.storage;
        
        for (const segment of path) {
            if (current && typeof current === 'object' && segment in current) {
                current = current[segment];
            } else {
                return undefined;
            }
        }
        
        return current;
    }

    has(pathStr) {
        const path = typeof pathStr === 'string' ? pathStr.split('.') : pathStr;
        return this.get(path) !== undefined;
    }

    delete(pathStr) {
        const path = typeof pathStr === 'string' ? pathStr.split('.') : pathStr;
        let current = this.storage;
        
        for (let i = 0; i < path.length - 1; i++) {
            if (!current[path[i]]) return false;
            current = current[path[i]];
        }
        
        const deleted = delete current[path[path.length - 1]];
        if (deleted) {
            this.metadata.delete(path.join('.'));
        }
        return deleted;
    }

    clear() {
        this.storage = {};
        this.metadata.clear();
    }

    keys() {
        const keys = [];
        
        function traverse(obj, currentPath = []) {
            if (currentPath.length > 0) {
                keys.push([...currentPath]);
            }
            
            if (obj && typeof obj === 'object') {
                Object.keys(obj).forEach(key => {
                    traverse(obj[key], [...currentPath, key]);
                });
            }
        }
        
        traverse(this.storage);
        return keys;
    }

    toJSON() {
        return {
            version: '1.0.0',
            timestamp: Date.now(),
            data: JSON.parse(JSON.stringify(this.storage)),
            metadata: Object.fromEntries(this.metadata)
        };
    }

    fromJSON(data) {
        this.storage = data.data || {};
        this.metadata = new Map(Object.entries(data.metadata || {}));
    }

    find(predicate) {
        const results = [];
        
        function traverse(obj, currentPath = []) {
            if (currentPath.length > 0 && predicate(obj, currentPath)) {
                results.push({
                    path: [...currentPath],
                    value: obj,
                    metadata: this.metadata.get(currentPath.join('.'))
                });
            }
            
            if (obj && typeof obj === 'object') {
                Object.keys(obj).forEach(key => {
                    traverse(obj[key], [...currentPath, key]);
                });
            }
        }
        
        traverse.call(this, this.storage);
        return results;
    }

    getMetadata(pathStr) {
        const path = typeof pathStr === 'string' ? pathStr : pathStr.join('.');
        return this.metadata.get(path);
    }
}

// Create the global JssStore instance
const storeImpl = new JssStoreImpl();
const JssStore = storeImpl.createProxy();

// Initialize with some demo data
JssStore.app.name('JSS Demo App');
JssStore.app.version('1.0.0');
JssStore.tasks.list([]);
JssStore.tasks.newTask({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    completed: false
});

// Make it globally available
window.JssStore = JssStore;

export default JssStore;