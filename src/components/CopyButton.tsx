import { type RefObject, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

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
    <button
      onClick={handleCopy}
      className={cn('flex items-center gap-2 rounded border p-2', className)}
    >
      {isCopied ? <Check size={16} /> : <Copy size={16} />}
      {isCopied ? 'Copied!' : 'Copy'}
    </button>
  );
}
