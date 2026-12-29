var compose = function(functions) {
    
    return function(x) {
        if (!functions.length) 
            return x;
        return functions.reduceRight((acc, fn) => fn(acc), x)
    }
};
