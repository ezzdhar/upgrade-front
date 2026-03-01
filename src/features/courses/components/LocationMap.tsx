"use client";

import React from "react";

export function LocationMap() {
  return (
    <div className="w-full aspect-video md:aspect-21/9 bg-(--bg-warm)">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3419.030588691888!2d31.36531!3d31.042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f79db7a9053547%3A0xf8dab3d35508318b!2sMansoura%20University!5e0!3m2!1sen!2seg!4v1711200000000!5m2!1sen!2seg"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
