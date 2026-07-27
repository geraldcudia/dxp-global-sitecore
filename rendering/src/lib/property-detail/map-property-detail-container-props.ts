import type { PropertyDetail } from "src/mh-web-core/sdk-api/src/generated/content/models/propertyDetail";
import type { PropertyDetailContainerProps } from "src/mh-web-core/ui-kit/src/components/molecules/PropertyDetailContainer/property-detail-container";

function asFieldValue(value: string | undefined): { value: string } {
  return { value: value ?? "" };
}

function extractBrandId(brandIcon?: {
  domain?: string;
  path?: string;
}): string | undefined {
  const path = brandIcon?.path;
  if (!path) return undefined;
  const match = path.match(/\/([^/]+?)(?:\.[^.]+)?$/);
  return match?.[1] ?? undefined;
}

function buildBrandLogoUrl(brandIcon?: {
  domain?: string;
  path?: string;
}): string | undefined {
  if (!brandIcon?.domain || !brandIcon?.path) return undefined;
  return `https://${brandIcon.domain}${brandIcon.path}`;
}

export function mapPropertyDetailToContainerProps(
  property: PropertyDetail,
): PropertyDetailContainerProps {
  const rooms = property.rooms ?? [];

  const summary: PropertyDetailContainerProps["summary"] = {
    fields: {
      hero: {
        hotelName: asFieldValue(property.title),
        photoLibraryLabel: asFieldValue(""),
        view360Label: asFieldValue(""),
        shareLabel: asFieldValue(""),
      },
      location: {
        addressLabel: asFieldValue(property.location?.address?.fullAddress),
        directionUrl: property.location?.directionUrl,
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
      readMoreLabel: asFieldValue(""),
      readLessLabel: asFieldValue(""),
      allAmenitiesLabel: asFieldValue(""),
      modalTitle: asFieldValue(""),
      amenitiesYoullEnjoyTitleLabel: asFieldValue(""),
      moreAmenitiesTitleLabel: asFieldValue(""),
      closeLabel: asFieldValue(""),
      featuresTitleLabel: asFieldValue(""),
      policiesTitleLabel: asFieldValue(""),
      checkInLabel: asFieldValue(""),
      checkOutLabel: asFieldValue(""),
    },
    heroImages: (property.media?.gallery ?? []).map((g) => ({
      src: g.url,
      alt: asFieldValue(g.altText),
    })),
    hotelStarRating: property.hotelStars,
    brandLogoUrl: buildBrandLogoUrl(property.brandIcon),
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
      checkInTime: asFieldValue("03:00 PM"),
      checkOutTime: asFieldValue("12:00 PM"),
    },
  };

  const mappedRooms: NonNullable<PropertyDetailContainerProps["rooms"]> =
    rooms.map((room) => {
      const images = (room.media?.gallery ?? []).map((g) => g.url);

      const highlights: Array<{ icon: string; label: string }> = [];

      if (room.bedConfiguration?.length) {
        highlights.push({
          icon: "king-bed",
          label: room.bedConfiguration[0].label,
        });
      }
      if (room.maximumOccupancy) {
        highlights.push({
          icon: "guests",
          label: `Max ${room.maximumOccupancy.totalGuests} guests`,
        });
      }
      if (room.size) {
        highlights.push({
          icon: "room-size",
          label: `${room.size.value} ${room.size.unit}`,
        });
      }

      const facilities = (room.amenities ?? []).map((a) => a.label);

      const remainingRooms = room.remainingRooms;

      const price = room.fromPrice?.amount ?? 0;
      const currency = room.fromPrice?.currency ?? "";
      const nights = room.fromPrice?.numberOfNights ?? 1;
      const duration = `for ${nights} night${nights === 1 ? "" : "s"}`;

      const rates = (room.rateGroups ?? []).flatMap((group) =>
        group.rates.map((rate) => ({
          rateName: rate.rateName,
          description: rate.rateDescription,
          badges: rate.badges,
          earnPointsLabel:
            rate.loyalty?.earnAmount !== undefined
              ? `Earn D$${rate.loyalty.earnAmount}`
              : undefined,
          originalPrice: rate.pricing?.pricePerNight,
          currentPrice: rate.pricing?.total ?? 0,
          currency: rate.pricing?.currency ?? "",
          duration:
            rate.pricing?.numberOfNights !== undefined
              ? `for ${rate.pricing.numberOfNights} nights`
              : undefined,
          selectLabel: "Select",
          directBookingBenefits: (rate.directBookingBenefits ?? []).map((b) => ({
            label: b.label ?? "",
            icon: b.icon,
          })),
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
        remainingRooms,
        price,
        currency,
        duration,
        brandId: extractBrandId(property.brandIcon),
        roomDetail: {
          roomName: room.roomName,
          description: room.description,
          images,
          highlights,
          highlightsItems: (room.highlights ?? []).map((h) => ({
            icon: h.icon,
            label: h.label,
          })),
          amenitiesItems: (room.amenities ?? []).map((a) => ({
            icon: a.icon,
            label: a.label,
          })),
          bathroomAmenitiesItems: (room.bathroomAmenities ?? []).map((a) => ({
            icon: a.icon,
            label: a.label,
          })),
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
