import "@testing-library/jest-dom";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

Object.defineProperty(window, "getComputedStyle", {
  writable: true,
  value: (element: Element) => ({
    getPropertyValue: () => "",
  }),
});

HTMLDivElement.prototype.scrollTo = jest.fn();
HTMLDivElement.prototype.scrollBy = jest.fn();

// Hook to synchronize data-slot and data-testid attributes in JSDOM.
// This bridges elements using data-slot (Tailwind v4) and tests querying via getByTestId.
const originalSetAttribute = Element.prototype.setAttribute;
Element.prototype.setAttribute = function (name: string, value: string) {
  originalSetAttribute.call(this, name, value);
  if (name === "data-slot" && !this.hasAttribute("data-testid")) {
    originalSetAttribute.call(this, "data-testid", value);
  } else if (name === "data-testid" && !this.hasAttribute("data-slot")) {
    originalSetAttribute.call(this, "data-slot", value);
  }
};

const originalRemoveAttribute = Element.prototype.removeAttribute;
Element.prototype.removeAttribute = function (name: string) {
  originalRemoveAttribute.call(this, name);
  if (name === "data-slot") {
    originalRemoveAttribute.call(this, "data-testid");
  } else if (name === "data-testid") {
    originalRemoveAttribute.call(this, "data-slot");
  }
};

global.ResizeObserver = class ResizeObserver {
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
};

class MockIntersectionObserver {
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
  takeRecords = jest.fn(() => []);
}
Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: MockIntersectionObserver,
});
global.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;
