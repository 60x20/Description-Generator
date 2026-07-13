import { type RefObject, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from './ui/button';

export default function CopyButton({
  className,
  ...props
}: ({ textToCopy: string } | { elementRef: RefObject<HTMLElement | null> }) &
  React.ComponentProps<'button'>) {
  const [isCopied, setIsCopied] = useState(false);

  function toggleIsCopied() {
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  }

  async function handleCopy() {
    if ('textToCopy' in props) {
      await navigator.clipboard.writeText(props.textToCopy);
      toggleIsCopied();
    } else if (props.elementRef.current !== null) {
      await navigator.clipboard.writeText(props.elementRef.current.innerText);
      toggleIsCopied();
    }
  }

  return (
    <Button variant="outline" onClick={handleCopy} className={className}>
      {isCopied ? <Check size={16} /> : <Copy size={16} />}
      {isCopied ? 'Copied!' : 'Copy'}
    </Button>
  );
}
