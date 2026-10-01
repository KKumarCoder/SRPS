import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const SHOW_INTERVALS_SECONDS = [5, 12, 17, 16, 10, 5];
const REGISTRATION_URL = "https://shreeolympiad.srpskanhra.com/register";

export default function OlympiadRegistrationPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const intervalIndexRef = useRef(0);

  useEffect(() => {
    if (isOpen) return undefined;

    const interval = SHOW_INTERVALS_SECONDS[intervalIndexRef.current];
    const timer = window.setTimeout(() => {
      intervalIndexRef.current =
        (intervalIndexRef.current + 1) % SHOW_INTERVALS_SECONDS.length;
      setIsOpen(true);
    }, interval * 1000);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const dismiss = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        .olympiad-popup-backdrop {
          position: fixed;
          inset: 0;
          z-index: 10050;
          display: grid;
          place-items: center;
          padding: 24px;
          background: rgba(9, 28, 48, .68);
          backdrop-filter: blur(5px);
          animation: olympiad-popup-fade .22s ease-out;
        }
        .olympiad-popup {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          width: min(100%, 850px);
          max-height: min(560px, calc(100dvh - 48px));
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.85);
          border-radius: 20px;
          background: #fff;
          box-shadow: 0 30px 90px rgba(4, 19, 36, .35);
          animation: olympiad-popup-enter .3s cubic-bezier(.2,.75,.25,1);
        }
        .olympiad-popup-visual {
          position: relative;
          min-height: 390px;
          background: #dcebf0;
        }
        .olympiad-popup-visual img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 390px;
          object-fit: cover;
          object-position: center;
        }
        .olympiad-popup-ribbon {
          position: absolute;
          right: 18px;
          bottom: 16px;
          left: 18px;
          padding: 12px 14px;
          border-radius: 5px;
          background: rgba(9, 55, 75, .91);
          color: #ffd343;
          font-size: .78rem;
          font-weight: 800;
          letter-spacing: .13em;
          text-align: center;
        }
        .olympiad-popup-content {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 48px 34px 30px;
          color: #192f44;
        }
        .olympiad-popup-close {
          position: absolute;
          top: 16px;
          right: 16px;
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border: 1px solid #dce5ec;
          border-radius: 50%;
          background: #fff;
          color: #31485b;
          cursor: pointer;
          transition: background .18s ease, transform .18s ease;
        }
        .olympiad-popup-close:hover { background: #f2f6f8; transform: rotate(90deg); }
        .olympiad-popup-eyebrow {
          margin: 0 0 17px;
          color: #577087;
          font-size: .66rem;
          font-weight: 800;
          letter-spacing: .14em;
          text-transform: uppercase;
        }
        .olympiad-popup-title {
          margin: 0;
          color: #1b3148;
          font-size: clamp(1.65rem, 3vw, 2.1rem);
          font-weight: 800;
          line-height: 1.12;
        }
        .olympiad-popup-title span { color: #137497; }
        .olympiad-popup-copy {
          margin: 14px 0 20px;
          color: #5a7084;
          font-size: .94rem;
          line-height: 1.65;
        }
        .olympiad-popup-price {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin: 0;
          color: #182f46;
        }
        .olympiad-popup-price strong { font-size: 2.45rem; line-height: 1; }
        .olympiad-popup-price small { font-size: .78rem; font-weight: 700; }
        .olympiad-popup-fee-label { margin: 9px 0 20px; color: #687d8e; font-size: .72rem; }
        .olympiad-popup-apply {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 50px;
          border-radius: 9px;
          background: #ffca3a;
          color: #17334a;
          font-size: .95rem;
          font-weight: 800;
          text-decoration: none;
          transition: background .18s ease, transform .18s ease;
        }
        .olympiad-popup-apply:hover { background: #ffd454; transform: translateY(-1px); }
        .olympiad-popup-dismiss {
          align-self: center;
          margin-top: 15px;
          padding: 8px 12px;
          border: 0;
          background: transparent;
          color: #71869a;
          font-size: .78rem;
          font-weight: 700;
          cursor: pointer;
        }
        .olympiad-popup-dismiss:hover { color: #17334a; }
        @keyframes olympiad-popup-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes olympiad-popup-enter { from { opacity: 0; transform: translateY(12px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @media (max-width: 620px) {
          .olympiad-popup-backdrop { padding: 14px; }
          .olympiad-popup {
            grid-template-columns: 1fr;
            width: min(100%, 430px);
            max-height: calc(100dvh - 28px);
            overflow-y: auto;
            border-radius: 16px;
          }
          .olympiad-popup-visual, .olympiad-popup-visual img { min-height: 0; height: 185px; }
          .olympiad-popup-content { padding: 28px 23px 18px; }
          .olympiad-popup-eyebrow { margin-bottom: 10px; }
          .olympiad-popup-title { font-size: 1.72rem; }
          .olympiad-popup-copy { margin: 10px 0 14px; font-size: .88rem; }
          .olympiad-popup-price strong { font-size: 2.1rem; }
          .olympiad-popup-fee-label { margin: 7px 0 14px; }
          .olympiad-popup-close { top: 10px; right: 10px; z-index: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .olympiad-popup-backdrop, .olympiad-popup { animation: none; }
        }
      `}</style>
      <div
        className="olympiad-popup-backdrop"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) dismiss();
        }}
      >
        <section
          className="olympiad-popup"
          role="dialog"
          aria-modal="true"
          aria-labelledby="olympiad-popup-title"
        >
          <div className="olympiad-popup-visual">
            <img
              src="https://shreeolympiad.srpskanhra.com/images/srps-science.png"
              alt="Shree Ram students exploring science together"
            />
            <div className="olympiad-popup-ribbon">SHREE 2027 OLYMPIAD</div>
          </div>
          <div className="olympiad-popup-content">
            <button
              ref={closeButtonRef}
              className="olympiad-popup-close"
              type="button"
              onClick={dismiss}
              aria-label="Close registration popup"
            >
              <X size={19} />
            </button>
            <p className="olympiad-popup-eyebrow">
              Registrations open · Classes 2–11
            </p>
            <h2 className="olympiad-popup-title" id="olympiad-popup-title">
              Big opportunity.
              <br />
              <span>Small registration fee.</span>
            </h2>
            <p className="olympiad-popup-copy">
              Take your next step with Shree Ram Public School&apos;s Exam of
              Excellence.
            </p>
            <p className="olympiad-popup-price">
              <strong>₹149</strong>
              <small>only</small>
            </p>
            <p className="olympiad-popup-fee-label">Registration fee</p>
            <a
              className="olympiad-popup-apply"
              href={REGISTRATION_URL}
              target="_blank"
              rel="noreferrer"
            >
              Apply Now <ArrowUpRight size={18} />
            </a>
            <button
              className="olympiad-popup-dismiss"
              type="button"
              onClick={dismiss}
            >
              I&apos;ll explore first
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
