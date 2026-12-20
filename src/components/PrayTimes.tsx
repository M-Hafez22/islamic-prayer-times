import React, { useContext } from "react"
import PrayCard from "./PrayCard"
import RemainTime from "./RemainTime"
import { FetchedDataContext } from "./contexts/FetchedDataContext"
import { LanguageContext } from "./contexts/languageContext"
import { ThemeContext } from "./contexts/ThemeContext"
import useNextPrayer from "./hooks/useNextPray"

const PRAYERS = [
  { key: "Fajr", ar: "الفجر" },
  { key: "Dhuhr", ar: "الظهر" },
  { key: "Asr", ar: "العصر" },
  { key: "Maghrib", ar: "المغرب" },
  { key: "Isha", ar: "العشاء" },
]

function PrayTimes() {
  // Contexts
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('SomeComponent must be used within a LanguageProvider');
  }

  const { language } = context;
  const fetchedDataContext = useContext(FetchedDataContext)

  if (!fetchedDataContext) {
    throw new Error("useContext must be used within a FetchedDataProvider")
  }

  const { loaded, data, error } = fetchedDataContext

  // Get Prayer Times (the API also returns Sunrise, Midnight, ... which are not shown)
  const timings = loaded ? data?.timings : undefined
  const prayTimes = timings ? PRAYERS.map(p => timings[p.key]) : []
  const [remaineTime, nextPray] = useNextPrayer(prayTimes)

  // Get Prayer Names
  const prayerNames = PRAYERS.map(p => (language === "en" ? p.key : p.ar))

  // Prayer Card
  const prayerTimeList = prayerNames.map((p, i) => (
    <PrayCard
      key={p}
      active={i === nextPray ? "active" : ""}
      name={p}
      time={prayTimes[i]}
    />
  ))

  // Remain Time message
  const text = language === "ar" ? "يتبقى على رفع أذان " : "Remaining time to"
  const prayer = prayerNames[nextPray]

  // Toggle Themes (Dark, Light)
  const themeContext = useContext(ThemeContext)

  if (!themeContext) {
    throw new Error("useContext must be used within a ThemeProvider")
  }

  const { isDark } = themeContext

  return (
    <div
      className={isDark ? "prayTimeDark" : "prayTimeLight"}
      data-testid={"prayTime"}
    >
      <ul style={{ flexDirection: language === "ar" ? "row-reverse" : "row" }}>
        {timings && prayerTimeList}
      </ul>
      {timings && <RemainTime text={text} prayer={prayer} time={remaineTime} />}
      {!loaded && error && (
        <p className="error" role="alert">
          {language === "ar"
            ? "تعذر تحميل مواقيت الصلاة، تحقق من اتصالك بالإنترنت"
            : "Could not load the prayer times, check your internet connection"}
        </p>
      )}
    </div>
  )
}

export default PrayTimes
