type Listener = () => void | Promise<void>;

const signInListeners = new Set<Listener>();

/**
 * Lets other features react to a fresh sign-in (e.g. the cart merges the guest cart)
 * without the auth feature importing them.
 */
export const sessionEvents = {
  onSignedIn(listener: Listener): () => void {
    signInListeners.add(listener);
    return () => signInListeners.delete(listener);
  },
  async emitSignedIn(): Promise<void> {
    await Promise.allSettled([...signInListeners].map((listener) => listener()));
  },
};
