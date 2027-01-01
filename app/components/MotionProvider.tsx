"use client";

import { useEffect, type ReactNode } from "react";

export default function MotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const revealSelector = [
      "main > section",
      "main section",
      "main article",
      "main [class*='card']",
      "main [class*='Card']",
      "main .task-item",
      "main .reading-item",
      "main .principles-grid > div",
    ].join(",");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("jg-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    const prepareElements = () => {
      document.querySelectorAll<HTMLElement>(revealSelector).forEach(
        (element, index) => {
          if (!element.dataset.jgMotionBound) {
            element.dataset.jgMotionBound = "true";
            element.classList.add("jg-reveal");
            element.style.setProperty(
              "--jg-delay",
              `${Math.min((index % 5) * 65, 260)}ms`
            );

            observer.observe(element);
          }
        }
      );

      document
        .querySelectorAll<HTMLElement>("a, button, [role='button']")
        .forEach((element) => {
          element.classList.add("jg-interactive");
        });
    };

    prepareElements();

    const mutationObserver = new MutationObserver(() => {
      prepareElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        /* --------------------------------
           GLOBAL PAGE TRANSITIONS
        -------------------------------- */

        main {
          animation: jg-page-enter 650ms
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes jg-page-enter {
          from {
            opacity: 0.65;
          }

          to {
            opacity: 1;
          }
        }

        /* --------------------------------
           SCROLL REVEAL
        -------------------------------- */

        .jg-reveal {
          opacity: 0;
          transform: translate3d(0, 22px, 0);
          transition:
            opacity 850ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 850ms cubic-bezier(0.22, 1, 0.36, 1);
          transition-delay: var(--jg-delay, 0ms);
          will-change: opacity, transform;
        }

        .jg-reveal.jg-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }

        /* --------------------------------
           INTERACTIVE ELEMENTS
        -------------------------------- */

        .jg-interactive {
          transition:
            transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
            color 250ms ease,
            background-color 250ms ease,
            border-color 250ms ease,
            box-shadow 280ms ease;
        }

        a.jg-interactive:active,
        button.jg-interactive:active,
        [role="button"].jg-interactive:active {
          transform: scale(0.985);
        }

        a.jg-interactive:focus-visible,
        button.jg-interactive:focus-visible,
        [role="button"].jg-interactive:focus-visible {
          outline: 2px solid var(--gold, #b69a65);
          outline-offset: 4px;
        }

        /* --------------------------------
           HERO PAPER ANIMATION
        -------------------------------- */

        .visual-document {
          transform-origin: center center;
          animation: jg-paper-float 8s ease-in-out infinite;
          will-change: transform;
        }

        @keyframes jg-paper-float {
          0%,
          100% {
            transform: translate3d(0, 0, 0) rotate(3deg);
          }

          50% {
            transform: translate3d(0, -12px, 0) rotate(1.8deg);
          }
        }

        .note-left {
          animation: jg-note-left 7s ease-in-out infinite;
        }

        .note-right {
          animation: jg-note-right 8s ease-in-out infinite;
        }

        @keyframes jg-note-left {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }

          50% {
            transform: translate3d(0, -9px, 0);
          }
        }

        @keyframes jg-note-right {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }

          50% {
            transform: translate3d(0, 10px, 0);
          }
        }

        /* --------------------------------
           HERO ORBITS
        -------------------------------- */

        .orbit-one {
          animation: jg-orbit-one 34s linear infinite;
          will-change: transform;
        }

        .orbit-two {
          animation: jg-orbit-two 42s linear infinite;
          will-change: transform;
        }

        @keyframes jg-orbit-one {
          from {
            transform: rotate(-28deg);
          }

          to {
            transform: rotate(332deg);
          }
        }

        @keyframes jg-orbit-two {
          from {
            transform: rotate(35deg);
          }

          to {
            transform: rotate(-325deg);
          }
        }

        /* --------------------------------
           EDITORIAL GRAPHIC
        -------------------------------- */

        .circle-one {
          animation: jg-circle-pulse 9s ease-in-out infinite;
        }

        .circle-two {
          animation: jg-circle-pulse 12s ease-in-out infinite reverse;
        }

        @keyframes jg-circle-pulse {
          0%,
          100% {
            transform: scale(0.96);
            opacity: 0.55;
          }

          50% {
            transform: scale(1.04);
            opacity: 1;
          }
        }

        /* --------------------------------
           REDUCED MOTION ACCESSIBILITY
        -------------------------------- */

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            scroll-behavior: auto !important;
            animation: none !important;
            transition: none !important;
          }

          .jg-reveal {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {children}
    </>
  );
}
