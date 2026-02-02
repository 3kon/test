(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [636],
  {
    92: (t, e, i) => {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/_app",
        function () {
          return i(3369);
        },
      ]);
    },
    181: (t, e, i) => {
      "use strict";
      i.d(e, { E: () => s });
      var n = i(4232);
      let s = i(2205).B ? n.useLayoutEffect : n.useEffect;
    },
    879: (t) => {
      t.exports = {
        style: { fontFamily: "'Inter', 'Inter Fallback'", fontStyle: "normal" },
        className: "__className_f367f3",
      };
    },
    1200: (t, e, i) => {
      "use strict";
      i.d(e, { M: () => s });
      var n = i(4232);
      function s(t) {
        let e = (0, n.useRef)(null);
        return null === e.current && (e.current = t()), e.current;
      }
    },
    2205: (t, e, i) => {
      "use strict";
      i.d(e, { B: () => n });
      let n = "undefined" != typeof window;
    },
    2552: () => {},
    3369: (t, e, i) => {
      "use strict";
      i.r(e), i.d(e, { default: () => Y, useTransition: () => z });
      var n = i(7876),
        s = i(4208),
        r = i.n(s);
      i(7211), i(8415);
      var o = i(7328),
        a = i.n(o),
        l = i(879),
        u = i.n(l),
        h = i(4232),
        c = (t, e, i, n, s, r, o, a) => {
          let l = document.documentElement,
            u = ["light", "dark"];
          function h(e) {
            var i;
            (Array.isArray(t) ? t : [t]).forEach((t) => {
              let i = "class" === t,
                n = i && r ? s.map((t) => r[t] || t) : s;
              i
                ? (l.classList.remove(...n),
                  l.classList.add(r && r[e] ? r[e] : e))
                : l.setAttribute(t, e);
            }),
              (i = e),
              a && u.includes(i) && (l.style.colorScheme = i);
          }
          if (n) h(n);
          else
            try {
              let t = localStorage.getItem(e) || i,
                n =
                  o && "system" === t
                    ? window.matchMedia("(prefers-color-scheme: dark)").matches
                      ? "dark"
                      : "light"
                    : t;
              h(n);
            } catch (t) {}
        },
        d = ["light", "dark"],
        p = "(prefers-color-scheme: dark)",
        m = "undefined" == typeof window,
        f = h.createContext(void 0),
        y = (t) =>
          h.useContext(f)
            ? h.createElement(h.Fragment, null, t.children)
            : h.createElement(v, { ...t }),
        g = ["light", "dark"],
        v = ({
          forcedTheme: t,
          disableTransitionOnChange: e = !1,
          enableSystem: i = !0,
          enableColorScheme: n = !0,
          storageKey: s = "theme",
          themes: r = g,
          defaultTheme: o = i ? "system" : "light",
          attribute: a = "data-theme",
          value: l,
          children: u,
          nonce: c,
          scriptProps: m,
        }) => {
          let [y, v] = h.useState(() => w(s, o)),
            [T, P] = h.useState(() => ("system" === y ? b() : y)),
            A = l ? Object.values(l) : r,
            E = h.useCallback(
              (t) => {
                let s = t;
                if (!s) return;
                "system" === t && i && (s = b());
                let r = l ? l[s] : s,
                  u = e ? S(c) : null,
                  h = document.documentElement,
                  p = (t) => {
                    "class" === t
                      ? (h.classList.remove(...A), r && h.classList.add(r))
                      : t.startsWith("data-") &&
                        (r ? h.setAttribute(t, r) : h.removeAttribute(t));
                  };
                if ((Array.isArray(a) ? a.forEach(p) : p(a), n)) {
                  let t = d.includes(o) ? o : null,
                    e = d.includes(s) ? s : t;
                  h.style.colorScheme = e;
                }
                null == u || u();
              },
              [c]
            ),
            C = h.useCallback(
              (t) => {
                let e = "function" == typeof t ? t(y) : t;
                v(e);
                try {
                  localStorage.setItem(s, e);
                } catch (t) {}
              },
              [y]
            ),
            M = h.useCallback(
              (e) => {
                P(b(e)), "system" === y && i && !t && E("system");
              },
              [y, t]
            );
          h.useEffect(() => {
            let t = window.matchMedia(p);
            return t.addListener(M), M(t), () => t.removeListener(M);
          }, [M]),
            h.useEffect(() => {
              let t = (t) => {
                t.key === s && (t.newValue ? v(t.newValue) : C(o));
              };
              return (
                window.addEventListener("storage", t),
                () => window.removeEventListener("storage", t)
              );
            }, [C]),
            h.useEffect(() => {
              E(null != t ? t : y);
            }, [t, y]);
          let k = h.useMemo(
            () => ({
              theme: y,
              setTheme: C,
              forcedTheme: t,
              resolvedTheme: "system" === y ? T : y,
              themes: i ? [...r, "system"] : r,
              systemTheme: i ? T : void 0,
            }),
            [y, C, t, T, i, r]
          );
          return h.createElement(
            f.Provider,
            { value: k },
            h.createElement(x, {
              forcedTheme: t,
              storageKey: s,
              attribute: a,
              enableSystem: i,
              enableColorScheme: n,
              defaultTheme: o,
              value: l,
              themes: r,
              nonce: c,
              scriptProps: m,
            }),
            u
          );
        },
        x = h.memo(
          ({
            forcedTheme: t,
            storageKey: e,
            attribute: i,
            enableSystem: n,
            enableColorScheme: s,
            defaultTheme: r,
            value: o,
            themes: a,
            nonce: l,
            scriptProps: u,
          }) => {
            let d = JSON.stringify([i, e, r, t, a, o, n, s]).slice(1, -1);
            return h.createElement("script", {
              ...u,
              suppressHydrationWarning: !0,
              nonce: "undefined" == typeof window ? l : "",
              dangerouslySetInnerHTML: { __html: `(${c.toString()})(${d})` },
            });
          }
        ),
        w = (t, e) => {
          let i;
          if (!m) {
            try {
              i = localStorage.getItem(t) || void 0;
            } catch (t) {}
            return i || e;
          }
        },
        S = (t) => {
          let e = document.createElement("style");
          return (
            t && e.setAttribute("nonce", t),
            e.appendChild(
              document.createTextNode(
                "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}"
              )
            ),
            document.head.appendChild(e),
            () => {
              window.getComputedStyle(document.body),
                setTimeout(() => {
                  document.head.removeChild(e);
                }, 1);
            }
          );
        },
        b = (t) => (
          t || (t = window.matchMedia(p)), t.matches ? "dark" : "light"
        );
      !(function (t, e) {
        let i = A,
          n = t();
        for (;;)
          try {
            if (
              parseInt(i(347)) / 1 +
                parseInt(i(342)) / 2 +
                (parseInt(i(345)) / 3) * (-parseInt(i(326)) / 4) +
                (-parseInt(i(325)) / 5) * (-parseInt(i(330)) / 6) +
                -parseInt(i(343)) / 7 +
                -parseInt(i(328)) / 8 +
                parseInt(i(344)) / 9 ===
              358907
            )
              break;
            n.push(n.shift());
          } catch (t) {
            n.push(n.shift());
          }
      })(E, 0);
      let T = (function () {
        let t = !0;
        return function (e, i) {
          let n = t
            ? function () {
                if (i) {
                  let t = i[A(323)](e, arguments);
                  return (i = null), t;
                }
              }
            : function () {};
          return (t = !1), n;
        };
      })()(void 0, function () {
        let t = A;
        return T[t(332)]()
          [t(329)](t(339))
          [t(332)]()
          .constructor(T)
          [t(329)](t(339));
      });
      T();
      let P = (function () {
        let t = !0;
        return function (e, i) {
          let n = t
            ? function () {
                if (i) {
                  let t = i[A(323)](e, arguments);
                  return (i = null), t;
                }
              }
            : function () {};
          return (t = !1), n;
        };
      })();
      function A(t, e) {
        return (t -= 323), E()[t];
      }
      function E() {
        let t = [
          "toString",
          "error",
          "info",
          "console",
          "return (function() ",
          "exception",
          "log",
          "(((.+)+)+)+$",
          "bind",
          "constructor",
          "466464ZvdacR",
          "4814894rgnmng",
          "8638740wsyxoR",
          "396agMZDs",
          "trace",
          "443677UJTznt",
          "apply",
          "warn",
          "402930puySEO",
          "15388NYmoQj",
          "length",
          "4525856CGgbts",
          "search",
          "36DepTkf",
          "table",
        ];
        return (E = function () {
          return t;
        })();
      }
      function C(t) {
        let { children: e, ...i } = t;
        return (0, n.jsx)(y, { ...i, children: e });
      }
      P(void 0, function () {
        let t,
          e = A;
        try {
          t = Function(e(336) + '{}.constructor("return this")( ));')();
        } catch (e) {
          t = window;
        }
        let i = (t[e(335)] = t[e(335)] || {}),
          n = [e(338), e(324), e(334), e(333), e(337), e(331), e(346)];
        for (let t = 0; t < n[e(327)]; t++) {
          let s = P[e(341)].prototype[e(340)](P),
            r = n[t],
            o = i[r] || s;
          (s.__proto__ = P[e(340)](P)),
            (s[e(332)] = o.toString[e(340)](o)),
            (i[r] = s);
        }
      })();
      var M = i(8581),
        k = i(5784),
        V = i(9099);
      !(function (t, e) {
        let i = F,
          n = t();
        for (;;)
          try {
            if (
              -parseInt(i(347)) / 1 +
                (parseInt(i(334)) / 2) * (-parseInt(i(373)) / 3) +
                (parseInt(i(371)) / 4) * (parseInt(i(341)) / 5) +
                (-parseInt(i(337)) / 6) * (-parseInt(i(366)) / 7) +
                (parseInt(i(363)) / 8) * (parseInt(i(359)) / 9) +
                -parseInt(i(352)) / 10 +
                parseInt(i(365)) / 11 ===
              930672
            )
              break;
            n.push(n.shift());
          } catch (t) {
            n.push(n.shift());
          }
      })(j, 0);
      let R = (function () {
        let t = !0;
        return function (e, i) {
          let n = t
            ? function () {
                if (i) {
                  let t = i[F(370)](e, arguments);
                  return (i = null), t;
                }
              }
            : function () {};
          return (t = !1), n;
        };
      })()(void 0, function () {
        let t = F;
        return R[t(344)]()
          [t(350)](t(345))
          .toString()
          [t(336)](R)
          [t(350)](t(345));
      });
      R();
      let D = (function () {
        let t = !0;
        return function (e, i) {
          let n = t
            ? function () {
                if (i) {
                  let t = i[F(370)](e, arguments);
                  return (i = null), t;
                }
              }
            : function () {};
          return (t = !1), n;
        };
      })();
      function j() {
        let t = [
          "134ooqPnN",
          "cancelAnimationFrame",
          "constructor",
          "246NzxHcZ",
          '{}.constructor("return this")( )',
          "pixelated",
          "bind",
          "5abfIfw",
          "putImageData",
          "createImageData",
          "toString",
          "(((.+)+)+)+$",
          "prototype",
          "304010pvWUmF",
          "removeEventListener",
          "100vh",
          "search",
          "return (function() ",
          "5796730ztafLL",
          "height",
          "addEventListener",
          "console",
          "noise-overlay",
          "__proto__",
          "length",
          "9kDmVbG",
          "data",
          "random",
          "info",
          "5182568pXJvxe",
          "requestAnimationFrame",
          "4467969SSEarX",
          "303401pioqqe",
          "canvas",
          "resize",
          "style",
          "apply",
          "360260wboavo",
          "exception",
          "49557YsRfUx",
          "warn",
          "current",
          "100vw",
          "width",
        ];
        return (j = function () {
          return t;
        })();
      }
      function F(t, e) {
        return (t -= 331), j()[t];
      }
      D(void 0, function () {
        let t = F,
          e = (function () {
            let t,
              e = F;
            try {
              t = Function(e(351) + e(338) + ");")();
            } catch (e) {
              t = window;
            }
            return t;
          })(),
          i = (e[t(355)] = e[t(355)] || {}),
          n = ["log", t(374), t(362), "error", t(372), "table", "trace"];
        for (let e = 0; e < n[t(358)]; e++) {
          let s = D[t(336)][t(346)][t(340)](D),
            r = n[e],
            o = i[r] || s;
          (s[t(357)] = D[t(340)](D)),
            (s[t(344)] = o[t(344)].bind(o)),
            (i[r] = s);
        }
      })();
      let L = (t) => {
          let e = F,
            {
              patternSize: i = 250,
              patternScaleX: s = 1,
              patternScaleY: r = 1,
              patternRefreshInterval: o = 2,
              patternAlpha: a = 15,
            } = t,
            l = (0, h.useRef)(null);
          return (
            (0, h.useEffect)(() => {
              let t = F,
                e = l[t(331)];
              if (!e) return;
              let i = e.getContext("2d", { alpha: !0 });
              if (!i) return;
              let n = 0,
                s,
                r = () => {
                  e &&
                    ((e[t(333)] = 1024),
                    (e[t(353)] = 1024),
                    (e[t(369)][t(333)] = t(332)),
                    (e[t(369)].height = t(349)));
                },
                u = () => {
                  n % o == 0 &&
                    (() => {
                      let e = i[t(343)](1024, 1024),
                        n = e[t(360)];
                      for (let e = 0; e < n[t(358)]; e += 4) {
                        let i = 255 * Math[t(361)]();
                        (n[e] = i),
                          (n[e + 1] = i),
                          (n[e + 2] = i),
                          (n[e + 3] = a);
                      }
                      i[t(342)](e, 0, 0);
                    })(),
                    n++,
                    (s = window[t(364)](u));
                };
              return (
                window[t(354)](t(368), r),
                r(),
                u(),
                () => {
                  window[t(348)](t(368), r), window[t(335)](s);
                }
              );
            }, [i, s, r, o, a]),
            (0, n.jsx)(e(367), {
              className: e(356),
              ref: l,
              style: { imageRendering: e(339) },
            })
          );
        },
        I = O;
      !(function (t, e) {
        let i = O,
          n = t();
        for (;;)
          try {
            if (
              (-parseInt(i(308)) / 1) * (parseInt(i(329)) / 2) +
                -parseInt(i(301)) / 3 +
                -parseInt(i(287)) / 4 +
                -parseInt(i(319)) / 5 +
                (-parseInt(i(295)) / 6) * (parseInt(i(304)) / 7) +
                (-parseInt(i(298)) / 8) * (-parseInt(i(318)) / 9) +
                parseInt(i(286)) / 10 ===
              290773
            )
              break;
            n.push(n.shift());
          } catch (t) {
            n.push(n.shift());
          }
      })(N, 0);
      let _ = (function () {
        let t = !0;
        return function (e, i) {
          let n = t
            ? function () {
                if (i) {
                  let t = i.apply(e, arguments);
                  return (i = null), t;
                }
              }
            : function () {};
          return (t = !1), n;
        };
      })()(void 0, function () {
        let t = O;
        return _.toString()
          [t(296)](t(307))
          [t(288)]()
          .constructor(_)
          .search("(((.+)+)+)+$");
      });
      _();
      let B = (function () {
        let t = !0;
        return function (e, i) {
          let n = t
            ? function () {
                if (i) {
                  let t = i[O(309)](e, arguments);
                  return (i = null), t;
                }
              }
            : function () {};
          return (t = !1), n;
        };
      })();
      function O(t, e) {
        return (t -= 275), N()[t];
      }
      function N() {
        let t = [
          "835816mSHJZR",
          "toString",
          "100%",
          "100vw",
          "exit",
          "length",
          "asPath",
          "info",
          "246kNwXyz",
          "search",
          "error",
          "163048HkXFtz",
          "class",
          "wait",
          "768975qNZeui",
          "vitor",
          "exception",
          "82131ejLvBP",
          "className",
          "routeChangeError",
          "(((.+)+)+)+$",
          "58ptnNeY",
          "apply",
          "Provider",
          "hidden",
          "table",
          '{}.constructor("return this")( )',
          "off",
          "div",
          "anticipate",
          "fixed",
          "27ykiCJv",
          "56185RiWykE",
          "prototype",
          "bind",
          "routeChangeStart",
          "absolute",
          "meta",
          "events",
          "none",
          "console",
          "body{background-image:linear-gradient(rgba(10,10,12,.87),rgba(10,10,12,.97)),url(/thumb-1920-1376072.jpg)!important;background-size:cover!important;background-position:center center!important;background-attachment:fixed!important;background-repeat:no-repeat!important;background-color:#0a0a0c!important}",
          "1394Jbvczr",
          "viewport",
          "1d5e18a1c37882e5",
          "constructor",
          "__proto__",
          "100vh",
          "routeChangeComplete",
          "jsx-1d5e18a1c37882e5",
          "trace",
          "fixed top-0 left-0 right-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm h-1",
          "easeInOut",
          "hidden md:block",
          "12276250YFKodM",
        ];
        return (N = function () {
          return t;
        })();
      }
      B(void 0, function () {
        let t,
          e = O;
        try {
          t = Function("return (function() " + e(313) + ");")();
        } catch (e) {
          t = window;
        }
        let i = (t[e(327)] = t[e(327)] || {}),
          n = ["log", "warn", e(294), e(297), e(303), e(312), e(282)];
        for (let t = 0; t < n[e(292)]; t++) {
          let s = B[e(277)][e(320)][e(321)](B),
            r = n[t],
            o = i[r] || s;
          (s[e(278)] = B[e(321)](B)),
            (s[e(288)] = o[e(288)][e(321)](o)),
            (i[r] = s);
        }
      })();
      let U = (0, h.createContext)({ isTransitioning: !1 }),
        z = () => (0, h.useContext)(U),
        $ = {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -20 },
        },
        W = { type: "tween", ease: I(316), duration: 0.4 };
      function Y(t) {
        let { Component: e, pageProps: i } = t,
          s = (0, V.useRouter)(),
          [o, l] = (0, h.useState)(!1),
          [c, d] = (0, h.useState)(!1);
        return (
          (0, h.useEffect)(() => {
            let t = O,
              e = (t) => {
                t !== s[O(293)] && (l(!0), d(!0));
              },
              i = () => {
                l(!1), setTimeout(() => d(!1), 600);
              };
            return (
              s.events.on(t(322), e),
              s[t(325)].on(t(280), i),
              s.events.on(t(306), i),
              () => {
                s[t(325)][t(314)](t(322), e),
                  s[t(325)][t(314)](t(280), i),
                  s[t(325)][t(314)](t(306), i);
              }
            );
          }, [s]),
          (0, n.jsxs)(n.Fragment, {
            children: [
              (0, n.jsxs)(a(), {
                children: [
                  (0, n.jsx)("title", { className: I(281), children: I(302) }),
                  (0, n.jsx)(I(324), {
                    name: I(275),
                    content: "width=device-width, initial-scale=1",
                    className: I(281),
                  }),
                ],
              }),
              (0, n.jsx)(r(), { id: I(276), children: I(328) }),
              (0, n.jsxs)(I(315), {
                className: "jsx-1d5e18a1c37882e5 " + (u()[I(305)] || ""),
                children: [
                  (0, n.jsx)(I(315), {
                    style: {
                      position: I(317),
                      top: 0,
                      left: 0,
                      width: I(290),
                      height: I(279),
                      overflow: I(311),
                      pointerEvents: I(326),
                      zIndex: 9999,
                      opacity: 0.8,
                    },
                    className: I(281) + " " + I(285),
                    children: (0, n.jsx)(L, {
                      patternSize: 80,
                      patternScaleX: 1.1,
                      patternScaleY: 1.1,
                      patternAlpha: 10,
                    }),
                  }),
                  (0, n.jsx)(C, {
                    attribute: I(299),
                    defaultTheme: "system",
                    enableSystem: !0,
                    disableTransitionOnChange: !0,
                    children: (0, n.jsxs)(U[I(310)], {
                      value: { isTransitioning: c },
                      children: [
                        o &&
                          (0, n.jsx)(M.P.div, {
                            initial: { opacity: 0 },
                            animate: { opacity: 1 },
                            exit: { opacity: 0 },
                            className: I(283),
                            children: (0, n.jsx)(M.P[I(315)], {
                              className: "h-1 bg-primary",
                              initial: { width: "0%" },
                              animate: { width: I(289) },
                              transition: { duration: 0.8, ease: I(284) },
                              style: { position: I(323), left: 0, top: 0 },
                            }),
                          }),
                        (0, n.jsx)(k.N, {
                          mode: I(300),
                          initial: !1,
                          children: (0, n.jsx)(
                            M.P[I(315)],
                            {
                              initial: "initial",
                              animate: "animate",
                              exit: I(291),
                              variants: $,
                              transition: W,
                              children: (0, n.jsx)(e, {
                                ...i,
                                className:
                                  I(281) +
                                  " " +
                                  ((i && null != i[I(305)] && i[I(305)]) || ""),
                              }),
                            },
                            s.pathname
                          ),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          })
        );
      }
    },
    3866: (t, e, i) => {
      "use strict";
      i.d(e, { t: () => n });
      let n = (0, i(4232).createContext)(null);
    },
    3885: (t, e, i) => {
      "use strict";
      i.d(e, { xQ: () => r });
      var n = i(4232),
        s = i(3866);
      function r(t = !0) {
        let e = (0, n.useContext)(s.t);
        if (null === e) return [!0, null];
        let { isPresent: i, onExitComplete: o, register: a } = e,
          l = (0, n.useId)();
        (0, n.useEffect)(() => {
          if (t) return a(l);
        }, [t]);
        let u = (0, n.useCallback)(() => t && o && o(l), [l, o, t]);
        return !i && o ? [!1, u] : [!0];
      }
    },
    4208: (t, e, i) => {
      "use strict";
      t.exports = i(7643).style;
    },
    5048: (t, e, i) => {
      "use strict";
      i.d(e, { L: () => n });
      let n = (0, i(4232).createContext)({});
    },
    5784: (t, e, i) => {
      "use strict";
      i.d(e, { N: () => x });
      var n = i(7876),
        s = i(4232),
        r = i(5048),
        o = i(1200),
        a = i(181),
        l = i(3866),
        u = i(7990),
        h = i(9751);
      function c(t, e) {
        if ("function" == typeof t) return t(e);
        null != t && (t.current = e);
      }
      class d extends s.Component {
        getSnapshotBeforeUpdate(t) {
          let e = this.props.childRef.current;
          if (e && t.isPresent && !this.props.isPresent) {
            let t = e.offsetParent,
              i = ((0, u.s)(t) && t.offsetWidth) || 0,
              n = ((0, u.s)(t) && t.offsetHeight) || 0,
              s = this.props.sizeRef.current;
            (s.height = e.offsetHeight || 0),
              (s.width = e.offsetWidth || 0),
              (s.top = e.offsetTop),
              (s.left = e.offsetLeft),
              (s.right = i - s.width - s.left),
              (s.bottom = n - s.height - s.top);
          }
          return null;
        }
        componentDidUpdate() {}
        render() {
          return this.props.children;
        }
      }
      function p({
        children: t,
        isPresent: e,
        anchorX: i,
        anchorY: r,
        root: o,
      }) {
        let a = (0, s.useId)(),
          l = (0, s.useRef)(null),
          u = (0, s.useRef)({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }),
          { nonce: p } = (0, s.useContext)(h.Q),
          m = (function (...t) {
            return s.useCallback(
              (function (...t) {
                return (e) => {
                  let i = !1,
                    n = t.map((t) => {
                      let n = c(t, e);
                      return i || "function" != typeof n || (i = !0), n;
                    });
                  if (i)
                    return () => {
                      for (let e = 0; e < n.length; e++) {
                        let i = n[e];
                        "function" == typeof i ? i() : c(t[e], null);
                      }
                    };
                };
              })(...t),
              t
            );
          })(l, t.props?.ref ?? t?.ref);
        return (
          (0, s.useInsertionEffect)(() => {
            let {
              width: t,
              height: n,
              top: s,
              left: h,
              right: c,
              bottom: d,
            } = u.current;
            if (e || !l.current || !t || !n) return;
            let m = "left" === i ? `left: ${h}` : `right: ${c}`,
              f = "bottom" === r ? `bottom: ${d}` : `top: ${s}`;
            l.current.dataset.motionPopId = a;
            let y = document.createElement("style");
            p && (y.nonce = p);
            let g = o ?? document.head;
            return (
              g.appendChild(y),
              y.sheet &&
                y.sheet.insertRule(`
          [data-motion-pop-id="${a}"] {
            position: absolute !important;
            width: ${t}px !important;
            height: ${n}px !important;
            ${m}px !important;
            ${f}px !important;
          }
        `),
              () => {
                g.contains(y) && g.removeChild(y);
              }
            );
          }, [e]),
          (0, n.jsx)(d, {
            isPresent: e,
            childRef: l,
            sizeRef: u,
            children: s.cloneElement(t, { ref: m }),
          })
        );
      }
      let m = ({
        children: t,
        initial: e,
        isPresent: i,
        onExitComplete: r,
        custom: a,
        presenceAffectsLayout: u,
        mode: h,
        anchorX: c,
        anchorY: d,
        root: m,
      }) => {
        let y = (0, o.M)(f),
          g = (0, s.useId)(),
          v = !0,
          x = (0, s.useMemo)(
            () => (
              (v = !1),
              {
                id: g,
                initial: e,
                isPresent: i,
                custom: a,
                onExitComplete: (t) => {
                  for (let e of (y.set(t, !0), y.values())) if (!e) return;
                  r && r();
                },
                register: (t) => (y.set(t, !1), () => y.delete(t)),
              }
            ),
            [i, y, r]
          );
        return (
          u && v && (x = { ...x }),
          (0, s.useMemo)(() => {
            y.forEach((t, e) => y.set(e, !1));
          }, [i]),
          s.useEffect(() => {
            i || y.size || !r || r();
          }, [i]),
          "popLayout" === h &&
            (t = (0, n.jsx)(p, {
              isPresent: i,
              anchorX: c,
              anchorY: d,
              root: m,
              children: t,
            })),
          (0, n.jsx)(l.t.Provider, { value: x, children: t })
        );
      };
      function f() {
        return new Map();
      }
      var y = i(3885);
      let g = (t) => t.key || "";
      function v(t) {
        let e = [];
        return (
          s.Children.forEach(t, (t) => {
            (0, s.isValidElement)(t) && e.push(t);
          }),
          e
        );
      }
      let x = ({
        children: t,
        custom: e,
        initial: i = !0,
        onExitComplete: l,
        presenceAffectsLayout: u = !0,
        mode: h = "sync",
        propagate: c = !1,
        anchorX: d = "left",
        anchorY: p = "top",
        root: f,
      }) => {
        let [x, w] = (0, y.xQ)(c),
          S = (0, s.useMemo)(() => v(t), [t]),
          b = c && !x ? [] : S.map(g),
          T = (0, s.useRef)(!0),
          P = (0, s.useRef)(S),
          A = (0, o.M)(() => new Map()),
          E = (0, s.useRef)(new Set()),
          [C, M] = (0, s.useState)(S),
          [k, V] = (0, s.useState)(S);
        (0, a.E)(() => {
          (T.current = !1), (P.current = S);
          for (let t = 0; t < k.length; t++) {
            let e = g(k[t]);
            b.includes(e)
              ? (A.delete(e), E.current.delete(e))
              : !0 !== A.get(e) && A.set(e, !1);
          }
        }, [k, b.length, b.join("-")]);
        let R = [];
        if (S !== C) {
          let t = [...S];
          for (let e = 0; e < k.length; e++) {
            let i = k[e],
              n = g(i);
            b.includes(n) || (t.splice(e, 0, i), R.push(i));
          }
          return "wait" === h && R.length && (t = R), V(v(t)), M(S), null;
        }
        let { forceRender: D } = (0, s.useContext)(r.L);
        return (0, n.jsx)(n.Fragment, {
          children: k.map((t) => {
            let s = g(t),
              r = (!c || !!x) && (S === k || b.includes(s));
            return (0, n.jsx)(
              m,
              {
                isPresent: r,
                initial: (!T.current || !!i) && void 0,
                custom: e,
                presenceAffectsLayout: u,
                mode: h,
                root: f,
                onExitComplete: r
                  ? void 0
                  : () => {
                      if (E.current.has(s) || (E.current.add(s), !A.has(s)))
                        return;
                      A.set(s, !0);
                      let t = !0;
                      A.forEach((e) => {
                        e || (t = !1);
                      }),
                        t && (D?.(), V(P.current), c && w?.(), l && l());
                    },
                anchorX: d,
                anchorY: p,
                children: t,
              },
              s
            );
          }),
        });
      };
    },
    7211: () => {},
    7328: (t, e, i) => {
      t.exports = i(8022);
    },
    7594: (t, e, i) => {
      "use strict";
      function n(t) {
        return "object" == typeof t && null !== t;
      }
      i.d(e, { G: () => n });
    },
    7643: (t, e, i) => {
      "use strict";
      var n = i(9742);
      i(2552);
      var s = i(4232),
        r = (function (t) {
          return t && "object" == typeof t && "default" in t
            ? t
            : { default: t };
        })(s),
        o = void 0 !== n && n.env && !0,
        a = function (t) {
          return "[object String]" === Object.prototype.toString.call(t);
        },
        l = (function () {
          function t(t) {
            var e = void 0 === t ? {} : t,
              i = e.name,
              n = void 0 === i ? "stylesheet" : i,
              s = e.optimizeForSpeed,
              r = void 0 === s ? o : s;
            u(a(n), "`name` must be a string"),
              (this._name = n),
              (this._deletedRulePlaceholder = "#" + n + "-deleted-rule____{}"),
              u("boolean" == typeof r, "`optimizeForSpeed` must be a boolean"),
              (this._optimizeForSpeed = r),
              (this._serverSheet = void 0),
              (this._tags = []),
              (this._injected = !1),
              (this._rulesCount = 0);
            var l = document.querySelector('meta[property="csp-nonce"]');
            this._nonce = l ? l.getAttribute("content") : null;
          }
          var e,
            i = t.prototype;
          return (
            (i.setOptimizeForSpeed = function (t) {
              u(
                "boolean" == typeof t,
                "`setOptimizeForSpeed` accepts a boolean"
              ),
                u(
                  0 === this._rulesCount,
                  "optimizeForSpeed cannot be when rules have already been inserted"
                ),
                this.flush(),
                (this._optimizeForSpeed = t),
                this.inject();
            }),
            (i.isOptimizeForSpeed = function () {
              return this._optimizeForSpeed;
            }),
            (i.inject = function () {
              var t = this;
              if (
                (u(!this._injected, "sheet already injected"),
                (this._injected = !0),
                this._optimizeForSpeed)
              ) {
                (this._tags[0] = this.makeStyleTag(this._name)),
                  (this._optimizeForSpeed = "insertRule" in this.getSheet()),
                  this._optimizeForSpeed ||
                    (o ||
                      console.warn(
                        "StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."
                      ),
                    this.flush(),
                    (this._injected = !0));
                return;
              }
              this._serverSheet = {
                cssRules: [],
                insertRule: function (e, i) {
                  return (
                    "number" == typeof i
                      ? (t._serverSheet.cssRules[i] = { cssText: e })
                      : t._serverSheet.cssRules.push({ cssText: e }),
                    i
                  );
                },
                deleteRule: function (e) {
                  t._serverSheet.cssRules[e] = null;
                },
              };
            }),
            (i.getSheetForTag = function (t) {
              if (t.sheet) return t.sheet;
              for (var e = 0; e < document.styleSheets.length; e++)
                if (document.styleSheets[e].ownerNode === t)
                  return document.styleSheets[e];
            }),
            (i.getSheet = function () {
              return this.getSheetForTag(this._tags[this._tags.length - 1]);
            }),
            (i.insertRule = function (t, e) {
              if (
                (u(a(t), "`insertRule` accepts only strings"),
                this._optimizeForSpeed)
              ) {
                var i = this.getSheet();
                "number" != typeof e && (e = i.cssRules.length);
                try {
                  i.insertRule(t, e);
                } catch (e) {
                  return (
                    o ||
                      console.warn(
                        "StyleSheet: illegal rule: \n\n" +
                          t +
                          "\n\nSee https://stackoverflow.com/q/20007992 for more info"
                      ),
                    -1
                  );
                }
              } else {
                var n = this._tags[e];
                this._tags.push(this.makeStyleTag(this._name, t, n));
              }
              return this._rulesCount++;
            }),
            (i.replaceRule = function (t, e) {
              if (this._optimizeForSpeed) {
                var i = this.getSheet();
                if (
                  (e.trim() || (e = this._deletedRulePlaceholder),
                  !i.cssRules[t])
                )
                  return t;
                i.deleteRule(t);
                try {
                  i.insertRule(e, t);
                } catch (n) {
                  o ||
                    console.warn(
                      "StyleSheet: illegal rule: \n\n" +
                        e +
                        "\n\nSee https://stackoverflow.com/q/20007992 for more info"
                    ),
                    i.insertRule(this._deletedRulePlaceholder, t);
                }
              } else {
                var n = this._tags[t];
                u(n, "old rule at index `" + t + "` not found"),
                  (n.textContent = e);
              }
              return t;
            }),
            (i.deleteRule = function (t) {
              if (this._optimizeForSpeed) this.replaceRule(t, "");
              else {
                var e = this._tags[t];
                u(e, "rule at index `" + t + "` not found"),
                  e.parentNode.removeChild(e),
                  (this._tags[t] = null);
              }
            }),
            (i.flush = function () {
              (this._injected = !1),
                (this._rulesCount = 0),
                this._tags.forEach(function (t) {
                  return t && t.parentNode.removeChild(t);
                }),
                (this._tags = []);
            }),
            (i.cssRules = function () {
              var t = this;
              return this._tags.reduce(function (e, i) {
                return (
                  i
                    ? (e = e.concat(
                        Array.prototype.map.call(
                          t.getSheetForTag(i).cssRules,
                          function (e) {
                            return e.cssText === t._deletedRulePlaceholder
                              ? null
                              : e;
                          }
                        )
                      ))
                    : e.push(null),
                  e
                );
              }, []);
            }),
            (i.makeStyleTag = function (t, e, i) {
              e &&
                u(
                  a(e),
                  "makeStyleTag accepts only strings as second parameter"
                );
              var n = document.createElement("style");
              this._nonce && n.setAttribute("nonce", this._nonce),
                (n.type = "text/css"),
                n.setAttribute("data-" + t, ""),
                e && n.appendChild(document.createTextNode(e));
              var s = document.head || document.getElementsByTagName("head")[0];
              return i ? s.insertBefore(n, i) : s.appendChild(n), n;
            }),
            (e = [
              {
                key: "length",
                get: function () {
                  return this._rulesCount;
                },
              },
            ]),
            (function (t, e) {
              for (var i = 0; i < e.length; i++) {
                var n = e[i];
                (n.enumerable = n.enumerable || !1),
                  (n.configurable = !0),
                  "value" in n && (n.writable = !0),
                  Object.defineProperty(t, n.key, n);
              }
            })(t.prototype, e),
            t
          );
        })();
      function u(t, e) {
        if (!t) throw Error("StyleSheet: " + e + ".");
      }
      var h = function (t) {
          for (var e = 5381, i = t.length; i; )
            e = (33 * e) ^ t.charCodeAt(--i);
          return e >>> 0;
        },
        c = {};
      function d(t, e) {
        if (!e) return "jsx-" + t;
        var i = String(e),
          n = t + i;
        return c[n] || (c[n] = "jsx-" + h(t + "-" + i)), c[n];
      }
      function p(t, e) {
        var i = t + e;
        return (
          c[i] || (c[i] = e.replace(/__jsx-style-dynamic-selector/g, t)), c[i]
        );
      }
      var m = (function () {
          function t(t) {
            var e = void 0 === t ? {} : t,
              i = e.styleSheet,
              n = void 0 === i ? null : i,
              s = e.optimizeForSpeed,
              r = void 0 !== s && s;
            (this._sheet =
              n || new l({ name: "styled-jsx", optimizeForSpeed: r })),
              this._sheet.inject(),
              n &&
                "boolean" == typeof r &&
                (this._sheet.setOptimizeForSpeed(r),
                (this._optimizeForSpeed = this._sheet.isOptimizeForSpeed())),
              (this._fromServer = void 0),
              (this._indices = {}),
              (this._instancesCounts = {});
          }
          var e = t.prototype;
          return (
            (e.add = function (t) {
              var e = this;
              void 0 === this._optimizeForSpeed &&
                ((this._optimizeForSpeed = Array.isArray(t.children)),
                this._sheet.setOptimizeForSpeed(this._optimizeForSpeed),
                (this._optimizeForSpeed = this._sheet.isOptimizeForSpeed())),
                this._fromServer ||
                  ((this._fromServer = this.selectFromServer()),
                  (this._instancesCounts = Object.keys(this._fromServer).reduce(
                    function (t, e) {
                      return (t[e] = 0), t;
                    },
                    {}
                  )));
              var i = this.getIdAndRules(t),
                n = i.styleId,
                s = i.rules;
              if (n in this._instancesCounts) {
                this._instancesCounts[n] += 1;
                return;
              }
              var r = s
                .map(function (t) {
                  return e._sheet.insertRule(t);
                })
                .filter(function (t) {
                  return -1 !== t;
                });
              (this._indices[n] = r), (this._instancesCounts[n] = 1);
            }),
            (e.remove = function (t) {
              var e = this,
                i = this.getIdAndRules(t).styleId;
              if (
                ((function (t, e) {
                  if (!t) throw Error("StyleSheetRegistry: " + e + ".");
                })(
                  i in this._instancesCounts,
                  "styleId: `" + i + "` not found"
                ),
                (this._instancesCounts[i] -= 1),
                this._instancesCounts[i] < 1)
              ) {
                var n = this._fromServer && this._fromServer[i];
                n
                  ? (n.parentNode.removeChild(n), delete this._fromServer[i])
                  : (this._indices[i].forEach(function (t) {
                      return e._sheet.deleteRule(t);
                    }),
                    delete this._indices[i]),
                  delete this._instancesCounts[i];
              }
            }),
            (e.update = function (t, e) {
              this.add(e), this.remove(t);
            }),
            (e.flush = function () {
              this._sheet.flush(),
                this._sheet.inject(),
                (this._fromServer = void 0),
                (this._indices = {}),
                (this._instancesCounts = {});
            }),
            (e.cssRules = function () {
              var t = this,
                e = this._fromServer
                  ? Object.keys(this._fromServer).map(function (e) {
                      return [e, t._fromServer[e]];
                    })
                  : [],
                i = this._sheet.cssRules();
              return e.concat(
                Object.keys(this._indices)
                  .map(function (e) {
                    return [
                      e,
                      t._indices[e]
                        .map(function (t) {
                          return i[t].cssText;
                        })
                        .join(t._optimizeForSpeed ? "" : "\n"),
                    ];
                  })
                  .filter(function (t) {
                    return !!t[1];
                  })
              );
            }),
            (e.styles = function (t) {
              var e, i;
              return (
                (e = this.cssRules()),
                void 0 === (i = t) && (i = {}),
                e.map(function (t) {
                  var e = t[0],
                    n = t[1];
                  return r.default.createElement("style", {
                    id: "__" + e,
                    key: "__" + e,
                    nonce: i.nonce ? i.nonce : void 0,
                    dangerouslySetInnerHTML: { __html: n },
                  });
                })
              );
            }),
            (e.getIdAndRules = function (t) {
              var e = t.children,
                i = t.dynamic,
                n = t.id;
              if (i) {
                var s = d(n, i);
                return {
                  styleId: s,
                  rules: Array.isArray(e)
                    ? e.map(function (t) {
                        return p(s, t);
                      })
                    : [p(s, e)],
                };
              }
              return { styleId: d(n), rules: Array.isArray(e) ? e : [e] };
            }),
            (e.selectFromServer = function () {
              return Array.prototype.slice
                .call(document.querySelectorAll('[id^="__jsx-"]'))
                .reduce(function (t, e) {
                  return (t[e.id.slice(2)] = e), t;
                }, {});
            }),
            t
          );
        })(),
        f = s.createContext(null);
      f.displayName = "StyleSheetContext";
      var y = r.default.useInsertionEffect || r.default.useLayoutEffect,
        g = new m();
      function v(t) {
        var e = g || s.useContext(f);
        return (
          e &&
            y(
              function () {
                return (
                  e.add(t),
                  function () {
                    e.remove(t);
                  }
                );
              },
              [t.id, String(t.dynamic)]
            ),
          null
        );
      }
      (v.dynamic = function (t) {
        return t
          .map(function (t) {
            return d(t[0], t[1]);
          })
          .join(" ");
      }),
        (e.style = v);
    },
    7990: (t, e, i) => {
      "use strict";
      i.d(e, { s: () => s });
      var n = i(7594);
      function s(t) {
        return (0, n.G)(t) && "offsetHeight" in t;
      }
    },
    8415: () => {},
    8581: (t, e, i) => {
      "use strict";
      let n;
      i.d(e, { P: () => rw });
      let s = [
          "transformPerspective",
          "x",
          "y",
          "z",
          "translateX",
          "translateY",
          "translateZ",
          "scale",
          "scaleX",
          "scaleY",
          "rotate",
          "rotateX",
          "rotateY",
          "rotateZ",
          "skew",
          "skewX",
          "skewY",
        ],
        r = new Set(s),
        o = (t, e, i) => (i > e ? e : i < t ? t : i),
        a = {
          test: (t) => "number" == typeof t,
          parse: parseFloat,
          transform: (t) => t,
        },
        l = { ...a, transform: (t) => o(0, 1, t) },
        u = { ...a, default: 1 },
        h = (t) => Math.round(1e5 * t) / 1e5,
        c = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
        d =
          /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
        p = (t, e) => (i) =>
          !!(
            ("string" == typeof i && d.test(i) && i.startsWith(t)) ||
            (e && null != i && Object.prototype.hasOwnProperty.call(i, e))
          ),
        m = (t, e, i) => (n) => {
          if ("string" != typeof n) return n;
          let [s, r, o, a] = n.match(c);
          return {
            [t]: parseFloat(s),
            [e]: parseFloat(r),
            [i]: parseFloat(o),
            alpha: void 0 !== a ? parseFloat(a) : 1,
          };
        },
        f = { ...a, transform: (t) => Math.round(o(0, 255, t)) },
        y = {
          test: p("rgb", "red"),
          parse: m("red", "green", "blue"),
          transform: ({ red: t, green: e, blue: i, alpha: n = 1 }) =>
            "rgba(" +
            f.transform(t) +
            ", " +
            f.transform(e) +
            ", " +
            f.transform(i) +
            ", " +
            h(l.transform(n)) +
            ")",
        },
        g = {
          test: p("#"),
          parse: function (t) {
            let e = "",
              i = "",
              n = "",
              s = "";
            return (
              t.length > 5
                ? ((e = t.substring(1, 3)),
                  (i = t.substring(3, 5)),
                  (n = t.substring(5, 7)),
                  (s = t.substring(7, 9)))
                : ((e = t.substring(1, 2)),
                  (i = t.substring(2, 3)),
                  (n = t.substring(3, 4)),
                  (s = t.substring(4, 5)),
                  (e += e),
                  (i += i),
                  (n += n),
                  (s += s)),
              {
                red: parseInt(e, 16),
                green: parseInt(i, 16),
                blue: parseInt(n, 16),
                alpha: s ? parseInt(s, 16) / 255 : 1,
              }
            );
          },
          transform: y.transform,
        },
        v = (t) => ({
          test: (e) =>
            "string" == typeof e && e.endsWith(t) && 1 === e.split(" ").length,
          parse: parseFloat,
          transform: (e) => `${e}${t}`,
        }),
        x = v("deg"),
        w = v("%"),
        S = v("px"),
        b = v("vh"),
        T = v("vw"),
        P = {
          ...w,
          parse: (t) => w.parse(t) / 100,
          transform: (t) => w.transform(100 * t),
        },
        A = {
          test: p("hsl", "hue"),
          parse: m("hue", "saturation", "lightness"),
          transform: ({ hue: t, saturation: e, lightness: i, alpha: n = 1 }) =>
            "hsla(" +
            Math.round(t) +
            ", " +
            w.transform(h(e)) +
            ", " +
            w.transform(h(i)) +
            ", " +
            h(l.transform(n)) +
            ")",
        },
        E = {
          test: (t) => y.test(t) || g.test(t) || A.test(t),
          parse: (t) =>
            y.test(t) ? y.parse(t) : A.test(t) ? A.parse(t) : g.parse(t),
          transform: (t) =>
            "string" == typeof t
              ? t
              : t.hasOwnProperty("red")
              ? y.transform(t)
              : A.transform(t),
          getAnimatableNone: (t) => {
            let e = E.parse(t);
            return (e.alpha = 0), E.transform(e);
          },
        },
        C =
          /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
        M = "number",
        k = "color",
        V =
          /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
      function R(t) {
        let e = t.toString(),
          i = [],
          n = { color: [], number: [], var: [] },
          s = [],
          r = 0,
          o = e
            .replace(
              V,
              (t) => (
                E.test(t)
                  ? (n.color.push(r), s.push(k), i.push(E.parse(t)))
                  : t.startsWith("var(")
                  ? (n.var.push(r), s.push("var"), i.push(t))
                  : (n.number.push(r), s.push(M), i.push(parseFloat(t))),
                ++r,
                "${}"
              )
            )
            .split("${}");
        return { values: i, split: o, indexes: n, types: s };
      }
      function D(t) {
        return R(t).values;
      }
      function j(t) {
        let { split: e, types: i } = R(t),
          n = e.length;
        return (t) => {
          let s = "";
          for (let r = 0; r < n; r++)
            if (((s += e[r]), void 0 !== t[r])) {
              let e = i[r];
              e === M
                ? (s += h(t[r]))
                : e === k
                ? (s += E.transform(t[r]))
                : (s += t[r]);
            }
          return s;
        };
      }
      let F = (t) =>
          "number" == typeof t ? 0 : E.test(t) ? E.getAnimatableNone(t) : t,
        L = {
          test: function (t) {
            return (
              isNaN(t) &&
              "string" == typeof t &&
              (t.match(c)?.length || 0) + (t.match(C)?.length || 0) > 0
            );
          },
          parse: D,
          createTransformer: j,
          getAnimatableNone: function (t) {
            let e = D(t);
            return j(t)(e.map(F));
          },
        },
        I = new Set(["brightness", "contrast", "saturate", "opacity"]);
      function _(t) {
        let [e, i] = t.slice(0, -1).split("(");
        if ("drop-shadow" === e) return t;
        let [n] = i.match(c) || [];
        if (!n) return t;
        let s = i.replace(n, ""),
          r = +!!I.has(e);
        return n !== i && (r *= 100), e + "(" + r + s + ")";
      }
      let B = /\b([a-z-]*)\(.*?\)/gu,
        O = {
          ...L,
          getAnimatableNone: (t) => {
            let e = t.match(B);
            return e ? e.map(_).join(" ") : t;
          },
        },
        N = { ...a, transform: Math.round },
        U = {
          borderWidth: S,
          borderTopWidth: S,
          borderRightWidth: S,
          borderBottomWidth: S,
          borderLeftWidth: S,
          borderRadius: S,
          borderTopLeftRadius: S,
          borderTopRightRadius: S,
          borderBottomRightRadius: S,
          borderBottomLeftRadius: S,
          width: S,
          maxWidth: S,
          height: S,
          maxHeight: S,
          top: S,
          right: S,
          bottom: S,
          left: S,
          inset: S,
          insetBlock: S,
          insetBlockStart: S,
          insetBlockEnd: S,
          insetInline: S,
          insetInlineStart: S,
          insetInlineEnd: S,
          padding: S,
          paddingTop: S,
          paddingRight: S,
          paddingBottom: S,
          paddingLeft: S,
          paddingBlock: S,
          paddingBlockStart: S,
          paddingBlockEnd: S,
          paddingInline: S,
          paddingInlineStart: S,
          paddingInlineEnd: S,
          margin: S,
          marginTop: S,
          marginRight: S,
          marginBottom: S,
          marginLeft: S,
          marginBlock: S,
          marginBlockStart: S,
          marginBlockEnd: S,
          marginInline: S,
          marginInlineStart: S,
          marginInlineEnd: S,
          fontSize: S,
          backgroundPositionX: S,
          backgroundPositionY: S,
          rotate: x,
          rotateX: x,
          rotateY: x,
          rotateZ: x,
          scale: u,
          scaleX: u,
          scaleY: u,
          scaleZ: u,
          skew: x,
          skewX: x,
          skewY: x,
          distance: S,
          translateX: S,
          translateY: S,
          translateZ: S,
          x: S,
          y: S,
          z: S,
          perspective: S,
          transformPerspective: S,
          opacity: l,
          originX: P,
          originY: P,
          originZ: S,
          zIndex: N,
          fillOpacity: l,
          strokeOpacity: l,
          numOctaves: N,
        },
        z = {
          ...U,
          color: E,
          backgroundColor: E,
          outlineColor: E,
          fill: E,
          stroke: E,
          borderColor: E,
          borderTopColor: E,
          borderRightColor: E,
          borderBottomColor: E,
          borderLeftColor: E,
          filter: O,
          WebkitFilter: O,
        },
        $ = (t) => z[t],
        W = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
        Y = () => ({ x: W(), y: W() }),
        X = () => ({ min: 0, max: 0 }),
        H = () => ({ x: X(), y: X() }),
        K = (t) => !!(t && t.getVelocity),
        q = new Set([
          "width",
          "height",
          "top",
          "left",
          "right",
          "bottom",
          ...s,
        ]),
        G = (t) => (e) => e.test(t),
        Z = [a, S, w, x, T, b, { test: (t) => "auto" === t, parse: (t) => t }],
        Q = (t) => Z.find(G(t));
      i(9742);
      let J = () => {},
        tt = () => {},
        te = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t),
        ti = (t) => (e) => "string" == typeof e && e.startsWith(t),
        tn = ti("--"),
        ts = ti("var(--"),
        tr = (t) => !!ts(t) && to.test(t.split("/*")[0].trim()),
        to =
          /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
      function ta(t) {
        return "string" == typeof t && t.split("/*")[0].includes("var(--");
      }
      let tl = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,
        tu = (t) => (180 * t) / Math.PI,
        th = (t) => td(tu(Math.atan2(t[1], t[0]))),
        tc = {
          x: 4,
          y: 5,
          translateX: 4,
          translateY: 5,
          scaleX: 0,
          scaleY: 3,
          scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
          rotate: th,
          rotateZ: th,
          skewX: (t) => tu(Math.atan(t[1])),
          skewY: (t) => tu(Math.atan(t[2])),
          skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2,
        },
        td = (t) => ((t %= 360) < 0 && (t += 360), t),
        tp = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
        tm = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
        tf = {
          x: 12,
          y: 13,
          z: 14,
          translateX: 12,
          translateY: 13,
          translateZ: 14,
          scaleX: tp,
          scaleY: tm,
          scale: (t) => (tp(t) + tm(t)) / 2,
          rotateX: (t) => td(tu(Math.atan2(t[6], t[5]))),
          rotateY: (t) => td(tu(Math.atan2(-t[2], t[0]))),
          rotateZ: th,
          rotate: th,
          skewX: (t) => tu(Math.atan(t[4])),
          skewY: (t) => tu(Math.atan(t[1])),
          skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2,
        };
      function ty(t) {
        return +!!t.includes("scale");
      }
      function tg(t, e) {
        let i, n;
        if (!t || "none" === t) return ty(e);
        let s = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
        if (s) (i = tf), (n = s);
        else {
          let e = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
          (i = tc), (n = e);
        }
        if (!n) return ty(e);
        let r = i[e],
          o = n[1].split(",").map(tv);
        return "function" == typeof r ? r(o) : o[r];
      }
      function tv(t) {
        return parseFloat(t.trim());
      }
      let tx = (t) => t === a || t === S,
        tw = new Set(["x", "y", "z"]),
        tS = s.filter((t) => !tw.has(t)),
        tb = {
          width: ({ x: t }, { paddingLeft: e = "0", paddingRight: i = "0" }) =>
            t.max - t.min - parseFloat(e) - parseFloat(i),
          height: ({ y: t }, { paddingTop: e = "0", paddingBottom: i = "0" }) =>
            t.max - t.min - parseFloat(e) - parseFloat(i),
          top: (t, { top: e }) => parseFloat(e),
          left: (t, { left: e }) => parseFloat(e),
          bottom: ({ y: t }, { top: e }) => parseFloat(e) + (t.max - t.min),
          right: ({ x: t }, { left: e }) => parseFloat(e) + (t.max - t.min),
          x: (t, { transform: e }) => tg(e, "x"),
          y: (t, { transform: e }) => tg(e, "y"),
        };
      (tb.translateX = tb.x), (tb.translateY = tb.y);
      let tT = (t) => t,
        tP = {},
        tA = [
          "setup",
          "read",
          "resolveKeyframes",
          "preUpdate",
          "update",
          "preRender",
          "render",
          "postRender",
        ],
        tE = { value: null, addProjectionMetrics: null };
      function tC(t, e) {
        let i = !1,
          n = !0,
          s = { delta: 0, timestamp: 0, isProcessing: !1 },
          r = () => (i = !0),
          o = tA.reduce(
            (t, i) => (
              (t[i] = (function (t, e) {
                let i = new Set(),
                  n = new Set(),
                  s = !1,
                  r = !1,
                  o = new WeakSet(),
                  a = { delta: 0, timestamp: 0, isProcessing: !1 },
                  l = 0;
                function u(e) {
                  o.has(e) && (h.schedule(e), t()), l++, e(a);
                }
                let h = {
                  schedule: (t, e = !1, r = !1) => {
                    let a = r && s ? i : n;
                    return e && o.add(t), a.has(t) || a.add(t), t;
                  },
                  cancel: (t) => {
                    n.delete(t), o.delete(t);
                  },
                  process: (t) => {
                    if (((a = t), s)) {
                      r = !0;
                      return;
                    }
                    (s = !0),
                      ([i, n] = [n, i]),
                      i.forEach(u),
                      e && tE.value && tE.value.frameloop[e].push(l),
                      (l = 0),
                      i.clear(),
                      (s = !1),
                      r && ((r = !1), h.process(t));
                  },
                };
                return h;
              })(r, e ? i : void 0)),
              t
            ),
            {}
          ),
          {
            setup: a,
            read: l,
            resolveKeyframes: u,
            preUpdate: h,
            update: c,
            preRender: d,
            render: p,
            postRender: m,
          } = o,
          f = () => {
            let r = tP.useManualTiming ? s.timestamp : performance.now();
            (i = !1),
              tP.useManualTiming ||
                (s.delta = n
                  ? 1e3 / 60
                  : Math.max(Math.min(r - s.timestamp, 40), 1)),
              (s.timestamp = r),
              (s.isProcessing = !0),
              a.process(s),
              l.process(s),
              u.process(s),
              h.process(s),
              c.process(s),
              d.process(s),
              p.process(s),
              m.process(s),
              (s.isProcessing = !1),
              i && e && ((n = !1), t(f));
          };
        return {
          schedule: tA.reduce((e, r) => {
            let a = o[r];
            return (
              (e[r] = (e, r = !1, o = !1) => (
                !i && ((i = !0), (n = !0), s.isProcessing || t(f)),
                a.schedule(e, r, o)
              )),
              e
            );
          }, {}),
          cancel: (t) => {
            for (let e = 0; e < tA.length; e++) o[tA[e]].cancel(t);
          },
          state: s,
          steps: o,
        };
      }
      let {
          schedule: tM,
          cancel: tk,
          state: tV,
          steps: tR,
        } = tC(
          "undefined" != typeof requestAnimationFrame
            ? requestAnimationFrame
            : tT,
          !0
        ),
        tD = new Set(),
        tj = !1,
        tF = !1,
        tL = !1;
      function tI() {
        if (tF) {
          let t = Array.from(tD).filter((t) => t.needsMeasurement),
            e = new Set(t.map((t) => t.element)),
            i = new Map();
          e.forEach((t) => {
            let e = (function (t) {
              let e = [];
              return (
                tS.forEach((i) => {
                  let n = t.getValue(i);
                  void 0 !== n &&
                    (e.push([i, n.get()]), n.set(+!!i.startsWith("scale")));
                }),
                e
              );
            })(t);
            e.length && (i.set(t, e), t.render());
          }),
            t.forEach((t) => t.measureInitialState()),
            e.forEach((t) => {
              t.render();
              let e = i.get(t);
              e &&
                e.forEach(([e, i]) => {
                  t.getValue(e)?.set(i);
                });
            }),
            t.forEach((t) => t.measureEndState()),
            t.forEach((t) => {
              void 0 !== t.suspendedScrollY &&
                window.scrollTo(0, t.suspendedScrollY);
            });
        }
        (tF = !1), (tj = !1), tD.forEach((t) => t.complete(tL)), tD.clear();
      }
      function t_() {
        tD.forEach((t) => {
          t.readKeyframes(), t.needsMeasurement && (tF = !0);
        });
      }
      class tB {
        constructor(t, e, i, n, s, r = !1) {
          (this.state = "pending"),
            (this.isAsync = !1),
            (this.needsMeasurement = !1),
            (this.unresolvedKeyframes = [...t]),
            (this.onComplete = e),
            (this.name = i),
            (this.motionValue = n),
            (this.element = s),
            (this.isAsync = r);
        }
        scheduleResolve() {
          (this.state = "scheduled"),
            this.isAsync
              ? (tD.add(this),
                tj || ((tj = !0), tM.read(t_), tM.resolveKeyframes(tI)))
              : (this.readKeyframes(), this.complete());
        }
        readKeyframes() {
          let {
            unresolvedKeyframes: t,
            name: e,
            element: i,
            motionValue: n,
          } = this;
          if (null === t[0]) {
            let s = n?.get(),
              r = t[t.length - 1];
            if (void 0 !== s) t[0] = s;
            else if (i && e) {
              let n = i.readValue(e, r);
              null != n && (t[0] = n);
            }
            void 0 === t[0] && (t[0] = r), n && void 0 === s && n.set(t[0]);
          }
          for (let e = 1; e < t.length; e++) t[e] ?? (t[e] = t[e - 1]);
        }
        setFinalKeyframe() {}
        measureInitialState() {}
        renderEndStyles() {}
        measureEndState() {}
        complete(t = !1) {
          (this.state = "complete"),
            this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
            tD.delete(this);
        }
        cancel() {
          "scheduled" === this.state &&
            (tD.delete(this), (this.state = "pending"));
        }
        resume() {
          "pending" === this.state && this.scheduleResolve();
        }
      }
      let tO = (t) => /^0[^.\s]+$/u.test(t);
      function tN(t, e) {
        let i = $(t);
        return (
          i !== O && (i = L),
          i.getAnimatableNone ? i.getAnimatableNone(e) : void 0
        );
      }
      let tU = new Set(["auto", "none", "0"]);
      class tz extends tB {
        constructor(t, e, i, n, s) {
          super(t, e, i, n, s, !0);
        }
        readKeyframes() {
          let { unresolvedKeyframes: t, element: e, name: i } = this;
          if (!e || !e.current) return;
          super.readKeyframes();
          for (let i = 0; i < t.length; i++) {
            let n = t[i];
            if ("string" == typeof n && tr((n = n.trim()))) {
              let s = (function t(e, i, n = 1) {
                tt(
                  n <= 4,
                  `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,
                  "max-css-var-depth"
                );
                let [s, r] = (function (t) {
                  let e = tl.exec(t);
                  if (!e) return [,];
                  let [, i, n, s] = e;
                  return [`--${i ?? n}`, s];
                })(e);
                if (!s) return;
                let o = window.getComputedStyle(i).getPropertyValue(s);
                if (o) {
                  let t = o.trim();
                  return te(t) ? parseFloat(t) : t;
                }
                return tr(r) ? t(r, i, n + 1) : r;
              })(n, e.current);
              void 0 !== s && (t[i] = s),
                i === t.length - 1 && (this.finalKeyframe = n);
            }
          }
          if ((this.resolveNoneKeyframes(), !q.has(i) || 2 !== t.length))
            return;
          let [n, s] = t,
            r = Q(n),
            o = Q(s);
          if (ta(n) !== ta(s) && tb[i]) {
            this.needsMeasurement = !0;
            return;
          }
          if (r !== o)
            if (tx(r) && tx(o))
              for (let e = 0; e < t.length; e++) {
                let i = t[e];
                "string" == typeof i && (t[e] = parseFloat(i));
              }
            else tb[i] && (this.needsMeasurement = !0);
        }
        resolveNoneKeyframes() {
          let { unresolvedKeyframes: t, name: e } = this,
            i = [];
          for (let e = 0; e < t.length; e++) {
            var n;
            (null === t[e] ||
              ("number" == typeof (n = t[e])
                ? 0 === n
                : null === n || "none" === n || "0" === n || tO(n))) &&
              i.push(e);
          }
          i.length &&
            (function (t, e, i) {
              let n,
                s = 0;
              for (; s < t.length && !n; ) {
                let e = t[s];
                "string" == typeof e &&
                  !tU.has(e) &&
                  R(e).values.length &&
                  (n = t[s]),
                  s++;
              }
              if (n && i) for (let s of e) t[s] = tN(i, n);
            })(t, i, e);
        }
        measureInitialState() {
          let { element: t, unresolvedKeyframes: e, name: i } = this;
          if (!t || !t.current) return;
          "height" === i && (this.suspendedScrollY = window.pageYOffset),
            (this.measuredOrigin = tb[i](
              t.measureViewportBox(),
              window.getComputedStyle(t.current)
            )),
            (e[0] = this.measuredOrigin);
          let n = e[e.length - 1];
          void 0 !== n && t.getValue(i, n).jump(n, !1);
        }
        measureEndState() {
          let { element: t, name: e, unresolvedKeyframes: i } = this;
          if (!t || !t.current) return;
          let n = t.getValue(e);
          n && n.jump(this.measuredOrigin, !1);
          let s = i.length - 1,
            r = i[s];
          (i[s] = tb[e](
            t.measureViewportBox(),
            window.getComputedStyle(t.current)
          )),
            null !== r &&
              void 0 === this.finalKeyframe &&
              (this.finalKeyframe = r),
            this.removedTransforms?.length &&
              this.removedTransforms.forEach(([e, i]) => {
                t.getValue(e).set(i);
              }),
            this.resolveNoneKeyframes();
        }
      }
      function t$(t, e) {
        -1 === t.indexOf(e) && t.push(e);
      }
      function tW(t, e) {
        let i = t.indexOf(e);
        i > -1 && t.splice(i, 1);
      }
      class tY {
        constructor() {
          this.subscriptions = [];
        }
        add(t) {
          return t$(this.subscriptions, t), () => tW(this.subscriptions, t);
        }
        notify(t, e, i) {
          let n = this.subscriptions.length;
          if (n)
            if (1 === n) this.subscriptions[0](t, e, i);
            else
              for (let s = 0; s < n; s++) {
                let n = this.subscriptions[s];
                n && n(t, e, i);
              }
        }
        getSize() {
          return this.subscriptions.length;
        }
        clear() {
          this.subscriptions.length = 0;
        }
      }
      let { schedule: tX } = tC(queueMicrotask, !1);
      function tH() {
        n = void 0;
      }
      let tK = {
          now: () => (
            void 0 === n &&
              tK.set(
                tV.isProcessing || tP.useManualTiming
                  ? tV.timestamp
                  : performance.now()
              ),
            n
          ),
          set: (t) => {
            (n = t), queueMicrotask(tH);
          },
        },
        tq = { current: void 0 };
      class tG {
        constructor(t, e = {}) {
          (this.canTrackVelocity = null),
            (this.events = {}),
            (this.updateAndNotify = (t) => {
              let e = tK.now();
              if (
                (this.updatedAt !== e && this.setPrevFrameValue(),
                (this.prev = this.current),
                this.setCurrent(t),
                this.current !== this.prev &&
                  (this.events.change?.notify(this.current), this.dependents))
              )
                for (let t of this.dependents) t.dirty();
            }),
            (this.hasAnimated = !1),
            this.setCurrent(t),
            (this.owner = e.owner);
        }
        setCurrent(t) {
          (this.current = t),
            (this.updatedAt = tK.now()),
            null === this.canTrackVelocity &&
              void 0 !== t &&
              (this.canTrackVelocity = !isNaN(parseFloat(this.current)));
        }
        setPrevFrameValue(t = this.current) {
          (this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt);
        }
        onChange(t) {
          return this.on("change", t);
        }
        on(t, e) {
          this.events[t] || (this.events[t] = new tY());
          let i = this.events[t].add(e);
          return "change" === t
            ? () => {
                i(),
                  tM.read(() => {
                    this.events.change.getSize() || this.stop();
                  });
              }
            : i;
        }
        clearListeners() {
          for (let t in this.events) this.events[t].clear();
        }
        attach(t, e) {
          (this.passiveEffect = t), (this.stopPassiveEffect = e);
        }
        set(t) {
          this.passiveEffect
            ? this.passiveEffect(t, this.updateAndNotify)
            : this.updateAndNotify(t);
        }
        setWithVelocity(t, e, i) {
          this.set(e),
            (this.prev = void 0),
            (this.prevFrameValue = t),
            (this.prevUpdatedAt = this.updatedAt - i);
        }
        jump(t, e = !0) {
          this.updateAndNotify(t),
            (this.prev = t),
            (this.prevUpdatedAt = this.prevFrameValue = void 0),
            e && this.stop(),
            this.stopPassiveEffect && this.stopPassiveEffect();
        }
        dirty() {
          this.events.change?.notify(this.current);
        }
        addDependent(t) {
          this.dependents || (this.dependents = new Set()),
            this.dependents.add(t);
        }
        removeDependent(t) {
          this.dependents && this.dependents.delete(t);
        }
        get() {
          return tq.current && tq.current.push(this), this.current;
        }
        getPrevious() {
          return this.prev;
        }
        getVelocity() {
          var t;
          let e = tK.now();
          if (
            !this.canTrackVelocity ||
            void 0 === this.prevFrameValue ||
            e - this.updatedAt > 30
          )
            return 0;
          let i = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
          return (
            (t = parseFloat(this.current) - parseFloat(this.prevFrameValue)),
            i ? (1e3 / i) * t : 0
          );
        }
        start(t) {
          return (
            this.stop(),
            new Promise((e) => {
              (this.hasAnimated = !0),
                (this.animation = t(e)),
                this.events.animationStart &&
                  this.events.animationStart.notify();
            }).then(() => {
              this.events.animationComplete &&
                this.events.animationComplete.notify(),
                this.clearAnimation();
            })
          );
        }
        stop() {
          this.animation &&
            (this.animation.stop(),
            this.events.animationCancel &&
              this.events.animationCancel.notify()),
            this.clearAnimation();
        }
        isAnimating() {
          return !!this.animation;
        }
        clearAnimation() {
          delete this.animation;
        }
        destroy() {
          this.dependents?.clear(),
            this.events.destroy?.notify(),
            this.clearListeners(),
            this.stop(),
            this.stopPassiveEffect && this.stopPassiveEffect();
        }
      }
      function tZ(t, e) {
        return new tG(t, e);
      }
      let tQ = [...Z, E, L],
        tJ = { current: null },
        t0 = { current: !1 },
        t1 = "undefined" != typeof window,
        t3 = new WeakMap();
      function t2(t) {
        return (
          null !== t && "object" == typeof t && "function" == typeof t.start
        );
      }
      function t5(t) {
        return "string" == typeof t || Array.isArray(t);
      }
      let t4 = [
          "animate",
          "whileInView",
          "whileFocus",
          "whileHover",
          "whileTap",
          "whileDrag",
          "exit",
        ],
        t9 = ["initial", ...t4];
      function t8(t) {
        return t2(t.animate) || t9.some((e) => t5(t[e]));
      }
      function t6(t) {
        return !!(t8(t) || t.variants);
      }
      function t7(t) {
        let e = [{}, {}];
        return (
          t?.values.forEach((t, i) => {
            (e[0][i] = t.get()), (e[1][i] = t.getVelocity());
          }),
          e
        );
      }
      function et(t, e, i, n) {
        if ("function" == typeof e) {
          let [s, r] = t7(n);
          e = e(void 0 !== i ? i : t.custom, s, r);
        }
        if (
          ("string" == typeof e && (e = t.variants && t.variants[e]),
          "function" == typeof e)
        ) {
          let [s, r] = t7(n);
          e = e(void 0 !== i ? i : t.custom, s, r);
        }
        return e;
      }
      let ee = [
          "AnimationStart",
          "AnimationComplete",
          "Update",
          "BeforeLayoutMeasure",
          "LayoutMeasure",
          "LayoutAnimationStart",
          "LayoutAnimationComplete",
        ],
        ei = {};
      class en {
        scrapeMotionValuesFromProps(t, e, i) {
          return {};
        }
        constructor(
          {
            parent: t,
            props: e,
            presenceContext: i,
            reducedMotionConfig: n,
            blockInitialAnimation: s,
            visualState: r,
          },
          o = {}
        ) {
          (this.current = null),
            (this.children = new Set()),
            (this.isVariantNode = !1),
            (this.isControllingVariants = !1),
            (this.shouldReduceMotion = null),
            (this.values = new Map()),
            (this.KeyframeResolver = tB),
            (this.features = {}),
            (this.valueSubscriptions = new Map()),
            (this.prevMotionValues = {}),
            (this.events = {}),
            (this.propEventSubscriptions = {}),
            (this.notifyUpdate = () =>
              this.notify("Update", this.latestValues)),
            (this.render = () => {
              this.current &&
                (this.triggerBuild(),
                this.renderInstance(
                  this.current,
                  this.renderState,
                  this.props.style,
                  this.projection
                ));
            }),
            (this.renderScheduledAt = 0),
            (this.scheduleRender = () => {
              let t = tK.now();
              this.renderScheduledAt < t &&
                ((this.renderScheduledAt = t), tM.render(this.render, !1, !0));
            });
          let { latestValues: a, renderState: l } = r;
          (this.latestValues = a),
            (this.baseTarget = { ...a }),
            (this.initialValues = e.initial ? { ...a } : {}),
            (this.renderState = l),
            (this.parent = t),
            (this.props = e),
            (this.presenceContext = i),
            (this.depth = t ? t.depth + 1 : 0),
            (this.reducedMotionConfig = n),
            (this.options = o),
            (this.blockInitialAnimation = !!s),
            (this.isControllingVariants = t8(e)),
            (this.isVariantNode = t6(e)),
            this.isVariantNode && (this.variantChildren = new Set()),
            (this.manuallyAnimateOnMount = !!(t && t.current));
          let { willChange: u, ...h } = this.scrapeMotionValuesFromProps(
            e,
            {},
            this
          );
          for (let t in h) {
            let e = h[t];
            void 0 !== a[t] && K(e) && e.set(a[t]);
          }
        }
        mount(t) {
          (this.current = t),
            t3.set(t, this),
            this.projection &&
              !this.projection.instance &&
              this.projection.mount(t),
            this.parent &&
              this.isVariantNode &&
              !this.isControllingVariants &&
              (this.removeFromVariantTree = this.parent.addVariantChild(this)),
            this.values.forEach((t, e) => this.bindToMotionValue(e, t)),
            "never" === this.reducedMotionConfig
              ? (this.shouldReduceMotion = !1)
              : "always" === this.reducedMotionConfig
              ? (this.shouldReduceMotion = !0)
              : (t0.current ||
                  (function () {
                    if (((t0.current = !0), t1))
                      if (window.matchMedia) {
                        let t = window.matchMedia("(prefers-reduced-motion)"),
                          e = () => (tJ.current = t.matches);
                        t.addEventListener("change", e), e();
                      } else tJ.current = !1;
                  })(),
                (this.shouldReduceMotion = tJ.current)),
            this.parent?.addChild(this),
            this.update(this.props, this.presenceContext);
        }
        unmount() {
          for (let t in (this.projection && this.projection.unmount(),
          tk(this.notifyUpdate),
          tk(this.render),
          this.valueSubscriptions.forEach((t) => t()),
          this.valueSubscriptions.clear(),
          this.removeFromVariantTree && this.removeFromVariantTree(),
          this.parent?.removeChild(this),
          this.events))
            this.events[t].clear();
          for (let t in this.features) {
            let e = this.features[t];
            e && (e.unmount(), (e.isMounted = !1));
          }
          this.current = null;
        }
        addChild(t) {
          this.children.add(t),
            this.enteringChildren ?? (this.enteringChildren = new Set()),
            this.enteringChildren.add(t);
        }
        removeChild(t) {
          this.children.delete(t),
            this.enteringChildren && this.enteringChildren.delete(t);
        }
        bindToMotionValue(t, e) {
          let i;
          this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
          let n = r.has(t);
          n && this.onBindTransform && this.onBindTransform();
          let s = e.on("change", (e) => {
            (this.latestValues[t] = e),
              this.props.onUpdate && tM.preRender(this.notifyUpdate),
              n && this.projection && (this.projection.isTransformDirty = !0),
              this.scheduleRender();
          });
          "undefined" != typeof window &&
            window.MotionCheckAppearSync &&
            (i = window.MotionCheckAppearSync(this, t, e)),
            this.valueSubscriptions.set(t, () => {
              s(), i && i(), e.owner && e.stop();
            });
        }
        sortNodePosition(t) {
          return this.current &&
            this.sortInstanceNodePosition &&
            this.type === t.type
            ? this.sortInstanceNodePosition(this.current, t.current)
            : 0;
        }
        updateFeatures() {
          let t = "animation";
          for (t in ei) {
            let e = ei[t];
            if (!e) continue;
            let { isEnabled: i, Feature: n } = e;
            if (
              (!this.features[t] &&
                n &&
                i(this.props) &&
                (this.features[t] = new n(this)),
              this.features[t])
            ) {
              let e = this.features[t];
              e.isMounted ? e.update() : (e.mount(), (e.isMounted = !0));
            }
          }
        }
        triggerBuild() {
          this.build(this.renderState, this.latestValues, this.props);
        }
        measureViewportBox() {
          return this.current
            ? this.measureInstanceViewportBox(this.current, this.props)
            : H();
        }
        getStaticValue(t) {
          return this.latestValues[t];
        }
        setStaticValue(t, e) {
          this.latestValues[t] = e;
        }
        update(t, e) {
          (t.transformTemplate || this.props.transformTemplate) &&
            this.scheduleRender(),
            (this.prevProps = this.props),
            (this.props = t),
            (this.prevPresenceContext = this.presenceContext),
            (this.presenceContext = e);
          for (let e = 0; e < ee.length; e++) {
            let i = ee[e];
            this.propEventSubscriptions[i] &&
              (this.propEventSubscriptions[i](),
              delete this.propEventSubscriptions[i]);
            let n = t["on" + i];
            n && (this.propEventSubscriptions[i] = this.on(i, n));
          }
          (this.prevMotionValues = (function (t, e, i) {
            for (let n in e) {
              let s = e[n],
                r = i[n];
              if (K(s)) t.addValue(n, s);
              else if (K(r)) t.addValue(n, tZ(s, { owner: t }));
              else if (r !== s)
                if (t.hasValue(n)) {
                  let e = t.getValue(n);
                  !0 === e.liveStyle ? e.jump(s) : e.hasAnimated || e.set(s);
                } else {
                  let e = t.getStaticValue(n);
                  t.addValue(n, tZ(void 0 !== e ? e : s, { owner: t }));
                }
            }
            for (let n in i) void 0 === e[n] && t.removeValue(n);
            return e;
          })(
            this,
            this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this),
            this.prevMotionValues
          )),
            this.handleChildMotionValue && this.handleChildMotionValue();
        }
        getProps() {
          return this.props;
        }
        getVariant(t) {
          return this.props.variants ? this.props.variants[t] : void 0;
        }
        getDefaultTransition() {
          return this.props.transition;
        }
        getTransformPagePoint() {
          return this.props.transformPagePoint;
        }
        getClosestVariantNode() {
          return this.isVariantNode
            ? this
            : this.parent
            ? this.parent.getClosestVariantNode()
            : void 0;
        }
        addVariantChild(t) {
          let e = this.getClosestVariantNode();
          if (e)
            return (
              e.variantChildren && e.variantChildren.add(t),
              () => e.variantChildren.delete(t)
            );
        }
        addValue(t, e) {
          let i = this.values.get(t);
          e !== i &&
            (i && this.removeValue(t),
            this.bindToMotionValue(t, e),
            this.values.set(t, e),
            (this.latestValues[t] = e.get()));
        }
        removeValue(t) {
          this.values.delete(t);
          let e = this.valueSubscriptions.get(t);
          e && (e(), this.valueSubscriptions.delete(t)),
            delete this.latestValues[t],
            this.removeValueFromRenderState(t, this.renderState);
        }
        hasValue(t) {
          return this.values.has(t);
        }
        getValue(t, e) {
          if (this.props.values && this.props.values[t])
            return this.props.values[t];
          let i = this.values.get(t);
          return (
            void 0 === i &&
              void 0 !== e &&
              ((i = tZ(null === e ? void 0 : e, { owner: this })),
              this.addValue(t, i)),
            i
          );
        }
        readValue(t, e) {
          let i =
            void 0 === this.latestValues[t] && this.current
              ? this.getBaseTargetFromProps(this.props, t) ??
                this.readValueFromInstance(this.current, t, this.options)
              : this.latestValues[t];
          if (null != i) {
            if ("string" == typeof i && (te(i) || tO(i))) i = parseFloat(i);
            else {
              let n;
              (n = i), !tQ.find(G(n)) && L.test(e) && (i = tN(t, e));
            }
            this.setBaseTarget(t, K(i) ? i.get() : i);
          }
          return K(i) ? i.get() : i;
        }
        setBaseTarget(t, e) {
          this.baseTarget[t] = e;
        }
        getBaseTarget(t) {
          let e,
            { initial: i } = this.props;
          if ("string" == typeof i || "object" == typeof i) {
            let n = et(this.props, i, this.presenceContext?.custom);
            n && (e = n[t]);
          }
          if (i && void 0 !== e) return e;
          let n = this.getBaseTargetFromProps(this.props, t);
          return void 0 === n || K(n)
            ? void 0 !== this.initialValues[t] && void 0 === e
              ? void 0
              : this.baseTarget[t]
            : n;
        }
        on(t, e) {
          return (
            this.events[t] || (this.events[t] = new tY()), this.events[t].add(e)
          );
        }
        notify(t, ...e) {
          this.events[t] && this.events[t].notify(...e);
        }
        scheduleRenderMicrotask() {
          tX.render(this.render);
        }
      }
      class es extends en {
        constructor() {
          super(...arguments), (this.KeyframeResolver = tz);
        }
        sortInstanceNodePosition(t, e) {
          return 2 & t.compareDocumentPosition(e) ? 1 : -1;
        }
        getBaseTargetFromProps(t, e) {
          let i = t.style;
          return i ? i[e] : void 0;
        }
        removeValueFromRenderState(t, { vars: e, style: i }) {
          delete e[t], delete i[t];
        }
        handleChildMotionValue() {
          this.childSubscription &&
            (this.childSubscription(), delete this.childSubscription);
          let { children: t } = this.props;
          K(t) &&
            (this.childSubscription = t.on("change", (t) => {
              this.current && (this.current.textContent = `${t}`);
            }));
        }
      }
      function er(t) {
        return t.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
      }
      let eo = (t, e) => (e && "number" == typeof t ? e.transform(t) : t),
        ea = {
          x: "translateX",
          y: "translateY",
          z: "translateZ",
          transformPerspective: "perspective",
        },
        el = s.length;
      function eu(t, e, i) {
        let { style: n, vars: o, transformOrigin: a } = t,
          l = !1,
          u = !1;
        for (let t in e) {
          let i = e[t];
          if (r.has(t)) {
            l = !0;
            continue;
          }
          if (tn(t)) {
            o[t] = i;
            continue;
          }
          {
            let e = eo(i, U[t]);
            t.startsWith("origin") ? ((u = !0), (a[t] = e)) : (n[t] = e);
          }
        }
        if (
          (!e.transform &&
            (l || i
              ? (n.transform = (function (t, e, i) {
                  let n = "",
                    r = !0;
                  for (let o = 0; o < el; o++) {
                    let a = s[o],
                      l = t[a];
                    if (void 0 === l) continue;
                    let u = !0;
                    if ("number" == typeof l)
                      u = l === +!!a.startsWith("scale");
                    else {
                      let t = parseFloat(l);
                      u = a.startsWith("scale") ? 1 === t : 0 === t;
                    }
                    if (!u || i) {
                      let t = eo(l, U[a]);
                      if (!u) {
                        r = !1;
                        let e = ea[a] || a;
                        n += `${e}(${t}) `;
                      }
                      i && (e[a] = t);
                    }
                  }
                  return (
                    (n = n.trim()),
                    i ? (n = i(e, r ? "" : n)) : r && (n = "none"),
                    n
                  );
                })(e, t.transform, i))
              : n.transform && (n.transform = "none")),
          u)
        ) {
          let { originX: t = "50%", originY: e = "50%", originZ: i = 0 } = a;
          n.transformOrigin = `${t} ${e} ${i}`;
        }
      }
      let eh = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
        ec = { offset: "strokeDashoffset", array: "strokeDasharray" },
        ed = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
      function ep(
        t,
        {
          attrX: e,
          attrY: i,
          attrScale: n,
          pathLength: s,
          pathSpacing: r = 1,
          pathOffset: o = 0,
          ...a
        },
        l,
        u,
        h
      ) {
        if ((eu(t, a, u), l)) {
          t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
          return;
        }
        (t.attrs = t.style), (t.style = {});
        let { attrs: c, style: d } = t;
        for (let t of (c.transform &&
          ((d.transform = c.transform), delete c.transform),
        (d.transform || c.transformOrigin) &&
          ((d.transformOrigin = c.transformOrigin ?? "50% 50%"),
          delete c.transformOrigin),
        d.transform &&
          ((d.transformBox = h?.transformBox ?? "fill-box"),
          delete c.transformBox),
        ed))
          void 0 !== c[t] && ((d[t] = c[t]), delete c[t]);
        void 0 !== e && (c.x = e),
          void 0 !== i && (c.y = i),
          void 0 !== n && (c.scale = n),
          void 0 !== s &&
            (function (t, e, i = 1, n = 0, s = !0) {
              t.pathLength = 1;
              let r = s ? eh : ec;
              (t[r.offset] = `${-n}`), (t[r.array] = `${e} ${i}`);
            })(c, s, r, o, !1);
      }
      let em = new Set([
          "baseFrequency",
          "diffuseConstant",
          "kernelMatrix",
          "kernelUnitLength",
          "keySplines",
          "keyTimes",
          "limitingConeAngle",
          "markerHeight",
          "markerWidth",
          "numOctaves",
          "targetX",
          "targetY",
          "surfaceScale",
          "specularConstant",
          "specularExponent",
          "stdDeviation",
          "tableValues",
          "viewBox",
          "gradientTransform",
          "pathLength",
          "startOffset",
          "textLength",
          "lengthAdjust",
        ]),
        ef = (t) => "string" == typeof t && "svg" === t.toLowerCase();
      function ey(t, { style: e, vars: i }, n, s) {
        let r,
          o = t.style;
        for (r in e) o[r] = e[r];
        for (r in (s?.applyProjectionStyles(o, n), i)) o.setProperty(r, i[r]);
      }
      function eg(t, e) {
        return e.max === e.min ? 0 : (t / (e.max - e.min)) * 100;
      }
      let ev = {
          correct: (t, e) => {
            if (!e.target) return t;
            if ("string" == typeof t)
              if (!S.test(t)) return t;
              else t = parseFloat(t);
            let i = eg(t, e.target.x),
              n = eg(t, e.target.y);
            return `${i}% ${n}%`;
          },
        },
        ex = (t, e, i) => t + (e - t) * i,
        ew = {
          borderRadius: {
            ...ev,
            applyTo: [
              "borderTopLeftRadius",
              "borderTopRightRadius",
              "borderBottomLeftRadius",
              "borderBottomRightRadius",
            ],
          },
          borderTopLeftRadius: ev,
          borderTopRightRadius: ev,
          borderBottomLeftRadius: ev,
          borderBottomRightRadius: ev,
          boxShadow: {
            correct: (t, { treeScale: e, projectionDelta: i }) => {
              let n = L.parse(t);
              if (n.length > 5) return t;
              let s = L.createTransformer(t),
                r = +("number" != typeof n[0]),
                o = i.x.scale * e.x,
                a = i.y.scale * e.y;
              (n[0 + r] /= o), (n[1 + r] /= a);
              let l = ex(o, a, 0.5);
              return (
                "number" == typeof n[2 + r] && (n[2 + r] /= l),
                "number" == typeof n[3 + r] && (n[3 + r] /= l),
                s(n)
              );
            },
          },
        };
      function eS(t, { layout: e, layoutId: i }) {
        return (
          r.has(t) ||
          t.startsWith("origin") ||
          ((e || void 0 !== i) && (!!ew[t] || "opacity" === t))
        );
      }
      function eb(t, e, i) {
        let n = t.style,
          s = e?.style,
          r = {};
        if (!n) return r;
        for (let e in n)
          (K(n[e]) ||
            (s && K(s[e])) ||
            eS(e, t) ||
            i?.getValue(e)?.liveStyle !== void 0) &&
            (r[e] = n[e]);
        return r;
      }
      function eT(t, e, i) {
        let n = eb(t, e, i);
        for (let i in t)
          (K(t[i]) || K(e[i])) &&
            (n[
              -1 !== s.indexOf(i)
                ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
                : i
            ] = t[i]);
        return n;
      }
      class eP extends es {
        constructor() {
          super(...arguments),
            (this.type = "svg"),
            (this.isSVGTag = !1),
            (this.measureInstanceViewportBox = H);
        }
        getBaseTargetFromProps(t, e) {
          return t[e];
        }
        readValueFromInstance(t, e) {
          if (r.has(e)) {
            let t = $(e);
            return (t && t.default) || 0;
          }
          return (e = em.has(e) ? e : er(e)), t.getAttribute(e);
        }
        scrapeMotionValuesFromProps(t, e, i) {
          return eT(t, e, i);
        }
        build(t, e, i) {
          ep(t, e, this.isSVGTag, i.transformTemplate, i.style);
        }
        renderInstance(t, e, i, n) {
          for (let i in (ey(t, e, void 0, n), e.attrs))
            t.setAttribute(em.has(i) ? i : er(i), e.attrs[i]);
        }
        mount(t) {
          (this.isSVGTag = ef(t.tagName)), super.mount(t);
        }
      }
      function eA({ top: t, left: e, right: i, bottom: n }) {
        return { x: { min: e, max: i }, y: { min: t, max: n } };
      }
      function eE(t) {
        return void 0 === t || 1 === t;
      }
      function eC({ scale: t, scaleX: e, scaleY: i }) {
        return !eE(t) || !eE(e) || !eE(i);
      }
      function eM(t) {
        return (
          eC(t) ||
          ek(t) ||
          t.z ||
          t.rotate ||
          t.rotateX ||
          t.rotateY ||
          t.skewX ||
          t.skewY
        );
      }
      function ek(t) {
        var e, i;
        return ((e = t.x) && "0%" !== e) || ((i = t.y) && "0%" !== i);
      }
      function eV(t, e, i, n, s) {
        return void 0 !== s && (t = n + s * (t - n)), n + i * (t - n) + e;
      }
      function eR(t, e = 0, i = 1, n, s) {
        (t.min = eV(t.min, e, i, n, s)), (t.max = eV(t.max, e, i, n, s));
      }
      function eD(t, { x: e, y: i }) {
        eR(t.x, e.translate, e.scale, e.originPoint),
          eR(t.y, i.translate, i.scale, i.originPoint);
      }
      function ej(t, e) {
        (t.min = t.min + e), (t.max = t.max + e);
      }
      function eF(t, e, i, n, s = 0.5) {
        let r = ex(t.min, t.max, s);
        eR(t, e, i, r, n);
      }
      function eL(t, e) {
        eF(t.x, e.x, e.scaleX, e.scale, e.originX),
          eF(t.y, e.y, e.scaleY, e.scale, e.originY);
      }
      function eI(t, e) {
        return eA(
          (function (t, e) {
            if (!e) return t;
            let i = e({ x: t.left, y: t.top }),
              n = e({ x: t.right, y: t.bottom });
            return { top: i.y, left: i.x, bottom: n.y, right: n.x };
          })(t.getBoundingClientRect(), e)
        );
      }
      class e_ extends es {
        constructor() {
          super(...arguments), (this.type = "html"), (this.renderInstance = ey);
        }
        readValueFromInstance(t, e) {
          if (r.has(e))
            return this.projection?.isProjecting
              ? ty(e)
              : ((t, e) => {
                  let { transform: i = "none" } = getComputedStyle(t);
                  return tg(i, e);
                })(t, e);
          {
            let i = window.getComputedStyle(t),
              n = (tn(e) ? i.getPropertyValue(e) : i[e]) || 0;
            return "string" == typeof n ? n.trim() : n;
          }
        }
        measureInstanceViewportBox(t, { transformPagePoint: e }) {
          return eI(t, e);
        }
        build(t, e, i) {
          eu(t, e, i.transformTemplate);
        }
        scrapeMotionValuesFromProps(t, e, i) {
          return eb(t, e, i);
        }
      }
      var eB = i(4232);
      let eO = [
        "animate",
        "circle",
        "defs",
        "desc",
        "ellipse",
        "g",
        "image",
        "line",
        "filter",
        "marker",
        "mask",
        "metadata",
        "path",
        "pattern",
        "polygon",
        "polyline",
        "rect",
        "stop",
        "switch",
        "symbol",
        "svg",
        "text",
        "tspan",
        "use",
        "view",
      ];
      function eN(t) {
        if ("string" != typeof t || t.includes("-"));
        else if (eO.indexOf(t) > -1 || /[A-Z]/u.test(t)) return !0;
        return !1;
      }
      var eU = i(7876),
        ez = i(5048);
      let e$ = (0, eB.createContext)({ strict: !1 });
      var eW = i(9751);
      let eY = (0, eB.createContext)({});
      function eX(t) {
        return Array.isArray(t) ? t.join(" ") : t;
      }
      let eH = () => ({
        style: {},
        transform: {},
        transformOrigin: {},
        vars: {},
      });
      function eK(t, e, i) {
        for (let n in e) K(e[n]) || eS(n, i) || (t[n] = e[n]);
      }
      let eq = () => ({ ...eH(), attrs: {} }),
        eG = new Set([
          "animate",
          "exit",
          "variants",
          "initial",
          "style",
          "values",
          "variants",
          "transition",
          "transformTemplate",
          "custom",
          "inherit",
          "onBeforeLayoutMeasure",
          "onAnimationStart",
          "onAnimationComplete",
          "onUpdate",
          "onDragStart",
          "onDrag",
          "onDragEnd",
          "onMeasureDragConstraints",
          "onDirectionLock",
          "onDragTransitionEnd",
          "_dragX",
          "_dragY",
          "onHoverStart",
          "onHoverEnd",
          "onViewportEnter",
          "onViewportLeave",
          "globalTapTarget",
          "ignoreStrict",
          "viewport",
        ]);
      function eZ(t) {
        return (
          t.startsWith("while") ||
          (t.startsWith("drag") && "draggable" !== t) ||
          t.startsWith("layout") ||
          t.startsWith("onTap") ||
          t.startsWith("onPan") ||
          t.startsWith("onLayout") ||
          eG.has(t)
        );
      }
      let eQ = (t) => !eZ(t);
      try {
        !(function (t) {
          "function" == typeof t &&
            (eQ = (e) => (e.startsWith("on") ? !eZ(e) : t(e)));
        })(require("@emotion/is-prop-valid").default);
      } catch {}
      function eJ(t) {
        return K(t) ? t.get() : t;
      }
      var e0 = i(3866),
        e1 = i(1200);
      let e3 = (t) => (e, i) => {
          let n = (0, eB.useContext)(eY),
            s = (0, eB.useContext)(e0.t),
            r = () =>
              (function (
                { scrapeMotionValuesFromProps: t, createRenderState: e },
                i,
                n,
                s
              ) {
                return {
                  latestValues: (function (t, e, i, n) {
                    let s = {},
                      r = n(t, {});
                    for (let t in r) s[t] = eJ(r[t]);
                    let { initial: o, animate: a } = t,
                      l = t8(t),
                      u = t6(t);
                    e &&
                      u &&
                      !l &&
                      !1 !== t.inherit &&
                      (void 0 === o && (o = e.initial),
                      void 0 === a && (a = e.animate));
                    let h = !!i && !1 === i.initial,
                      c = (h = h || !1 === o) ? a : o;
                    if (c && "boolean" != typeof c && !t2(c)) {
                      let e = Array.isArray(c) ? c : [c];
                      for (let i = 0; i < e.length; i++) {
                        let n = et(t, e[i]);
                        if (n) {
                          let { transitionEnd: t, transition: e, ...i } = n;
                          for (let t in i) {
                            let e = i[t];
                            if (Array.isArray(e)) {
                              let t = h ? e.length - 1 : 0;
                              e = e[t];
                            }
                            null !== e && (s[t] = e);
                          }
                          for (let e in t) s[e] = t[e];
                        }
                      }
                    }
                    return s;
                  })(i, n, s, t),
                  renderState: e(),
                };
              })(t, e, n, s);
          return i ? r() : (0, e1.M)(r);
        },
        e2 = e3({ scrapeMotionValuesFromProps: eb, createRenderState: eH }),
        e5 = e3({ scrapeMotionValuesFromProps: eT, createRenderState: eq });
      var e4 = i(2205);
      let e9 = {
          animation: [
            "animate",
            "variants",
            "whileHover",
            "whileTap",
            "exit",
            "whileInView",
            "whileFocus",
            "whileDrag",
          ],
          exit: ["exit"],
          drag: ["drag", "dragControls"],
          focus: ["whileFocus"],
          hover: ["whileHover", "onHoverStart", "onHoverEnd"],
          tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
          pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
          inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
          layout: ["layout", "layoutId"],
        },
        e8 = !1;
      function e6() {
        return (
          !(function () {
            if (e8) return;
            let t = {};
            for (let e in e9)
              t[e] = { isEnabled: (t) => e9[e].some((e) => !!t[e]) };
            (ei = t), (e8 = !0);
          })(),
          ei
        );
      }
      let e7 = Symbol.for("motionComponentSymbol"),
        it = "data-" + er("framerAppearId"),
        ie = (0, eB.createContext)({});
      function ii(t) {
        return (
          t &&
          "object" == typeof t &&
          Object.prototype.hasOwnProperty.call(t, "current")
        );
      }
      var is = i(181);
      function ir(t, { forwardMotionProps: e = !1, type: i } = {}, n, s) {
        n &&
          (function (t) {
            let e = e6();
            for (let i in t) e[i] = { ...e[i], ...t[i] };
            ei = e;
          })(n);
        let r = i ? "svg" === i : eN(t),
          o = r ? e5 : e2;
        function a(i, n) {
          let a,
            l = {
              ...(0, eB.useContext)(eW.Q),
              ...i,
              layoutId: (function ({ layoutId: t }) {
                let e = (0, eB.useContext)(ez.L).id;
                return e && void 0 !== t ? e + "-" + t : t;
              })(i),
            },
            { isStatic: u } = l,
            h = (function (t) {
              let { initial: e, animate: i } = (function (t, e) {
                if (t8(t)) {
                  let { initial: e, animate: i } = t;
                  return {
                    initial: !1 === e || t5(e) ? e : void 0,
                    animate: t5(i) ? i : void 0,
                  };
                }
                return !1 !== t.inherit ? e : {};
              })(t, (0, eB.useContext)(eY));
              return (0, eB.useMemo)(
                () => ({ initial: e, animate: i }),
                [eX(e), eX(i)]
              );
            })(i),
            c = o(i, u);
          if (!u && e4.B) {
            (0, eB.useContext)(e$).strict;
            let e = (function (t) {
              let { drag: e, layout: i } = e6();
              if (!e && !i) return {};
              let n = { ...e, ...i };
              return {
                MeasureLayout:
                  e?.isEnabled(t) || i?.isEnabled(t) ? n.MeasureLayout : void 0,
                ProjectionNode: n.ProjectionNode,
              };
            })(l);
            (a = e.MeasureLayout),
              (h.visualElement = (function (t, e, i, n, s, r) {
                let { visualElement: o } = (0, eB.useContext)(eY),
                  a = (0, eB.useContext)(e$),
                  l = (0, eB.useContext)(e0.t),
                  u = (0, eB.useContext)(eW.Q).reducedMotion,
                  h = (0, eB.useRef)(null),
                  c = (0, eB.useRef)(!1);
                (n = n || a.renderer),
                  !h.current &&
                    n &&
                    ((h.current = n(t, {
                      visualState: e,
                      parent: o,
                      props: i,
                      presenceContext: l,
                      blockInitialAnimation: !!l && !1 === l.initial,
                      reducedMotionConfig: u,
                      isSVG: r,
                    })),
                    c.current &&
                      h.current &&
                      (h.current.manuallyAnimateOnMount = !0));
                let d = h.current,
                  p = (0, eB.useContext)(ie);
                d &&
                  !d.projection &&
                  s &&
                  ("html" === d.type || "svg" === d.type) &&
                  (function (t, e, i, n) {
                    let {
                      layoutId: s,
                      layout: r,
                      drag: o,
                      dragConstraints: a,
                      layoutScroll: l,
                      layoutRoot: u,
                      layoutCrossfade: h,
                    } = e;
                    (t.projection = new i(
                      t.latestValues,
                      e["data-framer-portal-id"]
                        ? void 0
                        : (function t(e) {
                            if (e)
                              return !1 !== e.options.allowProjection
                                ? e.projection
                                : t(e.parent);
                          })(t.parent)
                    )),
                      t.projection.setOptions({
                        layoutId: s,
                        layout: r,
                        alwaysMeasureLayout: !!o || (a && ii(a)),
                        visualElement: t,
                        animationType: "string" == typeof r ? r : "both",
                        initialPromotionConfig: n,
                        crossfade: h,
                        layoutScroll: l,
                        layoutRoot: u,
                      });
                  })(h.current, i, s, p);
                let m = (0, eB.useRef)(!1);
                (0, eB.useInsertionEffect)(() => {
                  d && m.current && d.update(i, l);
                });
                let f = i[it],
                  y = (0, eB.useRef)(
                    !!f &&
                      !window.MotionHandoffIsComplete?.(f) &&
                      window.MotionHasOptimisedAnimation?.(f)
                  );
                return (
                  (0, is.E)(() => {
                    (c.current = !0),
                      d &&
                        ((m.current = !0),
                        (window.MotionIsMounted = !0),
                        d.updateFeatures(),
                        d.scheduleRenderMicrotask(),
                        y.current &&
                          d.animationState &&
                          d.animationState.animateChanges());
                  }),
                  (0, eB.useEffect)(() => {
                    d &&
                      (!y.current &&
                        d.animationState &&
                        d.animationState.animateChanges(),
                      y.current &&
                        (queueMicrotask(() => {
                          window.MotionHandoffMarkAsComplete?.(f);
                        }),
                        (y.current = !1)),
                      (d.enteringChildren = void 0));
                  }),
                  d
                );
              })(t, c, l, s, e.ProjectionNode, r));
          }
          return (0, eU.jsxs)(eY.Provider, {
            value: h,
            children: [
              a && h.visualElement
                ? (0, eU.jsx)(a, { visualElement: h.visualElement, ...l })
                : null,
              (function (t, e, i, { latestValues: n }, s, r = !1, o) {
                let a = (
                    o ?? eN(t)
                      ? function (t, e, i, n) {
                          let s = (0, eB.useMemo)(() => {
                            let i = eq();
                            return (
                              ep(i, e, ef(n), t.transformTemplate, t.style),
                              { ...i.attrs, style: { ...i.style } }
                            );
                          }, [e]);
                          if (t.style) {
                            let e = {};
                            eK(e, t.style, t), (s.style = { ...e, ...s.style });
                          }
                          return s;
                        }
                      : function (t, e) {
                          let i = {},
                            n = (function (t, e) {
                              let i = t.style || {},
                                n = {};
                              return (
                                eK(n, i, t),
                                Object.assign(
                                  n,
                                  (function ({ transformTemplate: t }, e) {
                                    return (0, eB.useMemo)(() => {
                                      let i = eH();
                                      return (
                                        eu(i, e, t),
                                        Object.assign({}, i.vars, i.style)
                                      );
                                    }, [e]);
                                  })(t, e)
                                ),
                                n
                              );
                            })(t, e);
                          return (
                            t.drag &&
                              !1 !== t.dragListener &&
                              ((i.draggable = !1),
                              (n.userSelect =
                                n.WebkitUserSelect =
                                n.WebkitTouchCallout =
                                  "none"),
                              (n.touchAction =
                                !0 === t.drag
                                  ? "none"
                                  : `pan-${"x" === t.drag ? "y" : "x"}`)),
                            void 0 === t.tabIndex &&
                              (t.onTap || t.onTapStart || t.whileTap) &&
                              (i.tabIndex = 0),
                            (i.style = n),
                            i
                          );
                        }
                  )(e, n, s, t),
                  l = (function (t, e, i) {
                    let n = {};
                    for (let s in t)
                      ("values" !== s || "object" != typeof t.values) &&
                        (eQ(s) ||
                          (!0 === i && eZ(s)) ||
                          (!e && !eZ(s)) ||
                          (t.draggable && s.startsWith("onDrag"))) &&
                        (n[s] = t[s]);
                    return n;
                  })(e, "string" == typeof t, r),
                  u = t !== eB.Fragment ? { ...l, ...a, ref: i } : {},
                  { children: h } = e,
                  c = (0, eB.useMemo)(() => (K(h) ? h.get() : h), [h]);
                return (0, eB.createElement)(t, { ...u, children: c });
              })(
                t,
                i,
                (function (t, e, i) {
                  let n = (0, eB.useRef)(i);
                  (0, eB.useInsertionEffect)(() => {
                    n.current = i;
                  });
                  let s = (0, eB.useRef)(null);
                  return (0, eB.useCallback)(
                    (i) => {
                      i && t.onMount?.(i), e && (i ? e.mount(i) : e.unmount());
                      let r = n.current;
                      if ("function" == typeof r)
                        if (i) {
                          let t = r(i);
                          "function" == typeof t && (s.current = t);
                        } else
                          s.current ? (s.current(), (s.current = null)) : r(i);
                      else r && (r.current = i);
                    },
                    [e]
                  );
                })(c, h.visualElement, n),
                c,
                u,
                e,
                r
              ),
            ],
          });
        }
        a.displayName = `motion.${
          "string" == typeof t ? t : `create(${t.displayName ?? t.name ?? ""})`
        }`;
        let l = (0, eB.forwardRef)(a);
        return (l[e7] = t), l;
      }
      class io {
        constructor(t) {
          (this.isMounted = !1), (this.node = t);
        }
        update() {}
      }
      function ia(t, e, i) {
        let n = t.getProps();
        return et(n, e, void 0 !== i ? i : n.custom, t);
      }
      function il(t, e) {
        return t?.[e] ?? t?.default ?? t;
      }
      let iu = (t) => Array.isArray(t);
      function ih(t, e) {
        let i = t.getValue("willChange");
        if (K(i) && i.add) return i.add(e);
        if (!i && tP.WillChange) {
          let i = new tP.WillChange("auto");
          t.addValue("willChange", i), i.add(e);
        }
      }
      let ic = (t) => 1e3 * t,
        id = (t, e) => (i) => e(t(i)),
        ip = (...t) => t.reduce(id),
        im = { layout: 0, mainThread: 0, waapi: 0 };
      function iy(t, e, i) {
        return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6)
          ? t + (e - t) * 6 * i
          : i < 0.5
          ? e
          : i < 2 / 3
          ? t + (e - t) * (2 / 3 - i) * 6
          : t;
      }
      function ig(t, e) {
        return (i) => (i > 0 ? e : t);
      }
      let iv = (t, e, i) => {
          let n = t * t,
            s = i * (e * e - n) + n;
          return s < 0 ? 0 : Math.sqrt(s);
        },
        ix = [g, y, A];
      function iw(t) {
        let e = ix.find((e) => e.test(t));
        if (
          (J(
            !!e,
            `'${t}' is not an animatable color. Use the equivalent color code instead.`,
            "color-not-animatable"
          ),
          !e)
        )
          return !1;
        let i = e.parse(t);
        return (
          e === A &&
            (i = (function ({ hue: t, saturation: e, lightness: i, alpha: n }) {
              (t /= 360), (i /= 100);
              let s = 0,
                r = 0,
                o = 0;
              if ((e /= 100)) {
                let n = i < 0.5 ? i * (1 + e) : i + e - i * e,
                  a = 2 * i - n;
                (s = iy(a, n, t + 1 / 3)),
                  (r = iy(a, n, t)),
                  (o = iy(a, n, t - 1 / 3));
              } else s = r = o = i;
              return {
                red: Math.round(255 * s),
                green: Math.round(255 * r),
                blue: Math.round(255 * o),
                alpha: n,
              };
            })(i)),
          i
        );
      }
      let iS = (t, e) => {
          let i = iw(t),
            n = iw(e);
          if (!i || !n) return ig(t, e);
          let s = { ...i };
          return (t) => (
            (s.red = iv(i.red, n.red, t)),
            (s.green = iv(i.green, n.green, t)),
            (s.blue = iv(i.blue, n.blue, t)),
            (s.alpha = ex(i.alpha, n.alpha, t)),
            y.transform(s)
          );
        },
        ib = new Set(["none", "hidden"]);
      function iT(t, e) {
        return (i) => ex(t, e, i);
      }
      function iP(t) {
        return "number" == typeof t
          ? iT
          : "string" == typeof t
          ? tr(t)
            ? ig
            : E.test(t)
            ? iS
            : iC
          : Array.isArray(t)
          ? iA
          : "object" == typeof t
          ? E.test(t)
            ? iS
            : iE
          : ig;
      }
      function iA(t, e) {
        let i = [...t],
          n = i.length,
          s = t.map((t, i) => iP(t)(t, e[i]));
        return (t) => {
          for (let e = 0; e < n; e++) i[e] = s[e](t);
          return i;
        };
      }
      function iE(t, e) {
        let i = { ...t, ...e },
          n = {};
        for (let s in i)
          void 0 !== t[s] && void 0 !== e[s] && (n[s] = iP(t[s])(t[s], e[s]));
        return (t) => {
          for (let e in n) i[e] = n[e](t);
          return i;
        };
      }
      let iC = (t, e) => {
        let i = L.createTransformer(e),
          n = R(t),
          s = R(e);
        return n.indexes.var.length === s.indexes.var.length &&
          n.indexes.color.length === s.indexes.color.length &&
          n.indexes.number.length >= s.indexes.number.length
          ? (ib.has(t) && !s.values.length) || (ib.has(e) && !n.values.length)
            ? (function (t, e) {
                return ib.has(t)
                  ? (i) => (i <= 0 ? t : e)
                  : (i) => (i >= 1 ? e : t);
              })(t, e)
            : ip(
                iA(
                  (function (t, e) {
                    let i = [],
                      n = { color: 0, var: 0, number: 0 };
                    for (let s = 0; s < e.values.length; s++) {
                      let r = e.types[s],
                        o = t.indexes[r][n[r]],
                        a = t.values[o] ?? 0;
                      (i[s] = a), n[r]++;
                    }
                    return i;
                  })(n, s),
                  s.values
                ),
                i
              )
          : (J(
              !0,
              `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
              "complex-values-different"
            ),
            ig(t, e));
      };
      function iM(t, e, i) {
        return "number" == typeof t &&
          "number" == typeof e &&
          "number" == typeof i
          ? ex(t, e, i)
          : iP(t)(t, e);
      }
      let ik = (t) => {
          let e = ({ timestamp: e }) => t(e);
          return {
            start: (t = !0) => tM.update(e, t),
            stop: () => tk(e),
            now: () => (tV.isProcessing ? tV.timestamp : tK.now()),
          };
        },
        iV = (t, e, i = 10) => {
          let n = "",
            s = Math.max(Math.round(e / i), 2);
          for (let e = 0; e < s; e++)
            n += Math.round(1e4 * t(e / (s - 1))) / 1e4 + ", ";
          return `linear(${n.substring(0, n.length - 2)})`;
        };
      function iR(t) {
        let e = 0,
          i = t.next(e);
        for (; !i.done && e < 2e4; ) (e += 50), (i = t.next(e));
        return e >= 2e4 ? 1 / 0 : e;
      }
      function iD(t, e, i) {
        var n, s;
        let r = Math.max(e - 5, 0);
        return (n = i - t(r)), (s = e - r) ? (1e3 / s) * n : 0;
      }
      let ij = {
        stiffness: 100,
        damping: 10,
        mass: 1,
        velocity: 0,
        duration: 800,
        bounce: 0.3,
        visualDuration: 0.3,
        restSpeed: { granular: 0.01, default: 2 },
        restDelta: { granular: 0.005, default: 0.5 },
        minDuration: 0.01,
        maxDuration: 10,
        minDamping: 0.05,
        maxDamping: 1,
      };
      function iF(t, e) {
        return t * Math.sqrt(1 - e * e);
      }
      let iL = ["duration", "bounce"],
        iI = ["stiffness", "damping", "mass"];
      function i_(t, e) {
        return e.some((e) => void 0 !== t[e]);
      }
      function iB(t = ij.visualDuration, e = ij.bounce) {
        let i,
          n =
            "object" != typeof t
              ? { visualDuration: t, keyframes: [0, 1], bounce: e }
              : t,
          { restSpeed: s, restDelta: r } = n,
          a = n.keyframes[0],
          l = n.keyframes[n.keyframes.length - 1],
          u = { done: !1, value: a },
          {
            stiffness: h,
            damping: c,
            mass: d,
            duration: p,
            velocity: m,
            isResolvedFromDuration: f,
          } = (function (t) {
            let e = {
              velocity: ij.velocity,
              stiffness: ij.stiffness,
              damping: ij.damping,
              mass: ij.mass,
              isResolvedFromDuration: !1,
              ...t,
            };
            if (!i_(t, iI) && i_(t, iL))
              if (t.visualDuration) {
                let i = (2 * Math.PI) / (1.2 * t.visualDuration),
                  n = i * i,
                  s = 2 * o(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(n);
                e = { ...e, mass: ij.mass, stiffness: n, damping: s };
              } else {
                let i = (function ({
                  duration: t = ij.duration,
                  bounce: e = ij.bounce,
                  velocity: i = ij.velocity,
                  mass: n = ij.mass,
                }) {
                  let s, r;
                  J(
                    t <= ic(ij.maxDuration),
                    "Spring duration must be 10 seconds or less",
                    "spring-duration-limit"
                  );
                  let a = 1 - e;
                  (a = o(ij.minDamping, ij.maxDamping, a)),
                    (t = o(ij.minDuration, ij.maxDuration, t / 1e3)),
                    a < 1
                      ? ((s = (e) => {
                          let n = e * a,
                            s = n * t;
                          return 0.001 - ((n - i) / iF(e, a)) * Math.exp(-s);
                        }),
                        (r = (e) => {
                          let n = e * a * t,
                            r = Math.pow(a, 2) * Math.pow(e, 2) * t,
                            o = Math.exp(-n),
                            l = iF(Math.pow(e, 2), a);
                          return (
                            ((n * i + i - r) *
                              o *
                              (-s(e) + 0.001 > 0 ? -1 : 1)) /
                            l
                          );
                        }))
                      : ((s = (e) =>
                          -0.001 + Math.exp(-e * t) * ((e - i) * t + 1)),
                        (r = (e) => t * t * (i - e) * Math.exp(-e * t)));
                  let l = (function (t, e, i) {
                    let n = i;
                    for (let i = 1; i < 12; i++) n -= t(n) / e(n);
                    return n;
                  })(s, r, 5 / t);
                  if (((t = ic(t)), isNaN(l)))
                    return {
                      stiffness: ij.stiffness,
                      damping: ij.damping,
                      duration: t,
                    };
                  {
                    let e = Math.pow(l, 2) * n;
                    return {
                      stiffness: e,
                      damping: 2 * a * Math.sqrt(n * e),
                      duration: t,
                    };
                  }
                })(t);
                (e = { ...e, ...i, mass: ij.mass }).isResolvedFromDuration = !0;
              }
            return e;
          })({ ...n, velocity: -((n.velocity || 0) / 1e3) }),
          y = m || 0,
          g = c / (2 * Math.sqrt(h * d)),
          v = l - a,
          x = Math.sqrt(h / d) / 1e3,
          w = 5 > Math.abs(v);
        if (
          (s || (s = w ? ij.restSpeed.granular : ij.restSpeed.default),
          r || (r = w ? ij.restDelta.granular : ij.restDelta.default),
          g < 1)
        ) {
          let t = iF(x, g);
          i = (e) =>
            l -
            Math.exp(-g * x * e) *
              (((y + g * x * v) / t) * Math.sin(t * e) + v * Math.cos(t * e));
        } else if (1 === g)
          i = (t) => l - Math.exp(-x * t) * (v + (y + x * v) * t);
        else {
          let t = x * Math.sqrt(g * g - 1);
          i = (e) => {
            let i = Math.exp(-g * x * e),
              n = Math.min(t * e, 300);
            return (
              l -
              (i * ((y + g * x * v) * Math.sinh(n) + t * v * Math.cosh(n))) / t
            );
          };
        }
        let S = {
          calculatedDuration: (f && p) || null,
          next: (t) => {
            let e = i(t);
            if (f) u.done = t >= p;
            else {
              let n = 0 === t ? y : 0;
              g < 1 && (n = 0 === t ? ic(y) : iD(i, t, e));
              let o = Math.abs(l - e) <= r;
              u.done = Math.abs(n) <= s && o;
            }
            return (u.value = u.done ? l : e), u;
          },
          toString: () => {
            let t = Math.min(iR(S), 2e4),
              e = iV((e) => S.next(t * e).value, t, 30);
            return t + "ms " + e;
          },
          toTransition: () => {},
        };
        return S;
      }
      function iO({
        keyframes: t,
        velocity: e = 0,
        power: i = 0.8,
        timeConstant: n = 325,
        bounceDamping: s = 10,
        bounceStiffness: r = 500,
        modifyTarget: o,
        min: a,
        max: l,
        restDelta: u = 0.5,
        restSpeed: h,
      }) {
        let c,
          d,
          p = t[0],
          m = { done: !1, value: p },
          f = i * e,
          y = p + f,
          g = void 0 === o ? y : o(y);
        g !== y && (f = g - p);
        let v = (t) => -f * Math.exp(-t / n),
          x = (t) => g + v(t),
          w = (t) => {
            let e = v(t),
              i = x(t);
            (m.done = Math.abs(e) <= u), (m.value = m.done ? g : i);
          },
          S = (t) => {
            let e;
            if (
              ((e = m.value),
              (void 0 !== a && e < a) || (void 0 !== l && e > l))
            ) {
              var i;
              (c = t),
                (d = iB({
                  keyframes: [
                    m.value,
                    ((i = m.value),
                    void 0 === a
                      ? l
                      : void 0 === l || Math.abs(a - i) < Math.abs(l - i)
                      ? a
                      : l),
                  ],
                  velocity: iD(x, t, m.value),
                  damping: s,
                  stiffness: r,
                  restDelta: u,
                  restSpeed: h,
                }));
            }
          };
        return (
          S(0),
          {
            calculatedDuration: null,
            next: (t) => {
              let e = !1;
              return (d || void 0 !== c || ((e = !0), w(t), S(t)),
              void 0 !== c && t >= c)
                ? d.next(t - c)
                : (e || w(t), m);
            },
          }
        );
      }
      iB.applyToOptions = (t) => {
        let e = (function (t, e = 100, i) {
          let n = i({ ...t, keyframes: [0, e] }),
            s = Math.min(iR(n), 2e4);
          return {
            type: "keyframes",
            ease: (t) => n.next(s * t).value / e,
            duration: s / 1e3,
          };
        })(t, 100, iB);
        return (
          (t.ease = e.ease),
          (t.duration = ic(e.duration)),
          (t.type = "keyframes"),
          t
        );
      };
      let iN = (t, e, i) =>
        (((1 - 3 * i + 3 * e) * t + (3 * i - 6 * e)) * t + 3 * e) * t;
      function iU(t, e, i, n) {
        return t === e && i === n
          ? tT
          : (s) =>
              0 === s || 1 === s
                ? s
                : iN(
                    (function (t, e, i, n, s) {
                      let r,
                        o,
                        a = 0;
                      do
                        (r = iN((o = e + (i - e) / 2), n, s) - t) > 0
                          ? (i = o)
                          : (e = o);
                      while (Math.abs(r) > 1e-7 && ++a < 12);
                      return o;
                    })(s, 0, 1, t, i),
                    e,
                    n
                  );
      }
      let iz = iU(0.42, 0, 1, 1),
        i$ = iU(0, 0, 0.58, 1),
        iW = iU(0.42, 0, 0.58, 1),
        iY = (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2,
        iX = (t) => (e) => 1 - t(1 - e),
        iH = iU(0.33, 1.53, 0.69, 0.99),
        iK = iX(iH),
        iq = iY(iK),
        iG = (t) =>
          (t *= 2) < 1 ? 0.5 * iK(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))),
        iZ = (t) => 1 - Math.sin(Math.acos(t)),
        iQ = iX(iZ),
        iJ = iY(iZ),
        i0 = (t) => Array.isArray(t) && "number" == typeof t[0],
        i1 = {
          linear: tT,
          easeIn: iz,
          easeInOut: iW,
          easeOut: i$,
          circIn: iZ,
          circInOut: iJ,
          circOut: iQ,
          backIn: iK,
          backInOut: iq,
          backOut: iH,
          anticipate: iG,
        },
        i3 = (t) => {
          if (i0(t)) {
            tt(
              4 === t.length,
              "Cubic bezier arrays must contain four numerical values.",
              "cubic-bezier-length"
            );
            let [e, i, n, s] = t;
            return iU(e, i, n, s);
          }
          return "string" == typeof t
            ? (tt(
                void 0 !== i1[t],
                `Invalid easing type '${t}'`,
                "invalid-easing-type"
              ),
              i1[t])
            : t;
        },
        i2 = (t, e, i) => {
          let n = e - t;
          return 0 === n ? 1 : (i - t) / n;
        };
      function i5({
        duration: t = 300,
        keyframes: e,
        times: i,
        ease: n = "easeInOut",
      }) {
        var s;
        let r = Array.isArray(n) && "number" != typeof n[0] ? n.map(i3) : i3(n),
          a = { done: !1, value: e[0] },
          l = (function (t, e, { clamp: i = !0, ease: n, mixer: s } = {}) {
            let r = t.length;
            if (
              (tt(
                r === e.length,
                "Both input and output ranges must be the same length",
                "range-length"
              ),
              1 === r)
            )
              return () => e[0];
            if (2 === r && e[0] === e[1]) return () => e[1];
            let a = t[0] === t[1];
            t[0] > t[r - 1] && ((t = [...t].reverse()), (e = [...e].reverse()));
            let l = (function (t, e, i) {
                let n = [],
                  s = i || tP.mix || iM,
                  r = t.length - 1;
                for (let i = 0; i < r; i++) {
                  let r = s(t[i], t[i + 1]);
                  e && (r = ip(Array.isArray(e) ? e[i] || tT : e, r)),
                    n.push(r);
                }
                return n;
              })(e, n, s),
              u = l.length,
              h = (i) => {
                if (a && i < t[0]) return e[0];
                let n = 0;
                if (u > 1) for (; n < t.length - 2 && !(i < t[n + 1]); n++);
                let s = i2(t[n], t[n + 1], i);
                return l[n](s);
              };
            return i ? (e) => h(o(t[0], t[r - 1], e)) : h;
          })(
            ((s =
              i && i.length === e.length
                ? i
                : (function (t) {
                    let e = [0];
                    return (
                      !(function (t, e) {
                        let i = t[t.length - 1];
                        for (let n = 1; n <= e; n++) {
                          let s = i2(0, e, n);
                          t.push(ex(i, 1, s));
                        }
                      })(e, t.length - 1),
                      e
                    );
                  })(e)),
            s.map((e) => e * t)),
            e,
            {
              ease: Array.isArray(r)
                ? r
                : e.map(() => r || iW).splice(0, e.length - 1),
            }
          );
        return {
          calculatedDuration: t,
          next: (e) => ((a.value = l(e)), (a.done = e >= t), a),
        };
      }
      let i4 = (t) => null !== t;
      function i9(t, { repeat: e, repeatType: i = "loop" }, n, s = 1) {
        let r = t.filter(i4),
          o = s < 0 || (e && "loop" !== i && e % 2 == 1) ? 0 : r.length - 1;
        return o && void 0 !== n ? n : r[o];
      }
      let i8 = { decay: iO, inertia: iO, tween: i5, keyframes: i5, spring: iB };
      function i6(t) {
        "string" == typeof t.type && (t.type = i8[t.type]);
      }
      class i7 {
        constructor() {
          this.updateFinished();
        }
        get finished() {
          return this._finished;
        }
        updateFinished() {
          this._finished = new Promise((t) => {
            this.resolve = t;
          });
        }
        notifyFinished() {
          this.resolve();
        }
        then(t, e) {
          return this.finished.then(t, e);
        }
      }
      let nt = (t) => t / 100;
      class ne extends i7 {
        constructor(t) {
          super(),
            (this.state = "idle"),
            (this.startTime = null),
            (this.isStopped = !1),
            (this.currentTime = 0),
            (this.holdTime = null),
            (this.playbackSpeed = 1),
            (this.stop = () => {
              let { motionValue: t } = this.options;
              t && t.updatedAt !== tK.now() && this.tick(tK.now()),
                (this.isStopped = !0),
                "idle" !== this.state &&
                  (this.teardown(), this.options.onStop?.());
            }),
            im.mainThread++,
            (this.options = t),
            this.initAnimation(),
            this.play(),
            !1 === t.autoplay && this.pause();
        }
        initAnimation() {
          let { options: t } = this;
          i6(t);
          let {
              type: e = i5,
              repeat: i = 0,
              repeatDelay: n = 0,
              repeatType: s,
              velocity: r = 0,
            } = t,
            { keyframes: o } = t,
            a = e || i5;
          a !== i5 &&
            "number" != typeof o[0] &&
            ((this.mixKeyframes = ip(nt, iM(o[0], o[1]))), (o = [0, 100]));
          let l = a({ ...t, keyframes: o });
          "mirror" === s &&
            (this.mirroredGenerator = a({
              ...t,
              keyframes: [...o].reverse(),
              velocity: -r,
            })),
            null === l.calculatedDuration && (l.calculatedDuration = iR(l));
          let { calculatedDuration: u } = l;
          (this.calculatedDuration = u),
            (this.resolvedDuration = u + n),
            (this.totalDuration = this.resolvedDuration * (i + 1) - n),
            (this.generator = l);
        }
        updateTime(t) {
          let e = Math.round(t - this.startTime) * this.playbackSpeed;
          null !== this.holdTime
            ? (this.currentTime = this.holdTime)
            : (this.currentTime = e);
        }
        tick(t, e = !1) {
          let {
            generator: i,
            totalDuration: n,
            mixKeyframes: s,
            mirroredGenerator: r,
            resolvedDuration: a,
            calculatedDuration: l,
          } = this;
          if (null === this.startTime) return i.next(0);
          let {
            delay: u = 0,
            keyframes: h,
            repeat: c,
            repeatType: d,
            repeatDelay: p,
            type: m,
            onUpdate: f,
            finalKeyframe: y,
          } = this.options;
          this.speed > 0
            ? (this.startTime = Math.min(this.startTime, t))
            : this.speed < 0 &&
              (this.startTime = Math.min(t - n / this.speed, this.startTime)),
            e ? (this.currentTime = t) : this.updateTime(t);
          let g = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
            v = this.playbackSpeed >= 0 ? g < 0 : g > n;
          (this.currentTime = Math.max(g, 0)),
            "finished" === this.state &&
              null === this.holdTime &&
              (this.currentTime = n);
          let x = this.currentTime,
            w = i;
          if (c) {
            let t = Math.min(this.currentTime, n) / a,
              e = Math.floor(t),
              i = t % 1;
            !i && t >= 1 && (i = 1),
              1 === i && e--,
              (e = Math.min(e, c + 1)) % 2 &&
                ("reverse" === d
                  ? ((i = 1 - i), p && (i -= p / a))
                  : "mirror" === d && (w = r)),
              (x = o(0, 1, i) * a);
          }
          let S = v ? { done: !1, value: h[0] } : w.next(x);
          s && (S.value = s(S.value));
          let { done: b } = S;
          v ||
            null === l ||
            (b =
              this.playbackSpeed >= 0
                ? this.currentTime >= n
                : this.currentTime <= 0);
          let T =
            null === this.holdTime &&
            ("finished" === this.state || ("running" === this.state && b));
          return (
            T && m !== iO && (S.value = i9(h, this.options, y, this.speed)),
            f && f(S.value),
            T && this.finish(),
            S
          );
        }
        then(t, e) {
          return this.finished.then(t, e);
        }
        get duration() {
          return this.calculatedDuration / 1e3;
        }
        get iterationDuration() {
          let { delay: t = 0 } = this.options || {};
          return this.duration + t / 1e3;
        }
        get time() {
          return this.currentTime / 1e3;
        }
        set time(t) {
          (t = ic(t)),
            (this.currentTime = t),
            null === this.startTime ||
            null !== this.holdTime ||
            0 === this.playbackSpeed
              ? (this.holdTime = t)
              : this.driver &&
                (this.startTime = this.driver.now() - t / this.playbackSpeed),
            this.driver?.start(!1);
        }
        get speed() {
          return this.playbackSpeed;
        }
        set speed(t) {
          this.updateTime(tK.now());
          let e = this.playbackSpeed !== t;
          (this.playbackSpeed = t), e && (this.time = this.currentTime / 1e3);
        }
        play() {
          if (this.isStopped) return;
          let { driver: t = ik, startTime: e } = this.options;
          this.driver || (this.driver = t((t) => this.tick(t))),
            this.options.onPlay?.();
          let i = this.driver.now();
          "finished" === this.state
            ? (this.updateFinished(), (this.startTime = i))
            : null !== this.holdTime
            ? (this.startTime = i - this.holdTime)
            : this.startTime || (this.startTime = e ?? i),
            "finished" === this.state &&
              this.speed < 0 &&
              (this.startTime += this.calculatedDuration),
            (this.holdTime = null),
            (this.state = "running"),
            this.driver.start();
        }
        pause() {
          (this.state = "paused"),
            this.updateTime(tK.now()),
            (this.holdTime = this.currentTime);
        }
        complete() {
          "running" !== this.state && this.play(),
            (this.state = "finished"),
            (this.holdTime = null);
        }
        finish() {
          this.notifyFinished(),
            this.teardown(),
            (this.state = "finished"),
            this.options.onComplete?.();
        }
        cancel() {
          (this.holdTime = null),
            (this.startTime = 0),
            this.tick(0),
            this.teardown(),
            this.options.onCancel?.();
        }
        teardown() {
          (this.state = "idle"),
            this.stopDriver(),
            (this.startTime = this.holdTime = null),
            im.mainThread--;
        }
        stopDriver() {
          this.driver && (this.driver.stop(), (this.driver = void 0));
        }
        sample(t) {
          return (this.startTime = 0), this.tick(t, !0);
        }
        attachTimeline(t) {
          return (
            this.options.allowFlatten &&
              ((this.options.type = "keyframes"),
              (this.options.ease = "linear"),
              this.initAnimation()),
            this.driver?.stop(),
            t.observe(this)
          );
        }
      }
      function ni(t) {
        let e;
        return () => (void 0 === e && (e = t()), e);
      }
      let nn = ni(() => void 0 !== window.ScrollTimeline),
        ns = {},
        nr = (function (t, e) {
          let i = ni(t);
          return () => ns[e] ?? i();
        })(() => {
          try {
            document
              .createElement("div")
              .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
          } catch (t) {
            return !1;
          }
          return !0;
        }, "linearEasing"),
        no = ([t, e, i, n]) => `cubic-bezier(${t}, ${e}, ${i}, ${n})`,
        na = {
          linear: "linear",
          ease: "ease",
          easeIn: "ease-in",
          easeOut: "ease-out",
          easeInOut: "ease-in-out",
          circIn: no([0, 0.65, 0.55, 1]),
          circOut: no([0.55, 0, 1, 0.45]),
          backIn: no([0.31, 0.01, 0.66, -0.59]),
          backOut: no([0.33, 1.53, 0.69, 0.99]),
        };
      function nl(t) {
        return "function" == typeof t && "applyToOptions" in t;
      }
      class nu extends i7 {
        constructor(t) {
          if (
            (super(),
            (this.finishedTime = null),
            (this.isStopped = !1),
            (this.manualStartTime = null),
            !t)
          )
            return;
          let {
            element: e,
            name: i,
            keyframes: n,
            pseudoElement: s,
            allowFlatten: r = !1,
            finalKeyframe: o,
            onComplete: a,
          } = t;
          (this.isPseudoElement = !!s),
            (this.allowFlatten = r),
            (this.options = t),
            tt(
              "string" != typeof t.type,
              'Mini animate() doesn\'t support "type" as a string.',
              "mini-spring"
            );
          let l = (function ({ type: t, ...e }) {
            return nl(t) && nr()
              ? t.applyToOptions(e)
              : (e.duration ?? (e.duration = 300),
                e.ease ?? (e.ease = "easeOut"),
                e);
          })(t);
          (this.animation = (function (
            t,
            e,
            i,
            {
              delay: n = 0,
              duration: s = 300,
              repeat: r = 0,
              repeatType: o = "loop",
              ease: a = "easeOut",
              times: l,
            } = {},
            u
          ) {
            let h = { [e]: i };
            l && (h.offset = l);
            let c = (function t(e, i) {
              if (e)
                return "function" == typeof e
                  ? nr()
                    ? iV(e, i)
                    : "ease-out"
                  : i0(e)
                  ? no(e)
                  : Array.isArray(e)
                  ? e.map((e) => t(e, i) || na.easeOut)
                  : na[e];
            })(a, s);
            Array.isArray(c) && (h.easing = c), tE.value && im.waapi++;
            let d = {
              delay: n,
              duration: s,
              easing: Array.isArray(c) ? "linear" : c,
              fill: "both",
              iterations: r + 1,
              direction: "reverse" === o ? "alternate" : "normal",
            };
            u && (d.pseudoElement = u);
            let p = t.animate(h, d);
            return (
              tE.value &&
                p.finished.finally(() => {
                  im.waapi--;
                }),
              p
            );
          })(e, i, n, l, s)),
            !1 === l.autoplay && this.animation.pause(),
            (this.animation.onfinish = () => {
              if (((this.finishedTime = this.time), !s)) {
                let t = i9(n, this.options, o, this.speed);
                this.updateMotionValue
                  ? this.updateMotionValue(t)
                  : (function (t, e, i) {
                      e.startsWith("--")
                        ? t.style.setProperty(e, i)
                        : (t.style[e] = i);
                    })(e, i, t),
                  this.animation.cancel();
              }
              a?.(), this.notifyFinished();
            });
        }
        play() {
          this.isStopped ||
            ((this.manualStartTime = null),
            this.animation.play(),
            "finished" === this.state && this.updateFinished());
        }
        pause() {
          this.animation.pause();
        }
        complete() {
          this.animation.finish?.();
        }
        cancel() {
          try {
            this.animation.cancel();
          } catch (t) {}
        }
        stop() {
          if (this.isStopped) return;
          this.isStopped = !0;
          let { state: t } = this;
          "idle" !== t &&
            "finished" !== t &&
            (this.updateMotionValue
              ? this.updateMotionValue()
              : this.commitStyles(),
            this.isPseudoElement || this.cancel());
        }
        commitStyles() {
          this.isPseudoElement || this.animation.commitStyles?.();
        }
        get duration() {
          return (
            Number(this.animation.effect?.getComputedTiming?.().duration || 0) /
            1e3
          );
        }
        get iterationDuration() {
          let { delay: t = 0 } = this.options || {};
          return this.duration + t / 1e3;
        }
        get time() {
          return (Number(this.animation.currentTime) || 0) / 1e3;
        }
        set time(t) {
          (this.manualStartTime = null),
            (this.finishedTime = null),
            (this.animation.currentTime = ic(t));
        }
        get speed() {
          return this.animation.playbackRate;
        }
        set speed(t) {
          t < 0 && (this.finishedTime = null),
            (this.animation.playbackRate = t);
        }
        get state() {
          return null !== this.finishedTime
            ? "finished"
            : this.animation.playState;
        }
        get startTime() {
          return this.manualStartTime ?? Number(this.animation.startTime);
        }
        set startTime(t) {
          this.manualStartTime = this.animation.startTime = t;
        }
        attachTimeline({ timeline: t, observe: e }) {
          return (this.allowFlatten &&
            this.animation.effect?.updateTiming({ easing: "linear" }),
          (this.animation.onfinish = null),
          t && nn())
            ? ((this.animation.timeline = t), tT)
            : e(this);
        }
      }
      let nh = { anticipate: iG, backInOut: iq, circInOut: iJ };
      class nc extends nu {
        constructor(t) {
          !(function (t) {
            "string" == typeof t.ease && t.ease in nh && (t.ease = nh[t.ease]);
          })(t),
            i6(t),
            super(t),
            void 0 !== t.startTime && (this.startTime = t.startTime),
            (this.options = t);
        }
        updateMotionValue(t) {
          let {
            motionValue: e,
            onUpdate: i,
            onComplete: n,
            element: s,
            ...r
          } = this.options;
          if (!e) return;
          if (void 0 !== t) return void e.set(t);
          let a = new ne({ ...r, autoplay: !1 }),
            l = Math.max(10, tK.now() - this.startTime),
            u = o(0, 10, l - 10);
          e.setWithVelocity(
            a.sample(Math.max(0, l - u)).value,
            a.sample(l).value,
            u
          ),
            a.stop();
        }
      }
      let nd = (t, e) =>
        "zIndex" !== e &&
        !!(
          "number" == typeof t ||
          Array.isArray(t) ||
          ("string" == typeof t &&
            (L.test(t) || "0" === t) &&
            !t.startsWith("url("))
        );
      function np(t) {
        (t.duration = 0), (t.type = "keyframes");
      }
      let nm = new Set(["opacity", "clipPath", "filter", "transform"]),
        nf = ni(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
      class ny extends i7 {
        constructor({
          autoplay: t = !0,
          delay: e = 0,
          type: i = "keyframes",
          repeat: n = 0,
          repeatDelay: s = 0,
          repeatType: r = "loop",
          keyframes: o,
          name: a,
          motionValue: l,
          element: u,
          ...h
        }) {
          super(),
            (this.stop = () => {
              this._animation &&
                (this._animation.stop(), this.stopTimeline?.()),
                this.keyframeResolver?.cancel();
            }),
            (this.createdAt = tK.now());
          let c = {
              autoplay: t,
              delay: e,
              type: i,
              repeat: n,
              repeatDelay: s,
              repeatType: r,
              name: a,
              motionValue: l,
              element: u,
              ...h,
            },
            d = u?.KeyframeResolver || tB;
          (this.keyframeResolver = new d(
            o,
            (t, e, i) => this.onKeyframesResolved(t, e, c, !i),
            a,
            l,
            u
          )),
            this.keyframeResolver?.scheduleResolve();
        }
        onKeyframesResolved(t, e, i, n) {
          this.keyframeResolver = void 0;
          let {
            name: s,
            type: r,
            velocity: o,
            delay: a,
            isHandoff: l,
            onUpdate: u,
          } = i;
          (this.resolvedAt = tK.now()),
            !(function (t, e, i, n) {
              let s = t[0];
              if (null === s) return !1;
              if ("display" === e || "visibility" === e) return !0;
              let r = t[t.length - 1],
                o = nd(s, e),
                a = nd(r, e);
              return (
                J(
                  o === a,
                  `You are trying to animate ${e} from "${s}" to "${r}". "${
                    o ? r : s
                  }" is not an animatable value.`,
                  "value-not-animatable"
                ),
                !!o &&
                  !!a &&
                  ((function (t) {
                    let e = t[0];
                    if (1 === t.length) return !0;
                    for (let i = 0; i < t.length; i++)
                      if (t[i] !== e) return !0;
                  })(t) ||
                    (("spring" === i || nl(i)) && n))
              );
            })(t, s, r, o) &&
              ((tP.instantAnimations || !a) && u?.(i9(t, i, e)),
              (t[0] = t[t.length - 1]),
              np(i),
              (i.repeat = 0));
          let h = {
              startTime: n
                ? this.resolvedAt && this.resolvedAt - this.createdAt > 40
                  ? this.resolvedAt
                  : this.createdAt
                : void 0,
              finalKeyframe: e,
              ...i,
              keyframes: t,
            },
            c =
              !l &&
              (function (t) {
                let {
                  motionValue: e,
                  name: i,
                  repeatDelay: n,
                  repeatType: s,
                  damping: r,
                  type: o,
                } = t;
                if (!(e?.owner?.current instanceof HTMLElement)) return !1;
                let { onUpdate: a, transformTemplate: l } = e.owner.getProps();
                return (
                  nf() &&
                  i &&
                  nm.has(i) &&
                  ("transform" !== i || !l) &&
                  !a &&
                  !n &&
                  "mirror" !== s &&
                  0 !== r &&
                  "inertia" !== o
                );
              })(h),
            d = h.motionValue?.owner?.current,
            p = c ? new nc({ ...h, element: d }) : new ne(h);
          p.finished
            .then(() => {
              this.notifyFinished();
            })
            .catch(tT),
            this.pendingTimeline &&
              ((this.stopTimeline = p.attachTimeline(this.pendingTimeline)),
              (this.pendingTimeline = void 0)),
            (this._animation = p);
        }
        get finished() {
          return this._animation ? this.animation.finished : this._finished;
        }
        then(t, e) {
          return this.finished.finally(t).then(() => {});
        }
        get animation() {
          return (
            this._animation ||
              (this.keyframeResolver?.resume(),
              (tL = !0),
              t_(),
              tI(),
              (tL = !1)),
            this._animation
          );
        }
        get duration() {
          return this.animation.duration;
        }
        get iterationDuration() {
          return this.animation.iterationDuration;
        }
        get time() {
          return this.animation.time;
        }
        set time(t) {
          this.animation.time = t;
        }
        get speed() {
          return this.animation.speed;
        }
        get state() {
          return this.animation.state;
        }
        set speed(t) {
          this.animation.speed = t;
        }
        get startTime() {
          return this.animation.startTime;
        }
        attachTimeline(t) {
          return (
            this._animation
              ? (this.stopTimeline = this.animation.attachTimeline(t))
              : (this.pendingTimeline = t),
            () => this.stop()
          );
        }
        play() {
          this.animation.play();
        }
        pause() {
          this.animation.pause();
        }
        complete() {
          this.animation.complete();
        }
        cancel() {
          this._animation && this.animation.cancel(),
            this.keyframeResolver?.cancel();
        }
      }
      let ng = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
        nv = { type: "keyframes", duration: 0.8 },
        nx = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
        nw = (t) => null !== t,
        nS =
          (t, e, i, n = {}, s, o) =>
          (a) => {
            let l = il(n, t) || {},
              u = l.delay || n.delay || 0,
              { elapsed: h = 0 } = n;
            h -= ic(u);
            let c = {
              keyframes: Array.isArray(i) ? i : [null, i],
              ease: "easeOut",
              velocity: e.getVelocity(),
              ...l,
              delay: -h,
              onUpdate: (t) => {
                e.set(t), l.onUpdate && l.onUpdate(t);
              },
              onComplete: () => {
                a(), l.onComplete && l.onComplete();
              },
              name: t,
              motionValue: e,
              element: o ? void 0 : s,
            };
            !(function ({
              when: t,
              delay: e,
              delayChildren: i,
              staggerChildren: n,
              staggerDirection: s,
              repeat: r,
              repeatType: o,
              repeatDelay: a,
              from: l,
              elapsed: u,
              ...h
            }) {
              return !!Object.keys(h).length;
            })(l) &&
              Object.assign(
                c,
                ((t, { keyframes: e }) =>
                  e.length > 2
                    ? nv
                    : r.has(t)
                    ? t.startsWith("scale")
                      ? {
                          type: "spring",
                          stiffness: 550,
                          damping: 0 === e[1] ? 2 * Math.sqrt(550) : 30,
                          restSpeed: 10,
                        }
                      : ng
                    : nx)(t, c)
              ),
              c.duration && (c.duration = ic(c.duration)),
              c.repeatDelay && (c.repeatDelay = ic(c.repeatDelay)),
              void 0 !== c.from && (c.keyframes[0] = c.from);
            let d = !1;
            if (
              ((!1 !== c.type && (0 !== c.duration || c.repeatDelay)) ||
                (np(c), 0 === c.delay && (d = !0)),
              (tP.instantAnimations || tP.skipAnimations) &&
                ((d = !0), np(c), (c.delay = 0)),
              (c.allowFlatten = !l.type && !l.ease),
              d && !o && void 0 !== e.get())
            ) {
              let t = (function (t, { repeat: e, repeatType: i = "loop" }, n) {
                let s = t.filter(nw),
                  r = e && "loop" !== i && e % 2 == 1 ? 0 : s.length - 1;
                return s[r];
              })(c.keyframes, l);
              if (void 0 !== t)
                return void tM.update(() => {
                  c.onUpdate(t), c.onComplete();
                });
            }
            return l.isSync ? new ne(c) : new ny(c);
          };
      function nb(t, e, { delay: i = 0, transitionOverride: n, type: s } = {}) {
        let {
            transition: r = t.getDefaultTransition(),
            transitionEnd: o,
            ...a
          } = e,
          l = r?.reduceMotion;
        n && (r = n);
        let u = [],
          h = s && t.animationState && t.animationState.getState()[s];
        for (let e in a) {
          let n = t.getValue(e, t.latestValues[e] ?? null),
            s = a[e];
          if (
            void 0 === s ||
            (h &&
              (function ({ protectedKeys: t, needsAnimating: e }, i) {
                let n = t.hasOwnProperty(i) && !0 !== e[i];
                return (e[i] = !1), n;
              })(h, e))
          )
            continue;
          let o = { delay: i, ...il(r || {}, e) },
            c = n.get();
          if (
            void 0 !== c &&
            !n.isAnimating &&
            !Array.isArray(s) &&
            s === c &&
            !o.velocity
          )
            continue;
          let d = !1;
          if (window.MotionHandoffAnimation) {
            let i = t.props[it];
            if (i) {
              let t = window.MotionHandoffAnimation(i, e, tM);
              null !== t && ((o.startTime = t), (d = !0));
            }
          }
          ih(t, e);
          let p = l ?? t.shouldReduceMotion;
          n.start(nS(e, n, s, p && q.has(e) ? { type: !1 } : o, t, d));
          let m = n.animation;
          m && u.push(m);
        }
        return (
          o &&
            Promise.all(u).then(() => {
              tM.update(() => {
                o &&
                  (function (t, e) {
                    let {
                      transitionEnd: i = {},
                      transition: n = {},
                      ...s
                    } = ia(t, e) || {};
                    for (let e in (s = { ...s, ...i })) {
                      var r;
                      let i = iu((r = s[e])) ? r[r.length - 1] || 0 : r;
                      t.hasValue(e)
                        ? t.getValue(e).set(i)
                        : t.addValue(e, tZ(i));
                    }
                  })(t, o);
              });
            }),
          u
        );
      }
      function nT(t, e, i, n = 0, s = 1) {
        let r = Array.from(t)
            .sort((t, e) => t.sortNodePosition(e))
            .indexOf(e),
          o = t.size,
          a = (o - 1) * n;
        return "function" == typeof i ? i(r, o) : 1 === s ? r * n : a - r * n;
      }
      function nP(t, e, i = {}) {
        let n = ia(
            t,
            e,
            "exit" === i.type ? t.presenceContext?.custom : void 0
          ),
          { transition: s = t.getDefaultTransition() || {} } = n || {};
        i.transitionOverride && (s = i.transitionOverride);
        let r = n ? () => Promise.all(nb(t, n, i)) : () => Promise.resolve(),
          o =
            t.variantChildren && t.variantChildren.size
              ? (n = 0) => {
                  let {
                    delayChildren: r = 0,
                    staggerChildren: o,
                    staggerDirection: a,
                  } = s;
                  return (function (t, e, i = 0, n = 0, s = 0, r = 1, o) {
                    let a = [];
                    for (let l of t.variantChildren)
                      l.notify("AnimationStart", e),
                        a.push(
                          nP(l, e, {
                            ...o,
                            delay:
                              i +
                              ("function" == typeof n ? 0 : n) +
                              nT(t.variantChildren, l, n, s, r),
                          }).then(() => l.notify("AnimationComplete", e))
                        );
                    return Promise.all(a);
                  })(t, e, n, r, o, a, i);
                }
              : () => Promise.resolve(),
          { when: a } = s;
        if (!a) return Promise.all([r(), o(i.delay)]);
        {
          let [t, e] = "beforeChildren" === a ? [r, o] : [o, r];
          return t().then(() => e());
        }
      }
      let nA = t9.length;
      function nE(t, e) {
        if (!Array.isArray(e)) return !1;
        let i = e.length;
        if (i !== t.length) return !1;
        for (let n = 0; n < i; n++) if (e[n] !== t[n]) return !1;
        return !0;
      }
      let nC = [...t4].reverse(),
        nM = t4.length;
      function nk(t = !1) {
        return {
          isActive: t,
          protectedKeys: {},
          needsAnimating: {},
          prevResolvedValues: {},
        };
      }
      function nV() {
        return {
          animate: nk(!0),
          whileInView: nk(),
          whileHover: nk(),
          whileTap: nk(),
          whileDrag: nk(),
          whileFocus: nk(),
          exit: nk(),
        };
      }
      class nR extends io {
        constructor(t) {
          super(t),
            t.animationState ||
              (t.animationState = (function (t) {
                let e = (e) =>
                    Promise.all(
                      e.map(({ animation: e, options: i }) =>
                        (function (t, e, i = {}) {
                          let n;
                          if ((t.notify("AnimationStart", e), Array.isArray(e)))
                            n = Promise.all(e.map((e) => nP(t, e, i)));
                          else if ("string" == typeof e) n = nP(t, e, i);
                          else {
                            let s =
                              "function" == typeof e ? ia(t, e, i.custom) : e;
                            n = Promise.all(nb(t, s, i));
                          }
                          return n.then(() => {
                            t.notify("AnimationComplete", e);
                          });
                        })(t, e, i)
                      )
                    ),
                  i = nV(),
                  n = !0,
                  s = (e) => (i, n) => {
                    let s = ia(
                      t,
                      n,
                      "exit" === e ? t.presenceContext?.custom : void 0
                    );
                    if (s) {
                      let { transition: t, transitionEnd: e, ...n } = s;
                      i = { ...i, ...n, ...e };
                    }
                    return i;
                  };
                function r(r) {
                  let { props: o } = t,
                    a =
                      (function t(e) {
                        if (!e) return;
                        if (!e.isControllingVariants) {
                          let i = (e.parent && t(e.parent)) || {};
                          return (
                            void 0 !== e.props.initial &&
                              (i.initial = e.props.initial),
                            i
                          );
                        }
                        let i = {};
                        for (let t = 0; t < nA; t++) {
                          let n = t9[t],
                            s = e.props[n];
                          (t5(s) || !1 === s) && (i[n] = s);
                        }
                        return i;
                      })(t.parent) || {},
                    l = [],
                    u = new Set(),
                    h = {},
                    c = 1 / 0;
                  for (let e = 0; e < nM; e++) {
                    var d, p;
                    let m = nC[e],
                      f = i[m],
                      y = void 0 !== o[m] ? o[m] : a[m],
                      g = t5(y),
                      v = m === r ? f.isActive : null;
                    !1 === v && (c = e);
                    let x = y === a[m] && y !== o[m] && g;
                    if (
                      (x && n && t.manuallyAnimateOnMount && (x = !1),
                      (f.protectedKeys = { ...h }),
                      (!f.isActive && null === v) ||
                        (!y && !f.prevProp) ||
                        t2(y) ||
                        "boolean" == typeof y)
                    )
                      continue;
                    let w =
                        ((d = f.prevProp),
                        "string" == typeof (p = y)
                          ? p !== d
                          : !!Array.isArray(p) && !nE(p, d)),
                      S =
                        w || (m === r && f.isActive && !x && g) || (e > c && g),
                      b = !1,
                      T = Array.isArray(y) ? y : [y],
                      P = T.reduce(s(m), {});
                    !1 === v && (P = {});
                    let { prevResolvedValues: A = {} } = f,
                      E = { ...A, ...P },
                      C = (e) => {
                        (S = !0),
                          u.has(e) && ((b = !0), u.delete(e)),
                          (f.needsAnimating[e] = !0);
                        let i = t.getValue(e);
                        i && (i.liveStyle = !1);
                      };
                    for (let t in E) {
                      let e = P[t],
                        i = A[t];
                      if (!h.hasOwnProperty(t))
                        (iu(e) && iu(i) ? nE(e, i) : e === i)
                          ? void 0 !== e && u.has(t)
                            ? C(t)
                            : (f.protectedKeys[t] = !0)
                          : null != e
                          ? C(t)
                          : u.add(t);
                    }
                    (f.prevProp = y),
                      (f.prevResolvedValues = P),
                      f.isActive && (h = { ...h, ...P }),
                      n && t.blockInitialAnimation && (S = !1);
                    let M = x && w,
                      k = !M || b;
                    S &&
                      k &&
                      l.push(
                        ...T.map((e) => {
                          let i = { type: m };
                          if (
                            "string" == typeof e &&
                            n &&
                            !M &&
                            t.manuallyAnimateOnMount &&
                            t.parent
                          ) {
                            let { parent: n } = t,
                              s = ia(n, e);
                            if (n.enteringChildren && s) {
                              let { delayChildren: e } = s.transition || {};
                              i.delay = nT(n.enteringChildren, t, e);
                            }
                          }
                          return { animation: e, options: i };
                        })
                      );
                  }
                  if (u.size) {
                    let e = {};
                    if ("boolean" != typeof o.initial) {
                      let i = ia(
                        t,
                        Array.isArray(o.initial) ? o.initial[0] : o.initial
                      );
                      i && i.transition && (e.transition = i.transition);
                    }
                    u.forEach((i) => {
                      let n = t.getBaseTarget(i),
                        s = t.getValue(i);
                      s && (s.liveStyle = !0), (e[i] = n ?? null);
                    }),
                      l.push({ animation: e });
                  }
                  let m = !!l.length;
                  return (
                    n &&
                      (!1 === o.initial || o.initial === o.animate) &&
                      !t.manuallyAnimateOnMount &&
                      (m = !1),
                    (n = !1),
                    m ? e(l) : Promise.resolve()
                  );
                }
                return {
                  animateChanges: r,
                  setActive: function (e, n) {
                    if (i[e].isActive === n) return Promise.resolve();
                    t.variantChildren?.forEach((t) =>
                      t.animationState?.setActive(e, n)
                    ),
                      (i[e].isActive = n);
                    let s = r(e);
                    for (let t in i) i[t].protectedKeys = {};
                    return s;
                  },
                  setAnimateFunction: function (i) {
                    e = i(t);
                  },
                  getState: () => i,
                  reset: () => {
                    i = nV();
                  },
                };
              })(t));
        }
        updateAnimationControlsSubscription() {
          let { animate: t } = this.node.getProps();
          t2(t) && (this.unmountControls = t.subscribe(this.node));
        }
        mount() {
          this.updateAnimationControlsSubscription();
        }
        update() {
          let { animate: t } = this.node.getProps(),
            { animate: e } = this.node.prevProps || {};
          t !== e && this.updateAnimationControlsSubscription();
        }
        unmount() {
          this.node.animationState.reset(), this.unmountControls?.();
        }
      }
      let nD = 0;
      class nj extends io {
        constructor() {
          super(...arguments), (this.id = nD++);
        }
        update() {
          if (!this.node.presenceContext) return;
          let { isPresent: t, onExitComplete: e } = this.node.presenceContext,
            { isPresent: i } = this.node.prevPresenceContext || {};
          if (!this.node.animationState || t === i) return;
          let n = this.node.animationState.setActive("exit", !t);
          e &&
            !t &&
            n.then(() => {
              e(this.id);
            });
        }
        mount() {
          let { register: t, onExitComplete: e } =
            this.node.presenceContext || {};
          e && e(this.id), t && (this.unmount = t(this.id));
        }
        unmount() {}
      }
      let nF = { x: !1, y: !1 };
      function nL(t) {
        return [t("x"), t("y")];
      }
      function nI(t) {
        return t.max - t.min;
      }
      function n_(t, e, i, n = 0.5) {
        (t.origin = n),
          (t.originPoint = ex(e.min, e.max, t.origin)),
          (t.scale = nI(i) / nI(e)),
          (t.translate = ex(i.min, i.max, t.origin) - t.originPoint),
          ((t.scale >= 0.9999 && t.scale <= 1.0001) || isNaN(t.scale)) &&
            (t.scale = 1),
          ((t.translate >= -0.01 && t.translate <= 0.01) ||
            isNaN(t.translate)) &&
            (t.translate = 0);
      }
      function nB(t, e, i, n) {
        n_(t.x, e.x, i.x, n ? n.originX : void 0),
          n_(t.y, e.y, i.y, n ? n.originY : void 0);
      }
      function nO(t, e, i) {
        (t.min = i.min + e.min), (t.max = t.min + nI(e));
      }
      function nN(t, e, i) {
        (t.min = e.min - i.min), (t.max = t.min + nI(e));
      }
      function nU(t, e, i) {
        nN(t.x, e.x, i.x), nN(t.y, e.y, i.y);
      }
      let nz = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
      function n$(t) {
        return nz.has(t.tagName) || !0 === t.isContentEditable;
      }
      function nW(t, e, i, n = { passive: !0 }) {
        return t.addEventListener(e, i, n), () => t.removeEventListener(e, i);
      }
      let nY = (t) =>
        "mouse" === t.pointerType
          ? "number" != typeof t.button || t.button <= 0
          : !1 !== t.isPrimary;
      function nX(t) {
        return { point: { x: t.pageX, y: t.pageY } };
      }
      function nH(t, e, i, n) {
        return nW(t, e, (t) => nY(t) && i(t, nX(t)), n);
      }
      let nK = ({ current: t }) => (t ? t.ownerDocument.defaultView : null),
        nq = (t, e) => Math.abs(t - e),
        nG = new Set(["auto", "scroll"]);
      class nZ {
        constructor(
          t,
          e,
          {
            transformPagePoint: i,
            contextWindow: n = window,
            dragSnapToOrigin: s = !1,
            distanceThreshold: r = 3,
            element: o,
          } = {}
        ) {
          if (
            ((this.startEvent = null),
            (this.lastMoveEvent = null),
            (this.lastMoveEventInfo = null),
            (this.handlers = {}),
            (this.contextWindow = window),
            (this.scrollPositions = new Map()),
            (this.removeScrollListeners = null),
            (this.onElementScroll = (t) => {
              this.handleScroll(t.target);
            }),
            (this.onWindowScroll = () => {
              this.handleScroll(window);
            }),
            (this.updatePoint = () => {
              if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
              let t = n0(this.lastMoveEventInfo, this.history),
                e = null !== this.startEvent,
                i =
                  (function (t, e) {
                    return Math.sqrt(nq(t.x, e.x) ** 2 + nq(t.y, e.y) ** 2);
                  })(t.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
              if (!e && !i) return;
              let { point: n } = t,
                { timestamp: s } = tV;
              this.history.push({ ...n, timestamp: s });
              let { onStart: r, onMove: o } = this.handlers;
              e ||
                (r && r(this.lastMoveEvent, t),
                (this.startEvent = this.lastMoveEvent)),
                o && o(this.lastMoveEvent, t);
            }),
            (this.handlePointerMove = (t, e) => {
              (this.lastMoveEvent = t),
                (this.lastMoveEventInfo = nQ(e, this.transformPagePoint)),
                tM.update(this.updatePoint, !0);
            }),
            (this.handlePointerUp = (t, e) => {
              this.end();
              let {
                onEnd: i,
                onSessionEnd: n,
                resumeAnimation: s,
              } = this.handlers;
              if (
                ((this.dragSnapToOrigin || !this.startEvent) && s && s(),
                !(this.lastMoveEvent && this.lastMoveEventInfo))
              )
                return;
              let r = n0(
                "pointercancel" === t.type
                  ? this.lastMoveEventInfo
                  : nQ(e, this.transformPagePoint),
                this.history
              );
              this.startEvent && i && i(t, r), n && n(t, r);
            }),
            !nY(t))
          )
            return;
          (this.dragSnapToOrigin = s),
            (this.handlers = e),
            (this.transformPagePoint = i),
            (this.distanceThreshold = r),
            (this.contextWindow = n || window);
          let a = nQ(nX(t), this.transformPagePoint),
            { point: l } = a,
            { timestamp: u } = tV;
          this.history = [{ ...l, timestamp: u }];
          let { onSessionStart: h } = e;
          h && h(t, n0(a, this.history)),
            (this.removeListeners = ip(
              nH(this.contextWindow, "pointermove", this.handlePointerMove),
              nH(this.contextWindow, "pointerup", this.handlePointerUp),
              nH(this.contextWindow, "pointercancel", this.handlePointerUp)
            )),
            o && this.startScrollTracking(o);
        }
        startScrollTracking(t) {
          let e = t.parentElement;
          for (; e; ) {
            let t = getComputedStyle(e);
            (nG.has(t.overflowX) || nG.has(t.overflowY)) &&
              this.scrollPositions.set(e, { x: e.scrollLeft, y: e.scrollTop }),
              (e = e.parentElement);
          }
          this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY,
          }),
            window.addEventListener("scroll", this.onElementScroll, {
              capture: !0,
              passive: !0,
            }),
            window.addEventListener("scroll", this.onWindowScroll, {
              passive: !0,
            }),
            (this.removeScrollListeners = () => {
              window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0,
              }),
                window.removeEventListener("scroll", this.onWindowScroll);
            });
        }
        handleScroll(t) {
          let e = this.scrollPositions.get(t);
          if (!e) return;
          let i = t === window,
            n = i
              ? { x: window.scrollX, y: window.scrollY }
              : { x: t.scrollLeft, y: t.scrollTop },
            s = { x: n.x - e.x, y: n.y - e.y };
          (0 !== s.x || 0 !== s.y) &&
            (i
              ? this.lastMoveEventInfo &&
                ((this.lastMoveEventInfo.point.x += s.x),
                (this.lastMoveEventInfo.point.y += s.y))
              : this.history.length > 0 &&
                ((this.history[0].x -= s.x), (this.history[0].y -= s.y)),
            this.scrollPositions.set(t, n),
            tM.update(this.updatePoint, !0));
        }
        updateHandlers(t) {
          this.handlers = t;
        }
        end() {
          this.removeListeners && this.removeListeners(),
            this.removeScrollListeners && this.removeScrollListeners(),
            this.scrollPositions.clear(),
            tk(this.updatePoint);
        }
      }
      function nQ(t, e) {
        return e ? { point: e(t.point) } : t;
      }
      function nJ(t, e) {
        return { x: t.x - e.x, y: t.y - e.y };
      }
      function n0({ point: t }, e) {
        return {
          point: t,
          delta: nJ(t, n1(e)),
          offset: nJ(t, e[0]),
          velocity: (function (t, e) {
            if (t.length < 2) return { x: 0, y: 0 };
            let i = t.length - 1,
              n = null,
              s = n1(t);
            for (
              ;
              i >= 0 && ((n = t[i]), !(s.timestamp - n.timestamp > ic(0.1)));

            )
              i--;
            if (!n) return { x: 0, y: 0 };
            let r = (s.timestamp - n.timestamp) / 1e3;
            if (0 === r) return { x: 0, y: 0 };
            let o = { x: (s.x - n.x) / r, y: (s.y - n.y) / r };
            return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
          })(e, 0.1),
        };
      }
      function n1(t) {
        return t[t.length - 1];
      }
      function n3(t, e, i) {
        return {
          min: void 0 !== e ? t.min + e : void 0,
          max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0,
        };
      }
      function n2(t, e) {
        let i = e.min - t.min,
          n = e.max - t.max;
        return (
          e.max - e.min < t.max - t.min && ([i, n] = [n, i]), { min: i, max: n }
        );
      }
      function n5(t, e, i) {
        return { min: n4(t, e), max: n4(t, i) };
      }
      function n4(t, e) {
        return "number" == typeof t ? t : t[e] || 0;
      }
      let n9 = new WeakMap();
      class n8 {
        constructor(t) {
          (this.openDragLock = null),
            (this.isDragging = !1),
            (this.currentDirection = null),
            (this.originPoint = { x: 0, y: 0 }),
            (this.constraints = !1),
            (this.hasMutatedConstraints = !1),
            (this.elastic = H()),
            (this.latestPointerEvent = null),
            (this.latestPanInfo = null),
            (this.visualElement = t);
        }
        start(t, { snapToCursor: e = !1, distanceThreshold: i } = {}) {
          let { presenceContext: n } = this.visualElement;
          if (n && !1 === n.isPresent) return;
          let s = (t) => {
              e
                ? (this.stopAnimation(), this.snapToCursor(nX(t).point))
                : this.pauseAnimation();
            },
            r = (t, e) => {
              this.stopAnimation();
              let {
                drag: i,
                dragPropagation: n,
                onDragStart: s,
              } = this.getProps();
              if (
                i &&
                !n &&
                (this.openDragLock && this.openDragLock(),
                (this.openDragLock = (function (t) {
                  if ("x" === t || "y" === t)
                    if (nF[t]) return null;
                    else
                      return (
                        (nF[t] = !0),
                        () => {
                          nF[t] = !1;
                        }
                      );
                  return nF.x || nF.y
                    ? null
                    : ((nF.x = nF.y = !0),
                      () => {
                        nF.x = nF.y = !1;
                      });
                })(i)),
                !this.openDragLock)
              )
                return;
              (this.latestPointerEvent = t),
                (this.latestPanInfo = e),
                (this.isDragging = !0),
                (this.currentDirection = null),
                this.resolveConstraints(),
                this.visualElement.projection &&
                  ((this.visualElement.projection.isAnimationBlocked = !0),
                  (this.visualElement.projection.target = void 0)),
                nL((t) => {
                  let e = this.getAxisMotionValue(t).get() || 0;
                  if (w.test(e)) {
                    let { projection: i } = this.visualElement;
                    if (i && i.layout) {
                      let n = i.layout.layoutBox[t];
                      n && (e = nI(n) * (parseFloat(e) / 100));
                    }
                  }
                  this.originPoint[t] = e;
                }),
                s && tM.postRender(() => s(t, e)),
                ih(this.visualElement, "transform");
              let { animationState: r } = this.visualElement;
              r && r.setActive("whileDrag", !0);
            },
            o = (t, e) => {
              (this.latestPointerEvent = t), (this.latestPanInfo = e);
              let {
                dragPropagation: i,
                dragDirectionLock: n,
                onDirectionLock: s,
                onDrag: r,
              } = this.getProps();
              if (!i && !this.openDragLock) return;
              let { offset: o } = e;
              if (n && null === this.currentDirection) {
                (this.currentDirection = (function (t, e = 10) {
                  let i = null;
                  return (
                    Math.abs(t.y) > e
                      ? (i = "y")
                      : Math.abs(t.x) > e && (i = "x"),
                    i
                  );
                })(o)),
                  null !== this.currentDirection &&
                    s &&
                    s(this.currentDirection);
                return;
              }
              this.updateAxis("x", e.point, o),
                this.updateAxis("y", e.point, o),
                this.visualElement.render(),
                r && r(t, e);
            },
            a = (t, e) => {
              (this.latestPointerEvent = t),
                (this.latestPanInfo = e),
                this.stop(t, e),
                (this.latestPointerEvent = null),
                (this.latestPanInfo = null);
            },
            l = () =>
              nL(
                (t) =>
                  "paused" === this.getAnimationState(t) &&
                  this.getAxisMotionValue(t).animation?.play()
              ),
            { dragSnapToOrigin: u } = this.getProps();
          this.panSession = new nZ(
            t,
            {
              onSessionStart: s,
              onStart: r,
              onMove: o,
              onSessionEnd: a,
              resumeAnimation: l,
            },
            {
              transformPagePoint: this.visualElement.getTransformPagePoint(),
              dragSnapToOrigin: u,
              distanceThreshold: i,
              contextWindow: nK(this.visualElement),
              element: this.visualElement.current,
            }
          );
        }
        stop(t, e) {
          let i = t || this.latestPointerEvent,
            n = e || this.latestPanInfo,
            s = this.isDragging;
          if ((this.cancel(), !s || !n || !i)) return;
          let { velocity: r } = n;
          this.startAnimation(r);
          let { onDragEnd: o } = this.getProps();
          o && tM.postRender(() => o(i, n));
        }
        cancel() {
          this.isDragging = !1;
          let { projection: t, animationState: e } = this.visualElement;
          t && (t.isAnimationBlocked = !1), this.endPanSession();
          let { dragPropagation: i } = this.getProps();
          !i &&
            this.openDragLock &&
            (this.openDragLock(), (this.openDragLock = null)),
            e && e.setActive("whileDrag", !1);
        }
        endPanSession() {
          this.panSession && this.panSession.end(), (this.panSession = void 0);
        }
        updateAxis(t, e, i) {
          let { drag: n } = this.getProps();
          if (!i || !n6(t, n, this.currentDirection)) return;
          let s = this.getAxisMotionValue(t),
            r = this.originPoint[t] + i[t];
          this.constraints &&
            this.constraints[t] &&
            (r = (function (t, { min: e, max: i }, n) {
              return (
                void 0 !== e && t < e
                  ? (t = n ? ex(e, t, n.min) : Math.max(t, e))
                  : void 0 !== i &&
                    t > i &&
                    (t = n ? ex(i, t, n.max) : Math.min(t, i)),
                t
              );
            })(r, this.constraints[t], this.elastic[t])),
            s.set(r);
        }
        resolveConstraints() {
          let { dragConstraints: t, dragElastic: e } = this.getProps(),
            i =
              this.visualElement.projection &&
              !this.visualElement.projection.layout
                ? this.visualElement.projection.measure(!1)
                : this.visualElement.projection?.layout,
            n = this.constraints;
          t && ii(t)
            ? this.constraints ||
              (this.constraints = this.resolveRefConstraints())
            : t && i
            ? (this.constraints = (function (
                t,
                { top: e, left: i, bottom: n, right: s }
              ) {
                return { x: n3(t.x, i, s), y: n3(t.y, e, n) };
              })(i.layoutBox, t))
            : (this.constraints = !1),
            (this.elastic = (function (t = 0.35) {
              return (
                !1 === t ? (t = 0) : !0 === t && (t = 0.35),
                { x: n5(t, "left", "right"), y: n5(t, "top", "bottom") }
              );
            })(e)),
            n !== this.constraints &&
              i &&
              this.constraints &&
              !this.hasMutatedConstraints &&
              nL((t) => {
                !1 !== this.constraints &&
                  this.getAxisMotionValue(t) &&
                  (this.constraints[t] = (function (t, e) {
                    let i = {};
                    return (
                      void 0 !== e.min && (i.min = e.min - t.min),
                      void 0 !== e.max && (i.max = e.max - t.min),
                      i
                    );
                  })(i.layoutBox[t], this.constraints[t]));
              });
        }
        resolveRefConstraints() {
          var t;
          let { dragConstraints: e, onMeasureDragConstraints: i } =
            this.getProps();
          if (!e || !ii(e)) return !1;
          let n = e.current;
          tt(
            null !== n,
            "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
            "drag-constraints-ref"
          );
          let { projection: s } = this.visualElement;
          if (!s || !s.layout) return !1;
          let r = (function (t, e, i) {
              let n = eI(t, i),
                { scroll: s } = e;
              return s && (ej(n.x, s.offset.x), ej(n.y, s.offset.y)), n;
            })(n, s.root, this.visualElement.getTransformPagePoint()),
            o =
              ((t = s.layout.layoutBox), { x: n2(t.x, r.x), y: n2(t.y, r.y) });
          if (i) {
            let t = i(
              (function ({ x: t, y: e }) {
                return { top: e.min, right: t.max, bottom: e.max, left: t.min };
              })(o)
            );
            (this.hasMutatedConstraints = !!t), t && (o = eA(t));
          }
          return o;
        }
        startAnimation(t) {
          let {
              drag: e,
              dragMomentum: i,
              dragElastic: n,
              dragTransition: s,
              dragSnapToOrigin: r,
              onDragTransitionEnd: o,
            } = this.getProps(),
            a = this.constraints || {};
          return Promise.all(
            nL((o) => {
              if (!n6(o, e, this.currentDirection)) return;
              let l = (a && a[o]) || {};
              r && (l = { min: 0, max: 0 });
              let u = {
                type: "inertia",
                velocity: i ? t[o] : 0,
                bounceStiffness: n ? 200 : 1e6,
                bounceDamping: n ? 40 : 1e7,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...s,
                ...l,
              };
              return this.startAxisValueAnimation(o, u);
            })
          ).then(o);
        }
        startAxisValueAnimation(t, e) {
          let i = this.getAxisMotionValue(t);
          return (
            ih(this.visualElement, t),
            i.start(nS(t, i, 0, e, this.visualElement, !1))
          );
        }
        stopAnimation() {
          nL((t) => this.getAxisMotionValue(t).stop());
        }
        pauseAnimation() {
          nL((t) => this.getAxisMotionValue(t).animation?.pause());
        }
        getAnimationState(t) {
          return this.getAxisMotionValue(t).animation?.state;
        }
        getAxisMotionValue(t) {
          let e = `_drag${t.toUpperCase()}`,
            i = this.visualElement.getProps();
          return (
            i[e] ||
            this.visualElement.getValue(
              t,
              (i.initial ? i.initial[t] : void 0) || 0
            )
          );
        }
        snapToCursor(t) {
          nL((e) => {
            let { drag: i } = this.getProps();
            if (!n6(e, i, this.currentDirection)) return;
            let { projection: n } = this.visualElement,
              s = this.getAxisMotionValue(e);
            if (n && n.layout) {
              let { min: i, max: r } = n.layout.layoutBox[e],
                o = s.get() || 0;
              s.set(t[e] - ex(i, r, 0.5) + o);
            }
          });
        }
        scalePositionWithinConstraints() {
          if (!this.visualElement.current) return;
          let { drag: t, dragConstraints: e } = this.getProps(),
            { projection: i } = this.visualElement;
          if (!ii(e) || !i || !this.constraints) return;
          this.stopAnimation();
          let n = { x: 0, y: 0 };
          nL((t) => {
            let e = this.getAxisMotionValue(t);
            if (e && !1 !== this.constraints) {
              let i = e.get();
              n[t] = (function (t, e) {
                let i = 0.5,
                  n = nI(t),
                  s = nI(e);
                return (
                  s > n
                    ? (i = i2(e.min, e.max - n, t.min))
                    : n > s && (i = i2(t.min, t.max - s, e.min)),
                  o(0, 1, i)
                );
              })({ min: i, max: i }, this.constraints[t]);
            }
          });
          let { transformTemplate: s } = this.visualElement.getProps();
          (this.visualElement.current.style.transform = s ? s({}, "") : "none"),
            i.root && i.root.updateScroll(),
            i.updateLayout(),
            this.resolveConstraints(),
            nL((e) => {
              if (!n6(e, t, null)) return;
              let i = this.getAxisMotionValue(e),
                { min: s, max: r } = this.constraints[e];
              i.set(ex(s, r, n[e]));
            });
        }
        addListeners() {
          if (!this.visualElement.current) return;
          n9.set(this.visualElement, this);
          let t = this.visualElement.current,
            e = nH(t, "pointerdown", (e) => {
              let { drag: i, dragListener: n = !0 } = this.getProps(),
                s = e.target,
                r = s !== t && n$(s);
              i && n && !r && this.start(e);
            }),
            i = () => {
              let { dragConstraints: t } = this.getProps();
              ii(t) &&
                t.current &&
                (this.constraints = this.resolveRefConstraints());
            },
            { projection: n } = this.visualElement,
            s = n.addEventListener("measure", i);
          n && !n.layout && (n.root && n.root.updateScroll(), n.updateLayout()),
            tM.read(i);
          let r = nW(window, "resize", () =>
              this.scalePositionWithinConstraints()
            ),
            o = n.addEventListener(
              "didUpdate",
              ({ delta: t, hasLayoutChanged: e }) => {
                this.isDragging &&
                  e &&
                  (nL((e) => {
                    let i = this.getAxisMotionValue(e);
                    i &&
                      ((this.originPoint[e] += t[e].translate),
                      i.set(i.get() + t[e].translate));
                  }),
                  this.visualElement.render());
              }
            );
          return () => {
            r(), e(), s(), o && o();
          };
        }
        getProps() {
          let t = this.visualElement.getProps(),
            {
              drag: e = !1,
              dragDirectionLock: i = !1,
              dragPropagation: n = !1,
              dragConstraints: s = !1,
              dragElastic: r = 0.35,
              dragMomentum: o = !0,
            } = t;
          return {
            ...t,
            drag: e,
            dragDirectionLock: i,
            dragPropagation: n,
            dragConstraints: s,
            dragElastic: r,
            dragMomentum: o,
          };
        }
      }
      function n6(t, e, i) {
        return (!0 === e || e === t) && (null === i || i === t);
      }
      class n7 extends io {
        constructor(t) {
          super(t),
            (this.removeGroupControls = tT),
            (this.removeListeners = tT),
            (this.controls = new n8(t));
        }
        mount() {
          let { dragControls: t } = this.node.getProps();
          t && (this.removeGroupControls = t.subscribe(this.controls)),
            (this.removeListeners = this.controls.addListeners() || tT);
        }
        update() {
          let { dragControls: t } = this.node.getProps(),
            { dragControls: e } = this.node.prevProps || {};
          t !== e &&
            (this.removeGroupControls(),
            t && (this.removeGroupControls = t.subscribe(this.controls)));
        }
        unmount() {
          this.removeGroupControls(),
            this.removeListeners(),
            this.controls.isDragging || this.controls.endPanSession();
        }
      }
      let st = (t) => (e, i) => {
        t && tM.postRender(() => t(e, i));
      };
      class se extends io {
        constructor() {
          super(...arguments), (this.removePointerDownListener = tT);
        }
        onPointerDown(t) {
          this.session = new nZ(t, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: nK(this.node),
          });
        }
        createPanHandlers() {
          let {
            onPanSessionStart: t,
            onPanStart: e,
            onPan: i,
            onPanEnd: n,
          } = this.node.getProps();
          return {
            onSessionStart: st(t),
            onStart: st(e),
            onMove: i,
            onEnd: (t, e) => {
              delete this.session, n && tM.postRender(() => n(t, e));
            },
          };
        }
        mount() {
          this.removePointerDownListener = nH(
            this.node.current,
            "pointerdown",
            (t) => this.onPointerDown(t)
          );
        }
        update() {
          this.session && this.session.updateHandlers(this.createPanHandlers());
        }
        unmount() {
          this.removePointerDownListener(), this.session && this.session.end();
        }
      }
      let si = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
      var sn = i(3885);
      let ss = !1;
      class sr extends eB.Component {
        componentDidMount() {
          let {
              visualElement: t,
              layoutGroup: e,
              switchLayoutGroup: i,
              layoutId: n,
            } = this.props,
            { projection: s } = t;
          s &&
            (e.group && e.group.add(s),
            i && i.register && n && i.register(s),
            ss && s.root.didUpdate(),
            s.addEventListener("animationComplete", () => {
              this.safeToRemove();
            }),
            s.setOptions({
              ...s.options,
              layoutDependency: this.props.layoutDependency,
              onExitComplete: () => this.safeToRemove(),
            })),
            (si.hasEverUpdated = !0);
        }
        getSnapshotBeforeUpdate(t) {
          let {
              layoutDependency: e,
              visualElement: i,
              drag: n,
              isPresent: s,
            } = this.props,
            { projection: r } = i;
          return (
            r &&
              ((r.isPresent = s),
              t.layoutDependency !== e &&
                r.setOptions({ ...r.options, layoutDependency: e }),
              (ss = !0),
              n || t.layoutDependency !== e || void 0 === e || t.isPresent !== s
                ? r.willUpdate()
                : this.safeToRemove(),
              t.isPresent !== s &&
                (s
                  ? r.promote()
                  : r.relegate() ||
                    tM.postRender(() => {
                      let t = r.getStack();
                      (t && t.members.length) || this.safeToRemove();
                    }))),
            null
          );
        }
        componentDidUpdate() {
          let { projection: t } = this.props.visualElement;
          t &&
            (t.root.didUpdate(),
            tX.postRender(() => {
              !t.currentAnimation && t.isLead() && this.safeToRemove();
            }));
        }
        componentWillUnmount() {
          let {
              visualElement: t,
              layoutGroup: e,
              switchLayoutGroup: i,
            } = this.props,
            { projection: n } = t;
          (ss = !0),
            n &&
              (n.scheduleCheckAfterUnmount(),
              e && e.group && e.group.remove(n),
              i && i.deregister && i.deregister(n));
        }
        safeToRemove() {
          let { safeToRemove: t } = this.props;
          t && t();
        }
        render() {
          return null;
        }
      }
      function so(t) {
        let [e, i] = (0, sn.xQ)(),
          n = (0, eB.useContext)(ez.L);
        return (0, eU.jsx)(sr, {
          ...t,
          layoutGroup: n,
          switchLayoutGroup: (0, eB.useContext)(ie),
          isPresent: e,
          safeToRemove: i,
        });
      }
      var sa = i(7594);
      function sl(t) {
        return (0, sa.G)(t) && "ownerSVGElement" in t;
      }
      let su = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
        sh = su.length,
        sc = (t) => ("string" == typeof t ? parseFloat(t) : t),
        sd = (t) => "number" == typeof t || S.test(t);
      function sp(t, e) {
        return void 0 !== t[e] ? t[e] : t.borderRadius;
      }
      let sm = sy(0, 0.5, iQ),
        sf = sy(0.5, 0.95, tT);
      function sy(t, e, i) {
        return (n) => (n < t ? 0 : n > e ? 1 : i(i2(t, e, n)));
      }
      function sg(t, e) {
        (t.min = e.min), (t.max = e.max);
      }
      function sv(t, e) {
        sg(t.x, e.x), sg(t.y, e.y);
      }
      function sx(t, e) {
        (t.translate = e.translate),
          (t.scale = e.scale),
          (t.originPoint = e.originPoint),
          (t.origin = e.origin);
      }
      function sw(t, e, i, n, s) {
        return (
          (t -= e),
          (t = n + (1 / i) * (t - n)),
          void 0 !== s && (t = n + (1 / s) * (t - n)),
          t
        );
      }
      function sS(t, e, [i, n, s], r, o) {
        !(function (t, e = 0, i = 1, n = 0.5, s, r = t, o = t) {
          if (
            (w.test(e) &&
              ((e = parseFloat(e)), (e = ex(o.min, o.max, e / 100) - o.min)),
            "number" != typeof e)
          )
            return;
          let a = ex(r.min, r.max, n);
          t === r && (a -= e),
            (t.min = sw(t.min, e, i, a, s)),
            (t.max = sw(t.max, e, i, a, s));
        })(t, e[i], e[n], e[s], e.scale, r, o);
      }
      let sb = ["x", "scaleX", "originX"],
        sT = ["y", "scaleY", "originY"];
      function sP(t, e, i, n) {
        sS(t.x, e, sb, i ? i.x : void 0, n ? n.x : void 0),
          sS(t.y, e, sT, i ? i.y : void 0, n ? n.y : void 0);
      }
      function sA(t) {
        return 0 === t.translate && 1 === t.scale;
      }
      function sE(t) {
        return sA(t.x) && sA(t.y);
      }
      function sC(t, e) {
        return t.min === e.min && t.max === e.max;
      }
      function sM(t, e) {
        return (
          Math.round(t.min) === Math.round(e.min) &&
          Math.round(t.max) === Math.round(e.max)
        );
      }
      function sk(t, e) {
        return sM(t.x, e.x) && sM(t.y, e.y);
      }
      function sV(t) {
        return nI(t.x) / nI(t.y);
      }
      function sR(t, e) {
        return (
          t.translate === e.translate &&
          t.scale === e.scale &&
          t.originPoint === e.originPoint
        );
      }
      class sD {
        constructor() {
          this.members = [];
        }
        add(t) {
          t$(this.members, t), t.scheduleRender();
        }
        remove(t) {
          if (
            (tW(this.members, t),
            t === this.prevLead && (this.prevLead = void 0),
            t === this.lead)
          ) {
            let t = this.members[this.members.length - 1];
            t && this.promote(t);
          }
        }
        relegate(t) {
          let e,
            i = this.members.findIndex((e) => t === e);
          if (0 === i) return !1;
          for (let t = i; t >= 0; t--) {
            let i = this.members[t];
            if (!1 !== i.isPresent) {
              e = i;
              break;
            }
          }
          return !!e && (this.promote(e), !0);
        }
        promote(t, e) {
          let i = this.lead;
          if (t !== i && ((this.prevLead = i), (this.lead = t), t.show(), i)) {
            i.instance && i.scheduleRender(), t.scheduleRender();
            let n = i.options.layoutDependency,
              s = t.options.layoutDependency;
            (void 0 === n || void 0 === s || n !== s) &&
              ((t.resumeFrom = i),
              e && (t.resumeFrom.preserveOpacity = !0),
              i.snapshot &&
                ((t.snapshot = i.snapshot),
                (t.snapshot.latestValues =
                  i.animationValues || i.latestValues)),
              t.root && t.root.isUpdating && (t.isLayoutDirty = !0));
            let { crossfade: r } = t.options;
            !1 === r && i.hide();
          }
        }
        exitAnimationComplete() {
          this.members.forEach((t) => {
            let { options: e, resumingFrom: i } = t;
            e.onExitComplete && e.onExitComplete(),
              i && i.options.onExitComplete && i.options.onExitComplete();
          });
        }
        scheduleRender() {
          this.members.forEach((t) => {
            t.instance && t.scheduleRender(!1);
          });
        }
        removeLeadSnapshot() {
          this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
        }
      }
      let sj = (t, e) => t.depth - e.depth;
      class sF {
        constructor() {
          (this.children = []), (this.isDirty = !1);
        }
        add(t) {
          t$(this.children, t), (this.isDirty = !0);
        }
        remove(t) {
          tW(this.children, t), (this.isDirty = !0);
        }
        forEach(t) {
          this.isDirty && this.children.sort(sj),
            (this.isDirty = !1),
            this.children.forEach(t);
        }
      }
      let sL = {
          nodes: 0,
          calculatedTargetDeltas: 0,
          calculatedProjections: 0,
        },
        sI = ["", "X", "Y", "Z"],
        s_ = 0;
      function sB(t, e, i, n) {
        let { latestValues: s } = e;
        s[t] && ((i[t] = s[t]), e.setStaticValue(t, 0), n && (n[t] = 0));
      }
      function sO({
        attachResizeListener: t,
        defaultParent: e,
        measureScroll: i,
        checkIsScrollRoot: n,
        resetTransform: s,
      }) {
        return class {
          constructor(t = {}, i = e?.()) {
            (this.id = s_++),
              (this.animationId = 0),
              (this.animationCommitId = 0),
              (this.children = new Set()),
              (this.options = {}),
              (this.isTreeAnimating = !1),
              (this.isAnimationBlocked = !1),
              (this.isLayoutDirty = !1),
              (this.isProjectionDirty = !1),
              (this.isSharedProjectionDirty = !1),
              (this.isTransformDirty = !1),
              (this.updateManuallyBlocked = !1),
              (this.updateBlockedByResize = !1),
              (this.isUpdating = !1),
              (this.isSVG = !1),
              (this.needsReset = !1),
              (this.shouldResetTransform = !1),
              (this.hasCheckedOptimisedAppear = !1),
              (this.treeScale = { x: 1, y: 1 }),
              (this.eventHandlers = new Map()),
              (this.hasTreeAnimated = !1),
              (this.layoutVersion = 0),
              (this.updateScheduled = !1),
              (this.scheduleUpdate = () => this.update()),
              (this.projectionUpdateScheduled = !1),
              (this.checkUpdateFailed = () => {
                this.isUpdating &&
                  ((this.isUpdating = !1), this.clearAllSnapshots());
              }),
              (this.updateProjection = () => {
                (this.projectionUpdateScheduled = !1),
                  tE.value &&
                    (sL.nodes =
                      sL.calculatedTargetDeltas =
                      sL.calculatedProjections =
                        0),
                  this.nodes.forEach(sz),
                  this.nodes.forEach(sq),
                  this.nodes.forEach(sG),
                  this.nodes.forEach(s$),
                  tE.addProjectionMetrics && tE.addProjectionMetrics(sL);
              }),
              (this.resolvedRelativeTargetAt = 0),
              (this.linkedParentVersion = 0),
              (this.hasProjected = !1),
              (this.isVisible = !0),
              (this.animationProgress = 0),
              (this.sharedNodes = new Map()),
              (this.latestValues = t),
              (this.root = i ? i.root || i : this),
              (this.path = i ? [...i.path, i] : []),
              (this.parent = i),
              (this.depth = i ? i.depth + 1 : 0);
            for (let t = 0; t < this.path.length; t++)
              this.path[t].shouldResetTransform = !0;
            this.root === this && (this.nodes = new sF());
          }
          addEventListener(t, e) {
            return (
              this.eventHandlers.has(t) || this.eventHandlers.set(t, new tY()),
              this.eventHandlers.get(t).add(e)
            );
          }
          notifyListeners(t, ...e) {
            let i = this.eventHandlers.get(t);
            i && i.notify(...e);
          }
          hasListeners(t) {
            return this.eventHandlers.has(t);
          }
          mount(e) {
            if (this.instance) return;
            (this.isSVG = sl(e) && !(sl(e) && "svg" === e.tagName)),
              (this.instance = e);
            let { layoutId: i, layout: n, visualElement: s } = this.options;
            if (
              (s && !s.current && s.mount(e),
              this.root.nodes.add(this),
              this.parent && this.parent.children.add(this),
              this.root.hasTreeAnimated &&
                (n || i) &&
                (this.isLayoutDirty = !0),
              t)
            ) {
              let i,
                n = 0,
                s = () => (this.root.updateBlockedByResize = !1);
              tM.read(() => {
                n = window.innerWidth;
              }),
                t(e, () => {
                  let t = window.innerWidth;
                  t !== n &&
                    ((n = t),
                    (this.root.updateBlockedByResize = !0),
                    i && i(),
                    (i = (function (t, e) {
                      let i = tK.now(),
                        n = ({ timestamp: e }) => {
                          let s = e - i;
                          s >= 250 && (tk(n), t(s - 250));
                        };
                      return tM.setup(n, !0), () => tk(n);
                    })(s, 250)),
                    si.hasAnimatedSinceResize &&
                      ((si.hasAnimatedSinceResize = !1),
                      this.nodes.forEach(sK)));
                });
            }
            i && this.root.registerSharedNode(i, this),
              !1 !== this.options.animate &&
                s &&
                (i || n) &&
                this.addEventListener(
                  "didUpdate",
                  ({
                    delta: t,
                    hasLayoutChanged: e,
                    hasRelativeLayoutChanged: i,
                    layout: n,
                  }) => {
                    if (this.isTreeAnimationBlocked()) {
                      (this.target = void 0), (this.relativeTarget = void 0);
                      return;
                    }
                    let r =
                        this.options.transition ||
                        s.getDefaultTransition() ||
                        s3,
                      {
                        onLayoutAnimationStart: o,
                        onLayoutAnimationComplete: a,
                      } = s.getProps(),
                      l = !this.targetLayout || !sk(this.targetLayout, n),
                      u = !e && i;
                    if (
                      this.options.layoutRoot ||
                      this.resumeFrom ||
                      u ||
                      (e && (l || !this.currentAnimation))
                    ) {
                      this.resumeFrom &&
                        ((this.resumingFrom = this.resumeFrom),
                        (this.resumingFrom.resumingFrom = void 0));
                      let e = { ...il(r, "layout"), onPlay: o, onComplete: a };
                      (s.shouldReduceMotion || this.options.layoutRoot) &&
                        ((e.delay = 0), (e.type = !1)),
                        this.startAnimation(e),
                        this.setAnimationOrigin(t, u);
                    } else
                      e || sK(this),
                        this.isLead() &&
                          this.options.onExitComplete &&
                          this.options.onExitComplete();
                    this.targetLayout = n;
                  }
                );
          }
          unmount() {
            this.options.layoutId && this.willUpdate(),
              this.root.nodes.remove(this);
            let t = this.getStack();
            t && t.remove(this),
              this.parent && this.parent.children.delete(this),
              (this.instance = void 0),
              this.eventHandlers.clear(),
              tk(this.updateProjection);
          }
          blockUpdate() {
            this.updateManuallyBlocked = !0;
          }
          unblockUpdate() {
            this.updateManuallyBlocked = !1;
          }
          isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize;
          }
          isTreeAnimationBlocked() {
            return (
              this.isAnimationBlocked ||
              (this.parent && this.parent.isTreeAnimationBlocked()) ||
              !1
            );
          }
          startUpdate() {
            !this.isUpdateBlocked() &&
              ((this.isUpdating = !0),
              this.nodes && this.nodes.forEach(sZ),
              this.animationId++);
          }
          getTransformTemplate() {
            let { visualElement: t } = this.options;
            return t && t.getProps().transformTemplate;
          }
          willUpdate(t = !0) {
            if (
              ((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())
            ) {
              this.options.onExitComplete && this.options.onExitComplete();
              return;
            }
            if (
              (window.MotionCancelOptimisedAnimation &&
                !this.hasCheckedOptimisedAppear &&
                (function t(e) {
                  if (((e.hasCheckedOptimisedAppear = !0), e.root === e))
                    return;
                  let { visualElement: i } = e.options;
                  if (!i) return;
                  let n = i.props[it];
                  if (window.MotionHasOptimisedAnimation(n, "transform")) {
                    let { layout: t, layoutId: i } = e.options;
                    window.MotionCancelOptimisedAnimation(
                      n,
                      "transform",
                      tM,
                      !(t || i)
                    );
                  }
                  let { parent: s } = e;
                  s && !s.hasCheckedOptimisedAppear && t(s);
                })(this),
              this.root.isUpdating || this.root.startUpdate(),
              this.isLayoutDirty)
            )
              return;
            this.isLayoutDirty = !0;
            for (let t = 0; t < this.path.length; t++) {
              let e = this.path[t];
              (e.shouldResetTransform = !0),
                e.updateScroll("snapshot"),
                e.options.layoutRoot && e.willUpdate(!1);
            }
            let { layoutId: e, layout: i } = this.options;
            if (void 0 === e && !i) return;
            let n = this.getTransformTemplate();
            (this.prevTransformTemplateValue = n
              ? n(this.latestValues, "")
              : void 0),
              this.updateSnapshot(),
              t && this.notifyListeners("willUpdate");
          }
          update() {
            if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
              this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(sY);
              return;
            }
            if (this.animationId <= this.animationCommitId)
              return void this.nodes.forEach(sX);
            (this.animationCommitId = this.animationId),
              this.isUpdating
                ? ((this.isUpdating = !1),
                  this.nodes.forEach(sH),
                  this.nodes.forEach(sN),
                  this.nodes.forEach(sU))
                : this.nodes.forEach(sX),
              this.clearAllSnapshots();
            let t = tK.now();
            (tV.delta = o(0, 1e3 / 60, t - tV.timestamp)),
              (tV.timestamp = t),
              (tV.isProcessing = !0),
              tR.update.process(tV),
              tR.preRender.process(tV),
              tR.render.process(tV),
              (tV.isProcessing = !1);
          }
          didUpdate() {
            this.updateScheduled ||
              ((this.updateScheduled = !0), tX.read(this.scheduleUpdate));
          }
          clearAllSnapshots() {
            this.nodes.forEach(sW), this.sharedNodes.forEach(sQ);
          }
          scheduleUpdateProjection() {
            this.projectionUpdateScheduled ||
              ((this.projectionUpdateScheduled = !0),
              tM.preRender(this.updateProjection, !1, !0));
          }
          scheduleCheckAfterUnmount() {
            tM.postRender(() => {
              this.isLayoutDirty
                ? this.root.didUpdate()
                : this.root.checkUpdateFailed();
            });
          }
          updateSnapshot() {
            !this.snapshot &&
              this.instance &&
              ((this.snapshot = this.measure()),
              !this.snapshot ||
                nI(this.snapshot.measuredBox.x) ||
                nI(this.snapshot.measuredBox.y) ||
                (this.snapshot = void 0));
          }
          updateLayout() {
            if (
              !this.instance ||
              (this.updateScroll(),
              !(this.options.alwaysMeasureLayout && this.isLead()) &&
                !this.isLayoutDirty)
            )
              return;
            if (this.resumeFrom && !this.resumeFrom.instance)
              for (let t = 0; t < this.path.length; t++)
                this.path[t].updateScroll();
            let t = this.layout;
            (this.layout = this.measure(!1)),
              this.layoutVersion++,
              (this.layoutCorrected = H()),
              (this.isLayoutDirty = !1),
              (this.projectionDelta = void 0),
              this.notifyListeners("measure", this.layout.layoutBox);
            let { visualElement: e } = this.options;
            e &&
              e.notify(
                "LayoutMeasure",
                this.layout.layoutBox,
                t ? t.layoutBox : void 0
              );
          }
          updateScroll(t = "measure") {
            let e = !!(this.options.layoutScroll && this.instance);
            if (
              (this.scroll &&
                this.scroll.animationId === this.root.animationId &&
                this.scroll.phase === t &&
                (e = !1),
              e && this.instance)
            ) {
              let e = n(this.instance);
              this.scroll = {
                animationId: this.root.animationId,
                phase: t,
                isRoot: e,
                offset: i(this.instance),
                wasRoot: this.scroll ? this.scroll.isRoot : e,
              };
            }
          }
          resetTransform() {
            if (!s) return;
            let t =
                this.isLayoutDirty ||
                this.shouldResetTransform ||
                this.options.alwaysMeasureLayout,
              e = this.projectionDelta && !sE(this.projectionDelta),
              i = this.getTransformTemplate(),
              n = i ? i(this.latestValues, "") : void 0,
              r = n !== this.prevTransformTemplateValue;
            t &&
              this.instance &&
              (e || eM(this.latestValues) || r) &&
              (s(this.instance, n),
              (this.shouldResetTransform = !1),
              this.scheduleRender());
          }
          measure(t = !0) {
            var e;
            let i = this.measurePageBox(),
              n = this.removeElementScroll(i);
            return (
              t && (n = this.removeTransform(n)),
              s4((e = n).x),
              s4(e.y),
              {
                animationId: this.root.animationId,
                measuredBox: i,
                layoutBox: n,
                latestValues: {},
                source: this.id,
              }
            );
          }
          measurePageBox() {
            let { visualElement: t } = this.options;
            if (!t) return H();
            let e = t.measureViewportBox();
            if (!(this.scroll?.wasRoot || this.path.some(s8))) {
              let { scroll: t } = this.root;
              t && (ej(e.x, t.offset.x), ej(e.y, t.offset.y));
            }
            return e;
          }
          removeElementScroll(t) {
            let e = H();
            if ((sv(e, t), this.scroll?.wasRoot)) return e;
            for (let i = 0; i < this.path.length; i++) {
              let n = this.path[i],
                { scroll: s, options: r } = n;
              n !== this.root &&
                s &&
                r.layoutScroll &&
                (s.wasRoot && sv(e, t),
                ej(e.x, s.offset.x),
                ej(e.y, s.offset.y));
            }
            return e;
          }
          applyTransform(t, e = !1) {
            let i = H();
            sv(i, t);
            for (let t = 0; t < this.path.length; t++) {
              let n = this.path[t];
              !e &&
                n.options.layoutScroll &&
                n.scroll &&
                n !== n.root &&
                eL(i, { x: -n.scroll.offset.x, y: -n.scroll.offset.y }),
                eM(n.latestValues) && eL(i, n.latestValues);
            }
            return eM(this.latestValues) && eL(i, this.latestValues), i;
          }
          removeTransform(t) {
            let e = H();
            sv(e, t);
            for (let t = 0; t < this.path.length; t++) {
              let i = this.path[t];
              if (!i.instance || !eM(i.latestValues)) continue;
              eC(i.latestValues) && i.updateSnapshot();
              let n = H();
              sv(n, i.measurePageBox()),
                sP(
                  e,
                  i.latestValues,
                  i.snapshot ? i.snapshot.layoutBox : void 0,
                  n
                );
            }
            return eM(this.latestValues) && sP(e, this.latestValues), e;
          }
          setTargetDelta(t) {
            (this.targetDelta = t),
              this.root.scheduleUpdateProjection(),
              (this.isProjectionDirty = !0);
          }
          setOptions(t) {
            this.options = {
              ...this.options,
              ...t,
              crossfade: void 0 === t.crossfade || t.crossfade,
            };
          }
          clearMeasurements() {
            (this.scroll = void 0),
              (this.layout = void 0),
              (this.snapshot = void 0),
              (this.prevTransformTemplateValue = void 0),
              (this.targetDelta = void 0),
              (this.target = void 0),
              (this.isLayoutDirty = !1);
          }
          forceRelativeParentToResolveTarget() {
            this.relativeParent &&
              this.relativeParent.resolvedRelativeTargetAt !== tV.timestamp &&
              this.relativeParent.resolveTargetDelta(!0);
          }
          resolveTargetDelta(t = !1) {
            let e = this.getLead();
            this.isProjectionDirty ||
              (this.isProjectionDirty = e.isProjectionDirty),
              this.isTransformDirty ||
                (this.isTransformDirty = e.isTransformDirty),
              this.isSharedProjectionDirty ||
                (this.isSharedProjectionDirty = e.isSharedProjectionDirty);
            let i = !!this.resumingFrom || this !== e;
            if (
              !(
                t ||
                (i && this.isSharedProjectionDirty) ||
                this.isProjectionDirty ||
                this.parent?.isProjectionDirty ||
                this.attemptToResolveRelativeTarget ||
                this.root.updateBlockedByResize
              )
            )
              return;
            let { layout: n, layoutId: s } = this.options;
            if (!this.layout || !(n || s)) return;
            this.resolvedRelativeTargetAt = tV.timestamp;
            let r = this.getClosestProjectingParent();
            if (
              (r &&
                this.linkedParentVersion !== r.layoutVersion &&
                !r.options.layoutRoot &&
                this.removeRelativeTarget(),
              this.targetDelta ||
                this.relativeTarget ||
                (r && r.layout
                  ? this.createRelativeTarget(
                      r,
                      this.layout.layoutBox,
                      r.layout.layoutBox
                    )
                  : this.removeRelativeTarget()),
              this.relativeTarget || this.targetDelta)
            ) {
              if (
                (this.target ||
                  ((this.target = H()), (this.targetWithTransforms = H())),
                this.relativeTarget &&
                  this.relativeTargetOrigin &&
                  this.relativeParent &&
                  this.relativeParent.target)
              ) {
                var o, a, l;
                this.forceRelativeParentToResolveTarget(),
                  (o = this.target),
                  (a = this.relativeTarget),
                  (l = this.relativeParent.target),
                  nO(o.x, a.x, l.x),
                  nO(o.y, a.y, l.y);
              } else
                this.targetDelta
                  ? (this.resumingFrom
                      ? (this.target = this.applyTransform(
                          this.layout.layoutBox
                        ))
                      : sv(this.target, this.layout.layoutBox),
                    eD(this.target, this.targetDelta))
                  : sv(this.target, this.layout.layoutBox);
              this.attemptToResolveRelativeTarget &&
                ((this.attemptToResolveRelativeTarget = !1),
                r &&
                !!r.resumingFrom == !!this.resumingFrom &&
                !r.options.layoutScroll &&
                r.target &&
                1 !== this.animationProgress
                  ? this.createRelativeTarget(r, this.target, r.target)
                  : (this.relativeParent = this.relativeTarget = void 0)),
                tE.value && sL.calculatedTargetDeltas++;
            }
          }
          getClosestProjectingParent() {
            if (
              !(
                !this.parent ||
                eC(this.parent.latestValues) ||
                ek(this.parent.latestValues)
              )
            )
              if (this.parent.isProjecting()) return this.parent;
              else return this.parent.getClosestProjectingParent();
          }
          isProjecting() {
            return !!(
              (this.relativeTarget ||
                this.targetDelta ||
                this.options.layoutRoot) &&
              this.layout
            );
          }
          createRelativeTarget(t, e, i) {
            (this.relativeParent = t),
              (this.linkedParentVersion = t.layoutVersion),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = H()),
              (this.relativeTargetOrigin = H()),
              nU(this.relativeTargetOrigin, e, i),
              sv(this.relativeTarget, this.relativeTargetOrigin);
          }
          removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0;
          }
          calcProjection() {
            let t = this.getLead(),
              e = !!this.resumingFrom || this !== t,
              i = !0;
            if (
              ((this.isProjectionDirty || this.parent?.isProjectionDirty) &&
                (i = !1),
              e &&
                (this.isSharedProjectionDirty || this.isTransformDirty) &&
                (i = !1),
              this.resolvedRelativeTargetAt === tV.timestamp && (i = !1),
              i)
            )
              return;
            let { layout: n, layoutId: s } = this.options;
            if (
              ((this.isTreeAnimating = !!(
                (this.parent && this.parent.isTreeAnimating) ||
                this.currentAnimation ||
                this.pendingAnimation
              )),
              this.isTreeAnimating ||
                (this.targetDelta = this.relativeTarget = void 0),
              !this.layout || !(n || s))
            )
              return;
            sv(this.layoutCorrected, this.layout.layoutBox);
            let r = this.treeScale.x,
              o = this.treeScale.y;
            !(function (t, e, i, n = !1) {
              let s,
                r,
                o = i.length;
              if (o) {
                e.x = e.y = 1;
                for (let a = 0; a < o; a++) {
                  r = (s = i[a]).projectionDelta;
                  let { visualElement: o } = s.options;
                  (!o ||
                    !o.props.style ||
                    "contents" !== o.props.style.display) &&
                    (n &&
                      s.options.layoutScroll &&
                      s.scroll &&
                      s !== s.root &&
                      eL(t, { x: -s.scroll.offset.x, y: -s.scroll.offset.y }),
                    r && ((e.x *= r.x.scale), (e.y *= r.y.scale), eD(t, r)),
                    n && eM(s.latestValues) && eL(t, s.latestValues));
                }
                e.x < 1.0000000000001 && e.x > 0.999999999999 && (e.x = 1),
                  e.y < 1.0000000000001 && e.y > 0.999999999999 && (e.y = 1);
              }
            })(this.layoutCorrected, this.treeScale, this.path, e),
              t.layout &&
                !t.target &&
                (1 !== this.treeScale.x || 1 !== this.treeScale.y) &&
                ((t.target = t.layout.layoutBox),
                (t.targetWithTransforms = H()));
            let { target: a } = t;
            if (!a) {
              this.prevProjectionDelta &&
                (this.createProjectionDeltas(), this.scheduleRender());
              return;
            }
            this.projectionDelta && this.prevProjectionDelta
              ? (sx(this.prevProjectionDelta.x, this.projectionDelta.x),
                sx(this.prevProjectionDelta.y, this.projectionDelta.y))
              : this.createProjectionDeltas(),
              nB(
                this.projectionDelta,
                this.layoutCorrected,
                a,
                this.latestValues
              ),
              (this.treeScale.x === r &&
                this.treeScale.y === o &&
                sR(this.projectionDelta.x, this.prevProjectionDelta.x) &&
                sR(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
                ((this.hasProjected = !0),
                this.scheduleRender(),
                this.notifyListeners("projectionUpdate", a)),
              tE.value && sL.calculatedProjections++;
          }
          hide() {
            this.isVisible = !1;
          }
          show() {
            this.isVisible = !0;
          }
          scheduleRender(t = !0) {
            if ((this.options.visualElement?.scheduleRender(), t)) {
              let t = this.getStack();
              t && t.scheduleRender();
            }
            this.resumingFrom &&
              !this.resumingFrom.instance &&
              (this.resumingFrom = void 0);
          }
          createProjectionDeltas() {
            (this.prevProjectionDelta = Y()),
              (this.projectionDelta = Y()),
              (this.projectionDeltaWithTransform = Y());
          }
          setAnimationOrigin(t, e = !1) {
            let i,
              n = this.snapshot,
              s = n ? n.latestValues : {},
              r = { ...this.latestValues },
              o = Y();
            (this.relativeParent && this.relativeParent.options.layoutRoot) ||
              (this.relativeTarget = this.relativeTargetOrigin = void 0),
              (this.attemptToResolveRelativeTarget = !e);
            let a = H(),
              l =
                (n ? n.source : void 0) !==
                (this.layout ? this.layout.source : void 0),
              u = this.getStack(),
              h = !u || u.members.length <= 1,
              c = !!(
                l &&
                !h &&
                !0 === this.options.crossfade &&
                !this.path.some(s1)
              );
            (this.animationProgress = 0),
              (this.mixTargetDelta = (e) => {
                let n = e / 1e3;
                if (
                  (sJ(o.x, t.x, n),
                  sJ(o.y, t.y, n),
                  this.setTargetDelta(o),
                  this.relativeTarget &&
                    this.relativeTargetOrigin &&
                    this.layout &&
                    this.relativeParent &&
                    this.relativeParent.layout)
                ) {
                  var u, d, p, m, f, y;
                  nU(
                    a,
                    this.layout.layoutBox,
                    this.relativeParent.layout.layoutBox
                  ),
                    (p = this.relativeTarget),
                    (m = this.relativeTargetOrigin),
                    (f = a),
                    (y = n),
                    s0(p.x, m.x, f.x, y),
                    s0(p.y, m.y, f.y, y),
                    i &&
                      ((u = this.relativeTarget),
                      (d = i),
                      sC(u.x, d.x) && sC(u.y, d.y)) &&
                      (this.isProjectionDirty = !1),
                    i || (i = H()),
                    sv(i, this.relativeTarget);
                }
                l &&
                  ((this.animationValues = r),
                  (function (t, e, i, n, s, r) {
                    s
                      ? ((t.opacity = ex(0, i.opacity ?? 1, sm(n))),
                        (t.opacityExit = ex(e.opacity ?? 1, 0, sf(n))))
                      : r &&
                        (t.opacity = ex(e.opacity ?? 1, i.opacity ?? 1, n));
                    for (let s = 0; s < sh; s++) {
                      let r = `border${su[s]}Radius`,
                        o = sp(e, r),
                        a = sp(i, r);
                      (void 0 !== o || void 0 !== a) &&
                        (o || (o = 0),
                        a || (a = 0),
                        0 === o || 0 === a || sd(o) === sd(a)
                          ? ((t[r] = Math.max(ex(sc(o), sc(a), n), 0)),
                            (w.test(a) || w.test(o)) && (t[r] += "%"))
                          : (t[r] = a));
                    }
                    (e.rotate || i.rotate) &&
                      (t.rotate = ex(e.rotate || 0, i.rotate || 0, n));
                  })(r, s, this.latestValues, n, c, h)),
                  this.root.scheduleUpdateProjection(),
                  this.scheduleRender(),
                  (this.animationProgress = n);
              }),
              this.mixTargetDelta(1e3 * !!this.options.layoutRoot);
          }
          startAnimation(t) {
            this.notifyListeners("animationStart"),
              this.currentAnimation?.stop(),
              this.resumingFrom?.currentAnimation?.stop(),
              this.pendingAnimation &&
                (tk(this.pendingAnimation), (this.pendingAnimation = void 0)),
              (this.pendingAnimation = tM.update(() => {
                (si.hasAnimatedSinceResize = !0),
                  im.layout++,
                  this.motionValue || (this.motionValue = tZ(0)),
                  (this.currentAnimation = (function (t, e, i) {
                    let n = K(t) ? t : tZ(t);
                    return n.start(nS("", n, e, i)), n.animation;
                  })(this.motionValue, [0, 1e3], {
                    ...t,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: (e) => {
                      this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e);
                    },
                    onStop: () => {
                      im.layout--;
                    },
                    onComplete: () => {
                      im.layout--,
                        t.onComplete && t.onComplete(),
                        this.completeAnimation();
                    },
                  })),
                  this.resumingFrom &&
                    (this.resumingFrom.currentAnimation =
                      this.currentAnimation),
                  (this.pendingAnimation = void 0);
              }));
          }
          completeAnimation() {
            this.resumingFrom &&
              ((this.resumingFrom.currentAnimation = void 0),
              (this.resumingFrom.preserveOpacity = void 0));
            let t = this.getStack();
            t && t.exitAnimationComplete(),
              (this.resumingFrom =
                this.currentAnimation =
                this.animationValues =
                  void 0),
              this.notifyListeners("animationComplete");
          }
          finishAnimation() {
            this.currentAnimation &&
              (this.mixTargetDelta && this.mixTargetDelta(1e3),
              this.currentAnimation.stop()),
              this.completeAnimation();
          }
          applyTransformsToTarget() {
            let t = this.getLead(),
              {
                targetWithTransforms: e,
                target: i,
                layout: n,
                latestValues: s,
              } = t;
            if (e && i && n) {
              if (
                this !== t &&
                this.layout &&
                n &&
                s9(
                  this.options.animationType,
                  this.layout.layoutBox,
                  n.layoutBox
                )
              ) {
                i = this.target || H();
                let e = nI(this.layout.layoutBox.x);
                (i.x.min = t.target.x.min), (i.x.max = i.x.min + e);
                let n = nI(this.layout.layoutBox.y);
                (i.y.min = t.target.y.min), (i.y.max = i.y.min + n);
              }
              sv(e, i),
                eL(e, s),
                nB(
                  this.projectionDeltaWithTransform,
                  this.layoutCorrected,
                  e,
                  s
                );
            }
          }
          registerSharedNode(t, e) {
            this.sharedNodes.has(t) || this.sharedNodes.set(t, new sD()),
              this.sharedNodes.get(t).add(e);
            let i = e.options.initialPromotionConfig;
            e.promote({
              transition: i ? i.transition : void 0,
              preserveFollowOpacity:
                i && i.shouldPreserveFollowOpacity
                  ? i.shouldPreserveFollowOpacity(e)
                  : void 0,
            });
          }
          isLead() {
            let t = this.getStack();
            return !t || t.lead === this;
          }
          getLead() {
            let { layoutId: t } = this.options;
            return (t && this.getStack()?.lead) || this;
          }
          getPrevLead() {
            let { layoutId: t } = this.options;
            return t ? this.getStack()?.prevLead : void 0;
          }
          getStack() {
            let { layoutId: t } = this.options;
            if (t) return this.root.sharedNodes.get(t);
          }
          promote({
            needsReset: t,
            transition: e,
            preserveFollowOpacity: i,
          } = {}) {
            let n = this.getStack();
            n && n.promote(this, i),
              t && ((this.projectionDelta = void 0), (this.needsReset = !0)),
              e && this.setOptions({ transition: e });
          }
          relegate() {
            let t = this.getStack();
            return !!t && t.relegate(this);
          }
          resetSkewAndRotation() {
            let { visualElement: t } = this.options;
            if (!t) return;
            let e = !1,
              { latestValues: i } = t;
            if (
              ((i.z ||
                i.rotate ||
                i.rotateX ||
                i.rotateY ||
                i.rotateZ ||
                i.skewX ||
                i.skewY) &&
                (e = !0),
              !e)
            )
              return;
            let n = {};
            i.z && sB("z", t, n, this.animationValues);
            for (let e = 0; e < sI.length; e++)
              sB(`rotate${sI[e]}`, t, n, this.animationValues),
                sB(`skew${sI[e]}`, t, n, this.animationValues);
            for (let e in (t.render(), n))
              t.setStaticValue(e, n[e]),
                this.animationValues && (this.animationValues[e] = n[e]);
            t.scheduleRender();
          }
          applyProjectionStyles(t, e) {
            if (!this.instance || this.isSVG) return;
            if (!this.isVisible) {
              t.visibility = "hidden";
              return;
            }
            let i = this.getTransformTemplate();
            if (this.needsReset) {
              (this.needsReset = !1),
                (t.visibility = ""),
                (t.opacity = ""),
                (t.pointerEvents = eJ(e?.pointerEvents) || ""),
                (t.transform = i ? i(this.latestValues, "") : "none");
              return;
            }
            let n = this.getLead();
            if (!this.projectionDelta || !this.layout || !n.target) {
              this.options.layoutId &&
                ((t.opacity =
                  void 0 !== this.latestValues.opacity
                    ? this.latestValues.opacity
                    : 1),
                (t.pointerEvents = eJ(e?.pointerEvents) || "")),
                this.hasProjected &&
                  !eM(this.latestValues) &&
                  ((t.transform = i ? i({}, "") : "none"),
                  (this.hasProjected = !1));
              return;
            }
            t.visibility = "";
            let s = n.animationValues || n.latestValues;
            this.applyTransformsToTarget();
            let r = (function (t, e, i) {
              let n = "",
                s = t.x.translate / e.x,
                r = t.y.translate / e.y,
                o = i?.z || 0;
              if (
                ((s || r || o) && (n = `translate3d(${s}px, ${r}px, ${o}px) `),
                (1 !== e.x || 1 !== e.y) &&
                  (n += `scale(${1 / e.x}, ${1 / e.y}) `),
                i)
              ) {
                let {
                  transformPerspective: t,
                  rotate: e,
                  rotateX: s,
                  rotateY: r,
                  skewX: o,
                  skewY: a,
                } = i;
                t && (n = `perspective(${t}px) ${n}`),
                  e && (n += `rotate(${e}deg) `),
                  s && (n += `rotateX(${s}deg) `),
                  r && (n += `rotateY(${r}deg) `),
                  o && (n += `skewX(${o}deg) `),
                  a && (n += `skewY(${a}deg) `);
              }
              let a = t.x.scale * e.x,
                l = t.y.scale * e.y;
              return (
                (1 !== a || 1 !== l) && (n += `scale(${a}, ${l})`), n || "none"
              );
            })(this.projectionDeltaWithTransform, this.treeScale, s);
            i && (r = i(s, r)), (t.transform = r);
            let { x: o, y: a } = this.projectionDelta;
            for (let e in ((t.transformOrigin = `${100 * o.origin}% ${
              100 * a.origin
            }% 0`),
            n.animationValues
              ? (t.opacity =
                  n === this
                    ? s.opacity ?? this.latestValues.opacity ?? 1
                    : this.preserveOpacity
                    ? this.latestValues.opacity
                    : s.opacityExit)
              : (t.opacity =
                  n === this
                    ? void 0 !== s.opacity
                      ? s.opacity
                      : ""
                    : void 0 !== s.opacityExit
                    ? s.opacityExit
                    : 0),
            ew)) {
              if (void 0 === s[e]) continue;
              let { correct: i, applyTo: o, isCSSVariable: a } = ew[e],
                l = "none" === r ? s[e] : i(s[e], n);
              if (o) {
                let e = o.length;
                for (let i = 0; i < e; i++) t[o[i]] = l;
              } else
                a
                  ? (this.options.visualElement.renderState.vars[e] = l)
                  : (t[e] = l);
            }
            this.options.layoutId &&
              (t.pointerEvents =
                n === this ? eJ(e?.pointerEvents) || "" : "none");
          }
          clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0;
          }
          resetTree() {
            this.root.nodes.forEach((t) => t.currentAnimation?.stop()),
              this.root.nodes.forEach(sY),
              this.root.sharedNodes.clear();
          }
        };
      }
      function sN(t) {
        t.updateLayout();
      }
      function sU(t) {
        let e = t.resumeFrom?.snapshot || t.snapshot;
        if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
          let { layoutBox: i, measuredBox: n } = t.layout,
            { animationType: s } = t.options,
            r = e.source !== t.layout.source;
          "size" === s
            ? nL((t) => {
                let n = r ? e.measuredBox[t] : e.layoutBox[t],
                  s = nI(n);
                (n.min = i[t].min), (n.max = n.min + s);
              })
            : s9(s, e.layoutBox, i) &&
              nL((n) => {
                let s = r ? e.measuredBox[n] : e.layoutBox[n],
                  o = nI(i[n]);
                (s.max = s.min + o),
                  t.relativeTarget &&
                    !t.currentAnimation &&
                    ((t.isProjectionDirty = !0),
                    (t.relativeTarget[n].max = t.relativeTarget[n].min + o));
              });
          let o = Y();
          nB(o, i, e.layoutBox);
          let a = Y();
          r
            ? nB(a, t.applyTransform(n, !0), e.measuredBox)
            : nB(a, i, e.layoutBox);
          let l = !sE(o),
            u = !1;
          if (!t.resumeFrom) {
            let n = t.getClosestProjectingParent();
            if (n && !n.resumeFrom) {
              let { snapshot: s, layout: r } = n;
              if (s && r) {
                let o = H();
                nU(o, e.layoutBox, s.layoutBox);
                let a = H();
                nU(a, i, r.layoutBox),
                  sk(o, a) || (u = !0),
                  n.options.layoutRoot &&
                    ((t.relativeTarget = a),
                    (t.relativeTargetOrigin = o),
                    (t.relativeParent = n));
              }
            }
          }
          t.notifyListeners("didUpdate", {
            layout: i,
            snapshot: e,
            delta: a,
            layoutDelta: o,
            hasLayoutChanged: l,
            hasRelativeLayoutChanged: u,
          });
        } else if (t.isLead()) {
          let { onExitComplete: e } = t.options;
          e && e();
        }
        t.options.transition = void 0;
      }
      function sz(t) {
        tE.value && sL.nodes++,
          t.parent &&
            (t.isProjecting() ||
              (t.isProjectionDirty = t.parent.isProjectionDirty),
            t.isSharedProjectionDirty ||
              (t.isSharedProjectionDirty = !!(
                t.isProjectionDirty ||
                t.parent.isProjectionDirty ||
                t.parent.isSharedProjectionDirty
              )),
            t.isTransformDirty ||
              (t.isTransformDirty = t.parent.isTransformDirty));
      }
      function s$(t) {
        t.isProjectionDirty =
          t.isSharedProjectionDirty =
          t.isTransformDirty =
            !1;
      }
      function sW(t) {
        t.clearSnapshot();
      }
      function sY(t) {
        t.clearMeasurements();
      }
      function sX(t) {
        t.isLayoutDirty = !1;
      }
      function sH(t) {
        let { visualElement: e } = t.options;
        e &&
          e.getProps().onBeforeLayoutMeasure &&
          e.notify("BeforeLayoutMeasure"),
          t.resetTransform();
      }
      function sK(t) {
        t.finishAnimation(),
          (t.targetDelta = t.relativeTarget = t.target = void 0),
          (t.isProjectionDirty = !0);
      }
      function sq(t) {
        t.resolveTargetDelta();
      }
      function sG(t) {
        t.calcProjection();
      }
      function sZ(t) {
        t.resetSkewAndRotation();
      }
      function sQ(t) {
        t.removeLeadSnapshot();
      }
      function sJ(t, e, i) {
        (t.translate = ex(e.translate, 0, i)),
          (t.scale = ex(e.scale, 1, i)),
          (t.origin = e.origin),
          (t.originPoint = e.originPoint);
      }
      function s0(t, e, i, n) {
        (t.min = ex(e.min, i.min, n)), (t.max = ex(e.max, i.max, n));
      }
      function s1(t) {
        return t.animationValues && void 0 !== t.animationValues.opacityExit;
      }
      let s3 = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
        s2 = (t) =>
          "undefined" != typeof navigator &&
          navigator.userAgent &&
          navigator.userAgent.toLowerCase().includes(t),
        s5 = s2("applewebkit/") && !s2("chrome/") ? Math.round : tT;
      function s4(t) {
        (t.min = s5(t.min)), (t.max = s5(t.max));
      }
      function s9(t, e, i) {
        return (
          "position" === t ||
          ("preserve-aspect" === t && !(0.2 >= Math.abs(sV(e) - sV(i))))
        );
      }
      function s8(t) {
        return t !== t.root && t.scroll?.wasRoot;
      }
      let s6 = sO({
          attachResizeListener: (t, e) => nW(t, "resize", e),
          measureScroll: () => ({
            x:
              document.documentElement.scrollLeft ||
              document.body?.scrollLeft ||
              0,
            y:
              document.documentElement.scrollTop ||
              document.body?.scrollTop ||
              0,
          }),
          checkIsScrollRoot: () => !0,
        }),
        s7 = { current: void 0 },
        rt = sO({
          measureScroll: (t) => ({ x: t.scrollLeft, y: t.scrollTop }),
          defaultParent: () => {
            if (!s7.current) {
              let t = new s6({});
              t.mount(window),
                t.setOptions({ layoutScroll: !0 }),
                (s7.current = t);
            }
            return s7.current;
          },
          resetTransform: (t, e) => {
            t.style.transform = void 0 !== e ? e : "none";
          },
          checkIsScrollRoot: (t) =>
            "fixed" === window.getComputedStyle(t).position,
        });
      function re(t, e) {
        let i = (function (t, e, i) {
            if (null == t) return [];
            if (t instanceof EventTarget) return [t];
            if ("string" == typeof t) {
              let e = document,
                i = void 0 ?? e.querySelectorAll(t);
              return i ? Array.from(i) : [];
            }
            return Array.from(t).filter((t) => null != t);
          })(t),
          n = new AbortController();
        return [i, { passive: !0, ...e, signal: n.signal }, () => n.abort()];
      }
      function ri(t) {
        return !("touch" === t.pointerType || nF.x || nF.y);
      }
      function rn(t, e, i) {
        let { props: n } = t;
        t.animationState &&
          n.whileHover &&
          t.animationState.setActive("whileHover", "Start" === i);
        let s = n["onHover" + i];
        s && tM.postRender(() => s(e, nX(e)));
      }
      class rs extends io {
        mount() {
          let { current: t } = this.node;
          t &&
            (this.unmount = (function (t, e, i = {}) {
              let [n, s, r] = re(t, i),
                o = (t) => {
                  if (!ri(t)) return;
                  let { target: i } = t,
                    n = e(i, t);
                  if ("function" != typeof n || !i) return;
                  let r = (t) => {
                    ri(t) && (n(t), i.removeEventListener("pointerleave", r));
                  };
                  i.addEventListener("pointerleave", r, s);
                };
              return (
                n.forEach((t) => {
                  t.addEventListener("pointerenter", o, s);
                }),
                r
              );
            })(
              t,
              (t, e) => (
                rn(this.node, e, "Start"), (t) => rn(this.node, t, "End")
              )
            ));
        }
        unmount() {}
      }
      class rr extends io {
        constructor() {
          super(...arguments), (this.isActive = !1);
        }
        onFocus() {
          let t = !1;
          try {
            t = this.node.current.matches(":focus-visible");
          } catch (e) {
            t = !0;
          }
          t &&
            this.node.animationState &&
            (this.node.animationState.setActive("whileFocus", !0),
            (this.isActive = !0));
        }
        onBlur() {
          this.isActive &&
            this.node.animationState &&
            (this.node.animationState.setActive("whileFocus", !1),
            (this.isActive = !1));
        }
        mount() {
          this.unmount = ip(
            nW(this.node.current, "focus", () => this.onFocus()),
            nW(this.node.current, "blur", () => this.onBlur())
          );
        }
        unmount() {}
      }
      var ro = i(7990);
      let ra = (t, e) => !!e && (t === e || ra(t, e.parentElement)),
        rl = new WeakSet();
      function ru(t) {
        return (e) => {
          "Enter" === e.key && t(e);
        };
      }
      function rh(t, e) {
        t.dispatchEvent(
          new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 })
        );
      }
      function rc(t) {
        return nY(t) && !(nF.x || nF.y);
      }
      function rd(t, e, i) {
        let { props: n } = t;
        if (t.current instanceof HTMLButtonElement && t.current.disabled)
          return;
        t.animationState &&
          n.whileTap &&
          t.animationState.setActive("whileTap", "Start" === i);
        let s = n["onTap" + ("End" === i ? "" : i)];
        s && tM.postRender(() => s(e, nX(e)));
      }
      class rp extends io {
        mount() {
          let { current: t } = this.node;
          t &&
            (this.unmount = (function (t, e, i = {}) {
              let [n, s, r] = re(t, i),
                o = (t) => {
                  let n = t.currentTarget;
                  if (!rc(t)) return;
                  rl.add(n);
                  let r = e(n, t),
                    o = (t, e) => {
                      window.removeEventListener("pointerup", a),
                        window.removeEventListener("pointercancel", l),
                        rl.has(n) && rl.delete(n),
                        rc(t) && "function" == typeof r && r(t, { success: e });
                    },
                    a = (t) => {
                      o(
                        t,
                        n === window ||
                          n === document ||
                          i.useGlobalTarget ||
                          ra(n, t.target)
                      );
                    },
                    l = (t) => {
                      o(t, !1);
                    };
                  window.addEventListener("pointerup", a, s),
                    window.addEventListener("pointercancel", l, s);
                };
              return (
                n.forEach((t) => {
                  (i.useGlobalTarget ? window : t).addEventListener(
                    "pointerdown",
                    o,
                    s
                  ),
                    (0, ro.s)(t) &&
                      (t.addEventListener("focus", (t) =>
                        ((t, e) => {
                          let i = t.currentTarget;
                          if (!i) return;
                          let n = ru(() => {
                            if (rl.has(i)) return;
                            rh(i, "down");
                            let t = ru(() => {
                              rh(i, "up");
                            });
                            i.addEventListener("keyup", t, e),
                              i.addEventListener(
                                "blur",
                                () => rh(i, "cancel"),
                                e
                              );
                          });
                          i.addEventListener("keydown", n, e),
                            i.addEventListener(
                              "blur",
                              () => i.removeEventListener("keydown", n),
                              e
                            );
                        })(t, s)
                      ),
                      n$(t) || t.hasAttribute("tabindex") || (t.tabIndex = 0));
                }),
                r
              );
            })(
              t,
              (t, e) => (
                rd(this.node, e, "Start"),
                (t, { success: e }) => rd(this.node, t, e ? "End" : "Cancel")
              ),
              { useGlobalTarget: this.node.props.globalTapTarget }
            ));
        }
        unmount() {}
      }
      let rm = new WeakMap(),
        rf = new WeakMap(),
        ry = (t) => {
          let e = rm.get(t.target);
          e && e(t);
        },
        rg = (t) => {
          t.forEach(ry);
        },
        rv = { some: 0, all: 1 };
      class rx extends io {
        constructor() {
          super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
        }
        startObserver() {
          this.unmount();
          let { viewport: t = {} } = this.node.getProps(),
            { root: e, margin: i, amount: n = "some", once: s } = t,
            r = {
              root: e ? e.current : void 0,
              rootMargin: i,
              threshold: "number" == typeof n ? n : rv[n],
            },
            o = (t) => {
              let { isIntersecting: e } = t;
              if (
                this.isInView === e ||
                ((this.isInView = e), s && !e && this.hasEnteredView)
              )
                return;
              e && (this.hasEnteredView = !0),
                this.node.animationState &&
                  this.node.animationState.setActive("whileInView", e);
              let { onViewportEnter: i, onViewportLeave: n } =
                  this.node.getProps(),
                r = e ? i : n;
              r && r(t);
            };
          var a = this.node.current;
          let l = (function ({ root: t, ...e }) {
            let i = t || document;
            rf.has(i) || rf.set(i, {});
            let n = rf.get(i),
              s = JSON.stringify(e);
            return (
              n[s] || (n[s] = new IntersectionObserver(rg, { root: t, ...e })),
              n[s]
            );
          })(r);
          return (
            rm.set(a, o),
            l.observe(a),
            () => {
              rm.delete(a), l.unobserve(a);
            }
          );
        }
        mount() {
          this.startObserver();
        }
        update() {
          if ("undefined" == typeof IntersectionObserver) return;
          let { props: t, prevProps: e } = this.node;
          ["amount", "margin", "root"].some(
            (function ({ viewport: t = {} }, { viewport: e = {} } = {}) {
              return (i) => t[i] !== e[i];
            })(t, e)
          ) && this.startObserver();
        }
        unmount() {}
      }
      let rw = (function (t, e) {
        if ("undefined" == typeof Proxy) return ir;
        let i = new Map(),
          n = (i, n) => ir(i, n, t, e);
        return new Proxy((t, e) => n(t, e), {
          get: (s, r) =>
            "create" === r
              ? n
              : (i.has(r) || i.set(r, ir(r, void 0, t, e)), i.get(r)),
        });
      })(
        {
          animation: { Feature: nR },
          exit: { Feature: nj },
          inView: { Feature: rx },
          tap: { Feature: rp },
          focus: { Feature: rr },
          hover: { Feature: rs },
          pan: { Feature: se },
          drag: { Feature: n7, ProjectionNode: rt, MeasureLayout: so },
          layout: { ProjectionNode: rt, MeasureLayout: so },
        },
        (t, e) =>
          e.isSVG ?? eN(t)
            ? new eP(e)
            : new e_(e, { allowProjection: t !== eB.Fragment })
      );
    },
    9099: (t, e, i) => {
      t.exports = i(9603);
    },
    9751: (t, e, i) => {
      "use strict";
      i.d(e, { Q: () => n });
      let n = (0, i(4232).createContext)({
        transformPagePoint: (t) => t,
        isStatic: !1,
        reducedMotion: "never",
      });
    },
  },
  (t) => {
    var e = (e) => t((t.s = e));
    t.O(0, [593, 792], () => (e(92), e(9603))), (_N_E = t.O());
  },
]);
