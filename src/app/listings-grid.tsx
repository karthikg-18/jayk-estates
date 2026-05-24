"use client";

import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "917760279121";
const INSTAGRAM_REEL_URL =
  "https://www.instagram.com/reel/DYoU4B8z198/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==";

type Listing = {
  image: string;
  price: string;
  location: string;
  meta: string[];
  badge?: string;
};

const jpNagarListing: Listing = {
  image: "/plot1.jpeg",
  price: "₹1.15 Cr",
  location: "JP Nagar 9th Phase, Bangalore",
  meta: ["600 Sq Ft", "BDA Site"],
  badge: "Featured",
};

const otherListings: Listing[] = [
  {
    image: "/plot2.jpeg",
    price: "₹3.20 Cr",
    location: "Jayanagar, Bangalore",
    meta: ["Villa + Plot", "Verified"],
    badge: "Booked",
  },
  {
    image: "plot3.jpeg",
    price: "₹2.8 Cr",
    location: "JP Nagar, Bangalore",
    meta: ["Residential Building"],
    badge: "Booked",
  },
];

function buildWhatsAppUrl(listing: Listing) {
  const message = `Hi JAYK ESTATES, I'm interested in this property:

Location: ${listing.location}
Price: ${listing.price}
Size: ${listing.meta[0]}
Type: ${listing.meta[1]}

Please share more details.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function ListingCardContent({ listing }: { listing: Listing }) {
  return (
    <>
      <div className="listing-img">
        <img src={listing.image} alt={listing.location} />
        {listing.badge ? (
          <span className="listing-badge">{listing.badge}</span>
        ) : null}
      </div>
      <div className="listing-body">
        <p className="listing-price">{listing.price}</p>
        <p className="listing-location">{listing.location}</p>
        <div className="listing-divider" />
        <MotionListingMetaItems meta={listing.meta} />
      </div>
    </>
  );
}

function MotionListingMetaItems({ meta }: { meta: string[] }) {
  return (
    <div className="listing-meta">
      {meta.map((item) => (
        <span key={item} className="listing-meta-item">
          {item}
        </span>
      ))}
    </div>
  );
}

function ListingCard({
  listing,
  onClick,
}: {
  listing: Listing;
  onClick?: () => void;
}) {
  if (onClick) {
    return (
      <button type="button" className="listing-card" onClick={onClick}>
        <ListingCardContent listing={listing} />
      </button>
    );
  }

  return (
    <div className="listing-card">
      <ListingCardContent listing={listing} />
    </div>
  );
}

function ListingModal({
  listing,
  onClose,
}: {
  listing: Listing;
  onClose: () => void;
}) {
  return (
    <div className="listing-modal-overlay" onClick={onClose} role="presentation">
      <div
        className="listing-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="listing-modal-title"
      >
        <button
          type="button"
          className="listing-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <p className="listing-modal-eyebrow">Featured Property</p>
        <h3 id="listing-modal-title" className="listing-modal-title">
          {listing.location}
        </h3>
        <p className="listing-modal-sub">
          {listing.price} · {listing.meta.join(" · ")}
        </p>

        <div className="listing-modal-actions">
          <a
            href={INSTAGRAM_REEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="listing-modal-btn listing-modal-btn-ig"
          >
            View Full Site Details on Instagram Reels
          </a>
          <a
            href={buildWhatsAppUrl(listing)}
            target="_blank"
            rel="noopener noreferrer"
            className="listing-modal-btn listing-modal-btn-wa"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ListingsGrid() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  return (
    <>
      <div className="listings-grid">
        <ListingCard
          listing={jpNagarListing}
          onClick={() => setModalOpen(true)}
        />
        {otherListings.map((listing) => (
          <ListingCard key={listing.location} listing={listing} />
        ))}
      </div>

      {modalOpen ? (
        <ListingModal
          listing={jpNagarListing}
          onClose={() => setModalOpen(false)}
        />
      ) : null}
    </>
  );
}
