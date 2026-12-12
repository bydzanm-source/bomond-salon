import festiveStyling from "../assets/promotions/bomond-dec-style.webp?inline";
import hairMask from "../assets/promotions/bomond-dec-mask.webp?inline";
import browCorrection from "../assets/promotions/bomond-dec-brows.webp?inline";
import scalpCare from "../assets/promotions/bomond-dec-care.webp?inline";
import giftEnvelopes from "../assets/promotions/bomond-jan-envelopes.webp?inline";

export const promotionBooking = "https://dikidi.net/500351";

export const decemberOffers = [
  {
    title: "Праздничный образ",
    benefit: "6 800 ₽",
    previousPrice: "7 500 ₽",
    detail: "Скидка 20% на укладку при записи на праздничный образ.",
    photo: festiveStyling,
    alt: "Праздничная укладка со светлыми волнами",
  },
  {
    title: "Мини-маска ТаБу в подарок",
    benefit: "Сложное окрашивание",
    detail: "При записи на сложное окрашивание к Марии.",
    photo: hairMask,
    alt: "Мини-маска ТаБу для волос",
  },
  {
    title: "Коррекция бровей бесплатно",
    benefit: "Брови и ресницы",
    detail: "При записи на ламинирование ресниц.",
    photo: browCorrection,
    alt: "Мастер корректирует форму бровей пинцетом",
  },
  {
    title: "Бонус к холодному восстановлению",
    benefit: "Уход для волос",
    detail:
      "У Полины на выбор в подарок трихологическое исследование или пилинг кожи головы.",
    photo: scalpCare,
    alt: "Прибор и средства для ухода за кожей головы",
  },
];

export const januaryOffer = {
  photo: giftEnvelopes,
  source: "https://t.me/bomondblh/446",
  conditions: [
    "Скидка действует при посещении в январе.",
    "Бонус применяется к текущему визиту.",
    "Подарки и скидки не суммируются с другими акциями.",
    "Скидка не действует у топ-мастера.",
  ],
};
