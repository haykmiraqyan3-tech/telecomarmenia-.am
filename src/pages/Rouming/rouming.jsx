import React, { useState, useEffect } from 'react';

const TEAM_ROAMING_COMPLETE_CSS = `
.tm-roaming-app {
  --navy: #072b3d;
  --navy-top: #041d2a;
  --teal: #57b5b2;
  --red: #ee3d4b;
  --red-deep: #e31b3b;
  --red-hover: #c4122e;
  --text: #1c242b;
  --muted: #586470;
  --bg: #ffffff;
  --card-bg: #f4f5f7;
  --row-alt: #f8f9fb;
  --border: #e2e6ec;

  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: "Segoe UI", Roboto, Arial, sans-serif;
}

.tm-roaming-app *,
.tm-roaming-app *::before,
.tm-roaming-app *::after {
  box-sizing: border-box;
}

.tm-container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Top utility bar */
.tm-utility-bar {
  background: var(--navy);
  color: #ffffff;
  font-size: 12px;
  height: 36px;
  display: flex;
  align-items: center;
}

.tm-utility-inner {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.tm-utility-left,
.tm-utility-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.tm-utility-link {
  background: none;
  border: none;
  color: #dce7f0;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;
}

.tm-utility-link:hover,
.tm-utility-link.active {
  color: #ffffff;
  font-weight: 600;
}

/* Main header */
.tm-main-header {
  background: #ffffff;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 90;
}

.tm-header-inner {
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.tm-logo-btn {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex-shrink: 0;
}

.tm-logo-main {
  font-size: 30px;
  font-weight: 800;
  color: var(--navy);
  line-height: 1;
  letter-spacing: -0.7px;
}

.tm-logo-tm {
  color: var(--red-deep);
  font-size: 10px;
  font-weight: 800;
  vertical-align: super;
  margin-left: 2px;
}

.tm-logo-sub {
  font-size: 8px;
  letter-spacing: 1.5px;
  color: var(--muted);
  font-weight: 700;
  margin-top: 3px;
}

.tm-nav-menu {
  display: flex;
  align-items: center;
  gap: 22px;
  height: 100%;
}

.tm-nav-slot {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
}

.tm-nav-btn {
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  height: 100%;
  padding: 0 4px;
  font-size: 14px;
  font-weight: 600;
  color: #242d35;
  cursor: pointer;
  white-space: nowrap;
}

.tm-nav-btn.active {
  color: var(--navy);
  border-bottom-color: var(--teal);
  background: #f7fafc;
  padding: 0 12px;
}

.tm-dropdown {
  position: absolute;
  top: 68px;
  left: 0;
  min-width: 235px;
  background: #ffffff;
  border: 1px solid var(--border);
  border-top: none;
  box-shadow: 0 12px 26px rgba(7, 43, 61, 0.14);
  z-index: 120;
  display: flex;
  flex-direction: column;
}

.tm-dropdown button {
  background: none;
  border: none;
  border-bottom: 1px solid #eef1f4;
  padding: 13px 18px;
  text-align: left;
  font-size: 14px;
  color: #263038;
  cursor: pointer;
  white-space: nowrap;
}

.tm-dropdown button:last-child {
  border-bottom: none;
}

.tm-dropdown button:hover,
.tm-dropdown button.selected {
  background: #f4f7f9;
  color: var(--navy);
  font-weight: 600;
}

.tm-header-card-btn {
  background: #e6eef3;
  color: var(--navy);
  border: none;
  border-radius: 6px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;
}

/* Hero Banner (նոր ձևավորմամբ) */
.tm-banner-section {
  background: #ffffff;
  border-bottom: 1px solid var(--border);
  position: relative;
  overflow: hidden;
  min-height: 290px;
  display: flex;
  align-items: center;
}

.tm-banner-inner {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 32px 44px 62px;
  position: relative;
  z-index: 2;
}

.tm-banner-content {
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
}

.tm-banner-big {
  font-size: 64px;
  font-weight: 900;
  color: var(--red);
  line-height: 0.92;
  letter-spacing: -2px;
}

.tm-banner-big span {
  display: block;
  font-size: 22px;
  letter-spacing: 1px;
  font-weight: 900;
  margin-top: 5px;
}

.tm-banner-mid-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tm-banner-mid-row {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.tm-banner-mid {
  font-size: 28px;
  font-weight: 800;
  color: #16364f;
  line-height: 1.15;
}

.tm-banner-pill {
  background: var(--red);
  color: #ffffff;
  font-size: 28px;
  font-weight: 800;
  padding: 11px 28px;
  border-radius: 999px;
  box-shadow: 0 8px 20px rgba(238, 61, 75, 0.24);
  white-space: nowrap;
}

.tm-signal-bar {
  display: flex;
  align-items: flex-end;
  gap: 12px;
}

.tm-signal-bars {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 26px;
}

.tm-signal-bars i {
  display: block;
  width: 5px;
  background: #173a56;
  border-radius: 2px;
}

.tm-signal-bars i:nth-child(1) { height: 7px; }
.tm-signal-bars i:nth-child(2) { height: 13px; }
.tm-signal-bars i:nth-child(3) { height: 19px; }
.tm-signal-bars i:nth-child(4) { height: 25px; }

.tm-signal-track {
  flex: 1;
  min-width: 190px;
  height: 2px;
  background: var(--red);
  margin-bottom: 5px;
}

.tm-banner-visual {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 42px;
  user-select: none;
  position: relative;
  z-index: 2;
}

.tm-right-arc {
  position: absolute;
  top: -36px;
  right: -46px;
  width: 340px;
  height: 320px;
  border-radius: 50%;
  border: 18px solid #cbe4f2;
  background: linear-gradient(150deg, #e7f3fa 0%, #c8e3f4 100%);
  opacity: 0.7;
  z-index: 1;
  pointer-events: none;
}

.tm-arrow-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid #d5dde5;
  background: #ffffff;
  color: var(--navy);
  font-size: 18px;
  cursor: pointer;
  display: grid;
  place-items: center;
  z-index: 4;
}

.tm-arrow-btn.left { left: 10px; }
.tm-arrow-btn.right { right: 10px; }

/* 4-item sub-bar */
.tm-subbar {
  position: relative;
  z-index: 5;
  margin-top: -36px;
  padding-bottom: 10px;
}

.tm-subbar-grid {
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid var(--border);
  box-shadow: 0 8px 24px rgba(7, 43, 61, 0.08);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  overflow: hidden;
}

.tm-subbar-tab {
  background: #ffffff;
  border: none;
  border-right: 1px solid #eef1f5;
  border-bottom: 3px solid transparent;
  padding: 18px 12px;
  font-size: 14.5px;
  font-weight: 600;
  color: #242d35;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.tm-subbar-tab:last-child {
  border-right: none;
}

.tm-subbar-tab.active {
  color: var(--navy);
  font-weight: 700;
  border-bottom-color: var(--teal);
  background: #fafcfd;
}

/* Main section */
.tm-main {
  padding: 32px 0 64px;
}

.tm-heading {
  margin: 0 0 12px 0;
  font-size: 32px;
  font-weight: 700;
  color: #1c242b;
}

.tm-subtext {
  margin: 0 0 24px 0;
  font-size: 15px;
  color: var(--muted);
}

.tm-group-title {
  margin: 34px 0 18px;
  font-size: 24px;
  font-weight: 800;
  color: #1c242b;
  text-transform: uppercase;
}

.tm-group-title:first-child {
  margin-top: 0;
}

.tm-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.tm-pkg-card {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 26px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  min-height: 220px;
}

.tm-pkg-card h3 {
  margin: 0 0 12px 0;
  font-size: 20px;
  font-weight: 700;
  color: #1c242b;
}

.tm-pkg-card p {
  margin: 0 0 22px 0;
  font-size: 14px;
  color: var(--muted);
  line-height: 1.55;
}

.tm-btn-more {
  background: transparent;
  color: var(--red-deep);
  border: 1.5px solid var(--red-deep);
  border-radius: 999px;
  padding: 8px 24px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}

.tm-btn-more:hover {
  background: var(--red-deep);
  color: #ffffff;
}

/* Detail view */
.tm-detail-tabs {
  display: flex;
  gap: 26px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 16px;
}

.tm-detail-tab {
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  padding: 10px 2px 12px;
  font-size: 15px;
  font-weight: 700;
  color: var(--text);
  cursor: pointer;
  margin-bottom: -1px;
}

.tm-detail-tab.active {
  border-bottom-color: var(--teal);
}

.tm-detail-box {
  background: var(--card-bg);
  padding: 26px 28px;
  border-radius: 6px;
}

.tm-detail-box p {
  margin: 0 0 14px 0;
  font-size: 15px;
  line-height: 1.6;
}

.tm-code {
  color: #2b7de9;
  font-weight: 600;
}

/* Rate table & best tariffs */
.tm-table {
  border-top: 1px solid var(--border);
  margin-bottom: 28px;
}

.tm-table-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
}

.tm-table-row:nth-child(even) {
  background: var(--row-alt);
}

.tm-table-val {
  font-weight: 700;
  color: var(--navy);
  white-space: nowrap;
}

.tm-note {
  font-size: 12px;
  color: var(--muted);
  margin-top: 10px;
  line-height: 1.55;
}

.tm-best-heading {
  text-align: center;
  font-size: 30px;
  font-weight: 700;
  margin: 34px 0 18px;
  color: #1c242b;
}

.tm-flags-row {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.tm-flag-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: #ffffff;
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.tm-flag-btn.active {
  background: var(--navy);
  color: #ffffff;
  border-color: var(--navy);
}

.tm-map-panel {
  background: #f2f5f8;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 22px;
  margin: 24px 0 36px;
}

.tm-map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.tm-country-select,
.tm-faq-select {
  padding: 10px 14px;
  border-radius: 6px;
  border: 1px solid #cbd4dd;
  background: #ffffff;
  font-size: 14px;
  color: var(--text);
}

.tm-map-canvas {
  background: #ffffff;
  border: 1px solid #dfe5ec;
  border-radius: 8px;
  padding: 14px;
}

.tm-two-col {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.tm-info-card {
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 24px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.tm-info-card h3 {
  margin: 0 0 8px 0;
  font-size: 19px;
}

.tm-info-card p {
  margin: 0;
  font-size: 14px;
  color: var(--muted);
  line-height: 1.55;
}

/* Footer */
.tm-footer {
  background: var(--navy);
  color: #ffffff;
  padding: 40px 0 24px;
}

.tm-footer-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr 1fr;
  gap: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.tm-footer-col h4 {
  margin: 0 0 12px 0;
  font-size: 14.5px;
  font-weight: 700;
}

.tm-footer-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 13px;
  color: #c7d6e2;
}

.tm-footer-bottom {
  padding-top: 18px;
  font-size: 12px;
  color: #9cb2c5;
}

/* Floating Assistant */
.tm-bot-fab {
  position: fixed;
  right: 18px;
  bottom: 18px;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: var(--navy);
  color: #ffffff;
  border: 2px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  display: grid;
  place-items: center;
  z-index: 110;
}

.tm-bot-panel {
  position: fixed;
  right: 18px;
  bottom: 82px;
  width: 300px;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 10px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
  overflow: hidden;
  z-index: 110;
}

.tm-bot-head {
  background: var(--navy);
  color: #ffffff;
  padding: 11px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  font-size: 14px;
}

.tm-bot-head button {
  background: none;
  border: none;
  color: #ffffff;
  cursor: pointer;
  font-size: 15px;
}

.tm-bot-body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.tm-bot-body input {
  padding: 8px 10px;
  border: 1px solid #cfd6dd;
  border-radius: 6px;
  font-size: 13.5px;
}

.tm-bot-submit {
  background: var(--red-deep);
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 9px;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 960px) {
  .tm-nav-menu {
    display: none;
  }
  .tm-cards-grid,
  .tm-footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .tm-right-arc {
    display: none;
  }
}

@media (max-width: 640px) {
  .tm-utility-left {
    display: none;
  }
  .tm-subbar-grid,
  .tm-cards-grid,
  .tm-two-col,
  .tm-footer-grid {
    grid-template-columns: 1fr;
  }
  .tm-banner-big {
    font-size: 44px;
  }
}
`;

