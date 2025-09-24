// Applying generics to objects
type Generic<T extends string> = {
  name: T;
};
type custom = {
  age: number;
} & string;
let a: Generic<custom>;

type Generic2<T> = {
  prop: T extends string
    ? string
    : T extends number
    ? number
    : never | undefined;
};

type Generic3<T> = T extends Array<infer A> ? A : undefined; // checks if T extends array of some type is so assign array as type A else undefined
type CondGeneric<T> = T extends string ? true : false;
let b: CondGeneric<custom>;
let c: CondGeneric<number>;

let generic_Arr: Generic3<"number">;
let genericArr: Generic3<["Number", "String"]>;

// Advanced type infering
type KeyValuePairFiltering<T extends string> =
  T extends `${infer k}: ${infer v}`
    ? {
        key: k;
        value: v;
      }
    : never;
type keyValuePairType = KeyValuePairFiltering<"Number: String">;

// Applying generics to functions
type CustomReturnType<T extends (...args: any[]) => any> = T extends (
  ...args: any[]
) => infer R
  ? R
  : never;

let apiResponse: CustomReturnType<typeof fetch>; // Returns Promise<Response>
let api_response: Awaited<CustomReturnType<typeof fetch>>; // Returns response

// Using a variable key for an object and implementing generics on it
type O = {
  readonly name: string;
  age: number;
};

type New<T> = {
  [P in keyof T]: P;
};

const _a: New<O> = {
  age: "age",
  name: "name",
};

/* What is never type?
-> Never type is generally assigned to a function that will not execute completely due to unforseen issues
Differences between Never and Void
void means a function may return nothing (but still completes normally).
never means a function cannot complete normally (it either throws or loops forever).
*/
