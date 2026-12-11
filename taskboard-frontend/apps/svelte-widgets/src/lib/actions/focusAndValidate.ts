export function focusAndValidate(node: HTMLInputElement, options: { required?: boolean } = {}) {
  const onBlur = () => {
    if (options.required && !node.value.trim()) node.setAttribute('aria-invalid', 'true');
    else node.removeAttribute('aria-invalid');
  };
  node.addEventListener('blur', onBlur);
  return {
    update(next: { required?: boolean }) { options = next; },
    destroy() { node.removeEventListener('blur', onBlur); }
  };
}
