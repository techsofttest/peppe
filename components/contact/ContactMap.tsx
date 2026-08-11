import React from "react";

export default function ContactMap({map}: {map: string}) {
  return (
    <section className="w-full bg-zinc-50 border-y border-zinc-200">
      <div className="w-full h-[450px] relative">
        <iframe
          src={map}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Peppe The Carpenter Location Map"
        />
      </div>
    </section>
  );
}
