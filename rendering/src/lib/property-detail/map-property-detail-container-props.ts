import type { PropertyDetail } from "src/mh-web-core/sdk-api/src/generated/content/models/propertyDetail";
import type { PropertyDetailContainerProps } from "src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container";

function asFieldValue(value: string | undefined): { value: string } {
  return { value: value ?? "" };
}

export function mapPropertyDetailToContainerProps(
  property: PropertyDetail,
): PropertyDetailContainerProps {
  const rooms = property.rooms ?? [];

  const summary: PropertyDetailContainerProps["summary"] = {
    fields: {
      hero: {
        hotelName: asFieldValue(property.title),
        photoLibraryLabel: asFieldValue("View photo gallery"),
        view360Label: asFieldValue("360 degree view"),
        shareLabel: asFieldValue("Share this hotel"),
      },
      location: {
        addressLabel: asFieldValue(property.location?.address?.fullAddress),
      },
      rating: {
        value: asFieldValue(
          property.tripadvisorReviewScore
            ? `${property.tripadvisorReviewScore}/5`
            : "",
        ),
        reviewsCount: asFieldValue(
          String(property.tripadvisorReviewCount ?? 0),
        ),
        reviewsLabel: asFieldValue("reviews"),
      },
      description: asFieldValue(property.overview?.fullDescription),
      readMoreLabel: asFieldValue("READ MORE"),
      readLessLabel: asFieldValue("READ LESS"),
      allAmenitiesLabel: asFieldValue("ALL AMENITIES"),
      modalTitle: asFieldValue("All Amenities"),
      amenitiesYoullEnjoyTitleLabel: asFieldValue("AMENITIES YOU'LL ENJOY"),
      moreAmenitiesTitleLabel: asFieldValue("MORE AMENITIES"),
      closeLabel: asFieldValue("Close"),
      featuresTitleLabel: asFieldValue("FEATURES"),
      policiesTitleLabel: asFieldValue("POLICIES"),
      checkInLabel: asFieldValue("Check-in"),
      checkOutLabel: asFieldValue("Check-out"),
    },
    heroImages: (property.media?.gallery ?? []).map((g) => ({
      src: g.url,
      alt: asFieldValue(g.altText),
    })),
    hotelStarRating: property.hotelStars,
    amenities: (property.guestLovedFeatures ?? []).map((item) => ({
      icon: item.icon,
      label: asFieldValue(item.label),
    })),
    moreAmenities: (property.amenities?.other ?? []).map((item) => ({
      icon: item.icon,
      label: asFieldValue(item.label),
    })),
    features: (property.accommodationSummary ?? []).map((a) => ({
      label: asFieldValue(`${a.count} ${a.label}`),
    })),
    policies: {
      checkInTime: asFieldValue(""),
      checkOutTime: asFieldValue(""),
    },
  };

  const mappedRooms: NonNullable<PropertyDetailContainerProps["rooms"]> =
    rooms.map((room) => {
      const images = (room.media?.gallery ?? []).map((g) => g.url);

      const highlights = (room.highlights ?? []).map((h) => ({
        icon: h.icon,
        label: h.label,
      }));

      const amenities = (room.amenities ?? []).map((a) => ({
        icon: a.icon,
        label: a.label,
      }));

      const facilities = (room.amenities ?? []).map((a) => a.label);

      const badge =
        typeof room.remainingRooms === "number" && room.remainingRooms > 0
          ? `Only ${room.remainingRooms} left`
          : undefined;

      const price = room.fromPrice?.amount ?? 0;
      const currency = room.fromPrice?.currency ?? "";
      const nights = room.fromPrice?.numberOfNights ?? 1;
      const duration = `for ${nights} night${nights === 1 ? "" : "s"}`;

      const rates = (room.rateGroups ?? []).flatMap((group) =>
        group.rates.map((rate) => ({
          rateName: rate.rateName,
          description: rate.rateDescription,
          cancellationLabel: rate.cancellation?.displayText || undefined,
          earnPointsLabel:
            rate.loyalty?.earnAmount !== undefined
              ? `Earn D$${rate.loyalty.earnAmount}`
              : undefined,
          originalPrice: rate.pricing?.total,
          currentPrice: rate.pricing?.total ?? 0,
          currency: rate.pricing?.currency ?? "",
          duration:
            rate.pricing?.numberOfNights !== undefined
              ? `for ${rate.pricing.numberOfNights} nights`
              : undefined,
          selectLabel: "Select",
          codeForReservation: rate.codeForReservation
            ? {
                propertyCode: rate.codeForReservation.propertyCode,
                roomCode: rate.codeForReservation.roomCode,
                ratePlanCode: rate.codeForReservation.ratePlanCode,
                rateGroupCode: rate.codeForReservation.rateGroupCode,
              }
            : undefined,
        })),
      );

      return {
        roomId: room.roomCode,
        roomName: room.roomName,
        images,
        highlights,
        facilities,
        badge,
        price,
        currency,
        duration,
        brandId: property.brandIcon?.path ?? "",
        roomDetail: {
          roomName: room.roomName,
          description: room.description,
          images,
          highlights,
          amenityGroups: [
            { label: "Highlights", items: highlights },
            { label: "Amenities & Services", items: amenities },
          ],
          modalTitle: "Room Details",
        },
        rates,
      };
    });

  const prices = rooms
    .map((r) => r.fromPrice?.amount)
    .filter((p): p is number => typeof p === "number");
  const filterConfig: PropertyDetailContainerProps["filterConfig"] = {
    priceRangeLimit: {
      min: prices.length > 0 ? Math.min(...prices) : 5000,
      max: prices.length > 0 ? Math.max(...prices) : 50000,
      currency: rooms[0]?.fromPrice?.currency ?? "THB",
    },
    roomTypeOptions: Array.from(
      new Set(
        rooms.map((r) => r.roomName.toLowerCase().replace(/\s+/g, "-")),
      ),
    ).map((id) => {
      const room = rooms.find(
        (r) => r.roomName.toLowerCase().replace(/\s+/g, "-") === id,
      );
      return { id, label: room?.roomName ?? id };
    }),
    roomAmenityOptions: Array.from(
      new Set(
        rooms.flatMap((r) => (r.amenities ?? []).map((a) => a.code)),
      ),
    ).map((id) => {
      const amenity = rooms
        .flatMap((r) => r.amenities ?? [])
        .find((a) => a.code === id);
      return {
        id,
        label: amenity?.label ?? id,
        iconName: amenity?.icon ?? id,
      };
    }),
  };

  return {
    summary,
    rooms: mappedRooms,
    filterConfig,
  };
}