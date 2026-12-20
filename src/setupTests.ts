// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/';

// Keep tests offline: requests never resolve unless a test mocks fetch
beforeEach(() => {
  window.fetch = jest.fn(() => new Promise<Response>(() => {}));
});
