import type { Jsonify } from "type-fest";

export type Serialized<T> = Jsonify<T>;
