export const jsonForScript = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
