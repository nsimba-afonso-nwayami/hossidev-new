"use client";

export default function Mapa() {
  return (
    <section className="w-full">
      <iframe
        title="Localização da HOSSIDEV"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3289.1362590050758!2d13.182305874141816!3d-8.989991592539363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a521f000463b51f%3A0x21dab6c22ee97b7a!2sBENFICA%20ZONA%20VERDE%203!5e1!3m2!1spt-PT!2sao!4v1796808913540!5m2!1spt-PT!2sao"
        width="100%"
        height="450"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </section>
  );
}