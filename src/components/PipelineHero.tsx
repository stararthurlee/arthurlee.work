const BASE = import.meta.env.BASE_URL;

export function PipelineHero() {
  return (
    <div
      className="w-full border-b border-border/30"
      style={{
        overflowX: "auto",
        overflowY: "hidden",
        cursor: "grab",
        WebkitOverflowScrolling: "touch",
      }}
      onMouseDown={(e) => {
        const el = e.currentTarget;
        const startX = e.pageX + el.scrollLeft;
        const onMove = (ev: MouseEvent) => {
          el.style.cursor = "grabbing";
          el.scrollLeft = startX - ev.pageX;
        };
        const onUp = () => {
          el.style.cursor = "grab";
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      }}
    >
      <img
        src={`${BASE}images/storefront-elevation.jpg`}
        alt="Storefront long elevation"
        draggable={false}
        style={{
          height: "clamp(260px, 42vh, 520px)",
          width: "auto",
          maxWidth: "none",
          display: "block",
          userSelect: "none",
        }}
      />
    </div>
  );
}
