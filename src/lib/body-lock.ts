let locks = 0;
let previous = '';

// Reference counting prevents the menu and intro from restoring each other's lock.
export function lockBodyScroll() {
  if (locks === 0) previous = document.body.style.overflow;
  locks += 1;
  document.body.style.overflow = 'hidden';
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks === 0) document.body.style.overflow = previous;
  };
}