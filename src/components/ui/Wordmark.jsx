// Phase 3.5 v19 — generated logo + wordmark.
// User asked why the portfolio logo was removed and to generate a
// new one if the old was not good. New asset: logo-z.webp
// (512x483 transparent, indigo/violet Z rounded square with a
// magenta paint stroke — ties the Ink & Interface identity).
// Shown at premium sizes: 40px navbar, 48px footer, beside the
// Zeeshan Ahmad wordmark text. Links unchanged (not a link).
import logoZ from "../../assets/logo-z.webp";
import PropTypes from "prop-types";

const Wordmark = ({ size = "md", tone = "auto" }) => {
  const large = size === "lg";
  return (
    <span className="inline-flex shrink-0 select-none items-center gap-2.5">
      <img
        src={logoZ}
        alt="Zeeshan Ahmad logo"
        width={512}
        height={483}
        draggable="false"
        className={`w-auto shrink-0 object-contain drop-shadow-[0_6px_16px_rgba(79,70,229,0.35)] ${
          large ? "h-12" : "h-10"
        }`}
      />
      <span
        aria-hidden="true"
        className={`leading-none tracking-[-0.02em] ${
          tone === "dark" ? "text-white" : "text-gray-900 dark:text-white"
        } ${large ? "text-[1.375rem]" : "text-[1.0625rem]"}`}
      >
        <span className="font-bold">Zeeshan</span>{" "}
        <span className="font-medium opacity-55">Ahmad</span>
      </span>
    </span>
  );
};

Wordmark.propTypes = {
  size: PropTypes.oneOf(["md", "lg"]),
  tone: PropTypes.oneOf(["auto", "dark"]),
};

export default Wordmark;
