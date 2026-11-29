// copies text inside a click: the Clipboard API where the page is secure, a selection copy in older browsers
export default function copyText(text: string): void {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => copyWithSelection(text));
    return;
  }
  copyWithSelection(text);
}

function copyWithSelection(text: string): boolean {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  Object.assign(field.style, { position: 'fixed', top: '0', opacity: '0' });
  document.body.appendChild(field);
  field.select();
  // iOS Safari needs an explicit range on top of select()
  field.setSelectionRange(0, text.length);
  const isCopied = document.execCommand('copy');
  field.remove();
  return isCopied;
}
