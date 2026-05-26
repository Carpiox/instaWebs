const waLink = "https://wa.me/34631905702?text=Hola,%20quiero%20información%20sobre%20mi%20web";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      className="group fixed bottom-5 right-5 z-[9999] flex items-center"
      aria-label="Escribir a InstaWebs por WhatsApp"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-70 blur-[1px] animate-pulseRing" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_24px_rgba(37,211,102,0.45)] transition group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden="true">
          <path d="M19.05 4.91A9.82 9.82 0 0 0 12.06 2a9.87 9.87 0 0 0-8.52 14.9L2 22l5.26-1.5A9.9 9.9 0 0 0 12.06 22h.01A9.94 9.94 0 0 0 22 12.06a9.8 9.8 0 0 0-2.95-7.15Zm-6.98 15.4a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.12.9.92-3.05-.2-.31a8.24 8.24 0 0 1 6.88-12.7 8.17 8.17 0 0 1 5.82 2.42 8.16 8.16 0 0 1 2.4 5.81 8.24 8.24 0 0 1-8.22 8.25Zm4.51-6.17c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.42-.54-.42-.14 0-.3-.02-.46-.02-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.3.98 2.46c.12.16 1.68 2.56 4.07 3.59.57.25 1.02.39 1.37.5.58.18 1.1.15 1.52.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </span>
      <span className="ml-2 max-w-0 overflow-hidden rounded-full bg-white px-0 py-2 text-sm font-semibold whitespace-nowrap text-[#111] transition-all duration-300 group-hover:max-w-[180px] group-hover:px-4">
        💬 Escríbenos
      </span>
    </a>
  );
}
