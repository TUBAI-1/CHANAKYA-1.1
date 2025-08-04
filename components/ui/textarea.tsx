import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, onChange, ...props }, ref) => {
    const textareaRef = React.useRef<HTMLTextAreaElement>(null);

    React.useImperativeHandle(ref, () => textareaRef.current!); // Expose the internal ref

    const adjustHeight = () => {
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
      }
    };

    React.useEffect(() => {
      adjustHeight();
    }, [props.value]); // Adjust height when value changes

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      adjustHeight();
      onChange?.(event);
    };

    return (
      <textarea
        className={cn(
          'flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        ref={textareaRef}
        onChange={handleChange}
        rows={1} // Start with 1 row
        style={{ overflow: 'hidden' }} // Hide scrollbar
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';

export { Textarea };
