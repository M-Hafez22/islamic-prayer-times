import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import PrayTimes from "../PrayTimes";
import { FetchedDataContext } from "../contexts/FetchedDataContext";
import { LanguageContext } from "../contexts/languageContext";
import { ThemeContext } from "../contexts/ThemeContext";
import useNextPrayer from "../hooks/useNextPray";
import { FetchedData, Meta, Timings } from "../../types";

// Mock child components and hooks
jest.mock("../PrayCard", () => () => <div>PrayCard</div>);
jest.mock("../hooks/useNextPray");

describe("PrayTimes Component", () => {
  const mockTimings = {
    Fajr: "05:00",
    Dhuhr: "12:00",
    Asr: "15:00",
    Maghrib: "18:00",
    Isha: "20:00",
  };

  const fetchedDataContextValue: { loaded: boolean; data: FetchedData } = {
    loaded: true,
    data: {
      date: {
        gregorian: {
          weekday: {
            en: "Monday",
          },
          date: "",
          format: "",
          day: "",
          month: {
            number: 0,
            en: "",
          },
          year: "",
          designation: {
            abbreviated: "",
            expanded: "",
          },
        },
        hijri: {
          day: "18",
          month: {
            en: "Rabi' al-awwal",
            ar: "ربيع الأول",
            number: 0,
          },
          year: "1445",
          weekday: {
            en: "Al-Ithnayn",
            ar: "الإثنين",
          },
          date: "",
          format: "",
          designation: {
            abbreviated: "",
            expanded: "",
          },
          holidays: [],
        },
        readable: "",
        timestamp: "",
      },
      timings: mockTimings,
      meta: {} as Meta,
    },
  };

  const themeContextValue = {
    isDark: false,
    toggleTheme: () => {},
  };

  beforeEach(() => {
    (useNextPrayer as jest.Mock).mockReturnValue(["01:00:00", 0]);
  });

  describe("Error handling", () => {
    it("throws an error if used outside LanguageProvider", () => {
      jest.spyOn(console, "error").mockImplementation(() => {}); // Suppress error output

      expect(() =>
        render(
          <FetchedDataContext.Provider value={fetchedDataContextValue}>
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </FetchedDataContext.Provider>
        )
      ).toThrow("SomeComponent must be used within a LanguageProvider");

      (console.error as jest.Mock).mockRestore(); // Restore console.error
    });

    it("throws an error if used outside FetchedDataProvider", () => {
      jest.spyOn(console, "error").mockImplementation(() => {}); // Suppress error output

      expect(() =>
        render(
          <LanguageContext.Provider
            value={{ language: "en", setLanguage: () => {} }}
          >
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        )
      ).toThrow("useContext must be used within a FetchedDataProvider");

      (console.error as jest.Mock).mockRestore(); // Restore console.error
    });

    it("throws an error if used outside ThemeProvider", () => {
      jest.spyOn(console, "error").mockImplementation(() => {}); // Suppress error output

      expect(() =>
        render(
          <FetchedDataContext.Provider value={fetchedDataContextValue}>
            <LanguageContext.Provider
              value={{ language: "en", setLanguage: () => {} }}
            >
              <PrayTimes />
            </LanguageContext.Provider>
          </FetchedDataContext.Provider>
        )
      ).toThrow("useContext must be used within a ThemeProvider");

      (console.error as jest.Mock).mockRestore(); // Restore console.error
    });
  });

  describe("Rendering", () => {
    it("renders without crashing inside all providers", () => {
      render(
        <FetchedDataContext.Provider value={fetchedDataContextValue}>
          <LanguageContext.Provider
            value={{ language: "en", setLanguage: () => {} }}
          >
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );
      expect(screen.getByTestId("prayTime")).toBeInTheDocument();
    });

    it("displays prayer times and remaining time", () => {
      render(
        <FetchedDataContext.Provider value={fetchedDataContextValue}>
          <LanguageContext.Provider
            value={{ language: "en", setLanguage: () => {} }}
          >
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      expect(screen.getByText("01:00:00")).toBeInTheDocument(); // Check for the mocked remaining time
    });

    it('displays "Remaining time to" text when language is "en"', () => {
      render(
        <FetchedDataContext.Provider value={fetchedDataContextValue}>
          <LanguageContext.Provider
            value={{ language: "en", setLanguage: () => {} }}
          >
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      expect(screen.getByText(/Remaining time to/)).toBeInTheDocument();
    });

    it('displays "يتبقى على رفع أذان" text when language is "ar"', () => {
      render(
        <FetchedDataContext.Provider value={fetchedDataContextValue}>
          <LanguageContext.Provider
            value={{ language: "ar", setLanguage: () => {} }}
          >
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      expect(screen.getByText(/يتبقى على رفع أذان/)).toBeInTheDocument();
    });
  });

  describe("Prayer list", () => {
    it("shows only the five prayers and does not change the fetched data", () => {
      const timings = {
        Fajr: "05:00",
        Sunrise: "06:30",
        Dhuhr: "12:00",
        Asr: "15:00",
        Sunset: "17:58",
        Maghrib: "18:00",
        Isha: "20:00",
        Imsak: "04:50",
        Midnight: "00:00",
        Firstthird: "22:00",
        Lastthird: "02:00",
      };
      const value = {
        ...fetchedDataContextValue,
        data: { ...fetchedDataContextValue.data, timings },
      };

      render(
        <FetchedDataContext.Provider value={value}>
          <LanguageContext.Provider value={{ language: "en", setLanguage: () => {} }}>
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      expect(screen.getAllByText("PrayCard")).toHaveLength(5);
      expect(useNextPrayer).toHaveBeenCalledWith(["05:00", "12:00", "15:00", "18:00", "20:00"]);
      expect(timings).toHaveProperty("Sunrise");
    });

    it("shows nothing when there is no data", () => {
      render(
        <FetchedDataContext.Provider value={{ loaded: true, data: null }}>
          <LanguageContext.Provider value={{ language: "en", setLanguage: () => {} }}>
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      expect(screen.queryByText("PrayCard")).not.toBeInTheDocument();
      expect(screen.queryByText(/Remaining time to/)).not.toBeInTheDocument();
    });
  });

  describe("Loading errors", () => {
    const errorContextValue = {
      loaded: false,
      data: null,
      error: new Error("Network error"),
    };

    it.each([
      ["en", "Could not load the prayer times, check your internet connection"],
      ["ar", "تعذر تحميل مواقيت الصلاة، تحقق من اتصالك بالإنترنت"],
    ])("shows an error message in %s when loading fails", (language, message) => {
      render(
        <FetchedDataContext.Provider value={errorContextValue}>
          <LanguageContext.Provider value={{ language, setLanguage: () => {} }}>
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      expect(screen.getByRole("alert")).toHaveTextContent(message);
    });

    it("keeps showing the loaded data when refreshing fails", () => {
      render(
        <FetchedDataContext.Provider
          value={{ ...fetchedDataContextValue, error: new Error("Network error") }}
        >
          <LanguageContext.Provider value={{ language: "en", setLanguage: () => {} }}>
            <ThemeContext.Provider value={themeContextValue}>
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      expect(screen.getByText("01:00:00")).toBeInTheDocument();
    });
  });

  describe("Theme classes", () => {
    it('applies "prayTimeLight" class when isDark is false', () => {
      render(
        <FetchedDataContext.Provider value={fetchedDataContextValue}>
          <LanguageContext.Provider
            value={{ language: "en", setLanguage: () => {} }}
          >
            <ThemeContext.Provider
              value={{ isDark: false, toggleTheme: () => {} }}
            >
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      const prayTimeElement = screen.getByTestId("prayTime");
      expect(prayTimeElement).toHaveClass("prayTimeLight");
    });

    it('applies "prayTimeDark" class when isDark is true', () => {
      render(
        <FetchedDataContext.Provider value={fetchedDataContextValue}>
          <LanguageContext.Provider
            value={{ language: "en", setLanguage: () => {} }}
          >
            <ThemeContext.Provider
              value={{ isDark: true, toggleTheme: () => {} }}
            >
              <PrayTimes />
            </ThemeContext.Provider>
          </LanguageContext.Provider>
        </FetchedDataContext.Provider>
      );

      const prayTimeElement = screen.getByTestId("prayTime");
      expect(prayTimeElement).toHaveClass("prayTimeDark");
    });
  });
});
