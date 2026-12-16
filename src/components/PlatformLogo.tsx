interface PlatformLogoProps {
  id: string;
  size?: number;
}

export function PlatformLogo({ id, size = 40 }: PlatformLogoProps) {
  switch (id) {
    case 'binance':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect
            width="40"
            height="40"
            rx="11"
            fill="#1E1A10"
            stroke="#F0B90B"
            strokeOpacity="0.45"
          />
          <path
            d="M20 9.5L23.5 13L16.5 20L13 16.5L20 9.5ZM26.5 16L30 19.5L20 29.5L10 19.5L13.5 16L20 22.5L26.5 16ZM20 15.8L22.6 18.4L20 21L17.4 18.4L20 15.8Z"
            fill="#F0B90B"
          />
        </svg>
      );

    case 'bybit':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect
            width="40"
            height="40"
            rx="11"
            fill="#1D180E"
            stroke="#F7A600"
            strokeOpacity="0.45"
          />
          <text
            x="9"
            y="26"
            fill="#F8FAFC"
            fontFamily="Geologica, sans-serif"
            fontSize="14"
            fontWeight="700"
            letterSpacing="-0.5"
          >
            BY
          </text>
          <rect x="27.5" y="13.5" width="3.5" height="13" rx="1.2" fill="#F7A600" />
        </svg>
      );

    case 'okx':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect
            width="40"
            height="40"
            rx="11"
            fill="#0F172A"
            stroke="#38BDF8"
            strokeOpacity="0.48"
          />
          <rect x="10.5" y="10.5" width="6" height="6" rx="1.3" fill="#F8FAFC" />
          <rect x="23.5" y="10.5" width="6" height="6" rx="1.3" fill="#F8FAFC" />
          <rect x="17" y="17" width="6" height="6" rx="1.3" fill="#38BDF8" />
          <rect x="10.5" y="23.5" width="6" height="6" rx="1.3" fill="#F8FAFC" />
          <rect x="23.5" y="23.5" width="6" height="6" rx="1.3" fill="#F8FAFC" />
        </svg>
      );

    case 'roboforex':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect width="40" height="40" rx="11" fill="#1D8BFF" />
          <path
            d="M12.5 29V11H21.2C25.2 11 27.6 13.1 27.6 16.5C27.6 19.3 25.9 21.2 22.9 21.8L28 29H23.1L18.6 22.2H16.6V29H12.5ZM16.6 18.8H20.8C22.6 18.8 23.6 17.9 23.6 16.5C23.6 15.1 22.6 14.3 20.8 14.3H16.6V18.8Z"
            fill="#FFFFFF"
          />
          <circle cx="30" cy="11" r="2.2" fill="#BAE6FD" />
        </svg>
      );

    case 'amarkets':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect width="40" height="40" rx="11" fill="#FACC15" />
          <path
            d="M19.9 9.5L29.5 29H25L22.9 24.4H16.9L14.8 29H10.3L19.9 9.5ZM18.4 20.9H21.4L19.9 17.4L18.4 20.9Z"
            fill="#141821"
          />
          <path
            d="M11 29.2L19.9 11.2"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'exness':
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect width="40" height="40" rx="11" fill="#FFCF01" />
          <text
            x="8"
            y="25.5"
            fill="#11161F"
            fontFamily="Geologica, sans-serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="-0.8"
          >
            ex
          </text>
        </svg>
      );
  }
}
