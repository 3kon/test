"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [422],
  {
    2391: (e, t, r) => {
      r.d(t, { A: () => n });
      let n = (0, r(7161).A)("globe", [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        [
          "path",
          {
            d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
            key: "13o1zl",
          },
        ],
        ["path", { d: "M2 12h20", key: "9i4pu4" }],
      ]);
    },
    5002: (e, t, r) => {
      r.d(t, { A: () => n });
      let n = (0, r(7161).A)("x", [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
      ]);
    },
    5129: (e, t, r) => {
      r.d(t, { A: () => n });
      let n = (0, r(7161).A)("twitter", [
        [
          "path",
          {
            d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
            key: "pff0z6",
          },
        ],
      ]);
    },
    5974: (e, t, r) => {
      r.d(t, { A: () => n });
      let n = (0, r(7161).A)("instagram", [
        [
          "rect",
          {
            width: "20",
            height: "20",
            x: "2",
            y: "2",
            rx: "5",
            ry: "5",
            key: "2e1cvw",
          },
        ],
        [
          "path",
          {
            d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
            key: "9exkf1",
          },
        ],
        [
          "line",
          { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" },
        ],
      ]);
    },
    6800: (e, t, r) => {
      r.d(t, { A: () => n });
      let n = (0, r(7161).A)("external-link", [
        ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
        ["path", { d: "M10 14 21 3", key: "gplh6r" }],
        [
          "path",
          {
            d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
            key: "a6xqqp",
          },
        ],
      ]);
    },
    6863: (e, t, r) => {
      r.d(t, { A: () => n });
      let n = (0, r(7161).A)("eye", [
        [
          "path",
          {
            d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
            key: "1nclc0",
          },
        ],
        ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
      ]);
    },
    7161: (e, t, r) => {
      r.d(t, { A: () => s });
      var n = r(4232);
      let o = (e) => {
          let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) =>
            r ? r.toUpperCase() : t.toLowerCase()
          );
          return t.charAt(0).toUpperCase() + t.slice(1);
        },
        i = function () {
          for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
            t[r] = arguments[r];
          return t
            .filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t)
            .join(" ")
            .trim();
        };
      var l = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      };
      let a = (0, n.forwardRef)((e, t) => {
          let {
            color: r = "currentColor",
            size: o = 24,
            strokeWidth: a = 2,
            absoluteStrokeWidth: s,
            className: c = "",
            children: d,
            iconNode: u,
            ...f
          } = e;
          return (0, n.createElement)(
            "svg",
            {
              ref: t,
              ...l,
              width: o,
              height: o,
              stroke: r,
              strokeWidth: s ? (24 * Number(a)) / Number(o) : a,
              className: i("lucide", c),
              ...(!d &&
                !((e) => {
                  for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t)
                      return !0;
                })(f) && { "aria-hidden": "true" }),
              ...f,
            },
            [
              ...u.map((e) => {
                let [t, r] = e;
                return (0, n.createElement)(t, r);
              }),
              ...(Array.isArray(d) ? d : [d]),
            ]
          );
        }),
        s = (e, t) => {
          let r = (0, n.forwardRef)((r, l) => {
            let { className: s, ...c } = r;
            return (0, n.createElement)(a, {
              ref: l,
              iconNode: t,
              className: i(
                "lucide-".concat(
                  o(e)
                    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                    .toLowerCase()
                ),
                "lucide-".concat(e),
                s
              ),
              ...c,
            });
          });
          return (r.displayName = o(e)), r;
        };
    },
    8045: (e, t, r) => {
      r.r(t),
        r.d(t, {
          Arrow: () => t1,
          Content: () => t0,
          Portal: () => tK,
          Provider: () => tX,
          Root: () => tQ,
          Tooltip: () => tz,
          TooltipArrow: () => tq,
          TooltipContent: () => tF,
          TooltipPortal: () => tI,
          TooltipProvider: () => tN,
          TooltipTrigger: () => tD,
          Trigger: () => tJ,
          createTooltipScope: () => tC,
        });
      var n,
        o = r(4232),
        i = r.t(o, 2);
      function l(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
        return function (n) {
          if ((e?.(n), !1 === r || !n.defaultPrevented)) return t?.(n);
        };
      }
      function a(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t);
      }
      function s(...e) {
        return (t) => {
          let r = !1,
            n = e.map((e) => {
              let n = a(e, t);
              return r || "function" != typeof n || (r = !0), n;
            });
          if (r)
            return () => {
              for (let t = 0; t < n.length; t++) {
                let r = n[t];
                "function" == typeof r ? r() : a(e[t], null);
              }
            };
        };
      }
      function c(...e) {
        return o.useCallback(s(...e), e);
      }
      "undefined" != typeof window &&
        window.document &&
        window.document.createElement;
      var d = r(7876),
        u = r(8477),
        f = Symbol("radix.slottable");
      function p(e) {
        return (
          o.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === f
        );
      }
      var m = [
        "a",
        "button",
        "div",
        "form",
        "h2",
        "h3",
        "img",
        "input",
        "label",
        "li",
        "nav",
        "ol",
        "p",
        "select",
        "span",
        "svg",
        "ul",
      ].reduce((e, t) => {
        let r = (function (e) {
            let t = (function (e) {
                let t = o.forwardRef((e, t) => {
                  let { children: r, ...n } = e;
                  if (o.isValidElement(r)) {
                    var i;
                    let e,
                      l,
                      a =
                        ((i = r),
                        (l =
                          (e = Object.getOwnPropertyDescriptor(
                            i.props,
                            "ref"
                          )?.get) &&
                          "isReactWarning" in e &&
                          e.isReactWarning)
                          ? i.ref
                          : (l =
                              (e = Object.getOwnPropertyDescriptor(
                                i,
                                "ref"
                              )?.get) &&
                              "isReactWarning" in e &&
                              e.isReactWarning)
                          ? i.props.ref
                          : i.props.ref || i.ref),
                      c = (function (e, t) {
                        let r = { ...t };
                        for (let n in t) {
                          let o = e[n],
                            i = t[n];
                          /^on[A-Z]/.test(n)
                            ? o && i
                              ? (r[n] = (...e) => {
                                  let t = i(...e);
                                  return o(...e), t;
                                })
                              : o && (r[n] = o)
                            : "style" === n
                            ? (r[n] = { ...o, ...i })
                            : "className" === n &&
                              (r[n] = [o, i].filter(Boolean).join(" "));
                        }
                        return { ...e, ...r };
                      })(n, r.props);
                    return (
                      r.type !== o.Fragment && (c.ref = t ? s(t, a) : a),
                      o.cloneElement(r, c)
                    );
                  }
                  return o.Children.count(r) > 1 ? o.Children.only(null) : null;
                });
                return (t.displayName = `${e}.SlotClone`), t;
              })(e),
              r = o.forwardRef((e, r) => {
                let { children: n, ...i } = e,
                  l = o.Children.toArray(n),
                  a = l.find(p);
                if (a) {
                  let e = a.props.children,
                    n = l.map((t) =>
                      t !== a
                        ? t
                        : o.Children.count(e) > 1
                        ? o.Children.only(null)
                        : o.isValidElement(e)
                        ? e.props.children
                        : null
                    );
                  return (0, d.jsx)(t, {
                    ...i,
                    ref: r,
                    children: o.isValidElement(e)
                      ? o.cloneElement(e, void 0, n)
                      : null,
                  });
                }
                return (0, d.jsx)(t, { ...i, ref: r, children: n });
              });
            return (r.displayName = `${e}.Slot`), r;
          })(`Primitive.${t}`),
          n = o.forwardRef((e, n) => {
            let { asChild: o, ...i } = e;
            return (
              "undefined" != typeof window &&
                (window[Symbol.for("radix-ui")] = !0),
              (0, d.jsx)(o ? r : t, { ...i, ref: n })
            );
          });
        return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
      }, {});
      function h(e) {
        let t = o.useRef(e);
        return (
          o.useEffect(() => {
            t.current = e;
          }),
          o.useMemo(
            () =>
              (...e) =>
                t.current?.(...e),
            []
          )
        );
      }
      var g = "dismissableLayer.update",
        y = o.createContext({
          layers: new Set(),
          layersWithOutsidePointerEventsDisabled: new Set(),
          branches: new Set(),
        }),
        b = o.forwardRef((e, t) => {
          let {
              disableOutsidePointerEvents: r = !1,
              onEscapeKeyDown: i,
              onPointerDownOutside: a,
              onFocusOutside: s,
              onInteractOutside: u,
              onDismiss: f,
              ...p
            } = e,
            b = o.useContext(y),
            [x, k] = o.useState(null),
            E = x?.ownerDocument ?? globalThis?.document,
            [, C] = o.useState({}),
            R = c(t, (e) => k(e)),
            O = Array.from(b.layers),
            [T] = [...b.layersWithOutsidePointerEventsDisabled].slice(-1),
            j = O.indexOf(T),
            A = x ? O.indexOf(x) : -1,
            N = b.layersWithOutsidePointerEventsDisabled.size > 0,
            P = A >= j,
            S = (function (e, t = globalThis?.document) {
              let r = h(e),
                n = o.useRef(!1),
                i = o.useRef(() => {});
              return (
                o.useEffect(() => {
                  let e = (e) => {
                      if (e.target && !n.current) {
                        let n = function () {
                            v("dismissableLayer.pointerDownOutside", r, o, {
                              discrete: !0,
                            });
                          },
                          o = { originalEvent: e };
                        "touch" === e.pointerType
                          ? (t.removeEventListener("click", i.current),
                            (i.current = n),
                            t.addEventListener("click", i.current, {
                              once: !0,
                            }))
                          : n();
                      } else t.removeEventListener("click", i.current);
                      n.current = !1;
                    },
                    o = window.setTimeout(() => {
                      t.addEventListener("pointerdown", e);
                    }, 0);
                  return () => {
                    window.clearTimeout(o),
                      t.removeEventListener("pointerdown", e),
                      t.removeEventListener("click", i.current);
                  };
                }, [t, r]),
                { onPointerDownCapture: () => (n.current = !0) }
              );
            })((e) => {
              let t = e.target,
                r = [...b.branches].some((e) => e.contains(t));
              P && !r && (a?.(e), u?.(e), e.defaultPrevented || f?.());
            }, E),
            L = (function (e, t = globalThis?.document) {
              let r = h(e),
                n = o.useRef(!1);
              return (
                o.useEffect(() => {
                  let e = (e) => {
                    e.target &&
                      !n.current &&
                      v(
                        "dismissableLayer.focusOutside",
                        r,
                        { originalEvent: e },
                        { discrete: !1 }
                      );
                  };
                  return (
                    t.addEventListener("focusin", e),
                    () => t.removeEventListener("focusin", e)
                  );
                }, [t, r]),
                {
                  onFocusCapture: () => (n.current = !0),
                  onBlurCapture: () => (n.current = !1),
                }
              );
            })((e) => {
              let t = e.target;
              ![...b.branches].some((e) => e.contains(t)) &&
                (s?.(e), u?.(e), e.defaultPrevented || f?.());
            }, E);
          return (
            !(function (e, t = globalThis?.document) {
              let r = h(e);
              o.useEffect(() => {
                let e = (e) => {
                  "Escape" === e.key && r(e);
                };
                return (
                  t.addEventListener("keydown", e, { capture: !0 }),
                  () => t.removeEventListener("keydown", e, { capture: !0 })
                );
              }, [r, t]);
            })((e) => {
              A === b.layers.size - 1 &&
                (i?.(e), !e.defaultPrevented && f && (e.preventDefault(), f()));
            }, E),
            o.useEffect(() => {
              if (x)
                return (
                  r &&
                    (0 === b.layersWithOutsidePointerEventsDisabled.size &&
                      ((n = E.body.style.pointerEvents),
                      (E.body.style.pointerEvents = "none")),
                    b.layersWithOutsidePointerEventsDisabled.add(x)),
                  b.layers.add(x),
                  w(),
                  () => {
                    r &&
                      1 === b.layersWithOutsidePointerEventsDisabled.size &&
                      (E.body.style.pointerEvents = n);
                  }
                );
            }, [x, E, r, b]),
            o.useEffect(
              () => () => {
                x &&
                  (b.layers.delete(x),
                  b.layersWithOutsidePointerEventsDisabled.delete(x),
                  w());
              },
              [x, b]
            ),
            o.useEffect(() => {
              let e = () => C({});
              return (
                document.addEventListener(g, e),
                () => document.removeEventListener(g, e)
              );
            }, []),
            (0, d.jsx)(m.div, {
              ...p,
              ref: R,
              style: {
                pointerEvents: N ? (P ? "auto" : "none") : void 0,
                ...e.style,
              },
              onFocusCapture: l(e.onFocusCapture, L.onFocusCapture),
              onBlurCapture: l(e.onBlurCapture, L.onBlurCapture),
              onPointerDownCapture: l(
                e.onPointerDownCapture,
                S.onPointerDownCapture
              ),
            })
          );
        });
      function w() {
        let e = new CustomEvent(g);
        document.dispatchEvent(e);
      }
      function v(e, t, r, { discrete: n }) {
        let o = r.originalEvent.target,
          i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
        if ((t && o.addEventListener(e, t, { once: !0 }), n))
          o && u.flushSync(() => o.dispatchEvent(i));
        else o.dispatchEvent(i);
      }
      (b.displayName = "DismissableLayer"),
        (o.forwardRef((e, t) => {
          let r = o.useContext(y),
            n = o.useRef(null),
            i = c(t, n);
          return (
            o.useEffect(() => {
              let e = n.current;
              if (e)
                return (
                  r.branches.add(e),
                  () => {
                    r.branches.delete(e);
                  }
                );
            }, [r.branches]),
            (0, d.jsx)(m.div, { ...e, ref: i })
          );
        }).displayName = "DismissableLayerBranch");
      var x = globalThis?.document ? o.useLayoutEffect : () => {},
        k = i[" useId ".trim().toString()] || (() => void 0),
        E = 0;
      let C = ["top", "right", "bottom", "left"],
        R = Math.min,
        O = Math.max,
        T = Math.round,
        j = Math.floor,
        A = (e) => ({ x: e, y: e }),
        N = { left: "right", right: "left", bottom: "top", top: "bottom" },
        P = { start: "end", end: "start" };
      function S(e, t) {
        return "function" == typeof e ? e(t) : e;
      }
      function L(e) {
        return e.split("-")[0];
      }
      function z(e) {
        return e.split("-")[1];
      }
      function _(e) {
        return "x" === e ? "y" : "x";
      }
      function D(e) {
        return "y" === e ? "height" : "width";
      }
      let $ = new Set(["top", "bottom"]);
      function M(e) {
        return $.has(L(e)) ? "y" : "x";
      }
      function W(e) {
        return e.replace(/start|end/g, (e) => P[e]);
      }
      let I = ["left", "right"],
        V = ["right", "left"],
        F = ["top", "bottom"],
        B = ["bottom", "top"];
      function H(e) {
        return e.replace(/left|right|bottom|top/g, (e) => N[e]);
      }
      function U(e) {
        return "number" != typeof e
          ? { top: 0, right: 0, bottom: 0, left: 0, ...e }
          : { top: e, right: e, bottom: e, left: e };
      }
      function G(e) {
        let { x: t, y: r, width: n, height: o } = e;
        return {
          width: n,
          height: o,
          top: r,
          left: t,
          right: t + n,
          bottom: r + o,
          x: t,
          y: r,
        };
      }
      function Y(e, t, r) {
        let n,
          { reference: o, floating: i } = e,
          l = M(t),
          a = _(M(t)),
          s = D(a),
          c = L(t),
          d = "y" === l,
          u = o.x + o.width / 2 - i.width / 2,
          f = o.y + o.height / 2 - i.height / 2,
          p = o[s] / 2 - i[s] / 2;
        switch (c) {
          case "top":
            n = { x: u, y: o.y - i.height };
            break;
          case "bottom":
            n = { x: u, y: o.y + o.height };
            break;
          case "right":
            n = { x: o.x + o.width, y: f };
            break;
          case "left":
            n = { x: o.x - i.width, y: f };
            break;
          default:
            n = { x: o.x, y: o.y };
        }
        switch (z(t)) {
          case "start":
            n[a] -= p * (r && d ? -1 : 1);
            break;
          case "end":
            n[a] += p * (r && d ? -1 : 1);
        }
        return n;
      }
      async function Z(e, t) {
        var r;
        void 0 === t && (t = {});
        let { x: n, y: o, platform: i, rects: l, elements: a, strategy: s } = e,
          {
            boundary: c = "clippingAncestors",
            rootBoundary: d = "viewport",
            elementContext: u = "floating",
            altBoundary: f = !1,
            padding: p = 0,
          } = S(t, e),
          m = U(p),
          h = a[f ? ("floating" === u ? "reference" : "floating") : u],
          g = G(
            await i.getClippingRect({
              element:
                null ==
                  (r = await (null == i.isElement ? void 0 : i.isElement(h))) ||
                r
                  ? h
                  : h.contextElement ||
                    (await (null == i.getDocumentElement
                      ? void 0
                      : i.getDocumentElement(a.floating))),
              boundary: c,
              rootBoundary: d,
              strategy: s,
            })
          ),
          y =
            "floating" === u
              ? {
                  x: n,
                  y: o,
                  width: l.floating.width,
                  height: l.floating.height,
                }
              : l.reference,
          b = await (null == i.getOffsetParent
            ? void 0
            : i.getOffsetParent(a.floating)),
          w = ((await (null == i.isElement ? void 0 : i.isElement(b))) &&
            (await (null == i.getScale ? void 0 : i.getScale(b)))) || {
            x: 1,
            y: 1,
          },
          v = G(
            i.convertOffsetParentRelativeRectToViewportRelativeRect
              ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
                  elements: a,
                  rect: y,
                  offsetParent: b,
                  strategy: s,
                })
              : y
          );
        return {
          top: (g.top - v.top + m.top) / w.y,
          bottom: (v.bottom - g.bottom + m.bottom) / w.y,
          left: (g.left - v.left + m.left) / w.x,
          right: (v.right - g.right + m.right) / w.x,
        };
      }
      let q = async (e, t, r) => {
        let {
            placement: n = "bottom",
            strategy: o = "absolute",
            middleware: i = [],
            platform: l,
          } = r,
          a = i.filter(Boolean),
          s = await (null == l.isRTL ? void 0 : l.isRTL(t)),
          c = await l.getElementRects({
            reference: e,
            floating: t,
            strategy: o,
          }),
          { x: d, y: u } = Y(c, n, s),
          f = n,
          p = {},
          m = 0;
        for (let r = 0; r < a.length; r++) {
          var h;
          let { name: i, fn: g } = a[r],
            {
              x: y,
              y: b,
              data: w,
              reset: v,
            } = await g({
              x: d,
              y: u,
              initialPlacement: n,
              placement: f,
              strategy: o,
              middlewareData: p,
              rects: c,
              platform: {
                ...l,
                detectOverflow: null != (h = l.detectOverflow) ? h : Z,
              },
              elements: { reference: e, floating: t },
            });
          (d = null != y ? y : d),
            (u = null != b ? b : u),
            (p = { ...p, [i]: { ...p[i], ...w } }),
            v &&
              m <= 50 &&
              (m++,
              "object" == typeof v &&
                (v.placement && (f = v.placement),
                v.rects &&
                  (c =
                    !0 === v.rects
                      ? await l.getElementRects({
                          reference: e,
                          floating: t,
                          strategy: o,
                        })
                      : v.rects),
                ({ x: d, y: u } = Y(c, f, s))),
              (r = -1));
        }
        return { x: d, y: u, placement: f, strategy: o, middlewareData: p };
      };
      function X(e, t) {
        return {
          top: e.top - t.height,
          right: e.right - t.width,
          bottom: e.bottom - t.height,
          left: e.left - t.width,
        };
      }
      function Q(e) {
        return C.some((t) => e[t] >= 0);
      }
      let J = new Set(["left", "top"]);
      async function K(e, t) {
        let { placement: r, platform: n, elements: o } = e,
          i = await (null == n.isRTL ? void 0 : n.isRTL(o.floating)),
          l = L(r),
          a = z(r),
          s = "y" === M(r),
          c = J.has(l) ? -1 : 1,
          d = i && s ? -1 : 1,
          u = S(t, e),
          {
            mainAxis: f,
            crossAxis: p,
            alignmentAxis: m,
          } = "number" == typeof u
            ? { mainAxis: u, crossAxis: 0, alignmentAxis: null }
            : {
                mainAxis: u.mainAxis || 0,
                crossAxis: u.crossAxis || 0,
                alignmentAxis: u.alignmentAxis,
              };
        return (
          a && "number" == typeof m && (p = "end" === a ? -1 * m : m),
          s ? { x: p * d, y: f * c } : { x: f * c, y: p * d }
        );
      }
      function ee() {
        return "undefined" != typeof window;
      }
      function et(e) {
        return eo(e) ? (e.nodeName || "").toLowerCase() : "#document";
      }
      function er(e) {
        var t;
        return (
          (null == e || null == (t = e.ownerDocument)
            ? void 0
            : t.defaultView) || window
        );
      }
      function en(e) {
        var t;
        return null ==
          (t = (eo(e) ? e.ownerDocument : e.document) || window.document)
          ? void 0
          : t.documentElement;
      }
      function eo(e) {
        return !!ee() && (e instanceof Node || e instanceof er(e).Node);
      }
      function ei(e) {
        return !!ee() && (e instanceof Element || e instanceof er(e).Element);
      }
      function el(e) {
        return (
          !!ee() && (e instanceof HTMLElement || e instanceof er(e).HTMLElement)
        );
      }
      function ea(e) {
        return (
          !!ee() &&
          "undefined" != typeof ShadowRoot &&
          (e instanceof ShadowRoot || e instanceof er(e).ShadowRoot)
        );
      }
      let es = new Set(["inline", "contents"]);
      function ec(e) {
        let { overflow: t, overflowX: r, overflowY: n, display: o } = ev(e);
        return /auto|scroll|overlay|hidden|clip/.test(t + n + r) && !es.has(o);
      }
      let ed = new Set(["table", "td", "th"]),
        eu = [":popover-open", ":modal"];
      function ef(e) {
        return eu.some((t) => {
          try {
            return e.matches(t);
          } catch (e) {
            return !1;
          }
        });
      }
      let ep = ["transform", "translate", "scale", "rotate", "perspective"],
        em = [
          "transform",
          "translate",
          "scale",
          "rotate",
          "perspective",
          "filter",
        ],
        eh = ["paint", "layout", "strict", "content"];
      function eg(e) {
        let t = ey(),
          r = ei(e) ? ev(e) : e;
        return (
          ep.some((e) => !!r[e] && "none" !== r[e]) ||
          (!!r.containerType && "normal" !== r.containerType) ||
          (!t && !!r.backdropFilter && "none" !== r.backdropFilter) ||
          (!t && !!r.filter && "none" !== r.filter) ||
          em.some((e) => (r.willChange || "").includes(e)) ||
          eh.some((e) => (r.contain || "").includes(e))
        );
      }
      function ey() {
        return (
          "undefined" != typeof CSS &&
          !!CSS.supports &&
          CSS.supports("-webkit-backdrop-filter", "none")
        );
      }
      let eb = new Set(["html", "body", "#document"]);
      function ew(e) {
        return eb.has(et(e));
      }
      function ev(e) {
        return er(e).getComputedStyle(e);
      }
      function ex(e) {
        return ei(e)
          ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
          : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
      }
      function ek(e) {
        if ("html" === et(e)) return e;
        let t = e.assignedSlot || e.parentNode || (ea(e) && e.host) || en(e);
        return ea(t) ? t.host : t;
      }
      function eE(e, t, r) {
        var n;
        void 0 === t && (t = []), void 0 === r && (r = !0);
        let o = (function e(t) {
            let r = ek(t);
            return ew(r)
              ? t.ownerDocument
                ? t.ownerDocument.body
                : t.body
              : el(r) && ec(r)
              ? r
              : e(r);
          })(e),
          i = o === (null == (n = e.ownerDocument) ? void 0 : n.body),
          l = er(o);
        if (i) {
          let e = eC(l);
          return t.concat(
            l,
            l.visualViewport || [],
            ec(o) ? o : [],
            e && r ? eE(e) : []
          );
        }
        return t.concat(o, eE(o, [], r));
      }
      function eC(e) {
        return e.parent && Object.getPrototypeOf(e.parent)
          ? e.frameElement
          : null;
      }
      function eR(e) {
        let t = ev(e),
          r = parseFloat(t.width) || 0,
          n = parseFloat(t.height) || 0,
          o = el(e),
          i = o ? e.offsetWidth : r,
          l = o ? e.offsetHeight : n,
          a = T(r) !== i || T(n) !== l;
        return a && ((r = i), (n = l)), { width: r, height: n, $: a };
      }
      function eO(e) {
        return ei(e) ? e : e.contextElement;
      }
      function eT(e) {
        let t = eO(e);
        if (!el(t)) return A(1);
        let r = t.getBoundingClientRect(),
          { width: n, height: o, $: i } = eR(t),
          l = (i ? T(r.width) : r.width) / n,
          a = (i ? T(r.height) : r.height) / o;
        return (
          (l && Number.isFinite(l)) || (l = 1),
          (a && Number.isFinite(a)) || (a = 1),
          { x: l, y: a }
        );
      }
      let ej = A(0);
      function eA(e) {
        let t = er(e);
        return ey() && t.visualViewport
          ? { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop }
          : ej;
      }
      function eN(e, t, r, n) {
        var o;
        void 0 === t && (t = !1), void 0 === r && (r = !1);
        let i = e.getBoundingClientRect(),
          l = eO(e),
          a = A(1);
        t && (n ? ei(n) && (a = eT(n)) : (a = eT(e)));
        let s = (void 0 === (o = r) && (o = !1), n && (!o || n === er(l)) && o)
            ? eA(l)
            : A(0),
          c = (i.left + s.x) / a.x,
          d = (i.top + s.y) / a.y,
          u = i.width / a.x,
          f = i.height / a.y;
        if (l) {
          let e = er(l),
            t = n && ei(n) ? er(n) : n,
            r = e,
            o = eC(r);
          for (; o && n && t !== r; ) {
            let e = eT(o),
              t = o.getBoundingClientRect(),
              n = ev(o),
              i = t.left + (o.clientLeft + parseFloat(n.paddingLeft)) * e.x,
              l = t.top + (o.clientTop + parseFloat(n.paddingTop)) * e.y;
            (c *= e.x),
              (d *= e.y),
              (u *= e.x),
              (f *= e.y),
              (c += i),
              (d += l),
              (o = eC((r = er(o))));
          }
        }
        return G({ width: u, height: f, x: c, y: d });
      }
      function eP(e, t) {
        let r = ex(e).scrollLeft;
        return t ? t.left + r : eN(en(e)).left + r;
      }
      function eS(e, t) {
        let r = e.getBoundingClientRect();
        return { x: r.left + t.scrollLeft - eP(e, r), y: r.top + t.scrollTop };
      }
      let eL = new Set(["absolute", "fixed"]);
      function ez(e, t, r) {
        let n;
        if ("viewport" === t)
          n = (function (e, t) {
            let r = er(e),
              n = en(e),
              o = r.visualViewport,
              i = n.clientWidth,
              l = n.clientHeight,
              a = 0,
              s = 0;
            if (o) {
              (i = o.width), (l = o.height);
              let e = ey();
              (!e || (e && "fixed" === t)) &&
                ((a = o.offsetLeft), (s = o.offsetTop));
            }
            let c = eP(n);
            if (c <= 0) {
              let e = n.ownerDocument,
                t = e.body,
                r = getComputedStyle(t),
                o =
                  ("CSS1Compat" === e.compatMode &&
                    parseFloat(r.marginLeft) + parseFloat(r.marginRight)) ||
                  0,
                l = Math.abs(n.clientWidth - t.clientWidth - o);
              l <= 25 && (i -= l);
            } else c <= 25 && (i += c);
            return { width: i, height: l, x: a, y: s };
          })(e, r);
        else if ("document" === t)
          n = (function (e) {
            let t = en(e),
              r = ex(e),
              n = e.ownerDocument.body,
              o = O(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth),
              i = O(
                t.scrollHeight,
                t.clientHeight,
                n.scrollHeight,
                n.clientHeight
              ),
              l = -r.scrollLeft + eP(e),
              a = -r.scrollTop;
            return (
              "rtl" === ev(n).direction &&
                (l += O(t.clientWidth, n.clientWidth) - o),
              { width: o, height: i, x: l, y: a }
            );
          })(en(e));
        else if (ei(t))
          n = (function (e, t) {
            let r = eN(e, !0, "fixed" === t),
              n = r.top + e.clientTop,
              o = r.left + e.clientLeft,
              i = el(e) ? eT(e) : A(1),
              l = e.clientWidth * i.x,
              a = e.clientHeight * i.y;
            return { width: l, height: a, x: o * i.x, y: n * i.y };
          })(t, r);
        else {
          let r = eA(e);
          n = { x: t.x - r.x, y: t.y - r.y, width: t.width, height: t.height };
        }
        return G(n);
      }
      function e_(e) {
        return "static" === ev(e).position;
      }
      function eD(e, t) {
        if (!el(e) || "fixed" === ev(e).position) return null;
        if (t) return t(e);
        let r = e.offsetParent;
        return en(e) === r && (r = r.ownerDocument.body), r;
      }
      function e$(e, t) {
        var r;
        let n = er(e);
        if (ef(e)) return n;
        if (!el(e)) {
          let t = ek(e);
          for (; t && !ew(t); ) {
            if (ei(t) && !e_(t)) return t;
            t = ek(t);
          }
          return n;
        }
        let o = eD(e, t);
        for (; o && ((r = o), ed.has(et(r))) && e_(o); ) o = eD(o, t);
        return o && ew(o) && e_(o) && !eg(o)
          ? n
          : o ||
              (function (e) {
                let t = ek(e);
                for (; el(t) && !ew(t); ) {
                  if (eg(t)) return t;
                  if (ef(t)) break;
                  t = ek(t);
                }
                return null;
              })(e) ||
              n;
      }
      let eM = async function (e) {
          let t = this.getOffsetParent || e$,
            r = this.getDimensions,
            n = await r(e.floating);
          return {
            reference: (function (e, t, r) {
              let n = el(t),
                o = en(t),
                i = "fixed" === r,
                l = eN(e, !0, i, t),
                a = { scrollLeft: 0, scrollTop: 0 },
                s = A(0);
              if (n || (!n && !i))
                if ((("body" !== et(t) || ec(o)) && (a = ex(t)), n)) {
                  let e = eN(t, !0, i, t);
                  (s.x = e.x + t.clientLeft), (s.y = e.y + t.clientTop);
                } else o && (s.x = eP(o));
              i && !n && o && (s.x = eP(o));
              let c = !o || n || i ? A(0) : eS(o, a);
              return {
                x: l.left + a.scrollLeft - s.x - c.x,
                y: l.top + a.scrollTop - s.y - c.y,
                width: l.width,
                height: l.height,
              };
            })(e.reference, await t(e.floating), e.strategy),
            floating: { x: 0, y: 0, width: n.width, height: n.height },
          };
        },
        eW = {
          convertOffsetParentRelativeRectToViewportRelativeRect: function (e) {
            let { elements: t, rect: r, offsetParent: n, strategy: o } = e,
              i = "fixed" === o,
              l = en(n),
              a = !!t && ef(t.floating);
            if (n === l || (a && i)) return r;
            let s = { scrollLeft: 0, scrollTop: 0 },
              c = A(1),
              d = A(0),
              u = el(n);
            if (
              (u || (!u && !i)) &&
              (("body" !== et(n) || ec(l)) && (s = ex(n)), el(n))
            ) {
              let e = eN(n);
              (c = eT(n)),
                (d.x = e.x + n.clientLeft),
                (d.y = e.y + n.clientTop);
            }
            let f = !l || u || i ? A(0) : eS(l, s);
            return {
              width: r.width * c.x,
              height: r.height * c.y,
              x: r.x * c.x - s.scrollLeft * c.x + d.x + f.x,
              y: r.y * c.y - s.scrollTop * c.y + d.y + f.y,
            };
          },
          getDocumentElement: en,
          getClippingRect: function (e) {
            let { element: t, boundary: r, rootBoundary: n, strategy: o } = e,
              i = [
                ...("clippingAncestors" === r
                  ? ef(t)
                    ? []
                    : (function (e, t) {
                        let r = t.get(e);
                        if (r) return r;
                        let n = eE(e, [], !1).filter(
                            (e) => ei(e) && "body" !== et(e)
                          ),
                          o = null,
                          i = "fixed" === ev(e).position,
                          l = i ? ek(e) : e;
                        for (; ei(l) && !ew(l); ) {
                          let t = ev(l),
                            r = eg(l);
                          r || "fixed" !== t.position || (o = null),
                            (
                              i
                                ? !r && !o
                                : (!r &&
                                    "static" === t.position &&
                                    !!o &&
                                    eL.has(o.position)) ||
                                  (ec(l) &&
                                    !r &&
                                    (function e(t, r) {
                                      let n = ek(t);
                                      return (
                                        !(n === r || !ei(n) || ew(n)) &&
                                        ("fixed" === ev(n).position || e(n, r))
                                      );
                                    })(e, l))
                            )
                              ? (n = n.filter((e) => e !== l))
                              : (o = t),
                            (l = ek(l));
                        }
                        return t.set(e, n), n;
                      })(t, this._c)
                  : [].concat(r)),
                n,
              ],
              l = i[0],
              a = i.reduce((e, r) => {
                let n = ez(t, r, o);
                return (
                  (e.top = O(n.top, e.top)),
                  (e.right = R(n.right, e.right)),
                  (e.bottom = R(n.bottom, e.bottom)),
                  (e.left = O(n.left, e.left)),
                  e
                );
              }, ez(t, l, o));
            return {
              width: a.right - a.left,
              height: a.bottom - a.top,
              x: a.left,
              y: a.top,
            };
          },
          getOffsetParent: e$,
          getElementRects: eM,
          getClientRects: function (e) {
            return Array.from(e.getClientRects());
          },
          getDimensions: function (e) {
            let { width: t, height: r } = eR(e);
            return { width: t, height: r };
          },
          getScale: eT,
          isElement: ei,
          isRTL: function (e) {
            return "rtl" === ev(e).direction;
          },
        };
      function eI(e, t) {
        return (
          e.x === t.x &&
          e.y === t.y &&
          e.width === t.width &&
          e.height === t.height
        );
      }
      let eV = (e) => ({
        name: "arrow",
        options: e,
        async fn(t) {
          let {
              x: r,
              y: n,
              placement: o,
              rects: i,
              platform: l,
              elements: a,
              middlewareData: s,
            } = t,
            { element: c, padding: d = 0 } = S(e, t) || {};
          if (null == c) return {};
          let u = U(d),
            f = { x: r, y: n },
            p = _(M(o)),
            m = D(p),
            h = await l.getDimensions(c),
            g = "y" === p,
            y = g ? "clientHeight" : "clientWidth",
            b = i.reference[m] + i.reference[p] - f[p] - i.floating[m],
            w = f[p] - i.reference[p],
            v = await (null == l.getOffsetParent
              ? void 0
              : l.getOffsetParent(c)),
            x = v ? v[y] : 0;
          (x && (await (null == l.isElement ? void 0 : l.isElement(v)))) ||
            (x = a.floating[y] || i.floating[m]);
          let k = x / 2 - h[m] / 2 - 1,
            E = R(u[g ? "top" : "left"], k),
            C = R(u[g ? "bottom" : "right"], k),
            T = x - h[m] - C,
            j = x / 2 - h[m] / 2 + (b / 2 - w / 2),
            A = O(E, R(j, T)),
            N =
              !s.arrow &&
              null != z(o) &&
              j !== A &&
              i.reference[m] / 2 - (j < E ? E : C) - h[m] / 2 < 0,
            P = N ? (j < E ? j - E : j - T) : 0;
          return {
            [p]: f[p] + P,
            data: {
              [p]: A,
              centerOffset: j - A - P,
              ...(N && { alignmentOffset: P }),
            },
            reset: N,
          };
        },
      });
      var eF =
        "undefined" != typeof document ? o.useLayoutEffect : function () {};
      function eB(e, t) {
        let r, n, o;
        if (e === t) return !0;
        if (typeof e != typeof t) return !1;
        if ("function" == typeof e && e.toString() === t.toString()) return !0;
        if (e && t && "object" == typeof e) {
          if (Array.isArray(e)) {
            if ((r = e.length) !== t.length) return !1;
            for (n = r; 0 != n--; ) if (!eB(e[n], t[n])) return !1;
            return !0;
          }
          if ((r = (o = Object.keys(e)).length) !== Object.keys(t).length)
            return !1;
          for (n = r; 0 != n--; )
            if (!{}.hasOwnProperty.call(t, o[n])) return !1;
          for (n = r; 0 != n--; ) {
            let r = o[n];
            if (("_owner" !== r || !e.$$typeof) && !eB(e[r], t[r])) return !1;
          }
          return !0;
        }
        return e != e && t != t;
      }
      function eH(e) {
        return "undefined" == typeof window
          ? 1
          : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
      }
      function eU(e, t) {
        let r = eH(e);
        return Math.round(t * r) / r;
      }
      function eG(e) {
        let t = o.useRef(e);
        return (
          eF(() => {
            t.current = e;
          }),
          t
        );
      }
      var eY = Symbol("radix.slottable");
      function eZ(e) {
        return (
          o.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === eY
        );
      }
      var eq = [
          "a",
          "button",
          "div",
          "form",
          "h2",
          "h3",
          "img",
          "input",
          "label",
          "li",
          "nav",
          "ol",
          "p",
          "select",
          "span",
          "svg",
          "ul",
        ].reduce((e, t) => {
          let r = (function (e) {
              let t = (function (e) {
                  let t = o.forwardRef((e, t) => {
                    let { children: r, ...n } = e;
                    if (o.isValidElement(r)) {
                      var i;
                      let e,
                        l,
                        a =
                          ((i = r),
                          (l =
                            (e = Object.getOwnPropertyDescriptor(
                              i.props,
                              "ref"
                            )?.get) &&
                            "isReactWarning" in e &&
                            e.isReactWarning)
                            ? i.ref
                            : (l =
                                (e = Object.getOwnPropertyDescriptor(
                                  i,
                                  "ref"
                                )?.get) &&
                                "isReactWarning" in e &&
                                e.isReactWarning)
                            ? i.props.ref
                            : i.props.ref || i.ref),
                        c = (function (e, t) {
                          let r = { ...t };
                          for (let n in t) {
                            let o = e[n],
                              i = t[n];
                            /^on[A-Z]/.test(n)
                              ? o && i
                                ? (r[n] = (...e) => {
                                    let t = i(...e);
                                    return o(...e), t;
                                  })
                                : o && (r[n] = o)
                              : "style" === n
                              ? (r[n] = { ...o, ...i })
                              : "className" === n &&
                                (r[n] = [o, i].filter(Boolean).join(" "));
                          }
                          return { ...e, ...r };
                        })(n, r.props);
                      return (
                        r.type !== o.Fragment && (c.ref = t ? s(t, a) : a),
                        o.cloneElement(r, c)
                      );
                    }
                    return o.Children.count(r) > 1
                      ? o.Children.only(null)
                      : null;
                  });
                  return (t.displayName = `${e}.SlotClone`), t;
                })(e),
                r = o.forwardRef((e, r) => {
                  let { children: n, ...i } = e,
                    l = o.Children.toArray(n),
                    a = l.find(eZ);
                  if (a) {
                    let e = a.props.children,
                      n = l.map((t) =>
                        t !== a
                          ? t
                          : o.Children.count(e) > 1
                          ? o.Children.only(null)
                          : o.isValidElement(e)
                          ? e.props.children
                          : null
                      );
                    return (0, d.jsx)(t, {
                      ...i,
                      ref: r,
                      children: o.isValidElement(e)
                        ? o.cloneElement(e, void 0, n)
                        : null,
                    });
                  }
                  return (0, d.jsx)(t, { ...i, ref: r, children: n });
                });
              return (r.displayName = `${e}.Slot`), r;
            })(`Primitive.${t}`),
            n = o.forwardRef((e, n) => {
              let { asChild: o, ...i } = e;
              return (
                "undefined" != typeof window &&
                  (window[Symbol.for("radix-ui")] = !0),
                (0, d.jsx)(o ? r : t, { ...i, ref: n })
              );
            });
          return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
        }, {}),
        eX = o.forwardRef((e, t) => {
          let { children: r, width: n = 10, height: o = 5, ...i } = e;
          return (0, d.jsx)(eq.svg, {
            ...i,
            ref: t,
            width: n,
            height: o,
            viewBox: "0 0 30 10",
            preserveAspectRatio: "none",
            children: e.asChild
              ? r
              : (0, d.jsx)("polygon", { points: "0,0 30,0 15,10" }),
          });
        });
      eX.displayName = "Arrow";
      var eQ = Symbol("radix.slottable");
      function eJ(e) {
        return (
          o.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === eQ
        );
      }
      var eK = [
          "a",
          "button",
          "div",
          "form",
          "h2",
          "h3",
          "img",
          "input",
          "label",
          "li",
          "nav",
          "ol",
          "p",
          "select",
          "span",
          "svg",
          "ul",
        ].reduce((e, t) => {
          let r = (function (e) {
              let t = (function (e) {
                  let t = o.forwardRef((e, t) => {
                    let { children: r, ...n } = e;
                    if (o.isValidElement(r)) {
                      var i;
                      let e,
                        l,
                        a =
                          ((i = r),
                          (l =
                            (e = Object.getOwnPropertyDescriptor(
                              i.props,
                              "ref"
                            )?.get) &&
                            "isReactWarning" in e &&
                            e.isReactWarning)
                            ? i.ref
                            : (l =
                                (e = Object.getOwnPropertyDescriptor(
                                  i,
                                  "ref"
                                )?.get) &&
                                "isReactWarning" in e &&
                                e.isReactWarning)
                            ? i.props.ref
                            : i.props.ref || i.ref),
                        c = (function (e, t) {
                          let r = { ...t };
                          for (let n in t) {
                            let o = e[n],
                              i = t[n];
                            /^on[A-Z]/.test(n)
                              ? o && i
                                ? (r[n] = (...e) => {
                                    let t = i(...e);
                                    return o(...e), t;
                                  })
                                : o && (r[n] = o)
                              : "style" === n
                              ? (r[n] = { ...o, ...i })
                              : "className" === n &&
                                (r[n] = [o, i].filter(Boolean).join(" "));
                          }
                          return { ...e, ...r };
                        })(n, r.props);
                      return (
                        r.type !== o.Fragment && (c.ref = t ? s(t, a) : a),
                        o.cloneElement(r, c)
                      );
                    }
                    return o.Children.count(r) > 1
                      ? o.Children.only(null)
                      : null;
                  });
                  return (t.displayName = `${e}.SlotClone`), t;
                })(e),
                r = o.forwardRef((e, r) => {
                  let { children: n, ...i } = e,
                    l = o.Children.toArray(n),
                    a = l.find(eJ);
                  if (a) {
                    let e = a.props.children,
                      n = l.map((t) =>
                        t !== a
                          ? t
                          : o.Children.count(e) > 1
                          ? o.Children.only(null)
                          : o.isValidElement(e)
                          ? e.props.children
                          : null
                      );
                    return (0, d.jsx)(t, {
                      ...i,
                      ref: r,
                      children: o.isValidElement(e)
                        ? o.cloneElement(e, void 0, n)
                        : null,
                    });
                  }
                  return (0, d.jsx)(t, { ...i, ref: r, children: n });
                });
              return (r.displayName = `${e}.Slot`), r;
            })(`Primitive.${t}`),
            n = o.forwardRef((e, n) => {
              let { asChild: o, ...i } = e;
              return (
                "undefined" != typeof window &&
                  (window[Symbol.for("radix-ui")] = !0),
                (0, d.jsx)(o ? r : t, { ...i, ref: n })
              );
            });
          return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
        }, {}),
        e0 = "Popper",
        [e1, e2] = (function (e, t = []) {
          let r = [],
            n = () => {
              let t = r.map((e) => o.createContext(e));
              return function (r) {
                let n = r?.[e] || t;
                return o.useMemo(
                  () => ({ [`__scope${e}`]: { ...r, [e]: n } }),
                  [r, n]
                );
              };
            };
          return (
            (n.scopeName = e),
            [
              function (t, n) {
                let i = o.createContext(n),
                  l = r.length;
                r = [...r, n];
                let a = (t) => {
                  let { scope: r, children: n, ...a } = t,
                    s = r?.[e]?.[l] || i,
                    c = o.useMemo(() => a, Object.values(a));
                  return (0, d.jsx)(s.Provider, { value: c, children: n });
                };
                return (
                  (a.displayName = t + "Provider"),
                  [
                    a,
                    function (r, a) {
                      let s = a?.[e]?.[l] || i,
                        c = o.useContext(s);
                      if (c) return c;
                      if (void 0 !== n) return n;
                      throw Error(`\`${r}\` must be used within \`${t}\``);
                    },
                  ]
                );
              },
              (function (...e) {
                let t = e[0];
                if (1 === e.length) return t;
                let r = () => {
                  let r = e.map((e) => ({
                    useScope: e(),
                    scopeName: e.scopeName,
                  }));
                  return function (e) {
                    let n = r.reduce((t, { useScope: r, scopeName: n }) => {
                      let o = r(e)[`__scope${n}`];
                      return { ...t, ...o };
                    }, {});
                    return o.useMemo(
                      () => ({ [`__scope${t.scopeName}`]: n }),
                      [n]
                    );
                  };
                };
                return (r.scopeName = t.scopeName), r;
              })(n, ...t),
            ]
          );
        })(e0),
        [e6, e5] = e1(e0),
        e3 = (e) => {
          let { __scopePopper: t, children: r } = e,
            [n, i] = o.useState(null);
          return (0, d.jsx)(e6, {
            scope: t,
            anchor: n,
            onAnchorChange: i,
            children: r,
          });
        };
      e3.displayName = e0;
      var e4 = "PopperAnchor",
        e7 = o.forwardRef((e, t) => {
          let { __scopePopper: r, virtualRef: n, ...i } = e,
            l = e5(e4, r),
            a = o.useRef(null),
            s = c(t, a),
            u = o.useRef(null);
          return (
            o.useEffect(() => {
              let e = u.current;
              (u.current = n?.current || a.current),
                e !== u.current && l.onAnchorChange(u.current);
            }),
            n ? null : (0, d.jsx)(eK.div, { ...i, ref: s })
          );
        });
      e7.displayName = e4;
      var e8 = "PopperContent",
        [e9, te] = e1(e8),
        tt = o.forwardRef((e, t) => {
          let {
              __scopePopper: r,
              side: n = "bottom",
              sideOffset: i = 0,
              align: l = "center",
              alignOffset: a = 0,
              arrowPadding: s = 0,
              avoidCollisions: f = !0,
              collisionBoundary: p = [],
              collisionPadding: m = 0,
              sticky: g = "partial",
              hideWhenDetached: y = !1,
              updatePositionStrategy: b = "optimized",
              onPlaced: w,
              ...v
            } = e,
            k = e5(e8, r),
            [E, C] = o.useState(null),
            T = c(t, (e) => C(e)),
            [A, N] = o.useState(null),
            P = (function (e) {
              let [t, r] = o.useState(void 0);
              return (
                x(() => {
                  if (e) {
                    r({ width: e.offsetWidth, height: e.offsetHeight });
                    let t = new ResizeObserver((t) => {
                      let n, o;
                      if (!Array.isArray(t) || !t.length) return;
                      let i = t[0];
                      if ("borderBoxSize" in i) {
                        let e = i.borderBoxSize,
                          t = Array.isArray(e) ? e[0] : e;
                        (n = t.inlineSize), (o = t.blockSize);
                      } else (n = e.offsetWidth), (o = e.offsetHeight);
                      r({ width: n, height: o });
                    });
                    return (
                      t.observe(e, { box: "border-box" }), () => t.unobserve(e)
                    );
                  }
                  r(void 0);
                }, [e]),
                t
              );
            })(A),
            $ = P?.width ?? 0,
            U = P?.height ?? 0,
            G =
              "number" == typeof m
                ? m
                : { top: 0, right: 0, bottom: 0, left: 0, ...m },
            Y = Array.isArray(p) ? p : [p],
            Z = Y.length > 0,
            ee = { padding: G, boundary: Y.filter(ti), altBoundary: Z },
            {
              refs: et,
              floatingStyles: er,
              placement: eo,
              isPositioned: ei,
              middlewareData: el,
            } = (function (e) {
              void 0 === e && (e = {});
              let {
                  placement: t = "bottom",
                  strategy: r = "absolute",
                  middleware: n = [],
                  platform: i,
                  elements: { reference: l, floating: a } = {},
                  transform: s = !0,
                  whileElementsMounted: c,
                  open: d,
                } = e,
                [f, p] = o.useState({
                  x: 0,
                  y: 0,
                  strategy: r,
                  placement: t,
                  middlewareData: {},
                  isPositioned: !1,
                }),
                [m, h] = o.useState(n);
              eB(m, n) || h(n);
              let [g, y] = o.useState(null),
                [b, w] = o.useState(null),
                v = o.useCallback((e) => {
                  e !== C.current && ((C.current = e), y(e));
                }, []),
                x = o.useCallback((e) => {
                  e !== R.current && ((R.current = e), w(e));
                }, []),
                k = l || g,
                E = a || b,
                C = o.useRef(null),
                R = o.useRef(null),
                O = o.useRef(f),
                T = null != c,
                j = eG(c),
                A = eG(i),
                N = eG(d),
                P = o.useCallback(() => {
                  if (!C.current || !R.current) return;
                  let e = { placement: t, strategy: r, middleware: m };
                  A.current && (e.platform = A.current),
                    ((e, t, r) => {
                      let n = new Map(),
                        o = { platform: eW, ...r },
                        i = { ...o.platform, _c: n };
                      return q(e, t, { ...o, platform: i });
                    })(C.current, R.current, e).then((e) => {
                      let t = { ...e, isPositioned: !1 !== N.current };
                      S.current &&
                        !eB(O.current, t) &&
                        ((O.current = t),
                        u.flushSync(() => {
                          p(t);
                        }));
                    });
                }, [m, t, r, A, N]);
              eF(() => {
                !1 === d &&
                  O.current.isPositioned &&
                  ((O.current.isPositioned = !1),
                  p((e) => ({ ...e, isPositioned: !1 })));
              }, [d]);
              let S = o.useRef(!1);
              eF(
                () => (
                  (S.current = !0),
                  () => {
                    S.current = !1;
                  }
                ),
                []
              ),
                eF(() => {
                  if ((k && (C.current = k), E && (R.current = E), k && E)) {
                    if (j.current) return j.current(k, E, P);
                    P();
                  }
                }, [k, E, P, j, T]);
              let L = o.useMemo(
                  () => ({
                    reference: C,
                    floating: R,
                    setReference: v,
                    setFloating: x,
                  }),
                  [v, x]
                ),
                z = o.useMemo(() => ({ reference: k, floating: E }), [k, E]),
                _ = o.useMemo(() => {
                  let e = { position: r, left: 0, top: 0 };
                  if (!z.floating) return e;
                  let t = eU(z.floating, f.x),
                    n = eU(z.floating, f.y);
                  return s
                    ? {
                        ...e,
                        transform: "translate(" + t + "px, " + n + "px)",
                        ...(eH(z.floating) >= 1.5 && {
                          willChange: "transform",
                        }),
                      }
                    : { position: r, left: t, top: n };
                }, [r, s, z.floating, f.x, f.y]);
              return o.useMemo(
                () => ({
                  ...f,
                  update: P,
                  refs: L,
                  elements: z,
                  floatingStyles: _,
                }),
                [f, P, L, z, _]
              );
            })({
              strategy: "fixed",
              placement: n + ("center" !== l ? "-" + l : ""),
              whileElementsMounted: (...e) =>
                (function (e, t, r, n) {
                  let o;
                  void 0 === n && (n = {});
                  let {
                      ancestorScroll: i = !0,
                      ancestorResize: l = !0,
                      elementResize: a = "function" == typeof ResizeObserver,
                      layoutShift: s = "function" ==
                        typeof IntersectionObserver,
                      animationFrame: c = !1,
                    } = n,
                    d = eO(e),
                    u = i || l ? [...(d ? eE(d) : []), ...eE(t)] : [];
                  u.forEach((e) => {
                    i && e.addEventListener("scroll", r, { passive: !0 }),
                      l && e.addEventListener("resize", r);
                  });
                  let f =
                      d && s
                        ? (function (e, t) {
                            let r,
                              n = null,
                              o = en(e);
                            function i() {
                              var e;
                              clearTimeout(r),
                                null == (e = n) || e.disconnect(),
                                (n = null);
                            }
                            return (
                              !(function l(a, s) {
                                void 0 === a && (a = !1),
                                  void 0 === s && (s = 1),
                                  i();
                                let c = e.getBoundingClientRect(),
                                  { left: d, top: u, width: f, height: p } = c;
                                if ((a || t(), !f || !p)) return;
                                let m = j(u),
                                  h = j(o.clientWidth - (d + f)),
                                  g = {
                                    rootMargin:
                                      -m +
                                      "px " +
                                      -h +
                                      "px " +
                                      -j(o.clientHeight - (u + p)) +
                                      "px " +
                                      -j(d) +
                                      "px",
                                    threshold: O(0, R(1, s)) || 1,
                                  },
                                  y = !0;
                                function b(t) {
                                  let n = t[0].intersectionRatio;
                                  if (n !== s) {
                                    if (!y) return l();
                                    n
                                      ? l(!1, n)
                                      : (r = setTimeout(() => {
                                          l(!1, 1e-7);
                                        }, 1e3));
                                  }
                                  1 !== n ||
                                    eI(c, e.getBoundingClientRect()) ||
                                    l(),
                                    (y = !1);
                                }
                                try {
                                  n = new IntersectionObserver(b, {
                                    ...g,
                                    root: o.ownerDocument,
                                  });
                                } catch (e) {
                                  n = new IntersectionObserver(b, g);
                                }
                                n.observe(e);
                              })(!0),
                              i
                            );
                          })(d, r)
                        : null,
                    p = -1,
                    m = null;
                  a &&
                    ((m = new ResizeObserver((e) => {
                      let [n] = e;
                      n &&
                        n.target === d &&
                        m &&
                        (m.unobserve(t),
                        cancelAnimationFrame(p),
                        (p = requestAnimationFrame(() => {
                          var e;
                          null == (e = m) || e.observe(t);
                        }))),
                        r();
                    })),
                    d && !c && m.observe(d),
                    m.observe(t));
                  let h = c ? eN(e) : null;
                  return (
                    c &&
                      (function t() {
                        let n = eN(e);
                        h && !eI(h, n) && r(),
                          (h = n),
                          (o = requestAnimationFrame(t));
                      })(),
                    r(),
                    () => {
                      var e;
                      u.forEach((e) => {
                        i && e.removeEventListener("scroll", r),
                          l && e.removeEventListener("resize", r);
                      }),
                        null == f || f(),
                        null == (e = m) || e.disconnect(),
                        (m = null),
                        c && cancelAnimationFrame(o);
                    }
                  );
                })(...e, { animationFrame: "always" === b }),
              elements: { reference: k.anchor },
              middleware: [
                ((e, t) => ({
                  ...(function (e) {
                    return (
                      void 0 === e && (e = 0),
                      {
                        name: "offset",
                        options: e,
                        async fn(t) {
                          var r, n;
                          let {
                              x: o,
                              y: i,
                              placement: l,
                              middlewareData: a,
                            } = t,
                            s = await K(t, e);
                          return l ===
                            (null == (r = a.offset) ? void 0 : r.placement) &&
                            null != (n = a.arrow) &&
                            n.alignmentOffset
                            ? {}
                            : {
                                x: o + s.x,
                                y: i + s.y,
                                data: { ...s, placement: l },
                              };
                        },
                      }
                    );
                  })(e),
                  options: [e, t],
                }))({ mainAxis: i + U, alignmentAxis: a }),
                f &&
                  ((e, t) => ({
                    ...(function (e) {
                      return (
                        void 0 === e && (e = {}),
                        {
                          name: "shift",
                          options: e,
                          async fn(t) {
                            let { x: r, y: n, placement: o, platform: i } = t,
                              {
                                mainAxis: l = !0,
                                crossAxis: a = !1,
                                limiter: s = {
                                  fn: (e) => {
                                    let { x: t, y: r } = e;
                                    return { x: t, y: r };
                                  },
                                },
                                ...c
                              } = S(e, t),
                              d = { x: r, y: n },
                              u = await i.detectOverflow(t, c),
                              f = M(L(o)),
                              p = _(f),
                              m = d[p],
                              h = d[f];
                            if (l) {
                              let e = "y" === p ? "top" : "left",
                                t = "y" === p ? "bottom" : "right",
                                r = m + u[e],
                                n = m - u[t];
                              m = O(r, R(m, n));
                            }
                            if (a) {
                              let e = "y" === f ? "top" : "left",
                                t = "y" === f ? "bottom" : "right",
                                r = h + u[e],
                                n = h - u[t];
                              h = O(r, R(h, n));
                            }
                            let g = s.fn({ ...t, [p]: m, [f]: h });
                            return {
                              ...g,
                              data: {
                                x: g.x - r,
                                y: g.y - n,
                                enabled: { [p]: l, [f]: a },
                              },
                            };
                          },
                        }
                      );
                    })(e),
                    options: [e, t],
                  }))({
                    mainAxis: !0,
                    crossAxis: !1,
                    limiter:
                      "partial" === g
                        ? ((e, t) => ({
                            ...(function (e) {
                              return (
                                void 0 === e && (e = {}),
                                {
                                  options: e,
                                  fn(t) {
                                    let {
                                        x: r,
                                        y: n,
                                        placement: o,
                                        rects: i,
                                        middlewareData: l,
                                      } = t,
                                      {
                                        offset: a = 0,
                                        mainAxis: s = !0,
                                        crossAxis: c = !0,
                                      } = S(e, t),
                                      d = { x: r, y: n },
                                      u = M(o),
                                      f = _(u),
                                      p = d[f],
                                      m = d[u],
                                      h = S(a, t),
                                      g =
                                        "number" == typeof h
                                          ? { mainAxis: h, crossAxis: 0 }
                                          : { mainAxis: 0, crossAxis: 0, ...h };
                                    if (s) {
                                      let e = "y" === f ? "height" : "width",
                                        t =
                                          i.reference[f] -
                                          i.floating[e] +
                                          g.mainAxis,
                                        r =
                                          i.reference[f] +
                                          i.reference[e] -
                                          g.mainAxis;
                                      p < t ? (p = t) : p > r && (p = r);
                                    }
                                    if (c) {
                                      var y, b;
                                      let e = "y" === f ? "width" : "height",
                                        t = J.has(L(o)),
                                        r =
                                          i.reference[u] -
                                          i.floating[e] +
                                          ((t &&
                                            (null == (y = l.offset)
                                              ? void 0
                                              : y[u])) ||
                                            0) +
                                          (t ? 0 : g.crossAxis),
                                        n =
                                          i.reference[u] +
                                          i.reference[e] +
                                          (t
                                            ? 0
                                            : (null == (b = l.offset)
                                                ? void 0
                                                : b[u]) || 0) -
                                          (t ? g.crossAxis : 0);
                                      m < r ? (m = r) : m > n && (m = n);
                                    }
                                    return { [f]: p, [u]: m };
                                  },
                                }
                              );
                            })(e),
                            options: [e, t],
                          }))()
                        : void 0,
                    ...ee,
                  }),
                f &&
                  ((e, t) => ({
                    ...(function (e) {
                      return (
                        void 0 === e && (e = {}),
                        {
                          name: "flip",
                          options: e,
                          async fn(t) {
                            var r, n, o, i, l;
                            let {
                                placement: a,
                                middlewareData: s,
                                rects: c,
                                initialPlacement: d,
                                platform: u,
                                elements: f,
                              } = t,
                              {
                                mainAxis: p = !0,
                                crossAxis: m = !0,
                                fallbackPlacements: h,
                                fallbackStrategy: g = "bestFit",
                                fallbackAxisSideDirection: y = "none",
                                flipAlignment: b = !0,
                                ...w
                              } = S(e, t);
                            if (null != (r = s.arrow) && r.alignmentOffset)
                              return {};
                            let v = L(a),
                              x = M(d),
                              k = L(d) === d,
                              E = await (null == u.isRTL
                                ? void 0
                                : u.isRTL(f.floating)),
                              C =
                                h ||
                                (k || !b
                                  ? [H(d)]
                                  : (function (e) {
                                      let t = H(e);
                                      return [W(e), t, W(t)];
                                    })(d)),
                              R = "none" !== y;
                            !h &&
                              R &&
                              C.push(
                                ...(function (e, t, r, n) {
                                  let o = z(e),
                                    i = (function (e, t, r) {
                                      switch (e) {
                                        case "top":
                                        case "bottom":
                                          if (r) return t ? V : I;
                                          return t ? I : V;
                                        case "left":
                                        case "right":
                                          return t ? F : B;
                                        default:
                                          return [];
                                      }
                                    })(L(e), "start" === r, n);
                                  return (
                                    o &&
                                      ((i = i.map((e) => e + "-" + o)),
                                      t && (i = i.concat(i.map(W)))),
                                    i
                                  );
                                })(d, b, y, E)
                              );
                            let O = [d, ...C],
                              T = await u.detectOverflow(t, w),
                              j = [],
                              A =
                                (null == (n = s.flip) ? void 0 : n.overflows) ||
                                [];
                            if ((p && j.push(T[v]), m)) {
                              let e = (function (e, t, r) {
                                void 0 === r && (r = !1);
                                let n = z(e),
                                  o = _(M(e)),
                                  i = D(o),
                                  l =
                                    "x" === o
                                      ? n === (r ? "end" : "start")
                                        ? "right"
                                        : "left"
                                      : "start" === n
                                      ? "bottom"
                                      : "top";
                                return (
                                  t.reference[i] > t.floating[i] && (l = H(l)),
                                  [l, H(l)]
                                );
                              })(a, c, E);
                              j.push(T[e[0]], T[e[1]]);
                            }
                            if (
                              ((A = [...A, { placement: a, overflows: j }]),
                              !j.every((e) => e <= 0))
                            ) {
                              let e =
                                  ((null == (o = s.flip) ? void 0 : o.index) ||
                                    0) + 1,
                                t = O[e];
                              if (
                                t &&
                                ("alignment" !== m ||
                                  x === M(t) ||
                                  A.every(
                                    (e) =>
                                      M(e.placement) !== x || e.overflows[0] > 0
                                  ))
                              )
                                return {
                                  data: { index: e, overflows: A },
                                  reset: { placement: t },
                                };
                              let r =
                                null ==
                                (i = A.filter((e) => e.overflows[0] <= 0).sort(
                                  (e, t) => e.overflows[1] - t.overflows[1]
                                )[0])
                                  ? void 0
                                  : i.placement;
                              if (!r)
                                switch (g) {
                                  case "bestFit": {
                                    let e =
                                      null ==
                                      (l = A.filter((e) => {
                                        if (R) {
                                          let t = M(e.placement);
                                          return t === x || "y" === t;
                                        }
                                        return !0;
                                      })
                                        .map((e) => [
                                          e.placement,
                                          e.overflows
                                            .filter((e) => e > 0)
                                            .reduce((e, t) => e + t, 0),
                                        ])
                                        .sort((e, t) => e[1] - t[1])[0])
                                        ? void 0
                                        : l[0];
                                    e && (r = e);
                                    break;
                                  }
                                  case "initialPlacement":
                                    r = d;
                                }
                              if (a !== r) return { reset: { placement: r } };
                            }
                            return {};
                          },
                        }
                      );
                    })(e),
                    options: [e, t],
                  }))({ ...ee }),
                ((e, t) => ({
                  ...(function (e) {
                    return (
                      void 0 === e && (e = {}),
                      {
                        name: "size",
                        options: e,
                        async fn(t) {
                          var r, n;
                          let o,
                            i,
                            {
                              placement: l,
                              rects: a,
                              platform: s,
                              elements: c,
                            } = t,
                            { apply: d = () => {}, ...u } = S(e, t),
                            f = await s.detectOverflow(t, u),
                            p = L(l),
                            m = z(l),
                            h = "y" === M(l),
                            { width: g, height: y } = a.floating;
                          "top" === p || "bottom" === p
                            ? ((o = p),
                              (i =
                                m ===
                                ((await (null == s.isRTL
                                  ? void 0
                                  : s.isRTL(c.floating)))
                                  ? "start"
                                  : "end")
                                  ? "left"
                                  : "right"))
                            : ((i = p), (o = "end" === m ? "top" : "bottom"));
                          let b = y - f.top - f.bottom,
                            w = g - f.left - f.right,
                            v = R(y - f[o], b),
                            x = R(g - f[i], w),
                            k = !t.middlewareData.shift,
                            E = v,
                            C = x;
                          if (
                            (null != (r = t.middlewareData.shift) &&
                              r.enabled.x &&
                              (C = w),
                            null != (n = t.middlewareData.shift) &&
                              n.enabled.y &&
                              (E = b),
                            k && !m)
                          ) {
                            let e = O(f.left, 0),
                              t = O(f.right, 0),
                              r = O(f.top, 0),
                              n = O(f.bottom, 0);
                            h
                              ? (C =
                                  g -
                                  2 *
                                    (0 !== e || 0 !== t
                                      ? e + t
                                      : O(f.left, f.right)))
                              : (E =
                                  y -
                                  2 *
                                    (0 !== r || 0 !== n
                                      ? r + n
                                      : O(f.top, f.bottom)));
                          }
                          await d({
                            ...t,
                            availableWidth: C,
                            availableHeight: E,
                          });
                          let T = await s.getDimensions(c.floating);
                          return g !== T.width || y !== T.height
                            ? { reset: { rects: !0 } }
                            : {};
                        },
                      }
                    );
                  })(e),
                  options: [e, t],
                }))({
                  ...ee,
                  apply: ({
                    elements: e,
                    rects: t,
                    availableWidth: r,
                    availableHeight: n,
                  }) => {
                    let { width: o, height: i } = t.reference,
                      l = e.floating.style;
                    l.setProperty("--radix-popper-available-width", `${r}px`),
                      l.setProperty(
                        "--radix-popper-available-height",
                        `${n}px`
                      ),
                      l.setProperty("--radix-popper-anchor-width", `${o}px`),
                      l.setProperty("--radix-popper-anchor-height", `${i}px`);
                  },
                }),
                A &&
                  ((e, t) => ({
                    ...((e) => ({
                      name: "arrow",
                      options: e,
                      fn(t) {
                        let { element: r, padding: n } =
                          "function" == typeof e ? e(t) : e;
                        return r && {}.hasOwnProperty.call(r, "current")
                          ? null != r.current
                            ? eV({ element: r.current, padding: n }).fn(t)
                            : {}
                          : r
                          ? eV({ element: r, padding: n }).fn(t)
                          : {};
                      },
                    }))(e),
                    options: [e, t],
                  }))({ element: A, padding: s }),
                tl({ arrowWidth: $, arrowHeight: U }),
                y &&
                  ((e, t) => ({
                    ...(function (e) {
                      return (
                        void 0 === e && (e = {}),
                        {
                          name: "hide",
                          options: e,
                          async fn(t) {
                            let { rects: r, platform: n } = t,
                              { strategy: o = "referenceHidden", ...i } = S(
                                e,
                                t
                              );
                            switch (o) {
                              case "referenceHidden": {
                                let e = X(
                                  await n.detectOverflow(t, {
                                    ...i,
                                    elementContext: "reference",
                                  }),
                                  r.reference
                                );
                                return {
                                  data: {
                                    referenceHiddenOffsets: e,
                                    referenceHidden: Q(e),
                                  },
                                };
                              }
                              case "escaped": {
                                let e = X(
                                  await n.detectOverflow(t, {
                                    ...i,
                                    altBoundary: !0,
                                  }),
                                  r.floating
                                );
                                return {
                                  data: { escapedOffsets: e, escaped: Q(e) },
                                };
                              }
                              default:
                                return {};
                            }
                          },
                        }
                      );
                    })(e),
                    options: [e, t],
                  }))({ strategy: "referenceHidden", ...ee }),
              ],
            }),
            [ea, es] = ta(eo),
            ec = h(w);
          x(() => {
            ei && ec?.();
          }, [ei, ec]);
          let ed = el.arrow?.x,
            eu = el.arrow?.y,
            ef = el.arrow?.centerOffset !== 0,
            [ep, em] = o.useState();
          return (
            x(() => {
              E && em(window.getComputedStyle(E).zIndex);
            }, [E]),
            (0, d.jsx)("div", {
              ref: et.setFloating,
              "data-radix-popper-content-wrapper": "",
              style: {
                ...er,
                transform: ei ? er.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: ep,
                "--radix-popper-transform-origin": [
                  el.transformOrigin?.x,
                  el.transformOrigin?.y,
                ].join(" "),
                ...(el.hide?.referenceHidden && {
                  visibility: "hidden",
                  pointerEvents: "none",
                }),
              },
              dir: e.dir,
              children: (0, d.jsx)(e9, {
                scope: r,
                placedSide: ea,
                onArrowChange: N,
                arrowX: ed,
                arrowY: eu,
                shouldHideArrow: ef,
                children: (0, d.jsx)(eK.div, {
                  "data-side": ea,
                  "data-align": es,
                  ...v,
                  ref: T,
                  style: { ...v.style, animation: ei ? void 0 : "none" },
                }),
              }),
            })
          );
        });
      tt.displayName = e8;
      var tr = "PopperArrow",
        tn = { top: "bottom", right: "left", bottom: "top", left: "right" },
        to = o.forwardRef(function (e, t) {
          let { __scopePopper: r, ...n } = e,
            o = te(tr, r),
            i = tn[o.placedSide];
          return (0,
          d.jsx)("span", { ref: o.onArrowChange, style: { position: "absolute", left: o.arrowX, top: o.arrowY, [i]: 0, transformOrigin: { top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[o.placedSide], transform: { top: "translateY(100%)", right: "translateY(50%) rotate(90deg) translateX(-50%)", bottom: "rotate(180deg)", left: "translateY(50%) rotate(-90deg) translateX(50%)" }[o.placedSide], visibility: o.shouldHideArrow ? "hidden" : void 0 }, children: (0, d.jsx)(eX, { ...n, ref: t, style: { ...n.style, display: "block" } }) });
        });
      function ti(e) {
        return null !== e;
      }
      to.displayName = tr;
      var tl = (e) => ({
        name: "transformOrigin",
        options: e,
        fn(t) {
          let { placement: r, rects: n, middlewareData: o } = t,
            i = o.arrow?.centerOffset !== 0,
            l = i ? 0 : e.arrowWidth,
            a = i ? 0 : e.arrowHeight,
            [s, c] = ta(r),
            d = { start: "0%", center: "50%", end: "100%" }[c],
            u = (o.arrow?.x ?? 0) + l / 2,
            f = (o.arrow?.y ?? 0) + a / 2,
            p = "",
            m = "";
          return (
            "bottom" === s
              ? ((p = i ? d : `${u}px`), (m = `${-a}px`))
              : "top" === s
              ? ((p = i ? d : `${u}px`), (m = `${n.floating.height + a}px`))
              : "right" === s
              ? ((p = `${-a}px`), (m = i ? d : `${f}px`))
              : "left" === s &&
                ((p = `${n.floating.width + a}px`), (m = i ? d : `${f}px`)),
            { data: { x: p, y: m } }
          );
        },
      });
      function ta(e) {
        let [t, r = "center"] = e.split("-");
        return [t, r];
      }
      var ts = Symbol("radix.slottable");
      function tc(e) {
        return (
          o.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === ts
        );
      }
      var td = [
          "a",
          "button",
          "div",
          "form",
          "h2",
          "h3",
          "img",
          "input",
          "label",
          "li",
          "nav",
          "ol",
          "p",
          "select",
          "span",
          "svg",
          "ul",
        ].reduce((e, t) => {
          let r = (function (e) {
              let t = (function (e) {
                  let t = o.forwardRef((e, t) => {
                    let { children: r, ...n } = e;
                    if (o.isValidElement(r)) {
                      var i;
                      let e,
                        l,
                        a =
                          ((i = r),
                          (l =
                            (e = Object.getOwnPropertyDescriptor(
                              i.props,
                              "ref"
                            )?.get) &&
                            "isReactWarning" in e &&
                            e.isReactWarning)
                            ? i.ref
                            : (l =
                                (e = Object.getOwnPropertyDescriptor(
                                  i,
                                  "ref"
                                )?.get) &&
                                "isReactWarning" in e &&
                                e.isReactWarning)
                            ? i.props.ref
                            : i.props.ref || i.ref),
                        c = (function (e, t) {
                          let r = { ...t };
                          for (let n in t) {
                            let o = e[n],
                              i = t[n];
                            /^on[A-Z]/.test(n)
                              ? o && i
                                ? (r[n] = (...e) => {
                                    let t = i(...e);
                                    return o(...e), t;
                                  })
                                : o && (r[n] = o)
                              : "style" === n
                              ? (r[n] = { ...o, ...i })
                              : "className" === n &&
                                (r[n] = [o, i].filter(Boolean).join(" "));
                          }
                          return { ...e, ...r };
                        })(n, r.props);
                      return (
                        r.type !== o.Fragment && (c.ref = t ? s(t, a) : a),
                        o.cloneElement(r, c)
                      );
                    }
                    return o.Children.count(r) > 1
                      ? o.Children.only(null)
                      : null;
                  });
                  return (t.displayName = `${e}.SlotClone`), t;
                })(e),
                r = o.forwardRef((e, r) => {
                  let { children: n, ...i } = e,
                    l = o.Children.toArray(n),
                    a = l.find(tc);
                  if (a) {
                    let e = a.props.children,
                      n = l.map((t) =>
                        t !== a
                          ? t
                          : o.Children.count(e) > 1
                          ? o.Children.only(null)
                          : o.isValidElement(e)
                          ? e.props.children
                          : null
                      );
                    return (0, d.jsx)(t, {
                      ...i,
                      ref: r,
                      children: o.isValidElement(e)
                        ? o.cloneElement(e, void 0, n)
                        : null,
                    });
                  }
                  return (0, d.jsx)(t, { ...i, ref: r, children: n });
                });
              return (r.displayName = `${e}.Slot`), r;
            })(`Primitive.${t}`),
            n = o.forwardRef((e, n) => {
              let { asChild: o, ...i } = e;
              return (
                "undefined" != typeof window &&
                  (window[Symbol.for("radix-ui")] = !0),
                (0, d.jsx)(o ? r : t, { ...i, ref: n })
              );
            });
          return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
        }, {}),
        tu = o.forwardRef((e, t) => {
          let { container: r, ...n } = e,
            [i, l] = o.useState(!1);
          x(() => l(!0), []);
          let a = r || (i && globalThis?.document?.body);
          return a
            ? u.createPortal((0, d.jsx)(td.div, { ...n, ref: t }), a)
            : null;
        });
      tu.displayName = "Portal";
      var tf = (e) => {
        let { present: t, children: r } = e,
          n = (function (e) {
            var t, r;
            let [n, i] = o.useState(),
              l = o.useRef(null),
              a = o.useRef(e),
              s = o.useRef("none"),
              [c, d] =
                ((t = e ? "mounted" : "unmounted"),
                (r = {
                  mounted: {
                    UNMOUNT: "unmounted",
                    ANIMATION_OUT: "unmountSuspended",
                  },
                  unmountSuspended: {
                    MOUNT: "mounted",
                    ANIMATION_END: "unmounted",
                  },
                  unmounted: { MOUNT: "mounted" },
                }),
                o.useReducer((e, t) => r[e][t] ?? e, t));
            return (
              o.useEffect(() => {
                let e = tp(l.current);
                s.current = "mounted" === c ? e : "none";
              }, [c]),
              x(() => {
                let t = l.current,
                  r = a.current;
                if (r !== e) {
                  let n = s.current,
                    o = tp(t);
                  e
                    ? d("MOUNT")
                    : "none" === o || t?.display === "none"
                    ? d("UNMOUNT")
                    : r && n !== o
                    ? d("ANIMATION_OUT")
                    : d("UNMOUNT"),
                    (a.current = e);
                }
              }, [e, d]),
              x(() => {
                if (n) {
                  let e,
                    t = n.ownerDocument.defaultView ?? window,
                    r = (r) => {
                      let o = tp(l.current).includes(
                        CSS.escape(r.animationName)
                      );
                      if (
                        r.target === n &&
                        o &&
                        (d("ANIMATION_END"), !a.current)
                      ) {
                        let r = n.style.animationFillMode;
                        (n.style.animationFillMode = "forwards"),
                          (e = t.setTimeout(() => {
                            "forwards" === n.style.animationFillMode &&
                              (n.style.animationFillMode = r);
                          }));
                      }
                    },
                    o = (e) => {
                      e.target === n && (s.current = tp(l.current));
                    };
                  return (
                    n.addEventListener("animationstart", o),
                    n.addEventListener("animationcancel", r),
                    n.addEventListener("animationend", r),
                    () => {
                      t.clearTimeout(e),
                        n.removeEventListener("animationstart", o),
                        n.removeEventListener("animationcancel", r),
                        n.removeEventListener("animationend", r);
                    }
                  );
                }
                d("ANIMATION_END");
              }, [n, d]),
              {
                isPresent: ["mounted", "unmountSuspended"].includes(c),
                ref: o.useCallback((e) => {
                  (l.current = e ? getComputedStyle(e) : null), i(e);
                }, []),
              }
            );
          })(t),
          i =
            "function" == typeof r
              ? r({ present: n.isPresent })
              : o.Children.only(r),
          l = c(
            n.ref,
            (function (e) {
              let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
                r = t && "isReactWarning" in t && t.isReactWarning;
              return r
                ? e.ref
                : (r =
                    (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) &&
                    "isReactWarning" in t &&
                    t.isReactWarning)
                ? e.props.ref
                : e.props.ref || e.ref;
            })(i)
          );
        return "function" == typeof r || n.isPresent
          ? o.cloneElement(i, { ref: l })
          : null;
      };
      function tp(e) {
        return e?.animationName || "none";
      }
      tf.displayName = "Presence";
      var tm = Symbol("radix.slottable");
      function th(e) {
        return (
          o.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === tm
        );
      }
      var tg = [
          "a",
          "button",
          "div",
          "form",
          "h2",
          "h3",
          "img",
          "input",
          "label",
          "li",
          "nav",
          "ol",
          "p",
          "select",
          "span",
          "svg",
          "ul",
        ].reduce((e, t) => {
          let r = (function (e) {
              let t = (function (e) {
                  let t = o.forwardRef((e, t) => {
                    let { children: r, ...n } = e;
                    if (o.isValidElement(r)) {
                      var i;
                      let e,
                        l,
                        a =
                          ((i = r),
                          (l =
                            (e = Object.getOwnPropertyDescriptor(
                              i.props,
                              "ref"
                            )?.get) &&
                            "isReactWarning" in e &&
                            e.isReactWarning)
                            ? i.ref
                            : (l =
                                (e = Object.getOwnPropertyDescriptor(
                                  i,
                                  "ref"
                                )?.get) &&
                                "isReactWarning" in e &&
                                e.isReactWarning)
                            ? i.props.ref
                            : i.props.ref || i.ref),
                        c = (function (e, t) {
                          let r = { ...t };
                          for (let n in t) {
                            let o = e[n],
                              i = t[n];
                            /^on[A-Z]/.test(n)
                              ? o && i
                                ? (r[n] = (...e) => {
                                    let t = i(...e);
                                    return o(...e), t;
                                  })
                                : o && (r[n] = o)
                              : "style" === n
                              ? (r[n] = { ...o, ...i })
                              : "className" === n &&
                                (r[n] = [o, i].filter(Boolean).join(" "));
                          }
                          return { ...e, ...r };
                        })(n, r.props);
                      return (
                        r.type !== o.Fragment && (c.ref = t ? s(t, a) : a),
                        o.cloneElement(r, c)
                      );
                    }
                    return o.Children.count(r) > 1
                      ? o.Children.only(null)
                      : null;
                  });
                  return (t.displayName = `${e}.SlotClone`), t;
                })(e),
                r = o.forwardRef((e, r) => {
                  let { children: n, ...i } = e,
                    l = o.Children.toArray(n),
                    a = l.find(th);
                  if (a) {
                    let e = a.props.children,
                      n = l.map((t) =>
                        t !== a
                          ? t
                          : o.Children.count(e) > 1
                          ? o.Children.only(null)
                          : o.isValidElement(e)
                          ? e.props.children
                          : null
                      );
                    return (0, d.jsx)(t, {
                      ...i,
                      ref: r,
                      children: o.isValidElement(e)
                        ? o.cloneElement(e, void 0, n)
                        : null,
                    });
                  }
                  return (0, d.jsx)(t, { ...i, ref: r, children: n });
                });
              return (r.displayName = `${e}.Slot`), r;
            })(`Primitive.${t}`),
            n = o.forwardRef((e, n) => {
              let { asChild: o, ...i } = e;
              return (
                "undefined" != typeof window &&
                  (window[Symbol.for("radix-ui")] = !0),
                (0, d.jsx)(o ? r : t, { ...i, ref: n })
              );
            });
          return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
        }, {}),
        ty = i[" useInsertionEffect ".trim().toString()] || x;
      Symbol("RADIX:SYNC_STATE");
      var tb = Symbol("radix.slottable");
      function tw(e) {
        return (
          o.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === tb
        );
      }
      var tv = [
          "a",
          "button",
          "div",
          "form",
          "h2",
          "h3",
          "img",
          "input",
          "label",
          "li",
          "nav",
          "ol",
          "p",
          "select",
          "span",
          "svg",
          "ul",
        ].reduce((e, t) => {
          let r = (function (e) {
              let t = (function (e) {
                  let t = o.forwardRef((e, t) => {
                    let { children: r, ...n } = e;
                    if (o.isValidElement(r)) {
                      var i;
                      let e,
                        l,
                        a =
                          ((i = r),
                          (l =
                            (e = Object.getOwnPropertyDescriptor(
                              i.props,
                              "ref"
                            )?.get) &&
                            "isReactWarning" in e &&
                            e.isReactWarning)
                            ? i.ref
                            : (l =
                                (e = Object.getOwnPropertyDescriptor(
                                  i,
                                  "ref"
                                )?.get) &&
                                "isReactWarning" in e &&
                                e.isReactWarning)
                            ? i.props.ref
                            : i.props.ref || i.ref),
                        c = (function (e, t) {
                          let r = { ...t };
                          for (let n in t) {
                            let o = e[n],
                              i = t[n];
                            /^on[A-Z]/.test(n)
                              ? o && i
                                ? (r[n] = (...e) => {
                                    let t = i(...e);
                                    return o(...e), t;
                                  })
                                : o && (r[n] = o)
                              : "style" === n
                              ? (r[n] = { ...o, ...i })
                              : "className" === n &&
                                (r[n] = [o, i].filter(Boolean).join(" "));
                          }
                          return { ...e, ...r };
                        })(n, r.props);
                      return (
                        r.type !== o.Fragment && (c.ref = t ? s(t, a) : a),
                        o.cloneElement(r, c)
                      );
                    }
                    return o.Children.count(r) > 1
                      ? o.Children.only(null)
                      : null;
                  });
                  return (t.displayName = `${e}.SlotClone`), t;
                })(e),
                r = o.forwardRef((e, r) => {
                  let { children: n, ...i } = e,
                    l = o.Children.toArray(n),
                    a = l.find(tw);
                  if (a) {
                    let e = a.props.children,
                      n = l.map((t) =>
                        t !== a
                          ? t
                          : o.Children.count(e) > 1
                          ? o.Children.only(null)
                          : o.isValidElement(e)
                          ? e.props.children
                          : null
                      );
                    return (0, d.jsx)(t, {
                      ...i,
                      ref: r,
                      children: o.isValidElement(e)
                        ? o.cloneElement(e, void 0, n)
                        : null,
                    });
                  }
                  return (0, d.jsx)(t, { ...i, ref: r, children: n });
                });
              return (r.displayName = `${e}.Slot`), r;
            })(`Primitive.${t}`),
            n = o.forwardRef((e, n) => {
              let { asChild: o, ...i } = e;
              return (
                "undefined" != typeof window &&
                  (window[Symbol.for("radix-ui")] = !0),
                (0, d.jsx)(o ? r : t, { ...i, ref: n })
              );
            });
          return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
        }, {}),
        tx = Object.freeze({
          position: "absolute",
          border: 0,
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          wordWrap: "normal",
        }),
        tk = o.forwardRef((e, t) =>
          (0, d.jsx)(tv.span, { ...e, ref: t, style: { ...tx, ...e.style } })
        );
      tk.displayName = "VisuallyHidden";
      var [tE, tC] = (function (e, t = []) {
          let r = [],
            n = () => {
              let t = r.map((e) => o.createContext(e));
              return function (r) {
                let n = r?.[e] || t;
                return o.useMemo(
                  () => ({ [`__scope${e}`]: { ...r, [e]: n } }),
                  [r, n]
                );
              };
            };
          return (
            (n.scopeName = e),
            [
              function (t, n) {
                let i = o.createContext(n),
                  l = r.length;
                r = [...r, n];
                let a = (t) => {
                  let { scope: r, children: n, ...a } = t,
                    s = r?.[e]?.[l] || i,
                    c = o.useMemo(() => a, Object.values(a));
                  return (0, d.jsx)(s.Provider, { value: c, children: n });
                };
                return (
                  (a.displayName = t + "Provider"),
                  [
                    a,
                    function (r, a) {
                      let s = a?.[e]?.[l] || i,
                        c = o.useContext(s);
                      if (c) return c;
                      if (void 0 !== n) return n;
                      throw Error(`\`${r}\` must be used within \`${t}\``);
                    },
                  ]
                );
              },
              (function (...e) {
                let t = e[0];
                if (1 === e.length) return t;
                let r = () => {
                  let r = e.map((e) => ({
                    useScope: e(),
                    scopeName: e.scopeName,
                  }));
                  return function (e) {
                    let n = r.reduce((t, { useScope: r, scopeName: n }) => {
                      let o = r(e)[`__scope${n}`];
                      return { ...t, ...o };
                    }, {});
                    return o.useMemo(
                      () => ({ [`__scope${t.scopeName}`]: n }),
                      [n]
                    );
                  };
                };
                return (r.scopeName = t.scopeName), r;
              })(n, ...t),
            ]
          );
        })("Tooltip", [e2]),
        tR = e2(),
        tO = "TooltipProvider",
        tT = "tooltip.open",
        [tj, tA] = tE(tO),
        tN = (e) => {
          let {
              __scopeTooltip: t,
              delayDuration: r = 700,
              skipDelayDuration: n = 300,
              disableHoverableContent: i = !1,
              children: l,
            } = e,
            a = o.useRef(!0),
            s = o.useRef(!1),
            c = o.useRef(0);
          return (
            o.useEffect(() => {
              let e = c.current;
              return () => window.clearTimeout(e);
            }, []),
            (0, d.jsx)(tj, {
              scope: t,
              isOpenDelayedRef: a,
              delayDuration: r,
              onOpen: o.useCallback(() => {
                window.clearTimeout(c.current), (a.current = !1);
              }, []),
              onClose: o.useCallback(() => {
                window.clearTimeout(c.current),
                  (c.current = window.setTimeout(() => (a.current = !0), n));
              }, [n]),
              isPointerInTransitRef: s,
              onPointerInTransitChange: o.useCallback((e) => {
                s.current = e;
              }, []),
              disableHoverableContent: i,
              children: l,
            })
          );
        };
      tN.displayName = tO;
      var tP = "Tooltip",
        [tS, tL] = tE(tP),
        tz = (e) => {
          let {
              __scopeTooltip: t,
              children: r,
              open: n,
              defaultOpen: i,
              onOpenChange: l,
              disableHoverableContent: a,
              delayDuration: s,
            } = e,
            c = tA(tP, e.__scopeTooltip),
            u = tR(t),
            [f, p] = o.useState(null),
            m = (function (e) {
              let [t, r] = o.useState(k());
              return (
                x(() => {
                  r((e) => e ?? String(E++));
                }, [void 0]),
                e || (t ? `radix-${t}` : "")
              );
            })(),
            h = o.useRef(0),
            g = a ?? c.disableHoverableContent,
            y = s ?? c.delayDuration,
            b = o.useRef(!1),
            [w, v] = (function ({
              prop: e,
              defaultProp: t,
              onChange: r = () => {},
              caller: n,
            }) {
              let [i, l, a] = (function ({ defaultProp: e, onChange: t }) {
                  let [r, n] = o.useState(e),
                    i = o.useRef(r),
                    l = o.useRef(t);
                  return (
                    ty(() => {
                      l.current = t;
                    }, [t]),
                    o.useEffect(() => {
                      i.current !== r && (l.current?.(r), (i.current = r));
                    }, [r, i]),
                    [r, n, l]
                  );
                })({ defaultProp: t, onChange: r }),
                s = void 0 !== e,
                c = s ? e : i;
              {
                let t = o.useRef(void 0 !== e);
                o.useEffect(() => {
                  let e = t.current;
                  if (e !== s) {
                    let t = s ? "controlled" : "uncontrolled";
                    console.warn(
                      `${n} is changing from ${
                        e ? "controlled" : "uncontrolled"
                      } to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
                    );
                  }
                  t.current = s;
                }, [s, n]);
              }
              return [
                c,
                o.useCallback(
                  (t) => {
                    if (s) {
                      let r = "function" == typeof t ? t(e) : t;
                      r !== e && a.current?.(r);
                    } else l(t);
                  },
                  [s, e, l, a]
                ),
              ];
            })({
              prop: n,
              defaultProp: i ?? !1,
              onChange: (e) => {
                e
                  ? (c.onOpen(), document.dispatchEvent(new CustomEvent(tT)))
                  : c.onClose(),
                  l?.(e);
              },
              caller: tP,
            }),
            C = o.useMemo(
              () =>
                w ? (b.current ? "delayed-open" : "instant-open") : "closed",
              [w]
            ),
            R = o.useCallback(() => {
              window.clearTimeout(h.current),
                (h.current = 0),
                (b.current = !1),
                v(!0);
            }, [v]),
            O = o.useCallback(() => {
              window.clearTimeout(h.current), (h.current = 0), v(!1);
            }, [v]),
            T = o.useCallback(() => {
              window.clearTimeout(h.current),
                (h.current = window.setTimeout(() => {
                  (b.current = !0), v(!0), (h.current = 0);
                }, y));
            }, [y, v]);
          return (
            o.useEffect(
              () => () => {
                h.current && (window.clearTimeout(h.current), (h.current = 0));
              },
              []
            ),
            (0, d.jsx)(e3, {
              ...u,
              children: (0, d.jsx)(tS, {
                scope: t,
                contentId: m,
                open: w,
                stateAttribute: C,
                trigger: f,
                onTriggerChange: p,
                onTriggerEnter: o.useCallback(() => {
                  c.isOpenDelayedRef.current ? T() : R();
                }, [c.isOpenDelayedRef, T, R]),
                onTriggerLeave: o.useCallback(() => {
                  g ? O() : (window.clearTimeout(h.current), (h.current = 0));
                }, [O, g]),
                onOpen: R,
                onClose: O,
                disableHoverableContent: g,
                children: r,
              }),
            })
          );
        };
      tz.displayName = tP;
      var t_ = "TooltipTrigger",
        tD = o.forwardRef((e, t) => {
          let { __scopeTooltip: r, ...n } = e,
            i = tL(t_, r),
            a = tA(t_, r),
            s = tR(r),
            u = c(t, o.useRef(null), i.onTriggerChange),
            f = o.useRef(!1),
            p = o.useRef(!1),
            m = o.useCallback(() => (f.current = !1), []);
          return (
            o.useEffect(
              () => () => document.removeEventListener("pointerup", m),
              [m]
            ),
            (0, d.jsx)(e7, {
              asChild: !0,
              ...s,
              children: (0, d.jsx)(tg.button, {
                "aria-describedby": i.open ? i.contentId : void 0,
                "data-state": i.stateAttribute,
                ...n,
                ref: u,
                onPointerMove: l(e.onPointerMove, (e) => {
                  "touch" !== e.pointerType &&
                    (p.current ||
                      a.isPointerInTransitRef.current ||
                      (i.onTriggerEnter(), (p.current = !0)));
                }),
                onPointerLeave: l(e.onPointerLeave, () => {
                  i.onTriggerLeave(), (p.current = !1);
                }),
                onPointerDown: l(e.onPointerDown, () => {
                  i.open && i.onClose(),
                    (f.current = !0),
                    document.addEventListener("pointerup", m, { once: !0 });
                }),
                onFocus: l(e.onFocus, () => {
                  f.current || i.onOpen();
                }),
                onBlur: l(e.onBlur, i.onClose),
                onClick: l(e.onClick, i.onClose),
              }),
            })
          );
        });
      tD.displayName = t_;
      var t$ = "TooltipPortal",
        [tM, tW] = tE(t$, { forceMount: void 0 }),
        tI = (e) => {
          let {
              __scopeTooltip: t,
              forceMount: r,
              children: n,
              container: o,
            } = e,
            i = tL(t$, t);
          return (0, d.jsx)(tM, {
            scope: t,
            forceMount: r,
            children: (0, d.jsx)(tf, {
              present: r || i.open,
              children: (0, d.jsx)(tu, {
                asChild: !0,
                container: o,
                children: n,
              }),
            }),
          });
        };
      tI.displayName = t$;
      var tV = "TooltipContent",
        tF = o.forwardRef((e, t) => {
          let r = tW(tV, e.__scopeTooltip),
            { forceMount: n = r.forceMount, side: o = "top", ...i } = e,
            l = tL(tV, e.__scopeTooltip);
          return (0, d.jsx)(tf, {
            present: n || l.open,
            children: l.disableHoverableContent
              ? (0, d.jsx)(tY, { side: o, ...i, ref: t })
              : (0, d.jsx)(tB, { side: o, ...i, ref: t }),
          });
        }),
        tB = o.forwardRef((e, t) => {
          let r = tL(tV, e.__scopeTooltip),
            n = tA(tV, e.__scopeTooltip),
            i = o.useRef(null),
            l = c(t, i),
            [a, s] = o.useState(null),
            { trigger: u, onClose: f } = r,
            p = i.current,
            { onPointerInTransitChange: m } = n,
            h = o.useCallback(() => {
              s(null), m(!1);
            }, [m]),
            g = o.useCallback(
              (e, t) => {
                let r = e.currentTarget,
                  n = { x: e.clientX, y: e.clientY },
                  o = (function (e, t) {
                    let r = Math.abs(t.top - e.y),
                      n = Math.abs(t.bottom - e.y),
                      o = Math.abs(t.right - e.x),
                      i = Math.abs(t.left - e.x);
                    switch (Math.min(r, n, o, i)) {
                      case i:
                        return "left";
                      case o:
                        return "right";
                      case r:
                        return "top";
                      case n:
                        return "bottom";
                      default:
                        throw Error("unreachable");
                    }
                  })(n, r.getBoundingClientRect());
                s(
                  (function (e) {
                    let t = e.slice();
                    return (
                      t.sort((e, t) =>
                        e.x < t.x
                          ? -1
                          : e.x > t.x
                          ? 1
                          : e.y < t.y
                          ? -1
                          : 1 * !!(e.y > t.y)
                      ),
                      (function (e) {
                        if (e.length <= 1) return e.slice();
                        let t = [];
                        for (let r = 0; r < e.length; r++) {
                          let n = e[r];
                          for (; t.length >= 2; ) {
                            let e = t[t.length - 1],
                              r = t[t.length - 2];
                            if (
                              (e.x - r.x) * (n.y - r.y) >=
                              (e.y - r.y) * (n.x - r.x)
                            )
                              t.pop();
                            else break;
                          }
                          t.push(n);
                        }
                        t.pop();
                        let r = [];
                        for (let t = e.length - 1; t >= 0; t--) {
                          let n = e[t];
                          for (; r.length >= 2; ) {
                            let e = r[r.length - 1],
                              t = r[r.length - 2];
                            if (
                              (e.x - t.x) * (n.y - t.y) >=
                              (e.y - t.y) * (n.x - t.x)
                            )
                              r.pop();
                            else break;
                          }
                          r.push(n);
                        }
                        return (r.pop(),
                        1 === t.length &&
                          1 === r.length &&
                          t[0].x === r[0].x &&
                          t[0].y === r[0].y)
                          ? t
                          : t.concat(r);
                      })(t)
                    );
                  })([
                    ...(function (e, t, r = 5) {
                      let n = [];
                      switch (t) {
                        case "top":
                          n.push(
                            { x: e.x - r, y: e.y + r },
                            { x: e.x + r, y: e.y + r }
                          );
                          break;
                        case "bottom":
                          n.push(
                            { x: e.x - r, y: e.y - r },
                            { x: e.x + r, y: e.y - r }
                          );
                          break;
                        case "left":
                          n.push(
                            { x: e.x + r, y: e.y - r },
                            { x: e.x + r, y: e.y + r }
                          );
                          break;
                        case "right":
                          n.push(
                            { x: e.x - r, y: e.y - r },
                            { x: e.x - r, y: e.y + r }
                          );
                      }
                      return n;
                    })(n, o),
                    ...(function (e) {
                      let { top: t, right: r, bottom: n, left: o } = e;
                      return [
                        { x: o, y: t },
                        { x: r, y: t },
                        { x: r, y: n },
                        { x: o, y: n },
                      ];
                    })(t.getBoundingClientRect()),
                  ])
                ),
                  m(!0);
              },
              [m]
            );
          return (
            o.useEffect(() => () => h(), [h]),
            o.useEffect(() => {
              if (u && p) {
                let e = (e) => g(e, p),
                  t = (e) => g(e, u);
                return (
                  u.addEventListener("pointerleave", e),
                  p.addEventListener("pointerleave", t),
                  () => {
                    u.removeEventListener("pointerleave", e),
                      p.removeEventListener("pointerleave", t);
                  }
                );
              }
            }, [u, p, g, h]),
            o.useEffect(() => {
              if (a) {
                let e = (e) => {
                  let t = e.target,
                    r = { x: e.clientX, y: e.clientY },
                    n = u?.contains(t) || p?.contains(t),
                    o = !(function (e, t) {
                      let { x: r, y: n } = e,
                        o = !1;
                      for (let e = 0, i = t.length - 1; e < t.length; i = e++) {
                        let l = t[e],
                          a = t[i],
                          s = l.x,
                          c = l.y,
                          d = a.x,
                          u = a.y;
                        c > n != u > n &&
                          r < ((d - s) * (n - c)) / (u - c) + s &&
                          (o = !o);
                      }
                      return o;
                    })(r, a);
                  n ? h() : o && (h(), f());
                };
                return (
                  document.addEventListener("pointermove", e),
                  () => document.removeEventListener("pointermove", e)
                );
              }
            }, [u, p, a, f, h]),
            (0, d.jsx)(tY, { ...e, ref: l })
          );
        }),
        [tH, tU] = tE(tP, { isInside: !1 }),
        tG = (function (e) {
          let t = ({ children: e }) => (0, d.jsx)(d.Fragment, { children: e });
          return (t.displayName = `${e}.Slottable`), (t.__radixId = tm), t;
        })("TooltipContent"),
        tY = o.forwardRef((e, t) => {
          let {
              __scopeTooltip: r,
              children: n,
              "aria-label": i,
              onEscapeKeyDown: l,
              onPointerDownOutside: a,
              ...s
            } = e,
            c = tL(tV, r),
            u = tR(r),
            { onClose: f } = c;
          return (
            o.useEffect(
              () => (
                document.addEventListener(tT, f),
                () => document.removeEventListener(tT, f)
              ),
              [f]
            ),
            o.useEffect(() => {
              if (c.trigger) {
                let e = (e) => {
                  let t = e.target;
                  t?.contains(c.trigger) && f();
                };
                return (
                  window.addEventListener("scroll", e, { capture: !0 }),
                  () => window.removeEventListener("scroll", e, { capture: !0 })
                );
              }
            }, [c.trigger, f]),
            (0, d.jsx)(b, {
              asChild: !0,
              disableOutsidePointerEvents: !1,
              onEscapeKeyDown: l,
              onPointerDownOutside: a,
              onFocusOutside: (e) => e.preventDefault(),
              onDismiss: f,
              children: (0, d.jsxs)(tt, {
                "data-state": c.stateAttribute,
                ...u,
                ...s,
                ref: t,
                style: {
                  ...s.style,
                  "--radix-tooltip-content-transform-origin":
                    "var(--radix-popper-transform-origin)",
                  "--radix-tooltip-content-available-width":
                    "var(--radix-popper-available-width)",
                  "--radix-tooltip-content-available-height":
                    "var(--radix-popper-available-height)",
                  "--radix-tooltip-trigger-width":
                    "var(--radix-popper-anchor-width)",
                  "--radix-tooltip-trigger-height":
                    "var(--radix-popper-anchor-height)",
                },
                children: [
                  (0, d.jsx)(tG, { children: n }),
                  (0, d.jsx)(tH, {
                    scope: r,
                    isInside: !0,
                    children: (0, d.jsx)(tk, {
                      id: c.contentId,
                      role: "tooltip",
                      children: i || n,
                    }),
                  }),
                ],
              }),
            })
          );
        });
      tF.displayName = tV;
      var tZ = "TooltipArrow",
        tq = o.forwardRef((e, t) => {
          let { __scopeTooltip: r, ...n } = e,
            o = tR(r);
          return tU(tZ, r).isInside
            ? null
            : (0, d.jsx)(to, { ...o, ...n, ref: t });
        });
      tq.displayName = tZ;
      var tX = tN,
        tQ = tz,
        tJ = tD,
        tK = tI,
        t0 = tF,
        t1 = tq;
    },
    9241: (e, t, r) => {
      r.d(t, { $: () => n });
      function n() {
        for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++)
          (e = arguments[r]) &&
            (t = (function e(t) {
              var r,
                n,
                o = "";
              if ("string" == typeof t || "number" == typeof t) o += t;
              else if ("object" == typeof t)
                if (Array.isArray(t)) {
                  var i = t.length;
                  for (r = 0; r < i; r++)
                    t[r] && (n = e(t[r])) && (o && (o += " "), (o += n));
                } else for (n in t) t[n] && (o && (o += " "), (o += n));
              return o;
            })(e)) &&
            (n && (n += " "), (n += t));
        return n;
      }
    },
    9573: (e, t, r) => {
      r.d(t, { QP: () => es });
      let n = (e = new Map(), t = null, r) => ({
          nextPart: e,
          validators: t,
          classGroupId: r,
        }),
        o = [],
        i = (e, t, r) => {
          if (0 == e.length - t) return r.classGroupId;
          let n = e[t],
            o = r.nextPart.get(n);
          if (o) {
            let r = i(e, t + 1, o);
            if (r) return r;
          }
          let l = r.validators;
          if (null === l) return;
          let a = 0 === t ? e.join("-") : e.slice(t).join("-"),
            s = l.length;
          for (let e = 0; e < s; e++) {
            let t = l[e];
            if (t.validator(a)) return t.classGroupId;
          }
        },
        l = (e, t) => {
          let r = n();
          for (let n in e) a(e[n], r, n, t);
          return r;
        },
        a = (e, t, r, n) => {
          let o = e.length;
          for (let i = 0; i < o; i++) s(e[i], t, r, n);
        },
        s = (e, t, r, n) =>
          "string" == typeof e
            ? void c(e, t, r)
            : "function" == typeof e
            ? void d(e, t, r, n)
            : void u(e, t, r, n),
        c = (e, t, r) => {
          ("" === e ? t : f(t, e)).classGroupId = r;
        },
        d = (e, t, r, n) => {
          if (p(e)) return void a(e(n), t, r, n);
          null === t.validators && (t.validators = []),
            t.validators.push({ classGroupId: r, validator: e });
        },
        u = (e, t, r, n) => {
          let o = Object.entries(e),
            i = o.length;
          for (let e = 0; e < i; e++) {
            let [i, l] = o[e];
            a(l, f(t, i), r, n);
          }
        },
        f = (e, t) => {
          let r = e,
            o = t.split("-"),
            i = o.length;
          for (let e = 0; e < i; e++) {
            let t = o[e],
              i = r.nextPart.get(t);
            i || ((i = n()), r.nextPart.set(t, i)), (r = i);
          }
          return r;
        },
        p = (e) => "isThemeGetter" in e && !0 === e.isThemeGetter,
        m = [],
        h = (e, t, r, n, o) => ({
          modifiers: e,
          hasImportantModifier: t,
          baseClassName: r,
          maybePostfixModifierPosition: n,
          isExternal: o,
        }),
        g = /\s+/,
        y = (e) => {
          let t;
          if ("string" == typeof e) return e;
          let r = "";
          for (let n = 0; n < e.length; n++)
            e[n] && (t = y(e[n])) && (r && (r += " "), (r += t));
          return r;
        },
        b = [],
        w = (e) => {
          let t = (t) => t[e] || b;
          return (t.isThemeGetter = !0), t;
        },
        v = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
        x = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
        k = /^\d+\/\d+$/,
        E = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
        C =
          /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
        R = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
        O = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
        T =
          /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
        j = (e) => k.test(e),
        A = (e) => !!e && !Number.isNaN(Number(e)),
        N = (e) => !!e && Number.isInteger(Number(e)),
        P = (e) => e.endsWith("%") && A(e.slice(0, -1)),
        S = (e) => E.test(e),
        L = () => !0,
        z = (e) => C.test(e) && !R.test(e),
        _ = () => !1,
        D = (e) => O.test(e),
        $ = (e) => T.test(e),
        M = (e) => !I(e) && !G(e),
        W = (e) => K(e, en, _),
        I = (e) => v.test(e),
        V = (e) => K(e, eo, z),
        F = (e) => K(e, ei, A),
        B = (e) => K(e, et, _),
        H = (e) => K(e, er, $),
        U = (e) => K(e, ea, D),
        G = (e) => x.test(e),
        Y = (e) => ee(e, eo),
        Z = (e) => ee(e, el),
        q = (e) => ee(e, et),
        X = (e) => ee(e, en),
        Q = (e) => ee(e, er),
        J = (e) => ee(e, ea, !0),
        K = (e, t, r) => {
          let n = v.exec(e);
          return !!n && (n[1] ? t(n[1]) : r(n[2]));
        },
        ee = (e, t, r = !1) => {
          let n = x.exec(e);
          return !!n && (n[1] ? t(n[1]) : r);
        },
        et = (e) => "position" === e || "percentage" === e,
        er = (e) => "image" === e || "url" === e,
        en = (e) => "length" === e || "size" === e || "bg-size" === e,
        eo = (e) => "length" === e,
        ei = (e) => "number" === e,
        el = (e) => "family-name" === e,
        ea = (e) => "shadow" === e;
      Symbol.toStringTag;
      let es = ((e, ...t) => {
        let r,
          n,
          a,
          s,
          c = (e) => {
            let t = n(e);
            if (t) return t;
            let o = ((e, t) => {
              let {
                  parseClassName: r,
                  getClassGroupId: n,
                  getConflictingClassGroupIds: o,
                  sortModifiers: i,
                } = t,
                l = [],
                a = e.trim().split(g),
                s = "";
              for (let e = a.length - 1; e >= 0; e -= 1) {
                let t = a[e],
                  {
                    isExternal: c,
                    modifiers: d,
                    hasImportantModifier: u,
                    baseClassName: f,
                    maybePostfixModifierPosition: p,
                  } = r(t);
                if (c) {
                  s = t + (s.length > 0 ? " " + s : s);
                  continue;
                }
                let m = !!p,
                  h = n(m ? f.substring(0, p) : f);
                if (!h) {
                  if (!m || !(h = n(f))) {
                    s = t + (s.length > 0 ? " " + s : s);
                    continue;
                  }
                  m = !1;
                }
                let g =
                    0 === d.length
                      ? ""
                      : 1 === d.length
                      ? d[0]
                      : i(d).join(":"),
                  y = u ? g + "!" : g,
                  b = y + h;
                if (l.indexOf(b) > -1) continue;
                l.push(b);
                let w = o(h, m);
                for (let e = 0; e < w.length; ++e) {
                  let t = w[e];
                  l.push(y + t);
                }
                s = t + (s.length > 0 ? " " + s : s);
              }
              return s;
            })(e, r);
            return a(e, o), o;
          };
        return (
          (s = (d) => (
            (n = (r = ((e) => ({
              cache: ((e) => {
                if (e < 1) return { get: () => void 0, set: () => {} };
                let t = 0,
                  r = Object.create(null),
                  n = Object.create(null),
                  o = (o, i) => {
                    (r[o] = i),
                      ++t > e && ((t = 0), (n = r), (r = Object.create(null)));
                  };
                return {
                  get(e) {
                    let t = r[e];
                    return void 0 !== t
                      ? t
                      : void 0 !== (t = n[e])
                      ? (o(e, t), t)
                      : void 0;
                  },
                  set(e, t) {
                    e in r ? (r[e] = t) : o(e, t);
                  },
                };
              })(e.cacheSize),
              parseClassName: ((e) => {
                let { prefix: t, experimentalParseClassName: r } = e,
                  n = (e) => {
                    let t,
                      r = [],
                      n = 0,
                      o = 0,
                      i = 0,
                      l = e.length;
                    for (let a = 0; a < l; a++) {
                      let l = e[a];
                      if (0 === n && 0 === o) {
                        if (":" === l) {
                          r.push(e.slice(i, a)), (i = a + 1);
                          continue;
                        }
                        if ("/" === l) {
                          t = a;
                          continue;
                        }
                      }
                      "[" === l
                        ? n++
                        : "]" === l
                        ? n--
                        : "(" === l
                        ? o++
                        : ")" === l && o--;
                    }
                    let a = 0 === r.length ? e : e.slice(i),
                      s = a,
                      c = !1;
                    return (
                      a.endsWith("!")
                        ? ((s = a.slice(0, -1)), (c = !0))
                        : a.startsWith("!") && ((s = a.slice(1)), (c = !0)),
                      h(r, c, s, t && t > i ? t - i : void 0)
                    );
                  };
                if (t) {
                  let e = t + ":",
                    r = n;
                  n = (t) =>
                    t.startsWith(e)
                      ? r(t.slice(e.length))
                      : h(m, !1, t, void 0, !0);
                }
                if (r) {
                  let e = n;
                  n = (t) => r({ className: t, parseClassName: e });
                }
                return n;
              })(e),
              sortModifiers: ((e) => {
                let t = new Map();
                return (
                  e.orderSensitiveModifiers.forEach((e, r) => {
                    t.set(e, 1e6 + r);
                  }),
                  (e) => {
                    let r = [],
                      n = [];
                    for (let o = 0; o < e.length; o++) {
                      let i = e[o],
                        l = "[" === i[0],
                        a = t.has(i);
                      l || a
                        ? (n.length > 0 && (n.sort(), r.push(...n), (n = [])),
                          r.push(i))
                        : n.push(i);
                    }
                    return n.length > 0 && (n.sort(), r.push(...n)), r;
                  }
                );
              })(e),
              ...((e) => {
                let t = ((e) => {
                    let { theme: t, classGroups: r } = e;
                    return l(r, t);
                  })(e),
                  {
                    conflictingClassGroups: r,
                    conflictingClassGroupModifiers: n,
                  } = e;
                return {
                  getClassGroupId: (e) => {
                    if (e.startsWith("[") && e.endsWith("]"))
                      return ((e) =>
                        -1 === e.slice(1, -1).indexOf(":")
                          ? void 0
                          : (() => {
                              let t = e.slice(1, -1),
                                r = t.indexOf(":"),
                                n = t.slice(0, r);
                              return n ? "arbitrary.." + n : void 0;
                            })())(e);
                    let r = e.split("-"),
                      n = +("" === r[0] && r.length > 1);
                    return i(r, n, t);
                  },
                  getConflictingClassGroupIds: (e, t) => {
                    if (t) {
                      let t = n[e],
                        i = r[e];
                      return t
                        ? i
                          ? ((e, t) => {
                              let r = Array(e.length + t.length);
                              for (let t = 0; t < e.length; t++) r[t] = e[t];
                              for (let n = 0; n < t.length; n++)
                                r[e.length + n] = t[n];
                              return r;
                            })(i, t)
                          : t
                        : i || o;
                    }
                    return r[e] || o;
                  },
                };
              })(e),
            }))(t.reduce((e, t) => t(e), e()))).cache.get),
            (a = r.cache.set),
            (s = c),
            c(d)
          )),
          (...e) =>
            s(
              ((...e) => {
                let t,
                  r,
                  n = 0,
                  o = "";
                for (; n < e.length; )
                  (t = e[n++]) && (r = y(t)) && (o && (o += " "), (o += r));
                return o;
              })(...e)
            )
        );
      })(() => {
        let e = w("color"),
          t = w("font"),
          r = w("text"),
          n = w("font-weight"),
          o = w("tracking"),
          i = w("leading"),
          l = w("breakpoint"),
          a = w("container"),
          s = w("spacing"),
          c = w("radius"),
          d = w("shadow"),
          u = w("inset-shadow"),
          f = w("text-shadow"),
          p = w("drop-shadow"),
          m = w("blur"),
          h = w("perspective"),
          g = w("aspect"),
          y = w("ease"),
          b = w("animate"),
          v = () => [
            "auto",
            "avoid",
            "all",
            "avoid-page",
            "page",
            "left",
            "right",
            "column",
          ],
          x = () => [
            "center",
            "top",
            "bottom",
            "left",
            "right",
            "top-left",
            "left-top",
            "top-right",
            "right-top",
            "bottom-right",
            "right-bottom",
            "bottom-left",
            "left-bottom",
          ],
          k = () => [...x(), G, I],
          E = () => ["auto", "hidden", "clip", "visible", "scroll"],
          C = () => ["auto", "contain", "none"],
          R = () => [G, I, s],
          O = () => [j, "full", "auto", ...R()],
          T = () => [N, "none", "subgrid", G, I],
          z = () => ["auto", { span: ["full", N, G, I] }, N, G, I],
          _ = () => [N, "auto", G, I],
          D = () => ["auto", "min", "max", "fr", G, I],
          $ = () => [
            "start",
            "end",
            "center",
            "between",
            "around",
            "evenly",
            "stretch",
            "baseline",
            "center-safe",
            "end-safe",
          ],
          K = () => [
            "start",
            "end",
            "center",
            "stretch",
            "center-safe",
            "end-safe",
          ],
          ee = () => ["auto", ...R()],
          et = () => [
            j,
            "auto",
            "full",
            "dvw",
            "dvh",
            "lvw",
            "lvh",
            "svw",
            "svh",
            "min",
            "max",
            "fit",
            ...R(),
          ],
          er = () => [e, G, I],
          en = () => [...x(), q, B, { position: [G, I] }],
          eo = () => [
            "no-repeat",
            { repeat: ["", "x", "y", "space", "round"] },
          ],
          ei = () => ["auto", "cover", "contain", X, W, { size: [G, I] }],
          el = () => [P, Y, V],
          ea = () => ["", "none", "full", c, G, I],
          es = () => ["", A, Y, V],
          ec = () => ["solid", "dashed", "dotted", "double"],
          ed = () => [
            "normal",
            "multiply",
            "screen",
            "overlay",
            "darken",
            "lighten",
            "color-dodge",
            "color-burn",
            "hard-light",
            "soft-light",
            "difference",
            "exclusion",
            "hue",
            "saturation",
            "color",
            "luminosity",
          ],
          eu = () => [A, P, q, B],
          ef = () => ["", "none", m, G, I],
          ep = () => ["none", A, G, I],
          em = () => ["none", A, G, I],
          eh = () => [A, G, I],
          eg = () => [j, "full", ...R()];
        return {
          cacheSize: 500,
          theme: {
            animate: ["spin", "ping", "pulse", "bounce"],
            aspect: ["video"],
            blur: [S],
            breakpoint: [S],
            color: [L],
            container: [S],
            "drop-shadow": [S],
            ease: ["in", "out", "in-out"],
            font: [M],
            "font-weight": [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
            ],
            "inset-shadow": [S],
            leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
            perspective: [
              "dramatic",
              "near",
              "normal",
              "midrange",
              "distant",
              "none",
            ],
            radius: [S],
            shadow: [S],
            spacing: ["px", A],
            text: [S],
            "text-shadow": [S],
            tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
          },
          classGroups: {
            aspect: [{ aspect: ["auto", "square", j, I, G, g] }],
            container: ["container"],
            columns: [{ columns: [A, I, G, a] }],
            "break-after": [{ "break-after": v() }],
            "break-before": [{ "break-before": v() }],
            "break-inside": [
              {
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"],
              },
            ],
            "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
            box: [{ box: ["border", "content"] }],
            display: [
              "block",
              "inline-block",
              "inline",
              "flex",
              "inline-flex",
              "table",
              "inline-table",
              "table-caption",
              "table-cell",
              "table-column",
              "table-column-group",
              "table-footer-group",
              "table-header-group",
              "table-row-group",
              "table-row",
              "flow-root",
              "grid",
              "inline-grid",
              "contents",
              "list-item",
              "hidden",
            ],
            sr: ["sr-only", "not-sr-only"],
            float: [{ float: ["right", "left", "none", "start", "end"] }],
            clear: [
              { clear: ["left", "right", "both", "none", "start", "end"] },
            ],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [
              { object: ["contain", "cover", "fill", "none", "scale-down"] },
            ],
            "object-position": [{ object: k() }],
            overflow: [{ overflow: E() }],
            "overflow-x": [{ "overflow-x": E() }],
            "overflow-y": [{ "overflow-y": E() }],
            overscroll: [{ overscroll: C() }],
            "overscroll-x": [{ "overscroll-x": C() }],
            "overscroll-y": [{ "overscroll-y": C() }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{ inset: O() }],
            "inset-x": [{ "inset-x": O() }],
            "inset-y": [{ "inset-y": O() }],
            start: [{ start: O() }],
            end: [{ end: O() }],
            top: [{ top: O() }],
            right: [{ right: O() }],
            bottom: [{ bottom: O() }],
            left: [{ left: O() }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{ z: [N, "auto", G, I] }],
            basis: [{ basis: [j, "full", "auto", a, ...R()] }],
            "flex-direction": [
              { flex: ["row", "row-reverse", "col", "col-reverse"] },
            ],
            "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
            flex: [{ flex: [A, j, "auto", "initial", "none", I] }],
            grow: [{ grow: ["", A, G, I] }],
            shrink: [{ shrink: ["", A, G, I] }],
            order: [{ order: [N, "first", "last", "none", G, I] }],
            "grid-cols": [{ "grid-cols": T() }],
            "col-start-end": [{ col: z() }],
            "col-start": [{ "col-start": _() }],
            "col-end": [{ "col-end": _() }],
            "grid-rows": [{ "grid-rows": T() }],
            "row-start-end": [{ row: z() }],
            "row-start": [{ "row-start": _() }],
            "row-end": [{ "row-end": _() }],
            "grid-flow": [
              {
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"],
              },
            ],
            "auto-cols": [{ "auto-cols": D() }],
            "auto-rows": [{ "auto-rows": D() }],
            gap: [{ gap: R() }],
            "gap-x": [{ "gap-x": R() }],
            "gap-y": [{ "gap-y": R() }],
            "justify-content": [{ justify: [...$(), "normal"] }],
            "justify-items": [{ "justify-items": [...K(), "normal"] }],
            "justify-self": [{ "justify-self": ["auto", ...K()] }],
            "align-content": [{ content: ["normal", ...$()] }],
            "align-items": [{ items: [...K(), { baseline: ["", "last"] }] }],
            "align-self": [
              { self: ["auto", ...K(), { baseline: ["", "last"] }] },
            ],
            "place-content": [{ "place-content": $() }],
            "place-items": [{ "place-items": [...K(), "baseline"] }],
            "place-self": [{ "place-self": ["auto", ...K()] }],
            p: [{ p: R() }],
            px: [{ px: R() }],
            py: [{ py: R() }],
            ps: [{ ps: R() }],
            pe: [{ pe: R() }],
            pt: [{ pt: R() }],
            pr: [{ pr: R() }],
            pb: [{ pb: R() }],
            pl: [{ pl: R() }],
            m: [{ m: ee() }],
            mx: [{ mx: ee() }],
            my: [{ my: ee() }],
            ms: [{ ms: ee() }],
            me: [{ me: ee() }],
            mt: [{ mt: ee() }],
            mr: [{ mr: ee() }],
            mb: [{ mb: ee() }],
            ml: [{ ml: ee() }],
            "space-x": [{ "space-x": R() }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{ "space-y": R() }],
            "space-y-reverse": ["space-y-reverse"],
            size: [{ size: et() }],
            w: [{ w: [a, "screen", ...et()] }],
            "min-w": [{ "min-w": [a, "screen", "none", ...et()] }],
            "max-w": [
              {
                "max-w": [
                  a,
                  "screen",
                  "none",
                  "prose",
                  { screen: [l] },
                  ...et(),
                ],
              },
            ],
            h: [{ h: ["screen", "lh", ...et()] }],
            "min-h": [{ "min-h": ["screen", "lh", "none", ...et()] }],
            "max-h": [{ "max-h": ["screen", "lh", ...et()] }],
            "font-size": [{ text: ["base", r, Y, V] }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{ font: [n, G, F] }],
            "font-stretch": [
              {
                "font-stretch": [
                  "ultra-condensed",
                  "extra-condensed",
                  "condensed",
                  "semi-condensed",
                  "normal",
                  "semi-expanded",
                  "expanded",
                  "extra-expanded",
                  "ultra-expanded",
                  P,
                  I,
                ],
              },
            ],
            "font-family": [{ font: [Z, I, t] }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{ tracking: [o, G, I] }],
            "line-clamp": [{ "line-clamp": [A, "none", G, F] }],
            leading: [{ leading: [i, ...R()] }],
            "list-image": [{ "list-image": ["none", G, I] }],
            "list-style-position": [{ list: ["inside", "outside"] }],
            "list-style-type": [{ list: ["disc", "decimal", "none", G, I] }],
            "text-alignment": [
              { text: ["left", "center", "right", "justify", "start", "end"] },
            ],
            "placeholder-color": [{ placeholder: er() }],
            "text-color": [{ text: er() }],
            "text-decoration": [
              "underline",
              "overline",
              "line-through",
              "no-underline",
            ],
            "text-decoration-style": [{ decoration: [...ec(), "wavy"] }],
            "text-decoration-thickness": [
              { decoration: [A, "from-font", "auto", G, V] },
            ],
            "text-decoration-color": [{ decoration: er() }],
            "underline-offset": [{ "underline-offset": [A, "auto", G, I] }],
            "text-transform": [
              "uppercase",
              "lowercase",
              "capitalize",
              "normal-case",
            ],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
            indent: [{ indent: R() }],
            "vertical-align": [
              {
                align: [
                  "baseline",
                  "top",
                  "middle",
                  "bottom",
                  "text-top",
                  "text-bottom",
                  "sub",
                  "super",
                  G,
                  I,
                ],
              },
            ],
            whitespace: [
              {
                whitespace: [
                  "normal",
                  "nowrap",
                  "pre",
                  "pre-line",
                  "pre-wrap",
                  "break-spaces",
                ],
              },
            ],
            break: [{ break: ["normal", "words", "all", "keep"] }],
            wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
            hyphens: [{ hyphens: ["none", "manual", "auto"] }],
            content: [{ content: ["none", G, I] }],
            "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
            "bg-clip": [
              { "bg-clip": ["border", "padding", "content", "text"] },
            ],
            "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
            "bg-position": [{ bg: en() }],
            "bg-repeat": [{ bg: eo() }],
            "bg-size": [{ bg: ei() }],
            "bg-image": [
              {
                bg: [
                  "none",
                  {
                    linear: [
                      { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                      N,
                      G,
                      I,
                    ],
                    radial: ["", G, I],
                    conic: [N, G, I],
                  },
                  Q,
                  H,
                ],
              },
            ],
            "bg-color": [{ bg: er() }],
            "gradient-from-pos": [{ from: el() }],
            "gradient-via-pos": [{ via: el() }],
            "gradient-to-pos": [{ to: el() }],
            "gradient-from": [{ from: er() }],
            "gradient-via": [{ via: er() }],
            "gradient-to": [{ to: er() }],
            rounded: [{ rounded: ea() }],
            "rounded-s": [{ "rounded-s": ea() }],
            "rounded-e": [{ "rounded-e": ea() }],
            "rounded-t": [{ "rounded-t": ea() }],
            "rounded-r": [{ "rounded-r": ea() }],
            "rounded-b": [{ "rounded-b": ea() }],
            "rounded-l": [{ "rounded-l": ea() }],
            "rounded-ss": [{ "rounded-ss": ea() }],
            "rounded-se": [{ "rounded-se": ea() }],
            "rounded-ee": [{ "rounded-ee": ea() }],
            "rounded-es": [{ "rounded-es": ea() }],
            "rounded-tl": [{ "rounded-tl": ea() }],
            "rounded-tr": [{ "rounded-tr": ea() }],
            "rounded-br": [{ "rounded-br": ea() }],
            "rounded-bl": [{ "rounded-bl": ea() }],
            "border-w": [{ border: es() }],
            "border-w-x": [{ "border-x": es() }],
            "border-w-y": [{ "border-y": es() }],
            "border-w-s": [{ "border-s": es() }],
            "border-w-e": [{ "border-e": es() }],
            "border-w-t": [{ "border-t": es() }],
            "border-w-r": [{ "border-r": es() }],
            "border-w-b": [{ "border-b": es() }],
            "border-w-l": [{ "border-l": es() }],
            "divide-x": [{ "divide-x": es() }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{ "divide-y": es() }],
            "divide-y-reverse": ["divide-y-reverse"],
            "border-style": [{ border: [...ec(), "hidden", "none"] }],
            "divide-style": [{ divide: [...ec(), "hidden", "none"] }],
            "border-color": [{ border: er() }],
            "border-color-x": [{ "border-x": er() }],
            "border-color-y": [{ "border-y": er() }],
            "border-color-s": [{ "border-s": er() }],
            "border-color-e": [{ "border-e": er() }],
            "border-color-t": [{ "border-t": er() }],
            "border-color-r": [{ "border-r": er() }],
            "border-color-b": [{ "border-b": er() }],
            "border-color-l": [{ "border-l": er() }],
            "divide-color": [{ divide: er() }],
            "outline-style": [{ outline: [...ec(), "none", "hidden"] }],
            "outline-offset": [{ "outline-offset": [A, G, I] }],
            "outline-w": [{ outline: ["", A, Y, V] }],
            "outline-color": [{ outline: er() }],
            shadow: [{ shadow: ["", "none", d, J, U] }],
            "shadow-color": [{ shadow: er() }],
            "inset-shadow": [{ "inset-shadow": ["none", u, J, U] }],
            "inset-shadow-color": [{ "inset-shadow": er() }],
            "ring-w": [{ ring: es() }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{ ring: er() }],
            "ring-offset-w": [{ "ring-offset": [A, V] }],
            "ring-offset-color": [{ "ring-offset": er() }],
            "inset-ring-w": [{ "inset-ring": es() }],
            "inset-ring-color": [{ "inset-ring": er() }],
            "text-shadow": [{ "text-shadow": ["none", f, J, U] }],
            "text-shadow-color": [{ "text-shadow": er() }],
            opacity: [{ opacity: [A, G, I] }],
            "mix-blend": [
              { "mix-blend": [...ed(), "plus-darker", "plus-lighter"] },
            ],
            "bg-blend": [{ "bg-blend": ed() }],
            "mask-clip": [
              {
                "mask-clip": [
                  "border",
                  "padding",
                  "content",
                  "fill",
                  "stroke",
                  "view",
                ],
              },
              "mask-no-clip",
            ],
            "mask-composite": [
              { mask: ["add", "subtract", "intersect", "exclude"] },
            ],
            "mask-image-linear-pos": [{ "mask-linear": [A] }],
            "mask-image-linear-from-pos": [{ "mask-linear-from": eu() }],
            "mask-image-linear-to-pos": [{ "mask-linear-to": eu() }],
            "mask-image-linear-from-color": [{ "mask-linear-from": er() }],
            "mask-image-linear-to-color": [{ "mask-linear-to": er() }],
            "mask-image-t-from-pos": [{ "mask-t-from": eu() }],
            "mask-image-t-to-pos": [{ "mask-t-to": eu() }],
            "mask-image-t-from-color": [{ "mask-t-from": er() }],
            "mask-image-t-to-color": [{ "mask-t-to": er() }],
            "mask-image-r-from-pos": [{ "mask-r-from": eu() }],
            "mask-image-r-to-pos": [{ "mask-r-to": eu() }],
            "mask-image-r-from-color": [{ "mask-r-from": er() }],
            "mask-image-r-to-color": [{ "mask-r-to": er() }],
            "mask-image-b-from-pos": [{ "mask-b-from": eu() }],
            "mask-image-b-to-pos": [{ "mask-b-to": eu() }],
            "mask-image-b-from-color": [{ "mask-b-from": er() }],
            "mask-image-b-to-color": [{ "mask-b-to": er() }],
            "mask-image-l-from-pos": [{ "mask-l-from": eu() }],
            "mask-image-l-to-pos": [{ "mask-l-to": eu() }],
            "mask-image-l-from-color": [{ "mask-l-from": er() }],
            "mask-image-l-to-color": [{ "mask-l-to": er() }],
            "mask-image-x-from-pos": [{ "mask-x-from": eu() }],
            "mask-image-x-to-pos": [{ "mask-x-to": eu() }],
            "mask-image-x-from-color": [{ "mask-x-from": er() }],
            "mask-image-x-to-color": [{ "mask-x-to": er() }],
            "mask-image-y-from-pos": [{ "mask-y-from": eu() }],
            "mask-image-y-to-pos": [{ "mask-y-to": eu() }],
            "mask-image-y-from-color": [{ "mask-y-from": er() }],
            "mask-image-y-to-color": [{ "mask-y-to": er() }],
            "mask-image-radial": [{ "mask-radial": [G, I] }],
            "mask-image-radial-from-pos": [{ "mask-radial-from": eu() }],
            "mask-image-radial-to-pos": [{ "mask-radial-to": eu() }],
            "mask-image-radial-from-color": [{ "mask-radial-from": er() }],
            "mask-image-radial-to-color": [{ "mask-radial-to": er() }],
            "mask-image-radial-shape": [
              { "mask-radial": ["circle", "ellipse"] },
            ],
            "mask-image-radial-size": [
              {
                "mask-radial": [
                  { closest: ["side", "corner"], farthest: ["side", "corner"] },
                ],
              },
            ],
            "mask-image-radial-pos": [{ "mask-radial-at": x() }],
            "mask-image-conic-pos": [{ "mask-conic": [A] }],
            "mask-image-conic-from-pos": [{ "mask-conic-from": eu() }],
            "mask-image-conic-to-pos": [{ "mask-conic-to": eu() }],
            "mask-image-conic-from-color": [{ "mask-conic-from": er() }],
            "mask-image-conic-to-color": [{ "mask-conic-to": er() }],
            "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
            "mask-origin": [
              {
                "mask-origin": [
                  "border",
                  "padding",
                  "content",
                  "fill",
                  "stroke",
                  "view",
                ],
              },
            ],
            "mask-position": [{ mask: en() }],
            "mask-repeat": [{ mask: eo() }],
            "mask-size": [{ mask: ei() }],
            "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
            "mask-image": [{ mask: ["none", G, I] }],
            filter: [{ filter: ["", "none", G, I] }],
            blur: [{ blur: ef() }],
            brightness: [{ brightness: [A, G, I] }],
            contrast: [{ contrast: [A, G, I] }],
            "drop-shadow": [{ "drop-shadow": ["", "none", p, J, U] }],
            "drop-shadow-color": [{ "drop-shadow": er() }],
            grayscale: [{ grayscale: ["", A, G, I] }],
            "hue-rotate": [{ "hue-rotate": [A, G, I] }],
            invert: [{ invert: ["", A, G, I] }],
            saturate: [{ saturate: [A, G, I] }],
            sepia: [{ sepia: ["", A, G, I] }],
            "backdrop-filter": [{ "backdrop-filter": ["", "none", G, I] }],
            "backdrop-blur": [{ "backdrop-blur": ef() }],
            "backdrop-brightness": [{ "backdrop-brightness": [A, G, I] }],
            "backdrop-contrast": [{ "backdrop-contrast": [A, G, I] }],
            "backdrop-grayscale": [{ "backdrop-grayscale": ["", A, G, I] }],
            "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [A, G, I] }],
            "backdrop-invert": [{ "backdrop-invert": ["", A, G, I] }],
            "backdrop-opacity": [{ "backdrop-opacity": [A, G, I] }],
            "backdrop-saturate": [{ "backdrop-saturate": [A, G, I] }],
            "backdrop-sepia": [{ "backdrop-sepia": ["", A, G, I] }],
            "border-collapse": [{ border: ["collapse", "separate"] }],
            "border-spacing": [{ "border-spacing": R() }],
            "border-spacing-x": [{ "border-spacing-x": R() }],
            "border-spacing-y": [{ "border-spacing-y": R() }],
            "table-layout": [{ table: ["auto", "fixed"] }],
            caption: [{ caption: ["top", "bottom"] }],
            transition: [
              {
                transition: [
                  "",
                  "all",
                  "colors",
                  "opacity",
                  "shadow",
                  "transform",
                  "none",
                  G,
                  I,
                ],
              },
            ],
            "transition-behavior": [{ transition: ["normal", "discrete"] }],
            duration: [{ duration: [A, "initial", G, I] }],
            ease: [{ ease: ["linear", "initial", y, G, I] }],
            delay: [{ delay: [A, G, I] }],
            animate: [{ animate: ["none", b, G, I] }],
            backface: [{ backface: ["hidden", "visible"] }],
            perspective: [{ perspective: [h, G, I] }],
            "perspective-origin": [{ "perspective-origin": k() }],
            rotate: [{ rotate: ep() }],
            "rotate-x": [{ "rotate-x": ep() }],
            "rotate-y": [{ "rotate-y": ep() }],
            "rotate-z": [{ "rotate-z": ep() }],
            scale: [{ scale: em() }],
            "scale-x": [{ "scale-x": em() }],
            "scale-y": [{ "scale-y": em() }],
            "scale-z": [{ "scale-z": em() }],
            "scale-3d": ["scale-3d"],
            skew: [{ skew: eh() }],
            "skew-x": [{ "skew-x": eh() }],
            "skew-y": [{ "skew-y": eh() }],
            transform: [{ transform: [G, I, "", "none", "gpu", "cpu"] }],
            "transform-origin": [{ origin: k() }],
            "transform-style": [{ transform: ["3d", "flat"] }],
            translate: [{ translate: eg() }],
            "translate-x": [{ "translate-x": eg() }],
            "translate-y": [{ "translate-y": eg() }],
            "translate-z": [{ "translate-z": eg() }],
            "translate-none": ["translate-none"],
            accent: [{ accent: er() }],
            appearance: [{ appearance: ["none", "auto"] }],
            "caret-color": [{ caret: er() }],
            "color-scheme": [
              {
                scheme: [
                  "normal",
                  "dark",
                  "light",
                  "light-dark",
                  "only-dark",
                  "only-light",
                ],
              },
            ],
            cursor: [
              {
                cursor: [
                  "auto",
                  "default",
                  "pointer",
                  "wait",
                  "text",
                  "move",
                  "help",
                  "not-allowed",
                  "none",
                  "context-menu",
                  "progress",
                  "cell",
                  "crosshair",
                  "vertical-text",
                  "alias",
                  "copy",
                  "no-drop",
                  "grab",
                  "grabbing",
                  "all-scroll",
                  "col-resize",
                  "row-resize",
                  "n-resize",
                  "e-resize",
                  "s-resize",
                  "w-resize",
                  "ne-resize",
                  "nw-resize",
                  "se-resize",
                  "sw-resize",
                  "ew-resize",
                  "ns-resize",
                  "nesw-resize",
                  "nwse-resize",
                  "zoom-in",
                  "zoom-out",
                  G,
                  I,
                ],
              },
            ],
            "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
            "pointer-events": [{ "pointer-events": ["auto", "none"] }],
            resize: [{ resize: ["none", "", "y", "x"] }],
            "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
            "scroll-m": [{ "scroll-m": R() }],
            "scroll-mx": [{ "scroll-mx": R() }],
            "scroll-my": [{ "scroll-my": R() }],
            "scroll-ms": [{ "scroll-ms": R() }],
            "scroll-me": [{ "scroll-me": R() }],
            "scroll-mt": [{ "scroll-mt": R() }],
            "scroll-mr": [{ "scroll-mr": R() }],
            "scroll-mb": [{ "scroll-mb": R() }],
            "scroll-ml": [{ "scroll-ml": R() }],
            "scroll-p": [{ "scroll-p": R() }],
            "scroll-px": [{ "scroll-px": R() }],
            "scroll-py": [{ "scroll-py": R() }],
            "scroll-ps": [{ "scroll-ps": R() }],
            "scroll-pe": [{ "scroll-pe": R() }],
            "scroll-pt": [{ "scroll-pt": R() }],
            "scroll-pr": [{ "scroll-pr": R() }],
            "scroll-pb": [{ "scroll-pb": R() }],
            "scroll-pl": [{ "scroll-pl": R() }],
            "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
            "snap-stop": [{ snap: ["normal", "always"] }],
            "snap-type": [{ snap: ["none", "x", "y", "both"] }],
            "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
            touch: [{ touch: ["auto", "none", "manipulation"] }],
            "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
            "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{ select: ["none", "text", "all", "auto"] }],
            "will-change": [
              {
                "will-change": [
                  "auto",
                  "scroll",
                  "contents",
                  "transform",
                  G,
                  I,
                ],
              },
            ],
            fill: [{ fill: ["none", ...er()] }],
            "stroke-w": [{ stroke: [A, Y, V, F] }],
            stroke: [{ stroke: ["none", ...er()] }],
            "forced-color-adjust": [
              { "forced-color-adjust": ["auto", "none"] },
            ],
          },
          conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: [
              "inset-x",
              "inset-y",
              "start",
              "end",
              "top",
              "right",
              "bottom",
              "left",
            ],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": [
              "fvn-ordinal",
              "fvn-slashed-zero",
              "fvn-figure",
              "fvn-spacing",
              "fvn-fraction",
            ],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: [
              "rounded-s",
              "rounded-e",
              "rounded-t",
              "rounded-r",
              "rounded-b",
              "rounded-l",
              "rounded-ss",
              "rounded-se",
              "rounded-ee",
              "rounded-es",
              "rounded-tl",
              "rounded-tr",
              "rounded-br",
              "rounded-bl",
            ],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": [
              "border-w-x",
              "border-w-y",
              "border-w-s",
              "border-w-e",
              "border-w-t",
              "border-w-r",
              "border-w-b",
              "border-w-l",
            ],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": [
              "border-color-x",
              "border-color-y",
              "border-color-s",
              "border-color-e",
              "border-color-t",
              "border-color-r",
              "border-color-b",
              "border-color-l",
            ],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            translate: ["translate-x", "translate-y", "translate-none"],
            "translate-none": [
              "translate",
              "translate-x",
              "translate-y",
              "translate-z",
            ],
            "scroll-m": [
              "scroll-mx",
              "scroll-my",
              "scroll-ms",
              "scroll-me",
              "scroll-mt",
              "scroll-mr",
              "scroll-mb",
              "scroll-ml",
            ],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": [
              "scroll-px",
              "scroll-py",
              "scroll-ps",
              "scroll-pe",
              "scroll-pt",
              "scroll-pr",
              "scroll-pb",
              "scroll-pl",
            ],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"],
          },
          conflictingClassGroupModifiers: { "font-size": ["leading"] },
          orderSensitiveModifiers: [
            "*",
            "**",
            "after",
            "backdrop",
            "before",
            "details-content",
            "file",
            "first-letter",
            "first-line",
            "marker",
            "placeholder",
            "selection",
          ],
        };
      });
    },
  },
]);
