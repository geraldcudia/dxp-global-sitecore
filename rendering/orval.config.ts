import { defineConfig } from "orval";

export default defineConfig({
  mhContent: {
    input: {
      target:
        "./src/mh-web-core/sdk-api/src/specs/content-service-openapi.yaml",
      filters: {
        tags: ["Properties", "Search", "PriceCalendar"],
      },
    },
    output: {
      mode: "tags-split",
      target: "./src/mh-web-core/sdk-api/src/generated/content",
      schemas: "./src/mh-web-core/sdk-api/src/generated/content/models",
      client: "fetch",
      baseUrl: "",
      override: {
        mutator: {
          path: "./src/mh-web-core/sdk-api/src/fetch-mutator.ts",
          name: "contentInstance",
        },
      },
    },
  },
  mhMember: {
    input: {
      target: "./src/mh-web-core/sdk-api/src/specs/member-service-openapi.yaml",
    },
    output: {
      mode: "tags-split",
      target: "./src/mh-web-core/sdk-api/src/generated/member",
      schemas: "./src/mh-web-core/sdk-api/src/generated/member/models",
      client: "fetch",
      baseUrl: "",
      override: {
        mutator: {
          path: "./src/mh-web-core/sdk-api/src/fetch-mutator.ts",
          name: "memberInstance",
        },
      },
    },
  },
  mhReservation: {
    input: {
      target:
        "./src/mh-web-core/sdk-api/src/specs/reservation-service-openapi.yaml",
    },
    output: {
      mode: "tags-split",
      target: "./src/mh-web-core/sdk-api/src/generated/reservation",
      schemas: "./src/mh-web-core/sdk-api/src/generated/reservation/models",
      client: "fetch",
      baseUrl: "",
      override: {
        mutator: {
          path: "./src/mh-web-core/sdk-api/src/fetch-mutator.ts",
          name: "reservationInstance",
        },
      },
    },
  },
  mhPayment: {
    input: {
      target:
        "./src/mh-web-core/sdk-api/src/specs/payment-service-openapi.yaml",
    },
    output: {
      mode: "tags-split",
      target: "./src/mh-web-core/sdk-api/src/generated/payment",
      schemas: "./src/mh-web-core/sdk-api/src/generated/payment/models",
      client: "fetch",
      baseUrl: "",
      override: {
        mutator: {
          path: "./src/mh-web-core/sdk-api/src/fetch-mutator.ts",
          name: "paymentInstance",
        },
      },
    },
  },
});
