import { createContext, use } from "react";

type Wrapper = (props: { children: React.ReactNode }) => React.ReactNode;

const defined = <T extends object>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as T;

export const createTokens = <T extends object>(defaults: T) => {
  const Context = createContext<Partial<T>>({});

  const provide =
    (value: Partial<T>): Wrapper =>
    ({ children }) => <Context value={value}>{children}</Context>;

  const useResolved = (props: Partial<T>): T => ({
    ...defaults,
    ...use(Context),
    ...defined(props),
  });

  return { provide, useResolved };
};

export const composeTokens =
  (...wrappers: Wrapper[]): Wrapper =>
  ({ children }) =>
    wrappers.reduceRight((acc, W) => <W>{acc}</W>, children);
