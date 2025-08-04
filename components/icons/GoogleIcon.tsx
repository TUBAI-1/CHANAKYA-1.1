import React from 'react';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12.24 10.285V11.99h4.845c-.085 1.17-.66 2.24-1.59 2.97-.93.73-2.145 1.17-3.555 1.17-2.76 0-5.025-2.265-5.025-5.025s2.265-5.025 5.025-5.025c1.41 0 2.625.44 3.555 1.17l1.275-1.275c-1.59-1.59-3.705-2.565-6.09-2.565-4.2 0-7.65 3.45-7.65 7.65s3.45 7.65 7.65 7.65c4.2 0 7.425-3.06 7.425-7.425 0-.51-.085-.99-.225-1.44H12.24z" />
  </svg>
);

export default GoogleIcon;