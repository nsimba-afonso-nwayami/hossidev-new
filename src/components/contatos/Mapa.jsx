"use client";

export default function Mapa() {
  return (
    <section className="w-full">
      <iframe
        title="Localização da HOSSIDEV"
        src="https://maps.google.com/maps?q=Luanda%2C%20Angola&output=embed"
        width="100%"
        height="450"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </section>
  );
}
