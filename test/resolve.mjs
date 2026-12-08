import { registerHooks } from 'node:module';
// Match the extensionless JavaScript imports supported by the application bundlers.
registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      if (specifier.startsWith('.') && !specifier.endsWith('.js')) {
        return nextResolve(specifier + '.js', context);
      }
      throw error;
    }
  }
});
