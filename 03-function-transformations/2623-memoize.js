function memoize(fn) {
    let cache = new Map();
    const memoized = function(...args) {
        let key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key);
        } else {
            let result = fn(...args);
            cache.set(key, result);
            memoized.callCount++;
            return result;
        }
    };
    memoized.callCount = 0;
    return memoized;
}
