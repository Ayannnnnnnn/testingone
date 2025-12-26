function deepMerge(obj1, obj2) {
    const result = {};

    // Copy keys from obj1
    for (let key in obj1) {
        if (
            typeof obj1[key] === "object" &&
            obj1[key] !== null &&
            !Array.isArray(obj1[key])
        ) {
            result[key] = deepMerge(obj1[key], {});
        } else {
            result[key] = obj1[key];
        }
    }

    // Merge / override with keys from obj2
    for (let key in obj2) {
        if (
            typeof obj2[key] === "object" &&
            obj2[key] !== null &&
            !Array.isArray(obj2[key]) &&
            typeof result[key] === "object"
        ) {
            result[key] = deepMerge(result[key], obj2[key]);
        } else {
            result[key] = obj2[key];
        }
    }

    return result;
}


const obj1 = {a:1,b: {x:2,y:3 } }
const obj2 = {b: {y:99 },c:4 }


deepMerge(obj1, obj2)
console.log(deepMerge(obj1, obj2)
)


function promiseAll(promises) {
    return new Promise((resolve, reject) => {
        const results = [];
        let completed = 0;

        // Handle empty array
        if (promises.length === 0) {
            resolve([]);
            return;
        }

        promises.forEach((item, index) => {
            // Convert non-promise values into promises
            Promise.resolve(item)
                .then(value => {
                    results[index] = value;   // maintain order
                    completed++;

                    if (completed === promises.length) {
                        resolve(results);
                    }
                })
                .catch(error => {
                    reject(error); // reject immediately
                });
                
                
        });
    });
}
promiseAll([
    Promise.resolve(1),
    Promise.resolve(2),
    Promise.resolve(3)
]).then(result => {
    console.log(result);
});


function rateLimiter(fn, delay) {
    let lastCallTime = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastCallTime >= delay) {
            lastCallTime = now;
            fn.apply(this, args);
        }
    };
}

function fn() {
    console.log("Function executed");
}

const limitedFn = rateLimiter(fn, 1000);

limitedFn(); // ✅ Executes
limitedFn(); // ❌ Ignored

setTimeout(() => {
    limitedFn(); // ✅ Executes again
}, 1000);


async function runSequential(functions) {
    const results = [];

    for (let fn of functions) {
        const result = await fn(); // wait for previous to finish
        results.push(result);
    }

    return results;
}

const fn1 = () => Promise.resolve("res1");
const fn2 = () => new Promise(res => setTimeout(() => res("res2"), 1000));
const fn3 = () => Promise.resolve("res3");

runSequential([fn1, fn2, fn3]).then(console.log);

function update(obj, path, value) {
    // Base case: when path is empty, replace value
    if (path.length === 0) {
        return value;
    }

    const [key, ...restPath] = path;

    return {
        ...obj,
        [key]: update(obj[key] ?? {}, restPath, value)
    };
}


const obj = {
    user: {
        profile: {
            age: 23,
            name: "Rishabh"
        }
    }
};

const updatedObj = update(obj, ["user", "profile", "age"], 30);

console.log(updatedObj);
console.log(obj);
function retry(fn, retries) {
    return new Promise(async (resolve, reject) => {
        let attempt = 0;

        while (attempt < retries) {
            try {
                const result = await fn();
                return resolve(result); // success → stop retrying
            } catch (error) {
                attempt++;
                if (attempt === retries) {
                    return reject(error); // all retries failed
                }
            }
        }
    });
}
let count = 0;

async function fetchData() {
    count++;
    if (count < 3) {
        throw new Error("Network error");
    }
    return "Data loaded";
}

retry(fetchData, 3)
    .then(console.log)
    .catch(console.error);
    
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function retry(fn, retries, wait = 0) {
    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (err) {
            if (i === retries - 1) throw err;
            if (wait) await delay(wait);
        }
    }
}
function trimString(str) {
    return new Promise(resolve => {
        setTimeout(() => resolve(str.trim()), 100);
    });
}

function toUpperCase(str) {
    return new Promise(resolve => {
        setTimeout(() => resolve(str.toUpperCase()), 100);
    });
}

function reverseString(str) {
    return new Promise(resolve => {
        setTimeout(() => resolve(str.split("").reverse().join("")), 100);
    });
}

async function process(input) {
    let result = await trimString(input);
    result = await toUpperCase(result);
    result = await reverseString(result);
    return result;
}
process(" hello ").then(console.log);
function groupBy(arr, key) {
    return arr.reduce((result, item) => {
        const groupKey = item[key];

        // create a new array if group doesn't exist
        if (!result[groupKey]) {
            result[groupKey] = [];
        }

        // push a COPY to maintain immutability
        result[groupKey] = [...result[groupKey], { ...item }];

        return result;
    }, {});
}
const data = [
    { type: "fruit", name: "apple" },
    { type: "vegetable", name: "carrot" },
    { type: "fruit", name: "banana" }
];

const grouped = groupBy(data, "type");

console.log(grouped);
console.log(data); // original array unchanged



