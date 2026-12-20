
# [Islamic Prayer Times](https://m-hafez22.github.io/islamic-prayer-times/)

![GitHub release (latest by date)](https://img.shields.io/github/v/release/m-hafez22/islamic-prayer-times)
![commet](https://img.shields.io/github/commits-since/m-hafez22/islamic-prayer-times/v1.1.4.svg?logo=github)

[![Mozilla Add-on](https://img.shields.io/badge/-Mozilla_Add--on-20123A?logo=firefox)](https://addons.mozilla.org/en-US/firefox/addon/islamic-prayer-times/)
![Mozilla Add-on](https://img.shields.io/amo/users/islamic-prayer-times?style=falt&logo=firefox)
![Mozilla Add-on](https://img.shields.io/amo/stars/islamic-prayer-times)

[![Docker](https://img.shields.io/badge/-Docker_Image-2497EC?style=for-the-badge&logoColor=fff&logo=docker)](https://hub.docker.com/r/mohamedhafez/islamic_prayer_times)
[![RainWallpaper](https://img.shields.io/badge/RainWallpaper-100000?style=for-the-badge&logo=github)](https://github.com/M-Hafez22/Prayer_Times)

A web Application that provides You with **Hijri Date**, **Prayer Times**, and **The Remaining Time to the next prayer** depending on your time zone.

Go to [Islamic Prayer Times](https://m-hafez22.github.io/islamic-prayer-times/)

![App preview](./Readme_assets/app-preview.png)

## Table of Contents

- [General info](#general-info)
- [Features](#features)
- [Manual](#manual)
- [Clone](#clone)
- [Docker](#docker)
- [Extension](#extension)
- [Inspiration](#inspiration)
- [License](#license)

## General info

Islamic Prayer Times is a web app that uses **[AlAdhan.com](https://aladhan.com/prayer-times-api)** API to provide the user with **Hijri date**, **Prayers times**, and **The Remaining Time to the next pray**

> The browser tab icon from [flaticon](https://www.flaticon.com) made by [kerismaker](https://www.flaticon.com/authors/kerismaker)

## Features

1. Current time ( in 12 formats)
2. Hijri Date
3. The prayers times for one day
4. Remaining time for the next prayer

## Manual

- Switching language
  1. Press the gear icon on the bottom right corner.
  2. The languages will appear in the bottom left corner.
  3. Press the button of your language.

- Switching Theme
  1. Press the gear icon on the bottom right corner.
  2. The Themes will appear in the bottom right corner.
  3. Press the button of your Theme.

- Location
  - let the app detect your location to present prayer times for your Time zone.
  - If you block location detecting it will present data for the default location ( Africa/Cairo ).
  ![press Allow](./Readme_assets/allow.png)
  - To check the used time zone *press the gear icon on the bottom right* corner The time zone will be displayed at the bottom of the app

## Clone

To clone and run this application, you'll need Git, [Node.js](https://nodejs.org) (LTS) and [pnpm](https://pnpm.io) installed on your computer.
From your command line:

1. Clone this repository
  `git clone https://github.com/M-Hafez22/islamic-prayer-times.git`
2. Go into the repository
  `cd islamic-prayer-times`
3. Install dependencies
  `pnpm install`
4. Run the app
  `pnpm start`
5. when it opens in your browser it will ask for detecting your location choose *Allow*

Run the tests with `pnpm test`.

## Docker

Build and run the app with Docker, then open <http://localhost:3000>

```bash
docker build -t islamic-prayer-times .
docker run --rm -p 3000:80 islamic-prayer-times
```

## Extension

> It's available on Mozilla Add-ons as [Islamic Prayer Times](https://addons.mozilla.org/en-US/firefox/addon/islamic-prayer-times/)

The extension replaces the browser's new tab page. Its manifest is generated from the files in [extension](./extension):
[manifest.json](./extension/manifest.json) is shared, and `manifest.<browser>.json` adds browser specific settings.
The version is taken from [package.json](./package.json).

### Build for Firefox

```bash
pnpm build:firefox
```

The unpacked extension is written to `dist/firefox` and the zip to `dist/islamic-prayer-times-firefox-<version>.zip`.
To try it, open `about:debugging#/runtime/this-firefox` and load `dist/firefox/manifest.json` as a temporary add-on.

### Build for Chrome

```bash
pnpm build:chrome
```

The unpacked extension is written to `dist/chrome`. To try it, open `chrome://extensions`, enable *Developer mode*, and load `dist/chrome` with *Load unpacked*.

### Release

[GitHub Actions](./.github/workflows) take care of publishing:

- Every push to `main` deploys the web app to GitHub Pages.
- Pushing a version tag builds both extensions, attaches them to a GitHub release, and submits the Firefox one to Mozilla Add-ons.

  1. Update `version` in [package.json](./package.json), e.g. `1.2.0`, and commit.
  2. Tag and push: `git tag v1.2.0 && git push origin main v1.2.0`

Submitting to Mozilla Add-ons needs the `AMO_API_KEY` and `AMO_API_SECRET` repository secrets,
created from the [AMO API keys page](https://addons.mozilla.org/en-US/developers/addon/api/key/).

### RainWallpaper

The RainWallpaper theme is in this repository [Prayer_Times](https://github.com/M-Hafez22/Prayer_Times)

## Inspiration

- This project was inspired by a chrome extension called **[Islamway Ramadan | طريق الإسلام](https://chrome.google.com/webstore/detail/islamway-ramadan-%D8%B7%D8%B1%D9%8A%D9%82-%D8%A7%D9%84%D8%A5/mcbgkoikidgnmbekipnnhhhjhcaioflb)** which is powered by **[Islamway](https://ar.islamway.net/)** website.

## License

[![License](http://img.shields.io/:license-mit-blue.svg?style=flat-square&logo=license)](/LICENSE)

- Licensed under the **[MIT license](LICENSE)**
- Copyright (c) 2020 Mohamed Hafez
