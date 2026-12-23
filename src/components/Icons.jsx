export function LungsIcon({ className = "size-6", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Trachea & bronchi */}
      <path d="M12 3v7" />
      <path d="M12 10l-3.8 2.8" />
      <path d="M12 10l3.8 2.8" />
      {/* Left lung */}
      <path d="M9 6.5C7 6.5 4.2 8.5 3.6 13c-.5 3.6.3 6.5 2.6 7.3 1.8.6 3.5-.3 3.8-2.2V8.2c0-1-.4-1.7-1-1.7Z" />
      {/* Right lung */}
      <path d="M15 6.5c2 0 4.8 2 5.4 6.5.5 3.6-.3 6.5-2.6 7.3-1.8.6-3.5-.3-3.8-2.2V8.2c0-1 .4-1.7 1-1.7Z" />
    </svg>
  );
}

export function AllergologyIcon({ className = "size-6", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* Protective medical shield */}
      <path d="M12 2.5 4.5 5.8v5.5c0 5 3.2 9.4 7.5 10.7 4.3-1.3 7.5-5.7 7.5-10.7V5.8L12 2.5Z" />
      {/* Prick-test / allergen droplet inside */}
      <path d="M12 8.2c-1.5 1.9-2.5 3.3-2.5 4.7a2.5 2.5 0 0 0 5 0c0-1.4-1-2.8-2.5-4.7Z" />
    </svg>
  );
}