const ROAMING_SECTIONS = [
  { key: 'roaming', label: 'Ռոումինգ', icon: '✈️' },
  { key: 'intl', label: 'Միջազգային կապ', icon: '🌐' },
  { key: 'useful', label: 'Օգտակար տեղեկատվություն', icon: 'ⓘ' },
  { key: 'services', label: 'Ծառայություններ', icon: '📱' }
];

const BANNERS = [
  {
    id: '140',
    big: '140+',
    sub: 'ԵՐԿԻՐ',
    mid: 'Ինտերնետ\nՌոումինգում',
    price: '6ԳԲ ֏ 5 000',
    visual: '🗼 🏛️ 🌊'
  },
  {
    id: 'ru-ge',
    big: '1ԳԲ',
    sub: 'ՌԴ / ՎՐԱՍՏԱՆ',
    mid: 'Ռոումինգ\nփաթեթ',
    price: '500 ֏',
    visual: '🌍 ✈️'
  }
];

const GENERAL_RATES = [
  { label: 'Ինտերնետ', value: '9 դր/ՄԲ*' },
  { label: 'Մուտքային զանգեր և ելքային զանգեր դեպի Հայաստան', value: '150 դր/ր' },
  { label: 'Տեղական և միջազգային զանգեր', value: '25 դր/ր' },
  { label: 'SMS', value: '25 դր' }
];

