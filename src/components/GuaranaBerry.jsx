export default function GuaranaBerry({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="20" cy="20" r="15" fill="#e2231a" />
      <path
        d="M20 5 C24 5 27 9 27 14 C27 15 26.7 15.8 26.2 16.6 L20 22 L13.8 16.6 C13.3 15.8 13 15 13 14 C13 9 16 5 20 5 Z"
        fill="#e2231a"
      />
      <circle cx="20" cy="21" r="7.5" fill="#fdf6e8" />
      <circle cx="21.6" cy="21" r="5.4" fill="#171208" />
      <circle cx="19.4" cy="19" r="1.6" fill="#fff" opacity="0.9" />
    </svg>
  );
}
