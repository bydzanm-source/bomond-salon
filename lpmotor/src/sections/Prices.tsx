import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { priceZones } from "../content/prices";
import type { PriceTable } from "../content/prices";
import { studio } from "../content/studio";
import { listen } from "../integrations/sectionRuntime";
import { AmbientBackdrop } from "../shared/AmbientBackdrop";
import "../styles/prices.css";

const firstZone = priceZones[0].id;

function formatRate(rate: string) {
  return rate
    .replace(/\d(?=(?:\d{3})+(?!\d))/g, "$&\u00a0")
    .replace(/\s+₽$/, "\u00a0₽");
}

export function Prices() {
  const [activeZone, setActiveZone] = useState(firstZone);
  const [enhanced, setEnhanced] = useState(false);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    setEnhanced(true);
    function readZoneFromHash() {
      const match = /^#price-(\d+)$/.exec(location.hash);
      if (!match) return;
      const zone = priceZones.find(({ id }) => id === Number(match[1]));
      if (zone) {
        setActiveZone(zone.id);
        section.current?.scrollIntoView({ block: "start" });
      }
    }
    readZoneFromHash();
    return listen(window, "hashchange", readZoneFromHash);
  }, []);

  function onTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index + priceZones.length - 1) % priceZones.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % priceZones.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = priceZones.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const zone = priceZones[nextIndex].id;
    setActiveZone(zone);
    document.getElementById(`price-tab-${zone}`)?.focus();
  }

  return (
    <section
      className="prices-price"
      id="price"
      ref={section}
      data-prices-ready={enhanced ? "" : undefined}
    >
      <AmbientBackdrop className="prices-aurora" />
      <div className="prices-wrap">
        <div className="prices-heading">
          <h2 className="prices-title">Услуги и цены</h2>
          <p className="prices-lede">
            Выберите категорию, чтобы посмотреть услуги и стоимость.
          </p>
        </div>
        <div
          className="prices-tabs"
          role="tablist"
          aria-label="Категории прайса"
        >
          {priceZones.map((zone, index) => (
            <button
              key={zone.id}
              type="button"
              role="tab"
              id={`price-tab-${zone.id}`}
              aria-controls={`price-${zone.id}`}
              aria-selected={activeZone === zone.id}
              tabIndex={activeZone === zone.id ? 0 : -1}
              className={
                activeZone === zone.id
                  ? "prices-tab prices-is-active"
                  : "prices-tab"
              }
              onClick={() => setActiveZone(zone.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              {zone.title}
            </button>
          ))}
        </div>
        <div className="prices-panels">
          {priceZones.map((zone) => (
            <div
              key={zone.id}
              id={`price-${zone.id}`}
              role="tabpanel"
              aria-labelledby={`price-tab-${zone.id}`}
              className={
                enhanced && activeZone !== zone.id
                  ? "prices-panel prices-is-hidden"
                  : "prices-panel"
              }
            >
              <div className="prices-panel-heading">
                <h3 className="prices-panel-title">{zone.title}</h3>
                <p className="prices-panel-intro">{zone.intro}</p>
              </div>
              {zone.tables.map(({ title, columns, rows }: PriceTable) => (
                <div className="prices-group-block" key={title ?? zone.id}>
                  {title && <h4 className="prices-group">{title}</h4>}
                  <table
                    className="prices-table"
                    aria-label={title ?? zone.title}
                  >
                    <colgroup>
                      <col className="prices-service-column" />
                      {columns.slice(1).map((column) => (
                        <col key={column} />
                      ))}
                    </colgroup>
                    <thead>
                      <tr>
                        {columns.map((column) => (
                          <th key={column} scope="col">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map(([service, ...rates]) => (
                        <tr key={service}>
                          <th scope="row">{service}</th>
                          {rates.map((rate, index) => (
                            <td key={columns[index + 1]}>
                              {rate.includes("/") ? (
                                <ul className="prices-rates" role="list">
                                  {rate
                                    .replace(/\s*₽$/, "")
                                    .split("/")
                                    .map((amount) => (
                                      <li key={amount}>
                                        {formatRate(amount + " ₽")}
                                      </li>
                                    ))}
                                </ul>
                              ) : (
                                <span className="prices-amount">
                                  {formatRate(rate)}
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
              <details className="prices-gallery">
                <summary>Примеры работ</summary>
                <div className="prices-photos">
                  {zone.photos.map((photo) => (
                    <figure className="prices-figure" key={photo.src}>
                      <img
                        className="prices-photo"
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption>{photo.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </details>
            </div>
          ))}
        </div>
        <div className="prices-footer">
          <p className="prices-note">
            {"Уточнить стоимость можно у администратора в "}
            <a href={studio.whatsapp} target="_blank" rel="noopener">
              WhatsApp
            </a>
            {" или "}
            <a href={studio.telegramBooking} target="_blank" rel="noopener">
              Telegram
            </a>
            .
          </p>
          <a
            className="prices-booking"
            href={studio.booking}
            target="_blank"
            rel="noopener"
          >
            Записаться онлайн
          </a>
        </div>
      </div>
    </section>
  );
}
