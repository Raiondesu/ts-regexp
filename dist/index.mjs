// src/index.ts
var ternary = (condition) => (a, b) => condition ? a : b;
var getPrototypeOf = (instance) => Object.getPrototypeOf(instance);
var getOwnPropertyNames = (prototype) => Object.getOwnPropertyNames(prototype);
var toPOJO = (instance) => Object.fromEntries(
  getOwnPropertyNames(getPrototypeOf(instance)).map((name) => {
    const value = instance[name];
    return [
      name,
      typeof value === "function" ? value.bind(instance) : value
    ];
  })
);
var strIncludes = (result, search) => result.includes(search);
var typedRegExp = (pattern, flags) => {
  const regExp = new RegExp(pattern, flags);
  const resolvedFlags = flags ?? "";
  const isGlobal = strIncludes(resolvedFlags, "g");
  const replaceIn = (...args) => {
    const [source, ...rest] = args;
    return source.replace(regExp, ...rest);
  };
  const replaceAllIn = (...args) => {
    const [source, ...rest] = args;
    return source.replaceAll(regExp, ...rest);
  };
  const ternaryGlobalMethods = (condition) => ternary(condition)(
    {
      matchAllIn: (source) => source.matchAll(regExp),
      replaceAllIn
    },
    {}
  );
  const ret = {
    regExp,
    ...toPOJO(regExp),
    matchIn: (source) => source.match(regExp),
    replaceIn,
    searchIn: (source, ...args) => source.search(regExp, ...args),
    splitIn: (source, ...args) => source.split(regExp, ...args),
    ...ternaryGlobalMethods(isGlobal)
  };
  return ret;
};
export {
  typedRegExp
};
