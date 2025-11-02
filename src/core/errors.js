export const msgs = {
  invalid: 'Invalid input',
  failed: 'Operation failed'
};

export const invalidInput = () => console.log(msgs.invalid);
export const opFailed = () => console.log(msgs.failed);

export const guard = (fn, finallyFn) => async (...args) => {
  let result;
  try {
    result = await fn(...args);
    return result;                 
  } catch {
    opFailed();
    return undefined;
  } finally {
    if (result !== 'exit') {
      await finallyFn?.();
    }
  }
};