const BEST_COUNTRIES = [
  { id: 'it', flag: '🇮🇹', name: 'Իտալիա', internet: '9 դր/ՄԲ', inc: '29.99 դր/ր', out: '21.5 դր/ր' },
  { id: 'ru', flag: '🇷🇺', name: 'Ռուսաստան', internet: '9 դր/ՄԲ', inc: '29.99 դր/ր', out: '21.5 դր/ր' },
  { id: 'ge', flag: '🇬🇪', name: 'Վրաստան', internet: '15 դր/ՄԲ', inc: '35 դր/ր', out: '28 դր/ր' },
  { id: 'cy', flag: '🇨🇾', name: 'Կիպրոս', internet: '20 դր/ՄԲ', inc: '40 դր/ր', out: '32 դր/ր' }
];

const PACKAGES = {
  ru_ge: [
    {
      id: 'ru-ge-1gb',
      title: 'Ռոումինգ փաթեթ 1GB',
      desc: 'Փաթեթի արժեքը` 500 դրամ։ Ինտերնետ փաթեթ Ռուսաստանում, Վրաստանում գտնվող բաժանորդների համար։',
      activate: '*515#',
      check: '*225#',
      price: '500 դրամ (1 ԳԲ, 14 օր)',
      terms: [
        'Փաթեթը գործում է Ռուսաստանում և Վրաստանում։',
        'Ինտերնետի տարիֆիկացումը՝ ըստ 10 ԿԲ-ի։',
        'Ծավալը սպառելուց հետո գործում են ստանդարտ ռոումինգ սակագները։'
      ]
    }
  ],
  world_140: [
    {
      id: 'w-1gb',
      title: 'Ռոումինգ փաթեթ 1 ԳԲ +',
      desc: 'Փաթեթի արժեքը` 2000 դրամ։ Հարմար է 2–5 օր տևողությամբ ճանապարհորդությունների համար։ Թույլ է տալիս շփվել սոցիալական հավելվածներով, օգտվել Google Maps-ից, ստուգել էլ. փոստը և օգտվել…',
      activate: '*109*1#',
      check: '*109#',
      price: '2000 դրամ (1 ԳԲ, 14 օր)',
      terms: ['Գործում է 140+ երկրում։', 'Գործողության ժամկետը՝ 14 օր։']
    },
    {
      id: 'w-6gb',
      title: 'Ռոումինգ փաթեթ 6 ԳԲ',
      desc: 'Փաթեթի արժեքը` 5000 դրամ։ Հարմար է 5–10 օր տևողությամբ ճանապարհորդությունների համար։ Թույլ է տալիս ակտիվ օգտվել սոցիալական հարթակներից, կատարել ձայնային զանգեր…',
      activate: '*109*6#',
      check: '*109#',
      price: '5000 դրամ (6 ԳԲ, 30 օր)',
      terms: ['Գործում է 140+ երկրում։', 'Գործողության ժամկետը՝ 30 օր։']
    },
    {
      id: 'w-15gb',
      title: 'Ռոումինգ փաթեթ 15 ԳԲ',
      desc: 'Փաթեթի արժեքը` 12000 դրամ։ Թույլ է տալիս ակտիվ օգտագործել բոլոր սոցիալական ցանցերը, դիտել տեսանյութեր, կատարել երկար տեսազանգեր, ազատ օգտվել ինտերնետից։',
      activate: '*109*15#',
      check: '*109#',
      price: '12000 դրամ (15 ԳԲ, 30 օր)',
      terms: ['Գործում է 140+ երկրում։', 'Գործողության ժամկետը՝ 30 օր։']
    },
    {
      id: 'w-30gb',
      title: 'Ռոումինգ փաթեթ 30 ԳԲ',
      desc: 'Փաթեթի արժեքը` 20000 դրամ։ Գերազանց ընտրություն նրանց համար, ովքեր ցանկանում են մշտապես կապի մեջ լինել՝ առանց տվյալների սպառման մասին մտածելու։',
      activate: '*109*30#',
      check: '*109#',
      price: '20000 դրամ (30 ԳԲ, 30 օր)',
      terms: ['Գործում է 140+ երկրում։', 'Գործողության ժամկետը՝ 30 օր։']
    }
  ],
  intl: [
    {
      id: 'hay-ashkharh',
      title: 'Հայերի աշխարհ',
      desc: 'Միջազգային զանգեր ավելի ցածր սակագնով',
      activate: '*888#',
      check: '*102#',
      price: 'Սկսած 15 դր/րոպե, առանց ամսավճարի',
      terms: ['Զանգահարելու համար հավաքեք 88 + երկրի կոդը + համարը։']
    }
  ]
};

export default function RoumingApp() {
  const [lang, setLang] = useState('Հայ');
  const [roamingMenuOpen, setRoamingMenuOpen] = useState(false);
  const [eshopMenuOpen, setEshopMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('services');
  const [bannerIndex, setBannerIndex] = useState(0);
  const [selectedCountryId, setSelectedCountryId] = useState('ru');
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [detailTab, setDetailTab] = useState('activate');
  const [faqTopic, setFaqTopic] = useState('');
  const [botOpen, setBotOpen] = useState(false);

  useEffect(() => {
    const styleId = 'tm-roaming-complete-styles';
    if (!document.getElementById(styleId)) {
      const styleEl = document.createElement('style');
      styleEl.id = styleId;
      styleEl.textContent = TEAM_ROAMING_COMPLETE_CSS;
      document.head.appendChild(styleEl);
    }
  }, []);

  const currentBanner = BANNERS[bannerIndex];
  const currentCountry =
    BEST_COUNTRIES.find((c) => c.id === selectedCountryId) || BEST_COUNTRIES[1];

  const selectSection = (key) => {
    setSelectedPkg(null);
    setActiveSection(key);
    setRoamingMenuOpen(false);
    setEshopMenuOpen(false);
  };

  const openPackage = (pkg) => {
    setSelectedPkg(pkg);
    setDetailTab('activate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="tm-roaming-app"
      onClick={() => {
        setRoamingMenuOpen(false);
        setEshopMenuOpen(false);
      }}
    >
      <div className="tm-utility-bar">
        <div className="tm-container tm-utility-inner">
          <div className="tm-utility-left">
            <button className="tm-utility-link active">Անհատներին</button>
            <button className="tm-utility-link">Բիզնես</button>
            <button className="tm-utility-link" onClick={() => selectSection('services')}>
              E-shop
            </button>
          </div>

          <div className="tm-utility-right" onClick={(e) => e.stopPropagation()}>
            <button className="tm-utility-link">🔍</button>
            {['Հայ', 'Рус', 'Eng'].map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span style={{ opacity: 0.4 }}>|</span>}
                <button
                  className={`tm-utility-link ${lang === item ? 'active' : ''}`}
                  onClick={() => setLang(item)}
                >
                  {item}
                </button>
              </React.Fragment>
            ))}
            <span style={{ opacity: 0.4 }}>|</span>
            <button className="tm-utility-link">👤 Անձնական գրասենյակ</button>
          </div>
        </div>
      </div>

      <header className="tm-main-header">
        <div className="tm-container tm-header-inner">
          <button
            className="tm-logo-btn"
            onClick={(e) => {
              e.stopPropagation();
              selectSection('services');
            }}
          >
            <span className="tm-logo-main">
              team<span className="tm-logo-tm">TM</span>
            </span>
            <span className="tm-logo-sub">TELECOM ARMENIA</span>
          </button>

          <nav className="tm-nav-menu" onClick={(e) => e.stopPropagation()}>
            <button className="tm-nav-btn">Սակագներ</button>
            <button className="tm-nav-btn">Ինտերնետ</button>
            <button className="tm-nav-btn">Ծառայություններ</button>

            <div className="tm-nav-slot">
              <button
                className="tm-nav-btn active"
                onClick={() => {
                  setRoamingMenuOpen((prev) => !prev);
                  setEshopMenuOpen(false);
                }}
              >
                Ռոումինգ
              </button>

              {roamingMenuOpen && (
                <div className="tm-dropdown">
                  {ROAMING_SECTIONS.map((sec) => (
                    <button
                      key={sec.key}
                      className={activeSection === sec.key ? 'selected' : ''}
                      onClick={() => selectSection(sec.key)}
                    >
                      {sec.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="tm-nav-slot">
              <button
                className="tm-nav-btn"
                onClick={() => {
                  setEshopMenuOpen((prev) => !prev);
                  setRoamingMenuOpen(false);
                }}
              >
                Առցանց խանութ
              </button>

              {eshopMenuOpen && (
                <div className="tm-dropdown">
                  <button onClick={() => selectSection('services')}>E-shop</button>
                  <button onClick={() => selectSection('services')}>Առցանց ապառիկ</button>
                </div>
              )}
            </div>

            <button className="tm-nav-btn">Առաջարկներ</button>
            <button className="tm-nav-btn">Օգնություն</button>
          </nav>

          <button className="tm-header-card-btn" title="Վճարումներ">
            💳
          </button>
        </div>
      </header>

      <section className="tm-banner-section">
        <div className="tm-right-arc" aria-hidden="true" />
        <div className="tm-container tm-banner-inner">
          <button
            className="tm-arrow-btn left"
            aria-label="Նախորդ"
            onClick={() => setBannerIndex((prev) => (prev === 0 ? BANNERS.length - 1 : prev - 1))}
          >
            ‹
          </button>

          <div className="tm-banner-content">
            <div className="tm-banner-big">
              {currentBanner.big}
              <span>{currentBanner.sub}</span>
            </div>

            <div className="tm-banner-mid-wrap">
              <div className="tm-banner-mid-row">
                <div className="tm-banner-mid">
                  {currentBanner.mid.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i === 0 && <br />}
                    </React.Fragment>
                  ))}
                </div>
                <div className="tm-banner-pill">{currentBanner.price}</div>
              </div>

              <div className="tm-signal-bar">
                <div className="tm-signal-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="tm-signal-track" />
                <span style={{ fontSize: 20, color: '#173a56' }}>✈</span>
              </div>
            </div>
          </div>

          <div className="tm-banner-visual">{currentBanner.visual}</div>

          <button
            className="tm-arrow-btn right"
            aria-label="Հաջորդ"
            onClick={() => setBannerIndex((prev) => (prev + 1) % BANNERS.length)}
          >
            ›
          </button>
        </div>
      </section>

      <div className="tm-container tm-subbar">
        <div className="tm-subbar-grid">
          {ROAMING_SECTIONS.map((sec) => (
            <button
              key={sec.key}
              className={`tm-subbar-tab ${activeSection === sec.key && !selectedPkg ? 'active' : ''}`}
              onClick={() => selectSection(sec.key)}
            >
              <span>{sec.icon}</span>
              <span>{sec.label}</span>
            </button>
          ))}
        </div>
      </div>

      <main className="tm-main">
        <div className="tm-container">
          {selectedPkg ? (
            <div>
              <button
                className="tm-btn-more"
                style={{ marginBottom: 20 }}
                onClick={() => setSelectedPkg(null)}
              >
                ← Վերադառնալ
              </button>

              <h1 className="tm-heading">{selectedPkg.title}</h1>
              <p className="tm-subtext">{selectedPkg.desc}</p>

              <div className="tm-detail-tabs">
                <button
                  className={`tm-detail-tab ${detailTab === 'activate' ? 'active' : ''}`}
                  onClick={() => setDetailTab('activate')}
                >
                  Ակտիվացում
                </button>
                <button
                  className={`tm-detail-tab ${detailTab === 'price' ? 'active' : ''}`}
                  onClick={() => setDetailTab('price')}
                >
                  Արժեք
                </button>
                <button
                  className={`tm-detail-tab ${detailTab === 'terms' ? 'active' : ''}`}
                  onClick={() => setDetailTab('terms')}
                >
                  Պայմաններ
                </button>
              </div>

              <div className="tm-detail-box">
                {detailTab === 'activate' && (
                  <>
                    <p>
                      Հավաքեք <span className="tm-code">{selectedPkg.activate}</span> հրահանգը
                    </p>
                    <p>
                      Փաթեթը կարող եք ակտիվացնել նաև <span className="tm-code">My Team</span> հավելվածի
                      միջոցով և հետևել ինտերնետի մնացորդին։
                    </p>
                    <p style={{ fontWeight: 700, marginTop: 12 }}>Ստուգել՝</p>
                    <p>
                      Ստուգել ինտերնետ փաթեթի մնացորդը՝ <span className="tm-code">{selectedPkg.check}</span>
                    </p>
                  </>
                )}

                {detailTab === 'price' && (
                  <p>
                    Փաթեթի արժեքը՝ <strong>{selectedPkg.price}</strong>
                  </p>
                )}

                {detailTab === 'terms' && (
                  <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
                    {selectedPkg.terms.map((t, idx) => (
                      <li key={idx}>{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : activeSection === 'roaming' ? (
            <>
              <h1 className="tm-heading">Ինտերնետ Ռոումինգում 9 դր/ՄԲ</h1>
              <p className="tm-subtext">Հասանելի ուղղությունների սակագները՝</p>

              <div className="tm-table">
                {GENERAL_RATES.map((row, idx) => (
                  <div key={idx} className="tm-table-row">
                    <span>{row.label}</span>
                    <span className="tm-table-val">{row.value}</span>
                  </div>
                ))}
                <p className="tm-note">
                  *9 դր/ՄԲ սակագինը գործում է *744#, *745#, *746#, *747#, *748# հրահանգով հասանելի երկրներում։
                </p>
              </div>

              <h2 className="tm-best-heading">Լավագույն սակագները</h2>

              <div className="tm-flags-row">
                {BEST_COUNTRIES.map((c) => (
                  <button
                    key={c.id}
                    className={`tm-flag-btn ${selectedCountryId === c.id ? 'active' : ''}`}
                    onClick={() => setSelectedCountryId(c.id)}
                  >
                    <span>{c.flag}</span>
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>

              <div className="tm-table">
                <div className="tm-table-row">
                  <span>Ինտերնետ ({currentCountry.name})</span>
                  <span className="tm-table-val">{currentCountry.internet}</span>
                </div>
                <div className="tm-table-row">
                  <span>Մուտքային զանգեր</span>
                  <span className="tm-table-val">{currentCountry.inc}</span>
                </div>
                <div className="tm-table-row">
                  <span>Ելքային զանգեր</span>
                  <span className="tm-table-val">{currentCountry.out}</span>
                </div>
              </div>

              <div className="tm-map-panel">
                <div className="tm-map-header">
                  <strong>Ընտրեք երկիրը</strong>
                  <select
                    className="tm-country-select"
                    value={selectedCountryId}
                    onChange={(e) => setSelectedCountryId(e.target.value)}
                  >
                    {BEST_COUNTRIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="tm-map-canvas">
                  <svg viewBox="0 0 800 220" width="100%" height="150" role="img" aria-label="World Map">
                    <rect x="0" y="0" width="800" height="220" fill="#f9fbfd" />
                    <path d="M60,55 L175,42 L215,82 L160,126 L90,112 Z" fill="#9aa7b4" />
                    <path
                      d="M365,45 L585,36 L630,78 L535,102 L385,88 Z"
                      fill={selectedCountryId === 'ru' ? '#57b5b2' : '#9aa7b4'}
                    />
                    <path
                      d="M345,98 L445,94 L465,136 L365,140 Z"
                      fill={['ge', 'it', 'cy'].includes(selectedCountryId) ? '#57b5b2' : '#9aa7b4'}
                    />
                    <path d="M195,130 L260,134 L240,204 L190,190 Z" fill="#9aa7b4" />
                    <path d="M610,142 L695,142 L685,192 L615,186 Z" fill="#9aa7b4" />
                  </svg>
                </div>
              </div>
            </>
          ) : activeSection === 'intl' ? (
            <>
              <h1 className="tm-heading">ՄԻՋԱԶԳԱՅԻՆ ԿԱՊ</h1>
              <div className="tm-cards-grid">
                {PACKAGES.intl.map((pkg) => (
                  <div key={pkg.id} className="tm-pkg-card">
                    <div>
                      <h3>{pkg.title}</h3>
                      <p>{pkg.desc}</p>
                    </div>
                    <button className="tm-btn-more" onClick={() => openPackage(pkg)}>
                      Ավելին
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : activeSection === 'useful' ? (
            <>
              <h1 className="tm-heading">Օգտակար տեղեկատվություն</h1>
              <div className="tm-two-col">
                <div className="tm-info-card">
                  <div>
                    <h3>Ռոումինգի միացման պայմանները</h3>
                    <p>Հետվճարային և կանխավճարային ռոումինգ ծառայության միացման կարգն ու պայմանները։</p>
                  </div>
                  <button className="tm-btn-more" onClick={() => openPackage(PACKAGES.ru_ge[0])}>
                    Ավելին
                  </button>
                </div>
                <div className="tm-info-card">
                  <div>
                    <h3>Ռոումինգի սակագները ծովում և օդում</h3>
                    <p>Մնա առցանց, նույնիսկ եթե օդում ես կամ օվկիանոսում։</p>
                  </div>
                  <button className="tm-btn-more" onClick={() => openPackage(PACKAGES.world_140[1])}>
                    Ավելին
                  </button>
                </div>
              </div>

              <select
                className="tm-faq-select"
                style={{ width: '100%', maxWidth: 360 }}
                value={faqTopic}
                onChange={(e) => setFaqTopic(e.target.value)}
              >
                <option value="">Որոնել ըստ թեմայի</option>
                <option value="activation">Ակտիվացում և հրահանգներ</option>
                <option value="internet">Ինտերնետ ռոումինգում</option>
              </select>
            </>
          ) : (
            <>
              <h2 className="tm-group-title">ՌՈՈՒՄԻՆԳ ՌՈՒՍԱՍՏԱՆՈՒՄ, ՎՐԱՍՏԱՆՈՒՄ</h2>
              <div className="tm-cards-grid">
                {PACKAGES.ru_ge.map((pkg) => (
                  <div key={pkg.id} className="tm-pkg-card">
                    <div>
                      <h3>{pkg.title}</h3>
                      <p>{pkg.desc}</p>
                    </div>
                    <button className="tm-btn-more" onClick={() => openPackage(pkg)}>
                      Ավելին
                    </button>
                  </div>
                ))}
              </div>

              <h2 className="tm-group-title">ԻՆՏԵՐՆԵՏ ՌՈՈՒՄԻՆԳՈՒՄ 140+ ԵՐԿՐՈՒՄ</h2>
              <div className="tm-cards-grid">
                {PACKAGES.world_140.map((pkg) => (
                  <div key={pkg.id} className="tm-pkg-card">
                    <div>
                      <h3>{pkg.title}</h3>
                      <p>{pkg.desc}</p>
                    </div>
                    <button className="tm-btn-more" onClick={() => openPackage(pkg)}>
                      Ավելին
                    </button>
                  </div>
                ))}
              </div>

              <h2 className="tm-group-title">ՄԻՋԱԶԳԱՅԻՆ ԿԱՊ</h2>
              <div className="tm-cards-grid">
                {PACKAGES.intl.map((pkg) => (
                  <div key={pkg.id} className="tm-pkg-card">
                    <div>
                      <h3>{pkg.title}</h3>
                      <p>{pkg.desc}</p>
                    </div>
                    <button className="tm-btn-more" onClick={() => openPackage(pkg)}>
                      Ավելին
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <footer className="tm-footer">
        <div className="tm-container">
          <div className="tm-footer-grid">
            <div className="tm-footer-col">
              <h4>team TELECOM ARMENIA</h4>
              <ul>
                <li>100</li>
                <li>info@telecomarmenia.am</li>
              </ul>
            </div>
            <div className="tm-footer-col">
              <h4>Ընկերության մասին</h4>
              <ul>
                <li>Մեր մասին</li>
                <li>Լրատվություն</li>
                <li>Կարիերա</li>
              </ul>
            </div>
            <div className="tm-footer-col">
              <h4>Տեղեկատվություն</h4>
              <ul>
                <li>Սպասարկման կենտրոններ</li>
                <li>Ռոումինգ</li>
                <li>Միջազգային կապ</li>
              </ul>
            </div>
            <div className="tm-footer-col">
              <h4>Team հավելվածներ</h4>
              <ul>
                <li>TeamTV</li>
                <li>My Team</li>
                <li>TeamPay</li>
              </ul>
            </div>
          </div>
          <div className="tm-footer-bottom">
            © 2026 Տելեկոմ Արմենիա ԲԲԸ։ Բոլոր իրավունքները պաշտպանված են։
          </div>
        </div>
      </footer>

      <button className="tm-bot-fab" onClick={() => setBotOpen(!botOpen)} title="Խորհրդատու">
        💬
      </button>

      {botOpen && (
        <div className="tm-bot-panel">
          <div className="tm-bot-head">
            <span>Խորհրդատու</span>
            <button onClick={() => setBotOpen(false)}>✕</button>
          </div>
          <div className="tm-bot-body">
            <input type="text" placeholder="Անուն" />
            <input type="text" placeholder="Ազգանուն" />
            <input type="email" placeholder="Էլ․ հասցե" />
            <input type="tel" placeholder="+374 12345678" />
            <button className="tm-bot-submit" onClick={() => setBotOpen(false)}>
              Սկսել
            </button>
          </div>
        </div>
      )}
    </div>
  );
}