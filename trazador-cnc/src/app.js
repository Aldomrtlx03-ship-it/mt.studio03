(function () {
  const E = document.createElement("link").relList;
  if (E && E.supports && E.supports("modulepreload")) return;
  for (const p of document.querySelectorAll('link[rel="modulepreload"]')) u(p);
  new MutationObserver((p) => {
    for (const M of p)
      if (M.type === "childList")
        for (const f of M.addedNodes)
          f.tagName === "LINK" && f.rel === "modulepreload" && u(f);
  }).observe(document, { childList: !0, subtree: !0 });
  function A(p) {
    const M = {};
    return (
      p.integrity && (M.integrity = p.integrity),
      p.referrerPolicy && (M.referrerPolicy = p.referrerPolicy),
      p.crossOrigin === "use-credentials"
        ? (M.credentials = "include")
        : p.crossOrigin === "anonymous"
          ? (M.credentials = "omit")
          : (M.credentials = "same-origin"),
      M
    );
  }
  function u(p) {
    if (p.ep) return;
    p.ep = !0;
    const M = A(p);
    fetch(p.href, M);
  }
})();
var Qc = { exports: {} },
  bi = {};
var g1;
function av() {
  if (g1) return bi;
  g1 = 1;
  var m = Symbol.for("react.transitional.element"),
    E = Symbol.for("react.fragment");
  function A(u, p, M) {
    var f = null;
    if (
      (M !== void 0 && (f = "" + M),
      p.key !== void 0 && (f = "" + p.key),
      "key" in p)
    ) {
      M = {};
      for (var r in p) r !== "key" && (M[r] = p[r]);
    } else M = p;
    return (
      (p = M.ref),
      { $$typeof: m, type: u, key: f, ref: p !== void 0 ? p : null, props: M }
    );
  }
  return ((bi.Fragment = E), (bi.jsx = A), (bi.jsxs = A), bi);
}
var y1;
function nv() {
  return (y1 || ((y1 = 1), (Qc.exports = av())), Qc.exports);
}
var L = nv(),
  Vc = { exports: {} },
  Qe = {};
var b1;
function lv() {
  if (b1) return Qe;
  b1 = 1;
  var m = Symbol.for("react.transitional.element"),
    E = Symbol.for("react.portal"),
    A = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    p = Symbol.for("react.profiler"),
    M = Symbol.for("react.consumer"),
    f = Symbol.for("react.context"),
    r = Symbol.for("react.forward_ref"),
    c = Symbol.for("react.suspense"),
    d = Symbol.for("react.memo"),
    x = Symbol.for("react.lazy"),
    h = Symbol.for("react.activity"),
    s = Symbol.iterator;
  function y(H) {
    return H === null || typeof H != "object"
      ? null
      : ((H = (s && H[s]) || H["@@iterator"]),
        typeof H == "function" ? H : null);
  }
  var S = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    _ = Object.assign,
    v = {};
  function w(H, V, te) {
    ((this.props = H),
      (this.context = V),
      (this.refs = v),
      (this.updater = te || S));
  }
  ((w.prototype.isReactComponent = {}),
    (w.prototype.setState = function (H, V) {
      if (typeof H != "object" && typeof H != "function" && H != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, H, V, "setState");
    }),
    (w.prototype.forceUpdate = function (H) {
      this.updater.enqueueForceUpdate(this, H, "forceUpdate");
    }));
  function z() {}
  z.prototype = w.prototype;
  function b(H, V, te) {
    ((this.props = H),
      (this.context = V),
      (this.refs = v),
      (this.updater = te || S));
  }
  var C = (b.prototype = new z());
  ((C.constructor = b), _(C, w.prototype), (C.isPureReactComponent = !0));
  var O = Array.isArray;
  function R() {}
  var k = { H: null, A: null, T: null, S: null },
    U = Object.prototype.hasOwnProperty;
  function Q(H, V, te) {
    var _e = te.ref;
    return {
      $$typeof: m,
      type: H,
      key: V,
      ref: _e !== void 0 ? _e : null,
      props: te,
    };
  }
  function X(H, V) {
    return Q(H.type, V, H.props);
  }
  function Z(H) {
    return typeof H == "object" && H !== null && H.$$typeof === m;
  }
  function re(H) {
    var V = { "=": "=0", ":": "=2" };
    return (
      "$" +
      H.replace(/[=:]/g, function (te) {
        return V[te];
      })
    );
  }
  var ae = /\/+/g;
  function fe(H, V) {
    return typeof H == "object" && H !== null && H.key != null
      ? re("" + H.key)
      : V.toString(36);
  }
  function he(H) {
    switch (H.status) {
      case "fulfilled":
        return H.value;
      case "rejected":
        throw H.reason;
      default:
        switch (
          (typeof H.status == "string"
            ? H.then(R, R)
            : ((H.status = "pending"),
              H.then(
                function (V) {
                  H.status === "pending" &&
                    ((H.status = "fulfilled"), (H.value = V));
                },
                function (V) {
                  H.status === "pending" &&
                    ((H.status = "rejected"), (H.reason = V));
                },
              )),
          H.status)
        ) {
          case "fulfilled":
            return H.value;
          case "rejected":
            throw H.reason;
        }
    }
    throw H;
  }
  function Y(H, V, te, _e, xe) {
    var we = typeof H;
    (we === "undefined" || we === "boolean") && (H = null);
    var je = !1;
    if (H === null) je = !0;
    else
      switch (we) {
        case "bigint":
        case "string":
        case "number":
          je = !0;
          break;
        case "object":
          switch (H.$$typeof) {
            case m:
            case E:
              je = !0;
              break;
            case x:
              return ((je = H._init), Y(je(H._payload), V, te, _e, xe));
          }
      }
    if (je)
      return (
        (xe = xe(H)),
        (je = _e === "" ? "." + fe(H, 0) : _e),
        O(xe)
          ? ((te = ""),
            je != null && (te = je.replace(ae, "$&/") + "/"),
            Y(xe, V, te, "", function (_t) {
              return _t;
            }))
          : xe != null &&
            (Z(xe) &&
              (xe = X(
                xe,
                te +
                  (xe.key == null || (H && H.key === xe.key)
                    ? ""
                    : ("" + xe.key).replace(ae, "$&/") + "/") +
                  je,
              )),
            V.push(xe)),
        1
      );
    je = 0;
    var Ge = _e === "" ? "." : _e + ":";
    if (O(H))
      for (var Ze = 0; Ze < H.length; Ze++)
        ((_e = H[Ze]), (we = Ge + fe(_e, Ze)), (je += Y(_e, V, te, we, xe)));
    else if (((Ze = y(H)), typeof Ze == "function"))
      for (H = Ze.call(H), Ze = 0; !(_e = H.next()).done;)
        ((_e = _e.value),
          (we = Ge + fe(_e, Ze++)),
          (je += Y(_e, V, te, we, xe)));
    else if (we === "object") {
      if (typeof H.then == "function") return Y(he(H), V, te, _e, xe);
      throw (
        (V = String(H)),
        Error(
          "Objects are not valid as a React child (found: " +
            (V === "[object Object]"
              ? "object with keys {" + Object.keys(H).join(", ") + "}"
              : V) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return je;
  }
  function W(H, V, te) {
    if (H == null) return H;
    var _e = [],
      xe = 0;
    return (
      Y(H, _e, "", "", function (we) {
        return V.call(te, we, xe++);
      }),
      _e
    );
  }
  function $(H) {
    if (H._status === -1) {
      var V = H._result;
      ((V = V()),
        V.then(
          function (te) {
            (H._status === 0 || H._status === -1) &&
              ((H._status = 1), (H._result = te));
          },
          function (te) {
            (H._status === 0 || H._status === -1) &&
              ((H._status = 2), (H._result = te));
          },
        ),
        H._status === -1 && ((H._status = 0), (H._result = V)));
    }
    if (H._status === 1) return H._result.default;
    throw H._result;
  }
  var le =
      typeof reportError == "function"
        ? reportError
        : function (H) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var V = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof H == "object" &&
                  H !== null &&
                  typeof H.message == "string"
                    ? String(H.message)
                    : String(H),
                error: H,
              });
              if (!window.dispatchEvent(V)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", H);
              return;
            }
            console.error(H);
          },
    Ee = {
      map: W,
      forEach: function (H, V, te) {
        W(
          H,
          function () {
            V.apply(this, arguments);
          },
          te,
        );
      },
      count: function (H) {
        var V = 0;
        return (
          W(H, function () {
            V++;
          }),
          V
        );
      },
      toArray: function (H) {
        return (
          W(H, function (V) {
            return V;
          }) || []
        );
      },
      only: function (H) {
        if (!Z(H))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return H;
      },
    };
  return (
    (Qe.Activity = h),
    (Qe.Children = Ee),
    (Qe.Component = w),
    (Qe.Fragment = A),
    (Qe.Profiler = p),
    (Qe.PureComponent = b),
    (Qe.StrictMode = u),
    (Qe.Suspense = c),
    (Qe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k),
    (Qe.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (H) {
        return k.H.useMemoCache(H);
      },
    }),
    (Qe.cache = function (H) {
      return function () {
        return H.apply(null, arguments);
      };
    }),
    (Qe.cacheSignal = function () {
      return null;
    }),
    (Qe.cloneElement = function (H, V, te) {
      if (H == null)
        throw Error(
          "The argument must be a React element, but you passed " + H + ".",
        );
      var _e = _({}, H.props),
        xe = H.key;
      if (V != null)
        for (we in (V.key !== void 0 && (xe = "" + V.key), V))
          !U.call(V, we) ||
            we === "key" ||
            we === "__self" ||
            we === "__source" ||
            (we === "ref" && V.ref === void 0) ||
            (_e[we] = V[we]);
      var we = arguments.length - 2;
      if (we === 1) _e.children = te;
      else if (1 < we) {
        for (var je = Array(we), Ge = 0; Ge < we; Ge++)
          je[Ge] = arguments[Ge + 2];
        _e.children = je;
      }
      return Q(H.type, xe, _e);
    }),
    (Qe.createContext = function (H) {
      return (
        (H = {
          $$typeof: f,
          _currentValue: H,
          _currentValue2: H,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (H.Provider = H),
        (H.Consumer = { $$typeof: M, _context: H }),
        H
      );
    }),
    (Qe.createElement = function (H, V, te) {
      var _e,
        xe = {},
        we = null;
      if (V != null)
        for (_e in (V.key !== void 0 && (we = "" + V.key), V))
          U.call(V, _e) &&
            _e !== "key" &&
            _e !== "__self" &&
            _e !== "__source" &&
            (xe[_e] = V[_e]);
      var je = arguments.length - 2;
      if (je === 1) xe.children = te;
      else if (1 < je) {
        for (var Ge = Array(je), Ze = 0; Ze < je; Ze++)
          Ge[Ze] = arguments[Ze + 2];
        xe.children = Ge;
      }
      if (H && H.defaultProps)
        for (_e in ((je = H.defaultProps), je))
          xe[_e] === void 0 && (xe[_e] = je[_e]);
      return Q(H, we, xe);
    }),
    (Qe.createRef = function () {
      return { current: null };
    }),
    (Qe.forwardRef = function (H) {
      return { $$typeof: r, render: H };
    }),
    (Qe.isValidElement = Z),
    (Qe.lazy = function (H) {
      return { $$typeof: x, _payload: { _status: -1, _result: H }, _init: $ };
    }),
    (Qe.memo = function (H, V) {
      return { $$typeof: d, type: H, compare: V === void 0 ? null : V };
    }),
    (Qe.startTransition = function (H) {
      var V = k.T,
        te = {};
      k.T = te;
      try {
        var _e = H(),
          xe = k.S;
        (xe !== null && xe(te, _e),
          typeof _e == "object" &&
            _e !== null &&
            typeof _e.then == "function" &&
            _e.then(R, le));
      } catch (we) {
        le(we);
      } finally {
        (V !== null && te.types !== null && (V.types = te.types), (k.T = V));
      }
    }),
    (Qe.unstable_useCacheRefresh = function () {
      return k.H.useCacheRefresh();
    }),
    (Qe.use = function (H) {
      return k.H.use(H);
    }),
    (Qe.useActionState = function (H, V, te) {
      return k.H.useActionState(H, V, te);
    }),
    (Qe.useCallback = function (H, V) {
      return k.H.useCallback(H, V);
    }),
    (Qe.useContext = function (H) {
      return k.H.useContext(H);
    }),
    (Qe.useDebugValue = function () {}),
    (Qe.useDeferredValue = function (H, V) {
      return k.H.useDeferredValue(H, V);
    }),
    (Qe.useEffect = function (H, V) {
      return k.H.useEffect(H, V);
    }),
    (Qe.useEffectEvent = function (H) {
      return k.H.useEffectEvent(H);
    }),
    (Qe.useId = function () {
      return k.H.useId();
    }),
    (Qe.useImperativeHandle = function (H, V, te) {
      return k.H.useImperativeHandle(H, V, te);
    }),
    (Qe.useInsertionEffect = function (H, V) {
      return k.H.useInsertionEffect(H, V);
    }),
    (Qe.useLayoutEffect = function (H, V) {
      return k.H.useLayoutEffect(H, V);
    }),
    (Qe.useMemo = function (H, V) {
      return k.H.useMemo(H, V);
    }),
    (Qe.useOptimistic = function (H, V) {
      return k.H.useOptimistic(H, V);
    }),
    (Qe.useReducer = function (H, V, te) {
      return k.H.useReducer(H, V, te);
    }),
    (Qe.useRef = function (H) {
      return k.H.useRef(H);
    }),
    (Qe.useState = function (H) {
      return k.H.useState(H);
    }),
    (Qe.useSyncExternalStore = function (H, V, te) {
      return k.H.useSyncExternalStore(H, V, te);
    }),
    (Qe.useTransition = function () {
      return k.H.useTransition();
    }),
    (Qe.version = "19.2.6"),
    Qe
  );
}
var p1;
function po() {
  return (p1 || ((p1 = 1), (Vc.exports = lv())), Vc.exports);
}
var De = po(),
  Kc = { exports: {} },
  pi = {},
  Jc = { exports: {} },
  $c = {};
var x1;
function iv() {
  return (
    x1 ||
      ((x1 = 1),
      (function (m) {
        function E(Y, W) {
          var $ = Y.length;
          Y.push(W);
          e: for (; 0 < $;) {
            var le = ($ - 1) >>> 1,
              Ee = Y[le];
            if (0 < p(Ee, W)) ((Y[le] = W), (Y[$] = Ee), ($ = le));
            else break e;
          }
        }
        function A(Y) {
          return Y.length === 0 ? null : Y[0];
        }
        function u(Y) {
          if (Y.length === 0) return null;
          var W = Y[0],
            $ = Y.pop();
          if ($ !== W) {
            Y[0] = $;
            e: for (var le = 0, Ee = Y.length, H = Ee >>> 1; le < H;) {
              var V = 2 * (le + 1) - 1,
                te = Y[V],
                _e = V + 1,
                xe = Y[_e];
              if (0 > p(te, $))
                _e < Ee && 0 > p(xe, te)
                  ? ((Y[le] = xe), (Y[_e] = $), (le = _e))
                  : ((Y[le] = te), (Y[V] = $), (le = V));
              else if (_e < Ee && 0 > p(xe, $))
                ((Y[le] = xe), (Y[_e] = $), (le = _e));
              else break e;
            }
          }
          return W;
        }
        function p(Y, W) {
          var $ = Y.sortIndex - W.sortIndex;
          return $ !== 0 ? $ : Y.id - W.id;
        }
        if (
          ((m.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var M = performance;
          m.unstable_now = function () {
            return M.now();
          };
        } else {
          var f = Date,
            r = f.now();
          m.unstable_now = function () {
            return f.now() - r;
          };
        }
        var c = [],
          d = [],
          x = 1,
          h = null,
          s = 3,
          y = !1,
          S = !1,
          _ = !1,
          v = !1,
          w = typeof setTimeout == "function" ? setTimeout : null,
          z = typeof clearTimeout == "function" ? clearTimeout : null,
          b = typeof setImmediate < "u" ? setImmediate : null;
        function C(Y) {
          for (var W = A(d); W !== null;) {
            if (W.callback === null) u(d);
            else if (W.startTime <= Y)
              (u(d), (W.sortIndex = W.expirationTime), E(c, W));
            else break;
            W = A(d);
          }
        }
        function O(Y) {
          if (((_ = !1), C(Y), !S))
            if (A(c) !== null) ((S = !0), R || ((R = !0), re()));
            else {
              var W = A(d);
              W !== null && he(O, W.startTime - Y);
            }
        }
        var R = !1,
          k = -1,
          U = 5,
          Q = -1;
        function X() {
          return v ? !0 : !(m.unstable_now() - Q < U);
        }
        function Z() {
          if (((v = !1), R)) {
            var Y = m.unstable_now();
            Q = Y;
            var W = !0;
            try {
              e: {
                ((S = !1), _ && ((_ = !1), z(k), (k = -1)), (y = !0));
                var $ = s;
                try {
                  t: {
                    for (
                      C(Y), h = A(c);
                      h !== null && !(h.expirationTime > Y && X());
                    ) {
                      var le = h.callback;
                      if (typeof le == "function") {
                        ((h.callback = null), (s = h.priorityLevel));
                        var Ee = le(h.expirationTime <= Y);
                        if (((Y = m.unstable_now()), typeof Ee == "function")) {
                          ((h.callback = Ee), C(Y), (W = !0));
                          break t;
                        }
                        (h === A(c) && u(c), C(Y));
                      } else u(c);
                      h = A(c);
                    }
                    if (h !== null) W = !0;
                    else {
                      var H = A(d);
                      (H !== null && he(O, H.startTime - Y), (W = !1));
                    }
                  }
                  break e;
                } finally {
                  ((h = null), (s = $), (y = !1));
                }
                W = void 0;
              }
            } finally {
              W ? re() : (R = !1);
            }
          }
        }
        var re;
        if (typeof b == "function")
          re = function () {
            b(Z);
          };
        else if (typeof MessageChannel < "u") {
          var ae = new MessageChannel(),
            fe = ae.port2;
          ((ae.port1.onmessage = Z),
            (re = function () {
              fe.postMessage(null);
            }));
        } else
          re = function () {
            w(Z, 0);
          };
        function he(Y, W) {
          k = w(function () {
            Y(m.unstable_now());
          }, W);
        }
        ((m.unstable_IdlePriority = 5),
          (m.unstable_ImmediatePriority = 1),
          (m.unstable_LowPriority = 4),
          (m.unstable_NormalPriority = 3),
          (m.unstable_Profiling = null),
          (m.unstable_UserBlockingPriority = 2),
          (m.unstable_cancelCallback = function (Y) {
            Y.callback = null;
          }),
          (m.unstable_forceFrameRate = function (Y) {
            0 > Y || 125 < Y
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (U = 0 < Y ? Math.floor(1e3 / Y) : 5);
          }),
          (m.unstable_getCurrentPriorityLevel = function () {
            return s;
          }),
          (m.unstable_next = function (Y) {
            switch (s) {
              case 1:
              case 2:
              case 3:
                var W = 3;
                break;
              default:
                W = s;
            }
            var $ = s;
            s = W;
            try {
              return Y();
            } finally {
              s = $;
            }
          }),
          (m.unstable_requestPaint = function () {
            v = !0;
          }),
          (m.unstable_runWithPriority = function (Y, W) {
            switch (Y) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                Y = 3;
            }
            var $ = s;
            s = Y;
            try {
              return W();
            } finally {
              s = $;
            }
          }),
          (m.unstable_scheduleCallback = function (Y, W, $) {
            var le = m.unstable_now();
            switch (
              (typeof $ == "object" && $ !== null
                ? (($ = $.delay),
                  ($ = typeof $ == "number" && 0 < $ ? le + $ : le))
                : ($ = le),
              Y)
            ) {
              case 1:
                var Ee = -1;
                break;
              case 2:
                Ee = 250;
                break;
              case 5:
                Ee = 1073741823;
                break;
              case 4:
                Ee = 1e4;
                break;
              default:
                Ee = 5e3;
            }
            return (
              (Ee = $ + Ee),
              (Y = {
                id: x++,
                callback: W,
                priorityLevel: Y,
                startTime: $,
                expirationTime: Ee,
                sortIndex: -1,
              }),
              $ > le
                ? ((Y.sortIndex = $),
                  E(d, Y),
                  A(c) === null &&
                    Y === A(d) &&
                    (_ ? (z(k), (k = -1)) : (_ = !0), he(O, $ - le)))
                : ((Y.sortIndex = Ee),
                  E(c, Y),
                  S || y || ((S = !0), R || ((R = !0), re()))),
              Y
            );
          }),
          (m.unstable_shouldYield = X),
          (m.unstable_wrapCallback = function (Y) {
            var W = s;
            return function () {
              var $ = s;
              s = W;
              try {
                return Y.apply(this, arguments);
              } finally {
                s = $;
              }
            };
          }));
      })($c)),
    $c
  );
}
var _1;
function uv() {
  return (_1 || ((_1 = 1), (Jc.exports = iv())), Jc.exports);
}
var Wc = { exports: {} },
  Kt = {};
var S1;
function rv() {
  if (S1) return Kt;
  S1 = 1;
  var m = po();
  function E(c) {
    var d = "https://react.dev/errors/" + c;
    if (1 < arguments.length) {
      d += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        d += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return (
      "Minified React error #" +
      c +
      "; visit " +
      d +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function A() {}
  var u = {
      d: {
        f: A,
        r: function () {
          throw Error(E(522));
        },
        D: A,
        C: A,
        L: A,
        m: A,
        X: A,
        S: A,
        M: A,
      },
      p: 0,
      findDOMNode: null,
    },
    p = Symbol.for("react.portal");
  function M(c, d, x) {
    var h =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: p,
      key: h == null ? null : "" + h,
      children: c,
      containerInfo: d,
      implementation: x,
    };
  }
  var f = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function r(c, d) {
    if (c === "font") return "";
    if (typeof d == "string") return d === "use-credentials" ? d : "";
  }
  return (
    (Kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u),
    (Kt.createPortal = function (c, d) {
      var x =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!d || (d.nodeType !== 1 && d.nodeType !== 9 && d.nodeType !== 11))
        throw Error(E(299));
      return M(c, d, null, x);
    }),
    (Kt.flushSync = function (c) {
      var d = f.T,
        x = u.p;
      try {
        if (((f.T = null), (u.p = 2), c)) return c();
      } finally {
        ((f.T = d), (u.p = x), u.d.f());
      }
    }),
    (Kt.preconnect = function (c, d) {
      typeof c == "string" &&
        (d
          ? ((d = d.crossOrigin),
            (d =
              typeof d == "string"
                ? d === "use-credentials"
                  ? d
                  : ""
                : void 0))
          : (d = null),
        u.d.C(c, d));
    }),
    (Kt.prefetchDNS = function (c) {
      typeof c == "string" && u.d.D(c);
    }),
    (Kt.preinit = function (c, d) {
      if (typeof c == "string" && d && typeof d.as == "string") {
        var x = d.as,
          h = r(x, d.crossOrigin),
          s = typeof d.integrity == "string" ? d.integrity : void 0,
          y = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
        x === "style"
          ? u.d.S(c, typeof d.precedence == "string" ? d.precedence : void 0, {
              crossOrigin: h,
              integrity: s,
              fetchPriority: y,
            })
          : x === "script" &&
            u.d.X(c, {
              crossOrigin: h,
              integrity: s,
              fetchPriority: y,
              nonce: typeof d.nonce == "string" ? d.nonce : void 0,
            });
      }
    }),
    (Kt.preinitModule = function (c, d) {
      if (typeof c == "string")
        if (typeof d == "object" && d !== null) {
          if (d.as == null || d.as === "script") {
            var x = r(d.as, d.crossOrigin);
            u.d.M(c, {
              crossOrigin: x,
              integrity: typeof d.integrity == "string" ? d.integrity : void 0,
              nonce: typeof d.nonce == "string" ? d.nonce : void 0,
            });
          }
        } else d == null && u.d.M(c);
    }),
    (Kt.preload = function (c, d) {
      if (
        typeof c == "string" &&
        typeof d == "object" &&
        d !== null &&
        typeof d.as == "string"
      ) {
        var x = d.as,
          h = r(x, d.crossOrigin);
        u.d.L(c, x, {
          crossOrigin: h,
          integrity: typeof d.integrity == "string" ? d.integrity : void 0,
          nonce: typeof d.nonce == "string" ? d.nonce : void 0,
          type: typeof d.type == "string" ? d.type : void 0,
          fetchPriority:
            typeof d.fetchPriority == "string" ? d.fetchPriority : void 0,
          referrerPolicy:
            typeof d.referrerPolicy == "string" ? d.referrerPolicy : void 0,
          imageSrcSet:
            typeof d.imageSrcSet == "string" ? d.imageSrcSet : void 0,
          imageSizes: typeof d.imageSizes == "string" ? d.imageSizes : void 0,
          media: typeof d.media == "string" ? d.media : void 0,
        });
      }
    }),
    (Kt.preloadModule = function (c, d) {
      if (typeof c == "string")
        if (d) {
          var x = r(d.as, d.crossOrigin);
          u.d.m(c, {
            as: typeof d.as == "string" && d.as !== "script" ? d.as : void 0,
            crossOrigin: x,
            integrity: typeof d.integrity == "string" ? d.integrity : void 0,
          });
        } else u.d.m(c);
    }),
    (Kt.requestFormReset = function (c) {
      u.d.r(c);
    }),
    (Kt.unstable_batchedUpdates = function (c, d) {
      return c(d);
    }),
    (Kt.useFormState = function (c, d, x) {
      return f.H.useFormState(c, d, x);
    }),
    (Kt.useFormStatus = function () {
      return f.H.useHostTransitionStatus();
    }),
    (Kt.version = "19.2.6"),
    Kt
  );
}
var E1;
function cv() {
  if (E1) return Wc.exports;
  E1 = 1;
  function m() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (E) {
        console.error(E);
      }
  }
  return (m(), (Wc.exports = rv()), Wc.exports);
}
var w1;
function ov() {
  if (w1) return pi;
  w1 = 1;
  var m = uv(),
    E = po(),
    A = cv();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function p(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function M(e) {
    var t = e,
      a = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function f(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function r(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function c(e) {
    if (M(e) !== e) throw Error(u(188));
  }
  function d(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = M(e)), t === null)) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var a = e, n = t; ;) {
      var l = a.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (((n = l.return), n !== null)) {
          a = n;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i;) {
          if (i === a) return (c(l), e);
          if (i === n) return (c(l), t);
          i = i.sibling;
        }
        throw Error(u(188));
      }
      if (a.return !== n.return) ((a = l), (n = i));
      else {
        for (var g = !1, D = l.child; D;) {
          if (D === a) {
            ((g = !0), (a = l), (n = i));
            break;
          }
          if (D === n) {
            ((g = !0), (n = l), (a = i));
            break;
          }
          D = D.sibling;
        }
        if (!g) {
          for (D = i.child; D;) {
            if (D === a) {
              ((g = !0), (a = i), (n = l));
              break;
            }
            if (D === n) {
              ((g = !0), (n = i), (a = l));
              break;
            }
            D = D.sibling;
          }
          if (!g) throw Error(u(189));
        }
      }
      if (a.alternate !== n) throw Error(u(190));
    }
    if (a.tag !== 3) throw Error(u(188));
    return a.stateNode.current === a ? e : t;
  }
  function x(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = x(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var h = Object.assign,
    s = Symbol.for("react.element"),
    y = Symbol.for("react.transitional.element"),
    S = Symbol.for("react.portal"),
    _ = Symbol.for("react.fragment"),
    v = Symbol.for("react.strict_mode"),
    w = Symbol.for("react.profiler"),
    z = Symbol.for("react.consumer"),
    b = Symbol.for("react.context"),
    C = Symbol.for("react.forward_ref"),
    O = Symbol.for("react.suspense"),
    R = Symbol.for("react.suspense_list"),
    k = Symbol.for("react.memo"),
    U = Symbol.for("react.lazy"),
    Q = Symbol.for("react.activity"),
    X = Symbol.for("react.memo_cache_sentinel"),
    Z = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Z && e[Z]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var ae = Symbol.for("react.client.reference");
  function fe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ae ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case _:
        return "Fragment";
      case w:
        return "Profiler";
      case v:
        return "StrictMode";
      case O:
        return "Suspense";
      case R:
        return "SuspenseList";
      case Q:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case S:
          return "Portal";
        case b:
          return e.displayName || "Context";
        case z:
          return (e._context.displayName || "Context") + ".Consumer";
        case C:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case k:
          return (
            (t = e.displayName || null),
            t !== null ? t : fe(e.type) || "Memo"
          );
        case U:
          ((t = e._payload), (e = e._init));
          try {
            return fe(e(t));
          } catch {}
      }
    return null;
  }
  var he = Array.isArray,
    Y = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    W = A.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    $ = { pending: !1, data: null, method: null, action: null },
    le = [],
    Ee = -1;
  function H(e) {
    return { current: e };
  }
  function V(e) {
    0 > Ee || ((e.current = le[Ee]), (le[Ee] = null), Ee--);
  }
  function te(e, t) {
    (Ee++, (le[Ee] = e.current), (e.current = t));
  }
  var _e = H(null),
    xe = H(null),
    we = H(null),
    je = H(null);
  function Ge(e, t) {
    switch ((te(we, t), te(xe, e), te(_e, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Ls(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Ls(t)), (e = Gs(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (V(_e), te(_e, e));
  }
  function Ze() {
    (V(_e), V(xe), V(we));
  }
  function _t(e) {
    e.memoizedState !== null && te(je, e);
    var t = _e.current,
      a = Gs(t, e.type);
    t !== a && (te(xe, e), te(_e, a));
  }
  function ct(e) {
    (xe.current === e && (V(_e), V(xe)),
      je.current === e && (V(je), (vi._currentValue = $)));
  }
  var Ve, bt;
  function zt(e) {
    if (Ve === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ((Ve = (t && t[1]) || ""),
          (bt =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Ve +
      e +
      bt
    );
  }
  var Mt = !1;
  function ye(e, t) {
    if (!e || Mt) return "";
    Mt = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var be = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(be.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(be, []);
                } catch (de) {
                  var oe = de;
                }
                Reflect.construct(e, [], be);
              } else {
                try {
                  be.call();
                } catch (de) {
                  oe = de;
                }
                e.call(be.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (de) {
                oe = de;
              }
              (be = e()) &&
                typeof be.catch == "function" &&
                be.catch(function () {});
            }
          } catch (de) {
            if (de && oe && typeof de.stack == "string")
              return [de.stack, oe.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      l &&
        l.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = n.DetermineComponentFrameRoot(),
        g = i[0],
        D = i[1];
      if (g && D) {
        var q = g.split(`
`),
          ue = D.split(`
`);
        for (
          l = n = 0;
          n < q.length && !q[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; l < ue.length && !ue[l].includes("DetermineComponentFrameRoot");)
          l++;
        if (n === q.length || l === ue.length)
          for (
            n = q.length - 1, l = ue.length - 1;
            1 <= n && 0 <= l && q[n] !== ue[l];
          )
            l--;
        for (; 1 <= n && 0 <= l; n--, l--)
          if (q[n] !== ue[l]) {
            if (n !== 1 || l !== 1)
              do
                if ((n--, l--, 0 > l || q[n] !== ue[l])) {
                  var me =
                    `
` + q[n].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      me.includes("<anonymous>") &&
                      (me = me.replace("<anonymous>", e.displayName)),
                    me
                  );
                }
              while (1 <= n && 0 <= l);
            break;
          }
      }
    } finally {
      ((Mt = !1), (Error.prepareStackTrace = a));
    }
    return (a = e ? e.displayName || e.name : "") ? zt(a) : "";
  }
  function ve(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return zt(e.type);
      case 16:
        return zt("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? zt("Suspense Fallback")
          : zt("Suspense");
      case 19:
        return zt("SuspenseList");
      case 0:
      case 15:
        return ye(e.type, !1);
      case 11:
        return ye(e.type.render, !1);
      case 1:
        return ye(e.type, !0);
      case 31:
        return zt("Activity");
      default:
        return "";
    }
  }
  function ne(e) {
    try {
      var t = "",
        a = null;
      do ((t += ve(e, a)), (a = e), (e = e.return));
      while (e);
      return t;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  var j = Object.prototype.hasOwnProperty,
    Me = m.unstable_scheduleCallback,
    Ce = m.unstable_cancelCallback,
    Ye = m.unstable_shouldYield,
    Ie = m.unstable_requestPaint,
    Je = m.unstable_now,
    Oe = m.unstable_getCurrentPriorityLevel,
    Re = m.unstable_ImmediatePriority,
    Fe = m.unstable_UserBlockingPriority,
    He = m.unstable_NormalPriority,
    Ut = m.unstable_LowPriority,
    Jt = m.unstable_IdlePriority,
    B = m.log,
    pe = m.unstable_setDisableYieldValue,
    Se = null,
    Te = null;
  function K(e) {
    if (
      (typeof B == "function" && pe(e),
      Te && typeof Te.setStrictMode == "function")
    )
      try {
        Te.setStrictMode(Se, e);
      } catch {}
  }
  var se = Math.clz32 ? Math.clz32 : Be,
    N = Math.log,
    J = Math.LN2;
  function Be(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((N(e) / J) | 0)) | 0);
  }
  var o = 256,
    ce = 262144,
    ee = 4194304;
  function T(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function G(e, t, a) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var l = 0,
      i = e.suspendedLanes,
      g = e.pingedLanes;
    e = e.warmLanes;
    var D = n & 134217727;
    return (
      D !== 0
        ? ((n = D & ~i),
          n !== 0
            ? (l = T(n))
            : ((g &= D),
              g !== 0
                ? (l = T(g))
                : a || ((a = D & ~e), a !== 0 && (l = T(a)))))
        : ((D = n & ~i),
          D !== 0
            ? (l = T(D))
            : g !== 0
              ? (l = T(g))
              : a || ((a = n & ~e), a !== 0 && (l = T(a)))),
      l === 0
        ? 0
        : t !== 0 &&
            t !== l &&
            (t & i) === 0 &&
            ((i = l & -l),
            (a = t & -t),
            i >= a || (i === 32 && (a & 4194048) !== 0))
          ? t
          : l
    );
  }
  function I(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ne(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ze() {
    var e = ee;
    return ((ee <<= 1), (ee & 62914560) === 0 && (ee = 4194304), e);
  }
  function Ae(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ue(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function pt(e, t, a, n, l, i) {
    var g = e.pendingLanes;
    ((e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0));
    var D = e.entanglements,
      q = e.expirationTimes,
      ue = e.hiddenUpdates;
    for (a = g & ~a; 0 < a;) {
      var me = 31 - se(a),
        be = 1 << me;
      ((D[me] = 0), (q[me] = -1));
      var oe = ue[me];
      if (oe !== null)
        for (ue[me] = null, me = 0; me < oe.length; me++) {
          var de = oe[me];
          de !== null && (de.lane &= -536870913);
        }
      a &= ~be;
    }
    (n !== 0 && ot(e, n, 0),
      i !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(g & ~t)));
  }
  function ot(e, t, a) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var n = 31 - se(t);
    ((e.entangledLanes |= t),
      (e.entanglements[n] = e.entanglements[n] | 1073741824 | (a & 261930)));
  }
  function We(e, t) {
    var a = (e.entangledLanes |= t);
    for (e = e.entanglements; a;) {
      var n = 31 - se(a),
        l = 1 << n;
      ((l & t) | (e[n] & t) && (e[n] |= t), (a &= ~l));
    }
  }
  function St(e, t) {
    var a = t & -t;
    return (
      (a = (a & 42) !== 0 ? 1 : Ot(a)),
      (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
    );
  }
  function Ot(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Gt(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function pn() {
    var e = W.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : o1(e.type));
  }
  function xn(e, t) {
    var a = W.p;
    try {
      return ((W.p = e), t());
    } finally {
      W.p = a;
    }
  }
  var st = Math.random().toString(36).slice(2),
    ft = "__reactFiber$" + st,
    lt = "__reactProps$" + st,
    Vt = "__reactContainer$" + st,
    Wt = "__reactEvents$" + st,
    xi = "__reactListeners$" + st,
    Qd = "__reactHandles$" + st,
    zo = "__reactResources$" + st,
    Nl = "__reactMarker$" + st;
  function Uu(e) {
    (delete e[ft], delete e[lt], delete e[Wt], delete e[xi], delete e[Qd]);
  }
  function Yn(e) {
    var t = e[ft];
    if (t) return t;
    for (var a = e.parentNode; a;) {
      if ((t = a[Vt] || a[ft])) {
        if (
          ((a = t.alternate),
          t.child !== null || (a !== null && a.child !== null))
        )
          for (e = Vs(e); e !== null;) {
            if ((a = e[ft])) return a;
            e = Vs(e);
          }
        return t;
      }
      ((e = a), (a = e.parentNode));
    }
    return null;
  }
  function qn(e) {
    if ((e = e[ft] || e[Vt])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Cl(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Xn(e) {
    var t = e[zo];
    return (
      t ||
        (t = e[zo] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Yt(e) {
    e[Nl] = !0;
  }
  var Mo = new Set(),
    Ao = {};
  function _n(e, t) {
    (Zn(e, t), Zn(e + "Capture", t));
  }
  function Zn(e, t) {
    for (Ao[e] = t, e = 0; e < t.length; e++) Mo.add(t[e]);
  }
  var Vd = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    To = {},
    No = {};
  function Kd(e) {
    return j.call(No, e)
      ? !0
      : j.call(To, e)
        ? !1
        : Vd.test(e)
          ? (No[e] = !0)
          : ((To[e] = !0), !1);
  }
  function _i(e, t, a) {
    if (Kd(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function Si(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function Ca(e, t, a, n) {
    if (n === null) e.removeAttribute(a);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + n);
    }
  }
  function sa(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Co(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Jd(e, t, a) {
    var n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        i = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (g) {
            ((a = "" + g), i.call(this, g));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (g) {
            a = "" + g;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Lu(e) {
    if (!e._valueTracker) {
      var t = Co(e) ? "checked" : "value";
      e._valueTracker = Jd(e, t, "" + e[t]);
    }
  }
  function Do(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(),
      n = "";
    return (
      e && (n = Co(e) ? (e.checked ? "true" : "false") : e.value),
      (e = n),
      e !== a ? (t.setValue(e), !0) : !1
    );
  }
  function Ei(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var $d = /[\n"\\]/g;
  function da(e) {
    return e.replace($d, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Gu(e, t, a, n, l, i, g, D) {
    ((e.name = ""),
      g != null &&
      typeof g != "function" &&
      typeof g != "symbol" &&
      typeof g != "boolean"
        ? (e.type = g)
        : e.removeAttribute("type"),
      t != null
        ? g === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + sa(t))
          : e.value !== "" + sa(t) && (e.value = "" + sa(t))
        : (g !== "submit" && g !== "reset") || e.removeAttribute("value"),
      t != null
        ? Yu(e, g, sa(t))
        : a != null
          ? Yu(e, g, sa(a))
          : n != null && e.removeAttribute("value"),
      l == null && i != null && (e.defaultChecked = !!i),
      l != null &&
        (e.checked = l && typeof l != "function" && typeof l != "symbol"),
      D != null &&
      typeof D != "function" &&
      typeof D != "symbol" &&
      typeof D != "boolean"
        ? (e.name = "" + sa(D))
        : e.removeAttribute("name"));
  }
  function jo(e, t, a, n, l, i, g, D) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (e.type = i),
      t != null || a != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || t != null)) {
        Lu(e);
        return;
      }
      ((a = a != null ? "" + sa(a) : ""),
        (t = t != null ? "" + sa(t) : a),
        D || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = n ?? l),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (e.checked = D ? e.checked : !!n),
      (e.defaultChecked = !!n),
      g != null &&
        typeof g != "function" &&
        typeof g != "symbol" &&
        typeof g != "boolean" &&
        (e.name = g),
      Lu(e));
  }
  function Yu(e, t, a) {
    (t === "number" && Ei(e.ownerDocument) === e) ||
      e.defaultValue === "" + a ||
      (e.defaultValue = "" + a);
  }
  function Fn(e, t, a, n) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < a.length; l++) t["$" + a[l]] = !0;
      for (a = 0; a < e.length; a++)
        ((l = t.hasOwnProperty("$" + e[a].value)),
          e[a].selected !== l && (e[a].selected = l),
          l && n && (e[a].defaultSelected = !0));
    } else {
      for (a = "" + sa(a), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === a) {
          ((e[l].selected = !0), n && (e[l].defaultSelected = !0));
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Oo(e, t, a) {
    if (
      t != null &&
      ((t = "" + sa(t)), t !== e.value && (e.value = t), a == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + sa(a) : "";
  }
  function Bo(e, t, a, n) {
    if (t == null) {
      if (n != null) {
        if (a != null) throw Error(u(92));
        if (he(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        a = n;
      }
      (a == null && (a = ""), (t = a));
    }
    ((a = sa(t)),
      (e.defaultValue = a),
      (n = e.textContent),
      n === a && n !== "" && n !== null && (e.value = n),
      Lu(e));
  }
  function Qn(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Wd = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Ro(e, t, a) {
    var n = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? n
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : n
        ? e.setProperty(t, a)
        : typeof a != "number" || a === 0 || Wd.has(t)
          ? t === "float"
            ? (e.cssFloat = a)
            : (e[t] = ("" + a).trim())
          : (e[t] = a + "px");
  }
  function ko(e, t, a) {
    if (t != null && typeof t != "object") throw Error(u(62));
    if (((e = e.style), a != null)) {
      for (var n in a)
        !a.hasOwnProperty(n) ||
          (t != null && t.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? e.setProperty(n, "")
            : n === "float"
              ? (e.cssFloat = "")
              : (e[n] = ""));
      for (var l in t)
        ((n = t[l]), t.hasOwnProperty(l) && a[l] !== n && Ro(e, l, n));
    } else for (var i in t) t.hasOwnProperty(i) && Ro(e, i, t[i]);
  }
  function qu(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Id = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Pd =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function wi(e) {
    return Pd.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function Da() {}
  var Xu = null;
  function Zu(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Vn = null,
    Kn = null;
  function Ho(e) {
    var t = qn(e);
    if (t && (e = t.stateNode)) {
      var a = e[lt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Gu(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (t = a.name),
            a.type === "radio" && t != null)
          ) {
            for (a = e; a.parentNode;) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + da("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var n = a[t];
              if (n !== e && n.form === e.form) {
                var l = n[lt] || null;
                if (!l) throw Error(u(90));
                Gu(
                  n,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name,
                );
              }
            }
            for (t = 0; t < a.length; t++)
              ((n = a[t]), n.form === e.form && Do(n));
          }
          break e;
        case "textarea":
          Oo(e, a.value, a.defaultValue);
          break e;
        case "select":
          ((t = a.value), t != null && Fn(e, !!a.multiple, t, !1));
      }
    }
  }
  var Fu = !1;
  function Uo(e, t, a) {
    if (Fu) return e(t, a);
    Fu = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (
        ((Fu = !1),
        (Vn !== null || Kn !== null) &&
          (su(), Vn && ((t = Vn), (e = Kn), (Kn = Vn = null), Ho(t), e)))
      )
        for (t = 0; t < e.length; t++) Ho(e[t]);
    }
  }
  function Dl(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var n = a[lt] || null;
    if (n === null) return null;
    a = n[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((n = !n.disabled) ||
          ((e = e.type),
          (n = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !n));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(u(231, t, typeof a));
    return a;
  }
  var ja = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Qu = !1;
  if (ja)
    try {
      var jl = {};
      (Object.defineProperty(jl, "passive", {
        get: function () {
          Qu = !0;
        },
      }),
        window.addEventListener("test", jl, jl),
        window.removeEventListener("test", jl, jl));
    } catch {
      Qu = !1;
    }
  var Ka = null,
    Vu = null,
    zi = null;
  function Lo() {
    if (zi) return zi;
    var e,
      t = Vu,
      a = t.length,
      n,
      l = "value" in Ka ? Ka.value : Ka.textContent,
      i = l.length;
    for (e = 0; e < a && t[e] === l[e]; e++);
    var g = a - e;
    for (n = 1; n <= g && t[a - n] === l[i - n]; n++);
    return (zi = l.slice(e, 1 < n ? 1 - n : void 0));
  }
  function Mi(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Ai() {
    return !0;
  }
  function Go() {
    return !1;
  }
  function It(e) {
    function t(a, n, l, i, g) {
      ((this._reactName = a),
        (this._targetInst = l),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = g),
        (this.currentTarget = null));
      for (var D in e)
        e.hasOwnProperty(D) && ((a = e[D]), (this[D] = a ? a(i) : i[D]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? Ai
          : Go),
        (this.isPropagationStopped = Go),
        this
      );
    }
    return (
      h(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = Ai));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = Ai));
        },
        persist: function () {},
        isPersistent: Ai,
      }),
      t
    );
  }
  var Sn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ti = It(Sn),
    Ol = h({}, Sn, { view: 0, detail: 0 }),
    eh = It(Ol),
    Ku,
    Ju,
    Bl,
    Ni = h({}, Ol, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Wu,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Bl &&
              (Bl && e.type === "mousemove"
                ? ((Ku = e.screenX - Bl.screenX), (Ju = e.screenY - Bl.screenY))
                : (Ju = Ku = 0),
              (Bl = e)),
            Ku);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Ju;
      },
    }),
    Yo = It(Ni),
    th = h({}, Ni, { dataTransfer: 0 }),
    ah = It(th),
    nh = h({}, Ol, { relatedTarget: 0 }),
    $u = It(nh),
    lh = h({}, Sn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    ih = It(lh),
    uh = h({}, Sn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    rh = It(uh),
    ch = h({}, Sn, { data: 0 }),
    qo = It(ch),
    oh = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    fh = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    sh = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function dh(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = sh[e])
        ? !!t[e]
        : !1;
  }
  function Wu() {
    return dh;
  }
  var hh = h({}, Ol, {
      key: function (e) {
        if (e.key) {
          var t = oh[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Mi(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? fh[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Wu,
      charCode: function (e) {
        return e.type === "keypress" ? Mi(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Mi(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    vh = It(hh),
    mh = h({}, Ni, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Xo = It(mh),
    gh = h({}, Ol, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Wu,
    }),
    yh = It(gh),
    bh = h({}, Sn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    ph = It(bh),
    xh = h({}, Ni, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    _h = It(xh),
    Sh = h({}, Sn, { newState: 0, oldState: 0 }),
    Eh = It(Sh),
    wh = [9, 13, 27, 32],
    Iu = ja && "CompositionEvent" in window,
    Rl = null;
  ja && "documentMode" in document && (Rl = document.documentMode);
  var zh = ja && "TextEvent" in window && !Rl,
    Zo = ja && (!Iu || (Rl && 8 < Rl && 11 >= Rl)),
    Fo = " ",
    Qo = !1;
  function Vo(e, t) {
    switch (e) {
      case "keyup":
        return wh.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ko(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Jn = !1;
  function Mh(e, t) {
    switch (e) {
      case "compositionend":
        return Ko(t);
      case "keypress":
        return t.which !== 32 ? null : ((Qo = !0), Fo);
      case "textInput":
        return ((e = t.data), e === Fo && Qo ? null : e);
      default:
        return null;
    }
  }
  function Ah(e, t) {
    if (Jn)
      return e === "compositionend" || (!Iu && Vo(e, t))
        ? ((e = Lo()), (zi = Vu = Ka = null), (Jn = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Zo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Th = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Jo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Th[e.type] : t === "textarea";
  }
  function $o(e, t, a, n) {
    (Vn ? (Kn ? Kn.push(n) : (Kn = [n])) : (Vn = n),
      (t = bu(t, "onChange")),
      0 < t.length &&
        ((a = new Ti("onChange", "change", null, a, n)),
        e.push({ event: a, listeners: t })));
  }
  var kl = null,
    Hl = null;
  function Nh(e) {
    Os(e, 0);
  }
  function Ci(e) {
    var t = Cl(e);
    if (Do(t)) return e;
  }
  function Wo(e, t) {
    if (e === "change") return t;
  }
  var Io = !1;
  if (ja) {
    var Pu;
    if (ja) {
      var er = "oninput" in document;
      if (!er) {
        var Po = document.createElement("div");
        (Po.setAttribute("oninput", "return;"),
          (er = typeof Po.oninput == "function"));
      }
      Pu = er;
    } else Pu = !1;
    Io = Pu && (!document.documentMode || 9 < document.documentMode);
  }
  function ef() {
    kl && (kl.detachEvent("onpropertychange", tf), (Hl = kl = null));
  }
  function tf(e) {
    if (e.propertyName === "value" && Ci(Hl)) {
      var t = [];
      ($o(t, Hl, e, Zu(e)), Uo(Nh, t));
    }
  }
  function Ch(e, t, a) {
    e === "focusin"
      ? (ef(), (kl = t), (Hl = a), kl.attachEvent("onpropertychange", tf))
      : e === "focusout" && ef();
  }
  function Dh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ci(Hl);
  }
  function jh(e, t) {
    if (e === "click") return Ci(t);
  }
  function Oh(e, t) {
    if (e === "input" || e === "change") return Ci(t);
  }
  function Bh(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var la = typeof Object.is == "function" ? Object.is : Bh;
  function Ul(e, t) {
    if (la(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var a = Object.keys(e),
      n = Object.keys(t);
    if (a.length !== n.length) return !1;
    for (n = 0; n < a.length; n++) {
      var l = a[n];
      if (!j.call(t, l) || !la(e[l], t[l])) return !1;
    }
    return !0;
  }
  function af(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function nf(e, t) {
    var a = af(e);
    e = 0;
    for (var n; a;) {
      if (a.nodeType === 3) {
        if (((n = e + a.textContent.length), e <= t && n >= t))
          return { node: a, offset: t - e };
        e = n;
      }
      e: {
        for (; a;) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = af(a);
    }
  }
  function lf(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? lf(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function uf(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = Ei(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Ei(e.document);
    }
    return t;
  }
  function tr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var Rh = ja && "documentMode" in document && 11 >= document.documentMode,
    $n = null,
    ar = null,
    Ll = null,
    nr = !1;
  function rf(e, t, a) {
    var n =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    nr ||
      $n == null ||
      $n !== Ei(n) ||
      ((n = $n),
      "selectionStart" in n && tr(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (Ll && Ul(Ll, n)) ||
        ((Ll = n),
        (n = bu(ar, "onSelect")),
        0 < n.length &&
          ((t = new Ti("onSelect", "select", null, t, a)),
          e.push({ event: t, listeners: n }),
          (t.target = $n))));
  }
  function En(e, t) {
    var a = {};
    return (
      (a[e.toLowerCase()] = t.toLowerCase()),
      (a["Webkit" + e] = "webkit" + t),
      (a["Moz" + e] = "moz" + t),
      a
    );
  }
  var Wn = {
      animationend: En("Animation", "AnimationEnd"),
      animationiteration: En("Animation", "AnimationIteration"),
      animationstart: En("Animation", "AnimationStart"),
      transitionrun: En("Transition", "TransitionRun"),
      transitionstart: En("Transition", "TransitionStart"),
      transitioncancel: En("Transition", "TransitionCancel"),
      transitionend: En("Transition", "TransitionEnd"),
    },
    lr = {},
    cf = {};
  ja &&
    ((cf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Wn.animationend.animation,
      delete Wn.animationiteration.animation,
      delete Wn.animationstart.animation),
    "TransitionEvent" in window || delete Wn.transitionend.transition);
  function wn(e) {
    if (lr[e]) return lr[e];
    if (!Wn[e]) return e;
    var t = Wn[e],
      a;
    for (a in t) if (t.hasOwnProperty(a) && a in cf) return (lr[e] = t[a]);
    return e;
  }
  var of = wn("animationend"),
    ff = wn("animationiteration"),
    sf = wn("animationstart"),
    kh = wn("transitionrun"),
    Hh = wn("transitionstart"),
    Uh = wn("transitioncancel"),
    df = wn("transitionend"),
    hf = new Map(),
    ir =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  ir.push("scrollEnd");
  function Sa(e, t) {
    (hf.set(e, t), _n(t, [e]));
  }
  var Di =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    ha = [],
    In = 0,
    ur = 0;
  function ji() {
    for (var e = In, t = (ur = In = 0); t < e;) {
      var a = ha[t];
      ha[t++] = null;
      var n = ha[t];
      ha[t++] = null;
      var l = ha[t];
      ha[t++] = null;
      var i = ha[t];
      if (((ha[t++] = null), n !== null && l !== null)) {
        var g = n.pending;
        (g === null ? (l.next = l) : ((l.next = g.next), (g.next = l)),
          (n.pending = l));
      }
      i !== 0 && vf(a, l, i);
    }
  }
  function Oi(e, t, a, n) {
    ((ha[In++] = e),
      (ha[In++] = t),
      (ha[In++] = a),
      (ha[In++] = n),
      (ur |= n),
      (e.lanes |= n),
      (e = e.alternate),
      e !== null && (e.lanes |= n));
  }
  function rr(e, t, a, n) {
    return (Oi(e, t, a, n), Bi(e));
  }
  function zn(e, t) {
    return (Oi(e, null, null, t), Bi(e));
  }
  function vf(e, t, a) {
    e.lanes |= a;
    var n = e.alternate;
    n !== null && (n.lanes |= a);
    for (var l = !1, i = e.return; i !== null;)
      ((i.childLanes |= a),
        (n = i.alternate),
        n !== null && (n.childLanes |= a),
        i.tag === 22 &&
          ((e = i.stateNode), e === null || e._visibility & 1 || (l = !0)),
        (e = i),
        (i = i.return));
    return e.tag === 3
      ? ((i = e.stateNode),
        l &&
          t !== null &&
          ((l = 31 - se(a)),
          (e = i.hiddenUpdates),
          (n = e[l]),
          n === null ? (e[l] = [t]) : n.push(t),
          (t.lane = a | 536870912)),
        i)
      : null;
  }
  function Bi(e) {
    if (50 < ri) throw ((ri = 0), (gc = null), Error(u(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var Pn = {};
  function Lh(e, t, a, n) {
    ((this.tag = e),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ia(e, t, a, n) {
    return new Lh(e, t, a, n);
  }
  function cr(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Oa(e, t) {
    var a = e.alternate;
    return (
      a === null
        ? ((a = ia(e.tag, t, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = t),
          (a.type = e.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = e.flags & 65011712),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (a.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    );
  }
  function mf(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (t = a.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function Ri(e, t, a, n, l, i) {
    var g = 0;
    if (((n = e), typeof e == "function")) cr(e) && (g = 1);
    else if (typeof e == "string")
      g = Z2(e, a, _e.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case Q:
          return ((e = ia(31, a, t, l)), (e.elementType = Q), (e.lanes = i), e);
        case _:
          return Mn(a.children, l, i, t);
        case v:
          ((g = 8), (l |= 24));
          break;
        case w:
          return (
            (e = ia(12, a, t, l | 2)),
            (e.elementType = w),
            (e.lanes = i),
            e
          );
        case O:
          return ((e = ia(13, a, t, l)), (e.elementType = O), (e.lanes = i), e);
        case R:
          return ((e = ia(19, a, t, l)), (e.elementType = R), (e.lanes = i), e);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case b:
                g = 10;
                break e;
              case z:
                g = 9;
                break e;
              case C:
                g = 11;
                break e;
              case k:
                g = 14;
                break e;
              case U:
                ((g = 16), (n = null));
                break e;
            }
          ((g = 29),
            (a = Error(u(130, e === null ? "null" : typeof e, ""))),
            (n = null));
      }
    return (
      (t = ia(g, a, t, l)),
      (t.elementType = e),
      (t.type = n),
      (t.lanes = i),
      t
    );
  }
  function Mn(e, t, a, n) {
    return ((e = ia(7, e, n, t)), (e.lanes = a), e);
  }
  function or(e, t, a) {
    return ((e = ia(6, e, null, t)), (e.lanes = a), e);
  }
  function gf(e) {
    var t = ia(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function fr(e, t, a) {
    return (
      (t = ia(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = a),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var yf = new WeakMap();
  function va(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = yf.get(e);
      return a !== void 0
        ? a
        : ((t = { value: e, source: t, stack: ne(t) }), yf.set(e, t), t);
    }
    return { value: e, source: t, stack: ne(t) };
  }
  var el = [],
    tl = 0,
    ki = null,
    Gl = 0,
    ma = [],
    ga = 0,
    Ja = null,
    Ma = 1,
    Aa = "";
  function Ba(e, t) {
    ((el[tl++] = Gl), (el[tl++] = ki), (ki = e), (Gl = t));
  }
  function bf(e, t, a) {
    ((ma[ga++] = Ma), (ma[ga++] = Aa), (ma[ga++] = Ja), (Ja = e));
    var n = Ma;
    e = Aa;
    var l = 32 - se(n) - 1;
    ((n &= ~(1 << l)), (a += 1));
    var i = 32 - se(t) + l;
    if (30 < i) {
      var g = l - (l % 5);
      ((i = (n & ((1 << g) - 1)).toString(32)),
        (n >>= g),
        (l -= g),
        (Ma = (1 << (32 - se(t) + l)) | (a << l) | n),
        (Aa = i + e));
    } else ((Ma = (1 << i) | (a << l) | n), (Aa = e));
  }
  function sr(e) {
    e.return !== null && (Ba(e, 1), bf(e, 1, 0));
  }
  function dr(e) {
    for (; e === ki;)
      ((ki = el[--tl]), (el[tl] = null), (Gl = el[--tl]), (el[tl] = null));
    for (; e === Ja;)
      ((Ja = ma[--ga]),
        (ma[ga] = null),
        (Aa = ma[--ga]),
        (ma[ga] = null),
        (Ma = ma[--ga]),
        (ma[ga] = null));
  }
  function pf(e, t) {
    ((ma[ga++] = Ma),
      (ma[ga++] = Aa),
      (ma[ga++] = Ja),
      (Ma = t.id),
      (Aa = t.overflow),
      (Ja = e));
  }
  var Xt = null,
    Et = null,
    nt = !1,
    $a = null,
    ya = !1,
    hr = Error(u(519));
  function Wa(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Yl(va(t, e)), hr);
  }
  function xf(e) {
    var t = e.stateNode,
      a = e.type,
      n = e.memoizedProps;
    switch (((t[ft] = e), (t[lt] = n), a)) {
      case "dialog":
        (et("cancel", t), et("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        et("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < oi.length; a++) et(oi[a], t);
        break;
      case "source":
        et("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (et("error", t), et("load", t));
        break;
      case "details":
        et("toggle", t);
        break;
      case "input":
        (et("invalid", t),
          jo(
            t,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0,
          ));
        break;
      case "select":
        et("invalid", t);
        break;
      case "textarea":
        (et("invalid", t), Bo(t, n.value, n.defaultValue, n.children));
    }
    ((a = n.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      t.textContent === "" + a ||
      n.suppressHydrationWarning === !0 ||
      Hs(t.textContent, a)
        ? (n.popover != null && (et("beforetoggle", t), et("toggle", t)),
          n.onScroll != null && et("scroll", t),
          n.onScrollEnd != null && et("scrollend", t),
          n.onClick != null && (t.onclick = Da),
          (t = !0))
        : (t = !1),
      t || Wa(e, !0));
  }
  function _f(e) {
    for (Xt = e.return; Xt;)
      switch (Xt.tag) {
        case 5:
        case 31:
        case 13:
          ya = !1;
          return;
        case 27:
        case 3:
          ya = !0;
          return;
        default:
          Xt = Xt.return;
      }
  }
  function al(e) {
    if (e !== Xt) return !1;
    if (!nt) return (_f(e), (nt = !0), !1);
    var t = e.tag,
      a;
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) &&
          ((a = e.type),
          (a =
            !(a !== "form" && a !== "button") || Dc(e.type, e.memoizedProps))),
        (a = !a)),
      a && Et && Wa(e),
      _f(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(u(317));
      Et = Qs(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(u(317));
      Et = Qs(e);
    } else
      t === 27
        ? ((t = Et), dn(e.type) ? ((e = kc), (kc = null), (Et = e)) : (Et = t))
        : (Et = Xt ? pa(e.stateNode.nextSibling) : null);
    return !0;
  }
  function An() {
    ((Et = Xt = null), (nt = !1));
  }
  function vr() {
    var e = $a;
    return (
      e !== null &&
        (aa === null ? (aa = e) : aa.push.apply(aa, e), ($a = null)),
      e
    );
  }
  function Yl(e) {
    $a === null ? ($a = [e]) : $a.push(e);
  }
  var mr = H(null),
    Tn = null,
    Ra = null;
  function Ia(e, t, a) {
    (te(mr, t._currentValue), (t._currentValue = a));
  }
  function ka(e) {
    ((e._currentValue = mr.current), V(mr));
  }
  function gr(e, t, a) {
    for (; e !== null;) {
      var n = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), n !== null && (n.childLanes |= t))
          : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
        e === a)
      )
        break;
      e = e.return;
    }
  }
  function yr(e, t, a, n) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null;) {
      var i = l.dependencies;
      if (i !== null) {
        var g = l.child;
        i = i.firstContext;
        e: for (; i !== null;) {
          var D = i;
          i = l;
          for (var q = 0; q < t.length; q++)
            if (D.context === t[q]) {
              ((i.lanes |= a),
                (D = i.alternate),
                D !== null && (D.lanes |= a),
                gr(i.return, a, e),
                n || (g = null));
              break e;
            }
          i = D.next;
        }
      } else if (l.tag === 18) {
        if (((g = l.return), g === null)) throw Error(u(341));
        ((g.lanes |= a),
          (i = g.alternate),
          i !== null && (i.lanes |= a),
          gr(g, a, e),
          (g = null));
      } else g = l.child;
      if (g !== null) g.return = l;
      else
        for (g = l; g !== null;) {
          if (g === e) {
            g = null;
            break;
          }
          if (((l = g.sibling), l !== null)) {
            ((l.return = g.return), (g = l));
            break;
          }
          g = g.return;
        }
      l = g;
    }
  }
  function nl(e, t, a, n) {
    e = null;
    for (var l = t, i = !1; l !== null;) {
      if (!i) {
        if ((l.flags & 524288) !== 0) i = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var g = l.alternate;
        if (g === null) throw Error(u(387));
        if (((g = g.memoizedProps), g !== null)) {
          var D = l.type;
          la(l.pendingProps.value, g.value) ||
            (e !== null ? e.push(D) : (e = [D]));
        }
      } else if (l === je.current) {
        if (((g = l.alternate), g === null)) throw Error(u(387));
        g.memoizedState.memoizedState !== l.memoizedState.memoizedState &&
          (e !== null ? e.push(vi) : (e = [vi]));
      }
      l = l.return;
    }
    (e !== null && yr(t, e, a, n), (t.flags |= 262144));
  }
  function Hi(e) {
    for (e = e.firstContext; e !== null;) {
      if (!la(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Nn(e) {
    ((Tn = e),
      (Ra = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function Zt(e) {
    return Sf(Tn, e);
  }
  function Ui(e, t) {
    return (Tn === null && Nn(e), Sf(e, t));
  }
  function Sf(e, t) {
    var a = t._currentValue;
    if (((t = { context: t, memoizedValue: a, next: null }), Ra === null)) {
      if (e === null) throw Error(u(308));
      ((Ra = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Ra = Ra.next = t;
    return a;
  }
  var Gh =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, n) {
                  e.push(n);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (a) {
                  return a();
                }));
            };
          },
    Yh = m.unstable_scheduleCallback,
    qh = m.unstable_NormalPriority,
    Bt = {
      $$typeof: b,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function br() {
    return { controller: new Gh(), data: new Map(), refCount: 0 };
  }
  function ql(e) {
    (e.refCount--,
      e.refCount === 0 &&
        Yh(qh, function () {
          e.controller.abort();
        }));
  }
  var Xl = null,
    pr = 0,
    ll = 0,
    il = null;
  function Xh(e, t) {
    if (Xl === null) {
      var a = (Xl = []);
      ((pr = 0),
        (ll = Sc()),
        (il = {
          status: "pending",
          value: void 0,
          then: function (n) {
            a.push(n);
          },
        }));
    }
    return (pr++, t.then(Ef, Ef), t);
  }
  function Ef() {
    if (--pr === 0 && Xl !== null) {
      il !== null && (il.status = "fulfilled");
      var e = Xl;
      ((Xl = null), (ll = 0), (il = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Zh(e, t) {
    var a = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (l) {
          a.push(l);
        },
      };
    return (
      e.then(
        function () {
          ((n.status = "fulfilled"), (n.value = t));
          for (var l = 0; l < a.length; l++) (0, a[l])(t);
        },
        function (l) {
          for (n.status = "rejected", n.reason = l, l = 0; l < a.length; l++)
            (0, a[l])(void 0);
        },
      ),
      n
    );
  }
  var wf = Y.S;
  Y.S = function (e, t) {
    ((rs = Je()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        Xh(e, t),
      wf !== null && wf(e, t));
  };
  var Cn = H(null);
  function xr() {
    var e = Cn.current;
    return e !== null ? e : xt.pooledCache;
  }
  function Li(e, t) {
    t === null ? te(Cn, Cn.current) : te(Cn, t.pool);
  }
  function zf() {
    var e = xr();
    return e === null ? null : { parent: Bt._currentValue, pool: e };
  }
  var ul = Error(u(460)),
    _r = Error(u(474)),
    Gi = Error(u(542)),
    Yi = { then: function () {} };
  function Mf(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function Af(e, t, a) {
    switch (
      ((a = e[a]),
      a === void 0 ? e.push(t) : a !== t && (t.then(Da, Da), (t = a)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), Nf(e), e);
      default:
        if (typeof t.status == "string") t.then(Da, Da);
        else {
          if (((e = xt), e !== null && 100 < e.shellSuspendCounter))
            throw Error(u(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (n) {
                if (t.status === "pending") {
                  var l = t;
                  ((l.status = "fulfilled"), (l.value = n));
                }
              },
              function (n) {
                if (t.status === "pending") {
                  var l = t;
                  ((l.status = "rejected"), (l.reason = n));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), Nf(e), e);
        }
        throw ((jn = t), ul);
    }
  }
  function Dn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function"
        ? ((jn = a), ul)
        : a;
    }
  }
  var jn = null;
  function Tf() {
    if (jn === null) throw Error(u(459));
    var e = jn;
    return ((jn = null), e);
  }
  function Nf(e) {
    if (e === ul || e === Gi) throw Error(u(483));
  }
  var rl = null,
    Zl = 0;
  function qi(e) {
    var t = Zl;
    return ((Zl += 1), rl === null && (rl = []), Af(rl, e, t));
  }
  function Fl(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Xi(e, t) {
    throw t.$$typeof === s
      ? Error(u(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          u(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function Cf(e) {
    function t(P, F) {
      if (e) {
        var ie = P.deletions;
        ie === null ? ((P.deletions = [F]), (P.flags |= 16)) : ie.push(F);
      }
    }
    function a(P, F) {
      if (!e) return null;
      for (; F !== null;) (t(P, F), (F = F.sibling));
      return null;
    }
    function n(P) {
      for (var F = new Map(); P !== null;)
        (P.key !== null ? F.set(P.key, P) : F.set(P.index, P), (P = P.sibling));
      return F;
    }
    function l(P, F) {
      return ((P = Oa(P, F)), (P.index = 0), (P.sibling = null), P);
    }
    function i(P, F, ie) {
      return (
        (P.index = ie),
        e
          ? ((ie = P.alternate),
            ie !== null
              ? ((ie = ie.index), ie < F ? ((P.flags |= 67108866), F) : ie)
              : ((P.flags |= 67108866), F))
          : ((P.flags |= 1048576), F)
      );
    }
    function g(P) {
      return (e && P.alternate === null && (P.flags |= 67108866), P);
    }
    function D(P, F, ie, ge) {
      return F === null || F.tag !== 6
        ? ((F = or(ie, P.mode, ge)), (F.return = P), F)
        : ((F = l(F, ie)), (F.return = P), F);
    }
    function q(P, F, ie, ge) {
      var qe = ie.type;
      return qe === _
        ? me(P, F, ie.props.children, ge, ie.key)
        : F !== null &&
            (F.elementType === qe ||
              (typeof qe == "object" &&
                qe !== null &&
                qe.$$typeof === U &&
                Dn(qe) === F.type))
          ? ((F = l(F, ie.props)), Fl(F, ie), (F.return = P), F)
          : ((F = Ri(ie.type, ie.key, ie.props, null, P.mode, ge)),
            Fl(F, ie),
            (F.return = P),
            F);
    }
    function ue(P, F, ie, ge) {
      return F === null ||
        F.tag !== 4 ||
        F.stateNode.containerInfo !== ie.containerInfo ||
        F.stateNode.implementation !== ie.implementation
        ? ((F = fr(ie, P.mode, ge)), (F.return = P), F)
        : ((F = l(F, ie.children || [])), (F.return = P), F);
    }
    function me(P, F, ie, ge, qe) {
      return F === null || F.tag !== 7
        ? ((F = Mn(ie, P.mode, ge, qe)), (F.return = P), F)
        : ((F = l(F, ie)), (F.return = P), F);
    }
    function be(P, F, ie) {
      if (
        (typeof F == "string" && F !== "") ||
        typeof F == "number" ||
        typeof F == "bigint"
      )
        return ((F = or("" + F, P.mode, ie)), (F.return = P), F);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case y:
            return (
              (ie = Ri(F.type, F.key, F.props, null, P.mode, ie)),
              Fl(ie, F),
              (ie.return = P),
              ie
            );
          case S:
            return ((F = fr(F, P.mode, ie)), (F.return = P), F);
          case U:
            return ((F = Dn(F)), be(P, F, ie));
        }
        if (he(F) || re(F))
          return ((F = Mn(F, P.mode, ie, null)), (F.return = P), F);
        if (typeof F.then == "function") return be(P, qi(F), ie);
        if (F.$$typeof === b) return be(P, Ui(P, F), ie);
        Xi(P, F);
      }
      return null;
    }
    function oe(P, F, ie, ge) {
      var qe = F !== null ? F.key : null;
      if (
        (typeof ie == "string" && ie !== "") ||
        typeof ie == "number" ||
        typeof ie == "bigint"
      )
        return qe !== null ? null : D(P, F, "" + ie, ge);
      if (typeof ie == "object" && ie !== null) {
        switch (ie.$$typeof) {
          case y:
            return ie.key === qe ? q(P, F, ie, ge) : null;
          case S:
            return ie.key === qe ? ue(P, F, ie, ge) : null;
          case U:
            return ((ie = Dn(ie)), oe(P, F, ie, ge));
        }
        if (he(ie) || re(ie))
          return qe !== null ? null : me(P, F, ie, ge, null);
        if (typeof ie.then == "function") return oe(P, F, qi(ie), ge);
        if (ie.$$typeof === b) return oe(P, F, Ui(P, ie), ge);
        Xi(P, ie);
      }
      return null;
    }
    function de(P, F, ie, ge, qe) {
      if (
        (typeof ge == "string" && ge !== "") ||
        typeof ge == "number" ||
        typeof ge == "bigint"
      )
        return ((P = P.get(ie) || null), D(F, P, "" + ge, qe));
      if (typeof ge == "object" && ge !== null) {
        switch (ge.$$typeof) {
          case y:
            return (
              (P = P.get(ge.key === null ? ie : ge.key) || null),
              q(F, P, ge, qe)
            );
          case S:
            return (
              (P = P.get(ge.key === null ? ie : ge.key) || null),
              ue(F, P, ge, qe)
            );
          case U:
            return ((ge = Dn(ge)), de(P, F, ie, ge, qe));
        }
        if (he(ge) || re(ge))
          return ((P = P.get(ie) || null), me(F, P, ge, qe, null));
        if (typeof ge.then == "function") return de(P, F, ie, qi(ge), qe);
        if (ge.$$typeof === b) return de(P, F, ie, Ui(F, ge), qe);
        Xi(F, ge);
      }
      return null;
    }
    function ke(P, F, ie, ge) {
      for (
        var qe = null, it = null, Le = F, $e = (F = 0), at = null;
        Le !== null && $e < ie.length;
        $e++
      ) {
        Le.index > $e ? ((at = Le), (Le = null)) : (at = Le.sibling);
        var ut = oe(P, Le, ie[$e], ge);
        if (ut === null) {
          Le === null && (Le = at);
          break;
        }
        (e && Le && ut.alternate === null && t(P, Le),
          (F = i(ut, F, $e)),
          it === null ? (qe = ut) : (it.sibling = ut),
          (it = ut),
          (Le = at));
      }
      if ($e === ie.length) return (a(P, Le), nt && Ba(P, $e), qe);
      if (Le === null) {
        for (; $e < ie.length; $e++)
          ((Le = be(P, ie[$e], ge)),
            Le !== null &&
              ((F = i(Le, F, $e)),
              it === null ? (qe = Le) : (it.sibling = Le),
              (it = Le)));
        return (nt && Ba(P, $e), qe);
      }
      for (Le = n(Le); $e < ie.length; $e++)
        ((at = de(Le, P, $e, ie[$e], ge)),
          at !== null &&
            (e &&
              at.alternate !== null &&
              Le.delete(at.key === null ? $e : at.key),
            (F = i(at, F, $e)),
            it === null ? (qe = at) : (it.sibling = at),
            (it = at)));
      return (
        e &&
          Le.forEach(function (yn) {
            return t(P, yn);
          }),
        nt && Ba(P, $e),
        qe
      );
    }
    function Xe(P, F, ie, ge) {
      if (ie == null) throw Error(u(151));
      for (
        var qe = null,
          it = null,
          Le = F,
          $e = (F = 0),
          at = null,
          ut = ie.next();
        Le !== null && !ut.done;
        $e++, ut = ie.next()
      ) {
        Le.index > $e ? ((at = Le), (Le = null)) : (at = Le.sibling);
        var yn = oe(P, Le, ut.value, ge);
        if (yn === null) {
          Le === null && (Le = at);
          break;
        }
        (e && Le && yn.alternate === null && t(P, Le),
          (F = i(yn, F, $e)),
          it === null ? (qe = yn) : (it.sibling = yn),
          (it = yn),
          (Le = at));
      }
      if (ut.done) return (a(P, Le), nt && Ba(P, $e), qe);
      if (Le === null) {
        for (; !ut.done; $e++, ut = ie.next())
          ((ut = be(P, ut.value, ge)),
            ut !== null &&
              ((F = i(ut, F, $e)),
              it === null ? (qe = ut) : (it.sibling = ut),
              (it = ut)));
        return (nt && Ba(P, $e), qe);
      }
      for (Le = n(Le); !ut.done; $e++, ut = ie.next())
        ((ut = de(Le, P, $e, ut.value, ge)),
          ut !== null &&
            (e &&
              ut.alternate !== null &&
              Le.delete(ut.key === null ? $e : ut.key),
            (F = i(ut, F, $e)),
            it === null ? (qe = ut) : (it.sibling = ut),
            (it = ut)));
      return (
        e &&
          Le.forEach(function (tv) {
            return t(P, tv);
          }),
        nt && Ba(P, $e),
        qe
      );
    }
    function yt(P, F, ie, ge) {
      if (
        (typeof ie == "object" &&
          ie !== null &&
          ie.type === _ &&
          ie.key === null &&
          (ie = ie.props.children),
        typeof ie == "object" && ie !== null)
      ) {
        switch (ie.$$typeof) {
          case y:
            e: {
              for (var qe = ie.key; F !== null;) {
                if (F.key === qe) {
                  if (((qe = ie.type), qe === _)) {
                    if (F.tag === 7) {
                      (a(P, F.sibling),
                        (ge = l(F, ie.props.children)),
                        (ge.return = P),
                        (P = ge));
                      break e;
                    }
                  } else if (
                    F.elementType === qe ||
                    (typeof qe == "object" &&
                      qe !== null &&
                      qe.$$typeof === U &&
                      Dn(qe) === F.type)
                  ) {
                    (a(P, F.sibling),
                      (ge = l(F, ie.props)),
                      Fl(ge, ie),
                      (ge.return = P),
                      (P = ge));
                    break e;
                  }
                  a(P, F);
                  break;
                } else t(P, F);
                F = F.sibling;
              }
              ie.type === _
                ? ((ge = Mn(ie.props.children, P.mode, ge, ie.key)),
                  (ge.return = P),
                  (P = ge))
                : ((ge = Ri(ie.type, ie.key, ie.props, null, P.mode, ge)),
                  Fl(ge, ie),
                  (ge.return = P),
                  (P = ge));
            }
            return g(P);
          case S:
            e: {
              for (qe = ie.key; F !== null;) {
                if (F.key === qe)
                  if (
                    F.tag === 4 &&
                    F.stateNode.containerInfo === ie.containerInfo &&
                    F.stateNode.implementation === ie.implementation
                  ) {
                    (a(P, F.sibling),
                      (ge = l(F, ie.children || [])),
                      (ge.return = P),
                      (P = ge));
                    break e;
                  } else {
                    a(P, F);
                    break;
                  }
                else t(P, F);
                F = F.sibling;
              }
              ((ge = fr(ie, P.mode, ge)), (ge.return = P), (P = ge));
            }
            return g(P);
          case U:
            return ((ie = Dn(ie)), yt(P, F, ie, ge));
        }
        if (he(ie)) return ke(P, F, ie, ge);
        if (re(ie)) {
          if (((qe = re(ie)), typeof qe != "function")) throw Error(u(150));
          return ((ie = qe.call(ie)), Xe(P, F, ie, ge));
        }
        if (typeof ie.then == "function") return yt(P, F, qi(ie), ge);
        if (ie.$$typeof === b) return yt(P, F, Ui(P, ie), ge);
        Xi(P, ie);
      }
      return (typeof ie == "string" && ie !== "") ||
        typeof ie == "number" ||
        typeof ie == "bigint"
        ? ((ie = "" + ie),
          F !== null && F.tag === 6
            ? (a(P, F.sibling), (ge = l(F, ie)), (ge.return = P), (P = ge))
            : (a(P, F), (ge = or(ie, P.mode, ge)), (ge.return = P), (P = ge)),
          g(P))
        : a(P, F);
    }
    return function (P, F, ie, ge) {
      try {
        Zl = 0;
        var qe = yt(P, F, ie, ge);
        return ((rl = null), qe);
      } catch (Le) {
        if (Le === ul || Le === Gi) throw Le;
        var it = ia(29, Le, null, P.mode);
        return ((it.lanes = ge), (it.return = P), it);
      }
    };
  }
  var On = Cf(!0),
    Df = Cf(!1),
    Pa = !1;
  function Sr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Er(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function en(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function tn(e, t, a) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (rt & 2) !== 0)) {
      var l = n.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (n.pending = t),
        (t = Bi(e)),
        vf(e, null, a),
        t
      );
    }
    return (Oi(e, n, t, a), Bi(e));
  }
  function Ql(e, t, a) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))
    ) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (a |= n), (t.lanes = a), We(e, a));
    }
  }
  function wr(e, t) {
    var a = e.updateQueue,
      n = e.alternate;
    if (n !== null && ((n = n.updateQueue), a === n)) {
      var l = null,
        i = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var g = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (i === null ? (l = i = g) : (i = i.next = g), (a = a.next));
        } while (a !== null);
        i === null ? (l = i = t) : (i = i.next = t);
      } else l = i = t;
      ((a = {
        baseState: n.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (e.updateQueue = a));
      return;
    }
    ((e = a.lastBaseUpdate),
      e === null ? (a.firstBaseUpdate = t) : (e.next = t),
      (a.lastBaseUpdate = t));
  }
  var zr = !1;
  function Vl() {
    if (zr) {
      var e = il;
      if (e !== null) throw e;
    }
  }
  function Kl(e, t, a, n) {
    zr = !1;
    var l = e.updateQueue;
    Pa = !1;
    var i = l.firstBaseUpdate,
      g = l.lastBaseUpdate,
      D = l.shared.pending;
    if (D !== null) {
      l.shared.pending = null;
      var q = D,
        ue = q.next;
      ((q.next = null), g === null ? (i = ue) : (g.next = ue), (g = q));
      var me = e.alternate;
      me !== null &&
        ((me = me.updateQueue),
        (D = me.lastBaseUpdate),
        D !== g &&
          (D === null ? (me.firstBaseUpdate = ue) : (D.next = ue),
          (me.lastBaseUpdate = q)));
    }
    if (i !== null) {
      var be = l.baseState;
      ((g = 0), (me = ue = q = null), (D = i));
      do {
        var oe = D.lane & -536870913,
          de = oe !== D.lane;
        if (de ? (tt & oe) === oe : (n & oe) === oe) {
          (oe !== 0 && oe === ll && (zr = !0),
            me !== null &&
              (me = me.next =
                {
                  lane: 0,
                  tag: D.tag,
                  payload: D.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var ke = e,
              Xe = D;
            oe = t;
            var yt = a;
            switch (Xe.tag) {
              case 1:
                if (((ke = Xe.payload), typeof ke == "function")) {
                  be = ke.call(yt, be, oe);
                  break e;
                }
                be = ke;
                break e;
              case 3:
                ke.flags = (ke.flags & -65537) | 128;
              case 0:
                if (
                  ((ke = Xe.payload),
                  (oe = typeof ke == "function" ? ke.call(yt, be, oe) : ke),
                  oe == null)
                )
                  break e;
                be = h({}, be, oe);
                break e;
              case 2:
                Pa = !0;
            }
          }
          ((oe = D.callback),
            oe !== null &&
              ((e.flags |= 64),
              de && (e.flags |= 8192),
              (de = l.callbacks),
              de === null ? (l.callbacks = [oe]) : de.push(oe)));
        } else
          ((de = {
            lane: oe,
            tag: D.tag,
            payload: D.payload,
            callback: D.callback,
            next: null,
          }),
            me === null ? ((ue = me = de), (q = be)) : (me = me.next = de),
            (g |= oe));
        if (((D = D.next), D === null)) {
          if (((D = l.shared.pending), D === null)) break;
          ((de = D),
            (D = de.next),
            (de.next = null),
            (l.lastBaseUpdate = de),
            (l.shared.pending = null));
        }
      } while (!0);
      (me === null && (q = be),
        (l.baseState = q),
        (l.firstBaseUpdate = ue),
        (l.lastBaseUpdate = me),
        i === null && (l.shared.lanes = 0),
        (rn |= g),
        (e.lanes = g),
        (e.memoizedState = be));
    }
  }
  function jf(e, t) {
    if (typeof e != "function") throw Error(u(191, e));
    e.call(t);
  }
  function Of(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++) jf(a[e], t);
  }
  var cl = H(null),
    Zi = H(0);
  function Bf(e, t) {
    ((e = Fa), te(Zi, e), te(cl, t), (Fa = e | t.baseLanes));
  }
  function Mr() {
    (te(Zi, Fa), te(cl, cl.current));
  }
  function Ar() {
    ((Fa = Zi.current), V(cl), V(Zi));
  }
  var ua = H(null),
    ba = null;
  function an(e) {
    var t = e.alternate;
    (te(Dt, Dt.current & 1),
      te(ua, e),
      ba === null &&
        (t === null || cl.current !== null || t.memoizedState !== null) &&
        (ba = e));
  }
  function Tr(e) {
    (te(Dt, Dt.current), te(ua, e), ba === null && (ba = e));
  }
  function Rf(e) {
    e.tag === 22
      ? (te(Dt, Dt.current), te(ua, e), ba === null && (ba = e))
      : nn();
  }
  function nn() {
    (te(Dt, Dt.current), te(ua, ua.current));
  }
  function ra(e) {
    (V(ua), ba === e && (ba = null), V(Dt));
  }
  var Dt = H(0);
  function Fi(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && ((a = a.dehydrated), a === null || Bc(a) || Rc(a)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Ha = 0,
    Ke = null,
    mt = null,
    Rt = null,
    Qi = !1,
    ol = !1,
    Bn = !1,
    Vi = 0,
    Jl = 0,
    fl = null,
    Fh = 0;
  function Nt() {
    throw Error(u(321));
  }
  function Nr(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!la(e[a], t[a])) return !1;
    return !0;
  }
  function Cr(e, t, a, n, l, i) {
    return (
      (Ha = i),
      (Ke = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (Y.H = e === null || e.memoizedState === null ? b0 : Fr),
      (Bn = !1),
      (i = a(n, l)),
      (Bn = !1),
      ol && (i = Hf(t, a, n, l)),
      kf(e),
      i
    );
  }
  function kf(e) {
    Y.H = Il;
    var t = mt !== null && mt.next !== null;
    if (((Ha = 0), (Rt = mt = Ke = null), (Qi = !1), (Jl = 0), (fl = null), t))
      throw Error(u(300));
    e === null ||
      kt ||
      ((e = e.dependencies), e !== null && Hi(e) && (kt = !0));
  }
  function Hf(e, t, a, n) {
    Ke = e;
    var l = 0;
    do {
      if ((ol && (fl = null), (Jl = 0), (ol = !1), 25 <= l))
        throw Error(u(301));
      if (((l += 1), (Rt = mt = null), e.updateQueue != null)) {
        var i = e.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((Y.H = p0), (i = t(a, n)));
    } while (ol);
    return i;
  }
  function Qh() {
    var e = Y.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? $l(t) : t),
      (e = e.useState()[0]),
      (mt !== null ? mt.memoizedState : null) !== e && (Ke.flags |= 1024),
      t
    );
  }
  function Dr() {
    var e = Vi !== 0;
    return ((Vi = 0), e);
  }
  function jr(e, t, a) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a));
  }
  function Or(e) {
    if (Qi) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      Qi = !1;
    }
    ((Ha = 0), (Rt = mt = Ke = null), (ol = !1), (Jl = Vi = 0), (fl = null));
  }
  function $t() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Rt === null ? (Ke.memoizedState = Rt = e) : (Rt = Rt.next = e), Rt);
  }
  function jt() {
    if (mt === null) {
      var e = Ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = mt.next;
    var t = Rt === null ? Ke.memoizedState : Rt.next;
    if (t !== null) ((Rt = t), (mt = e));
    else {
      if (e === null)
        throw Ke.alternate === null ? Error(u(467)) : Error(u(310));
      ((mt = e),
        (e = {
          memoizedState: mt.memoizedState,
          baseState: mt.baseState,
          baseQueue: mt.baseQueue,
          queue: mt.queue,
          next: null,
        }),
        Rt === null ? (Ke.memoizedState = Rt = e) : (Rt = Rt.next = e));
    }
    return Rt;
  }
  function Ki() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function $l(e) {
    var t = Jl;
    return (
      (Jl += 1),
      fl === null && (fl = []),
      (e = Af(fl, e, t)),
      (t = Ke),
      (Rt === null ? t.memoizedState : Rt.next) === null &&
        ((t = t.alternate),
        (Y.H = t === null || t.memoizedState === null ? b0 : Fr)),
      e
    );
  }
  function Ji(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return $l(e);
      if (e.$$typeof === b) return Zt(e);
    }
    throw Error(u(438, String(e)));
  }
  function Br(e) {
    var t = null,
      a = Ke.updateQueue;
    if ((a !== null && (t = a.memoCache), t == null)) {
      var n = Ke.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (t = {
              data: n.data.map(function (l) {
                return l.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = Ki()), (Ke.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(e), n = 0; n < e; n++) a[n] = X;
    return (t.index++, a);
  }
  function Ua(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function $i(e) {
    var t = jt();
    return Rr(t, mt, e);
  }
  function Rr(e, t, a) {
    var n = e.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = a;
    var l = e.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var g = l.next;
        ((l.next = i.next), (i.next = g));
      }
      ((t.baseQueue = l = i), (n.pending = null));
    }
    if (((i = e.baseState), l === null)) e.memoizedState = i;
    else {
      t = l.next;
      var D = (g = null),
        q = null,
        ue = t,
        me = !1;
      do {
        var be = ue.lane & -536870913;
        if (be !== ue.lane ? (tt & be) === be : (Ha & be) === be) {
          var oe = ue.revertLane;
          if (oe === 0)
            (q !== null &&
              (q = q.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: ue.action,
                  hasEagerState: ue.hasEagerState,
                  eagerState: ue.eagerState,
                  next: null,
                }),
              be === ll && (me = !0));
          else if ((Ha & oe) === oe) {
            ((ue = ue.next), oe === ll && (me = !0));
            continue;
          } else
            ((be = {
              lane: 0,
              revertLane: ue.revertLane,
              gesture: null,
              action: ue.action,
              hasEagerState: ue.hasEagerState,
              eagerState: ue.eagerState,
              next: null,
            }),
              q === null ? ((D = q = be), (g = i)) : (q = q.next = be),
              (Ke.lanes |= oe),
              (rn |= oe));
          ((be = ue.action),
            Bn && a(i, be),
            (i = ue.hasEagerState ? ue.eagerState : a(i, be)));
        } else
          ((oe = {
            lane: be,
            revertLane: ue.revertLane,
            gesture: ue.gesture,
            action: ue.action,
            hasEagerState: ue.hasEagerState,
            eagerState: ue.eagerState,
            next: null,
          }),
            q === null ? ((D = q = oe), (g = i)) : (q = q.next = oe),
            (Ke.lanes |= be),
            (rn |= be));
        ue = ue.next;
      } while (ue !== null && ue !== t);
      if (
        (q === null ? (g = i) : (q.next = D),
        !la(i, e.memoizedState) && ((kt = !0), me && ((a = il), a !== null)))
      )
        throw a;
      ((e.memoizedState = i),
        (e.baseState = g),
        (e.baseQueue = q),
        (n.lastRenderedState = i));
    }
    return (l === null && (n.lanes = 0), [e.memoizedState, n.dispatch]);
  }
  function kr(e) {
    var t = jt(),
      a = t.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = e;
    var n = a.dispatch,
      l = a.pending,
      i = t.memoizedState;
    if (l !== null) {
      a.pending = null;
      var g = (l = l.next);
      do ((i = e(i, g.action)), (g = g.next));
      while (g !== l);
      (la(i, t.memoizedState) || (kt = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (a.lastRenderedState = i));
    }
    return [i, n];
  }
  function Uf(e, t, a) {
    var n = Ke,
      l = jt(),
      i = nt;
    if (i) {
      if (a === void 0) throw Error(u(407));
      a = a();
    } else a = t();
    var g = !la((mt || l).memoizedState, a);
    if (
      (g && ((l.memoizedState = a), (kt = !0)),
      (l = l.queue),
      Lr(Yf.bind(null, n, l, e), [e]),
      l.getSnapshot !== t || g || (Rt !== null && Rt.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        sl(9, { destroy: void 0 }, Gf.bind(null, n, l, a, t), null),
        xt === null)
      )
        throw Error(u(349));
      i || (Ha & 127) !== 0 || Lf(n, t, a);
    }
    return a;
  }
  function Lf(e, t, a) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: a }),
      (t = Ke.updateQueue),
      t === null
        ? ((t = Ki()), (Ke.updateQueue = t), (t.stores = [e]))
        : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
  }
  function Gf(e, t, a, n) {
    ((t.value = a), (t.getSnapshot = n), qf(t) && Xf(e));
  }
  function Yf(e, t, a) {
    return a(function () {
      qf(t) && Xf(e);
    });
  }
  function qf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !la(e, a);
    } catch {
      return !0;
    }
  }
  function Xf(e) {
    var t = zn(e, 2);
    t !== null && na(t, e, 2);
  }
  function Hr(e) {
    var t = $t();
    if (typeof e == "function") {
      var a = e;
      if (((e = a()), Bn)) {
        K(!0);
        try {
          a();
        } finally {
          K(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ua,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Zf(e, t, a, n) {
    return ((e.baseState = a), Rr(e, mt, typeof n == "function" ? n : Ua));
  }
  function Vh(e, t, a, n, l) {
    if (Pi(e)) throw Error(u(485));
    if (((e = t.action), e !== null)) {
      var i = {
        payload: l,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (g) {
          i.listeners.push(g);
        },
      };
      (Y.T !== null ? a(!0) : (i.isTransition = !1),
        n(i),
        (a = t.pending),
        a === null
          ? ((i.next = t.pending = i), Ff(t, i))
          : ((i.next = a.next), (t.pending = a.next = i)));
    }
  }
  function Ff(e, t) {
    var a = t.action,
      n = t.payload,
      l = e.state;
    if (t.isTransition) {
      var i = Y.T,
        g = {};
      Y.T = g;
      try {
        var D = a(l, n),
          q = Y.S;
        (q !== null && q(g, D), Qf(e, t, D));
      } catch (ue) {
        Ur(e, t, ue);
      } finally {
        (i !== null && g.types !== null && (i.types = g.types), (Y.T = i));
      }
    } else
      try {
        ((i = a(l, n)), Qf(e, t, i));
      } catch (ue) {
        Ur(e, t, ue);
      }
  }
  function Qf(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (n) {
            Vf(e, t, n);
          },
          function (n) {
            return Ur(e, t, n);
          },
        )
      : Vf(e, t, a);
  }
  function Vf(e, t, a) {
    ((t.status = "fulfilled"),
      (t.value = a),
      Kf(t),
      (e.state = a),
      (t = e.pending),
      t !== null &&
        ((a = t.next),
        a === t ? (e.pending = null) : ((a = a.next), (t.next = a), Ff(e, a))));
  }
  function Ur(e, t, a) {
    var n = e.pending;
    if (((e.pending = null), n !== null)) {
      n = n.next;
      do ((t.status = "rejected"), (t.reason = a), Kf(t), (t = t.next));
      while (t !== n);
    }
    e.action = null;
  }
  function Kf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Jf(e, t) {
    return t;
  }
  function $f(e, t) {
    if (nt) {
      var a = xt.formState;
      if (a !== null) {
        e: {
          var n = Ke;
          if (nt) {
            if (Et) {
              t: {
                for (var l = Et, i = ya; l.nodeType !== 8;) {
                  if (!i) {
                    l = null;
                    break t;
                  }
                  if (((l = pa(l.nextSibling)), l === null)) {
                    l = null;
                    break t;
                  }
                }
                ((i = l.data), (l = i === "F!" || i === "F" ? l : null));
              }
              if (l) {
                ((Et = pa(l.nextSibling)), (n = l.data === "F!"));
                break e;
              }
            }
            Wa(n);
          }
          n = !1;
        }
        n && (t = a[0]);
      }
    }
    return (
      (a = $t()),
      (a.memoizedState = a.baseState = t),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Jf,
        lastRenderedState: t,
      }),
      (a.queue = n),
      (a = m0.bind(null, Ke, n)),
      (n.dispatch = a),
      (n = Hr(!1)),
      (i = Zr.bind(null, Ke, !1, n.queue)),
      (n = $t()),
      (l = { state: t, dispatch: null, action: e, pending: null }),
      (n.queue = l),
      (a = Vh.bind(null, Ke, l, i, a)),
      (l.dispatch = a),
      (n.memoizedState = e),
      [t, a, !1]
    );
  }
  function Wf(e) {
    var t = jt();
    return If(t, mt, e);
  }
  function If(e, t, a) {
    if (
      ((t = Rr(e, t, Jf)[0]),
      (e = $i(Ua)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var n = $l(t);
      } catch (g) {
        throw g === ul ? Gi : g;
      }
    else n = t;
    t = jt();
    var l = t.queue,
      i = l.dispatch;
    return (
      a !== t.memoizedState &&
        ((Ke.flags |= 2048),
        sl(9, { destroy: void 0 }, Kh.bind(null, l, a), null)),
      [n, i, e]
    );
  }
  function Kh(e, t) {
    e.action = t;
  }
  function Pf(e) {
    var t = jt(),
      a = mt;
    if (a !== null) return If(t, a, e);
    (jt(), (t = t.memoizedState), (a = jt()));
    var n = a.queue.dispatch;
    return ((a.memoizedState = e), [t, n, !1]);
  }
  function sl(e, t, a, n) {
    return (
      (e = { tag: e, create: a, deps: n, inst: t, next: null }),
      (t = Ke.updateQueue),
      t === null && ((t = Ki()), (Ke.updateQueue = t)),
      (a = t.lastEffect),
      a === null
        ? (t.lastEffect = e.next = e)
        : ((n = a.next), (a.next = e), (e.next = n), (t.lastEffect = e)),
      e
    );
  }
  function e0() {
    return jt().memoizedState;
  }
  function Wi(e, t, a, n) {
    var l = $t();
    ((Ke.flags |= e),
      (l.memoizedState = sl(
        1 | t,
        { destroy: void 0 },
        a,
        n === void 0 ? null : n,
      )));
  }
  function Ii(e, t, a, n) {
    var l = jt();
    n = n === void 0 ? null : n;
    var i = l.memoizedState.inst;
    mt !== null && n !== null && Nr(n, mt.memoizedState.deps)
      ? (l.memoizedState = sl(t, i, a, n))
      : ((Ke.flags |= e), (l.memoizedState = sl(1 | t, i, a, n)));
  }
  function t0(e, t) {
    Wi(8390656, 8, e, t);
  }
  function Lr(e, t) {
    Ii(2048, 8, e, t);
  }
  function Jh(e) {
    Ke.flags |= 4;
    var t = Ke.updateQueue;
    if (t === null) ((t = Ki()), (Ke.updateQueue = t), (t.events = [e]));
    else {
      var a = t.events;
      a === null ? (t.events = [e]) : a.push(e);
    }
  }
  function a0(e) {
    var t = jt().memoizedState;
    return (
      Jh({ ref: t, nextImpl: e }),
      function () {
        if ((rt & 2) !== 0) throw Error(u(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function n0(e, t) {
    return Ii(4, 2, e, t);
  }
  function l0(e, t) {
    return Ii(4, 4, e, t);
  }
  function i0(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function () {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function u0(e, t, a) {
    ((a = a != null ? a.concat([e]) : null), Ii(4, 4, i0.bind(null, t, e), a));
  }
  function Gr() {}
  function r0(e, t) {
    var a = jt();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    return t !== null && Nr(t, n[1]) ? n[0] : ((a.memoizedState = [e, t]), e);
  }
  function c0(e, t) {
    var a = jt();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    if (t !== null && Nr(t, n[1])) return n[0];
    if (((n = e()), Bn)) {
      K(!0);
      try {
        e();
      } finally {
        K(!1);
      }
    }
    return ((a.memoizedState = [n, t]), n);
  }
  function Yr(e, t, a) {
    return a === void 0 || ((Ha & 1073741824) !== 0 && (tt & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = a), (e = os()), (Ke.lanes |= e), (rn |= e), a);
  }
  function o0(e, t, a, n) {
    return la(a, t)
      ? a
      : cl.current !== null
        ? ((e = Yr(e, a, n)), la(e, t) || (kt = !0), e)
        : (Ha & 42) === 0 || ((Ha & 1073741824) !== 0 && (tt & 261930) === 0)
          ? ((kt = !0), (e.memoizedState = a))
          : ((e = os()), (Ke.lanes |= e), (rn |= e), t);
  }
  function f0(e, t, a, n, l) {
    var i = W.p;
    W.p = i !== 0 && 8 > i ? i : 8;
    var g = Y.T,
      D = {};
    ((Y.T = D), Zr(e, !1, t, a));
    try {
      var q = l(),
        ue = Y.S;
      if (
        (ue !== null && ue(D, q),
        q !== null && typeof q == "object" && typeof q.then == "function")
      ) {
        var me = Zh(q, n);
        Wl(e, t, me, fa(e));
      } else Wl(e, t, n, fa(e));
    } catch (be) {
      Wl(e, t, { then: function () {}, status: "rejected", reason: be }, fa());
    } finally {
      ((W.p = i),
        g !== null && D.types !== null && (g.types = D.types),
        (Y.T = g));
    }
  }
  function $h() {}
  function qr(e, t, a, n) {
    if (e.tag !== 5) throw Error(u(476));
    var l = s0(e).queue;
    f0(
      e,
      l,
      t,
      $,
      a === null
        ? $h
        : function () {
            return (d0(e), a(n));
          },
    );
  }
  function s0(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: $,
      baseState: $,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ua,
        lastRenderedState: $,
      },
      next: null,
    };
    var a = {};
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ua,
          lastRenderedState: a,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function d0(e) {
    var t = s0(e);
    (t.next === null && (t = e.alternate.memoizedState),
      Wl(e, t.next.queue, {}, fa()));
  }
  function Xr() {
    return Zt(vi);
  }
  function h0() {
    return jt().memoizedState;
  }
  function v0() {
    return jt().memoizedState;
  }
  function Wh(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = fa();
          e = en(a);
          var n = tn(t, e, a);
          (n !== null && (na(n, t, a), Ql(n, t, a)),
            (t = { cache: br() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function Ih(e, t, a) {
    var n = fa();
    ((a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Pi(e)
        ? g0(t, a)
        : ((a = rr(e, t, a, n)), a !== null && (na(a, e, n), y0(a, t, n))));
  }
  function m0(e, t, a) {
    var n = fa();
    Wl(e, t, a, n);
  }
  function Wl(e, t, a, n) {
    var l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Pi(e)) g0(t, l);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var g = t.lastRenderedState,
            D = i(g, a);
          if (((l.hasEagerState = !0), (l.eagerState = D), la(D, g)))
            return (Oi(e, t, l, 0), xt === null && ji(), !1);
        } catch {}
      if (((a = rr(e, t, l, n)), a !== null))
        return (na(a, e, n), y0(a, t, n), !0);
    }
    return !1;
  }
  function Zr(e, t, a, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: Sc(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Pi(e))
    ) {
      if (t) throw Error(u(479));
    } else ((t = rr(e, a, n, 2)), t !== null && na(t, e, 2));
  }
  function Pi(e) {
    var t = e.alternate;
    return e === Ke || (t !== null && t === Ke);
  }
  function g0(e, t) {
    ol = Qi = !0;
    var a = e.pending;
    (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (e.pending = t));
  }
  function y0(e, t, a) {
    if ((a & 4194048) !== 0) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (a |= n), (t.lanes = a), We(e, a));
    }
  }
  var Il = {
    readContext: Zt,
    use: Ji,
    useCallback: Nt,
    useContext: Nt,
    useEffect: Nt,
    useImperativeHandle: Nt,
    useLayoutEffect: Nt,
    useInsertionEffect: Nt,
    useMemo: Nt,
    useReducer: Nt,
    useRef: Nt,
    useState: Nt,
    useDebugValue: Nt,
    useDeferredValue: Nt,
    useTransition: Nt,
    useSyncExternalStore: Nt,
    useId: Nt,
    useHostTransitionStatus: Nt,
    useFormState: Nt,
    useActionState: Nt,
    useOptimistic: Nt,
    useMemoCache: Nt,
    useCacheRefresh: Nt,
  };
  Il.useEffectEvent = Nt;
  var b0 = {
      readContext: Zt,
      use: Ji,
      useCallback: function (e, t) {
        return (($t().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: Zt,
      useEffect: t0,
      useImperativeHandle: function (e, t, a) {
        ((a = a != null ? a.concat([e]) : null),
          Wi(4194308, 4, i0.bind(null, t, e), a));
      },
      useLayoutEffect: function (e, t) {
        return Wi(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Wi(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var a = $t();
        t = t === void 0 ? null : t;
        var n = e();
        if (Bn) {
          K(!0);
          try {
            e();
          } finally {
            K(!1);
          }
        }
        return ((a.memoizedState = [n, t]), n);
      },
      useReducer: function (e, t, a) {
        var n = $t();
        if (a !== void 0) {
          var l = a(t);
          if (Bn) {
            K(!0);
            try {
              a(t);
            } finally {
              K(!1);
            }
          }
        } else l = t;
        return (
          (n.memoizedState = n.baseState = l),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: l,
          }),
          (n.queue = e),
          (e = e.dispatch = Ih.bind(null, Ke, e)),
          [n.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = $t();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = Hr(e);
        var t = e.queue,
          a = m0.bind(null, Ke, t);
        return ((t.dispatch = a), [e.memoizedState, a]);
      },
      useDebugValue: Gr,
      useDeferredValue: function (e, t) {
        var a = $t();
        return Yr(a, e, t);
      },
      useTransition: function () {
        var e = Hr(!1);
        return (
          (e = f0.bind(null, Ke, e.queue, !0, !1)),
          ($t().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, a) {
        var n = Ke,
          l = $t();
        if (nt) {
          if (a === void 0) throw Error(u(407));
          a = a();
        } else {
          if (((a = t()), xt === null)) throw Error(u(349));
          (tt & 127) !== 0 || Lf(n, t, a);
        }
        l.memoizedState = a;
        var i = { value: a, getSnapshot: t };
        return (
          (l.queue = i),
          t0(Yf.bind(null, n, i, e), [e]),
          (n.flags |= 2048),
          sl(9, { destroy: void 0 }, Gf.bind(null, n, i, a, t), null),
          a
        );
      },
      useId: function () {
        var e = $t(),
          t = xt.identifierPrefix;
        if (nt) {
          var a = Aa,
            n = Ma;
          ((a = (n & ~(1 << (32 - se(n) - 1))).toString(32) + a),
            (t = "_" + t + "R_" + a),
            (a = Vi++),
            0 < a && (t += "H" + a.toString(32)),
            (t += "_"));
        } else ((a = Fh++), (t = "_" + t + "r_" + a.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: Xr,
      useFormState: $f,
      useActionState: $f,
      useOptimistic: function (e) {
        var t = $t();
        t.memoizedState = t.baseState = e;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = a),
          (t = Zr.bind(null, Ke, !0, a)),
          (a.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: Br,
      useCacheRefresh: function () {
        return ($t().memoizedState = Wh.bind(null, Ke));
      },
      useEffectEvent: function (e) {
        var t = $t(),
          a = { impl: e };
        return (
          (t.memoizedState = a),
          function () {
            if ((rt & 2) !== 0) throw Error(u(440));
            return a.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Fr = {
      readContext: Zt,
      use: Ji,
      useCallback: r0,
      useContext: Zt,
      useEffect: Lr,
      useImperativeHandle: u0,
      useInsertionEffect: n0,
      useLayoutEffect: l0,
      useMemo: c0,
      useReducer: $i,
      useRef: e0,
      useState: function () {
        return $i(Ua);
      },
      useDebugValue: Gr,
      useDeferredValue: function (e, t) {
        var a = jt();
        return o0(a, mt.memoizedState, e, t);
      },
      useTransition: function () {
        var e = $i(Ua)[0],
          t = jt().memoizedState;
        return [typeof e == "boolean" ? e : $l(e), t];
      },
      useSyncExternalStore: Uf,
      useId: h0,
      useHostTransitionStatus: Xr,
      useFormState: Wf,
      useActionState: Wf,
      useOptimistic: function (e, t) {
        var a = jt();
        return Zf(a, mt, e, t);
      },
      useMemoCache: Br,
      useCacheRefresh: v0,
    };
  Fr.useEffectEvent = a0;
  var p0 = {
    readContext: Zt,
    use: Ji,
    useCallback: r0,
    useContext: Zt,
    useEffect: Lr,
    useImperativeHandle: u0,
    useInsertionEffect: n0,
    useLayoutEffect: l0,
    useMemo: c0,
    useReducer: kr,
    useRef: e0,
    useState: function () {
      return kr(Ua);
    },
    useDebugValue: Gr,
    useDeferredValue: function (e, t) {
      var a = jt();
      return mt === null ? Yr(a, e, t) : o0(a, mt.memoizedState, e, t);
    },
    useTransition: function () {
      var e = kr(Ua)[0],
        t = jt().memoizedState;
      return [typeof e == "boolean" ? e : $l(e), t];
    },
    useSyncExternalStore: Uf,
    useId: h0,
    useHostTransitionStatus: Xr,
    useFormState: Pf,
    useActionState: Pf,
    useOptimistic: function (e, t) {
      var a = jt();
      return mt !== null
        ? Zf(a, mt, e, t)
        : ((a.baseState = e), [e, a.queue.dispatch]);
    },
    useMemoCache: Br,
    useCacheRefresh: v0,
  };
  p0.useEffectEvent = a0;
  function Qr(e, t, a, n) {
    ((t = e.memoizedState),
      (a = a(n, t)),
      (a = a == null ? t : h({}, t, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a));
  }
  var Vr = {
    enqueueSetState: function (e, t, a) {
      e = e._reactInternals;
      var n = fa(),
        l = en(n);
      ((l.payload = t),
        a != null && (l.callback = a),
        (t = tn(e, l, n)),
        t !== null && (na(t, e, n), Ql(t, e, n)));
    },
    enqueueReplaceState: function (e, t, a) {
      e = e._reactInternals;
      var n = fa(),
        l = en(n);
      ((l.tag = 1),
        (l.payload = t),
        a != null && (l.callback = a),
        (t = tn(e, l, n)),
        t !== null && (na(t, e, n), Ql(t, e, n)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var a = fa(),
        n = en(a);
      ((n.tag = 2),
        t != null && (n.callback = t),
        (t = tn(e, n, a)),
        t !== null && (na(t, e, a), Ql(t, e, a)));
    },
  };
  function x0(e, t, a, n, l, i, g) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(n, i, g)
        : t.prototype && t.prototype.isPureReactComponent
          ? !Ul(a, n) || !Ul(l, i)
          : !0
    );
  }
  function _0(e, t, a, n) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(a, n),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(a, n),
      t.state !== e && Vr.enqueueReplaceState(t, t.state, null));
  }
  function Rn(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var n in t) n !== "ref" && (a[n] = t[n]);
    }
    if ((e = e.defaultProps)) {
      a === t && (a = h({}, a));
      for (var l in e) a[l] === void 0 && (a[l] = e[l]);
    }
    return a;
  }
  function S0(e) {
    Di(e);
  }
  function E0(e) {
    console.error(e);
  }
  function w0(e) {
    Di(e);
  }
  function eu(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function z0(e, t, a) {
    try {
      var n = e.onCaughtError;
      n(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function Kr(e, t, a) {
    return (
      (a = en(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        eu(e, t);
      }),
      a
    );
  }
  function M0(e) {
    return ((e = en(e)), (e.tag = 3), e);
  }
  function A0(e, t, a, n) {
    var l = a.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var i = n.value;
      ((e.payload = function () {
        return l(i);
      }),
        (e.callback = function () {
          z0(t, a, n);
        }));
    }
    var g = a.stateNode;
    g !== null &&
      typeof g.componentDidCatch == "function" &&
      (e.callback = function () {
        (z0(t, a, n),
          typeof l != "function" &&
            (cn === null ? (cn = new Set([this])) : cn.add(this)));
        var D = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: D !== null ? D : "",
        });
      });
  }
  function Ph(e, t, a, n, l) {
    if (
      ((a.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((t = a.alternate),
        t !== null && nl(t, a, l, !0),
        (a = ua.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 31:
          case 13:
            return (
              ba === null ? du() : a.alternate === null && Ct === 0 && (Ct = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = l),
              n === Yi
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null ? (a.updateQueue = new Set([n])) : t.add(n),
                  pc(e, n, l)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              n === Yi
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue),
                      a === null ? (t.retryQueue = new Set([n])) : a.add(n)),
                  pc(e, n, l)),
              !1
            );
        }
        throw Error(u(435, a.tag));
      }
      return (pc(e, n, l), du(), !1);
    }
    if (nt)
      return (
        (t = ua.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = l),
            n !== hr && ((e = Error(u(422), { cause: n })), Yl(va(e, a))))
          : (n !== hr && ((t = Error(u(423), { cause: n })), Yl(va(t, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (l &= -l),
            (e.lanes |= l),
            (n = va(n, a)),
            (l = Kr(e.stateNode, n, l)),
            wr(e, l),
            Ct !== 4 && (Ct = 2)),
        !1
      );
    var i = Error(u(520), { cause: n });
    if (
      ((i = va(i, a)),
      ui === null ? (ui = [i]) : ui.push(i),
      Ct !== 4 && (Ct = 2),
      t === null)
    )
      return !0;
    ((n = va(n, a)), (a = t));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (e = l & -l),
            (a.lanes |= e),
            (e = Kr(a.stateNode, n, e)),
            wr(a, e),
            !1
          );
        case 1:
          if (
            ((t = a.type),
            (i = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (cn === null || !cn.has(i)))))
          )
            return (
              (a.flags |= 65536),
              (l &= -l),
              (a.lanes |= l),
              (l = M0(l)),
              A0(l, e, a, n),
              wr(a, l),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Jr = Error(u(461)),
    kt = !1;
  function Ft(e, t, a, n) {
    t.child = e === null ? Df(t, null, a, n) : On(t, e.child, a, n);
  }
  function T0(e, t, a, n, l) {
    a = a.render;
    var i = t.ref;
    if ("ref" in n) {
      var g = {};
      for (var D in n) D !== "ref" && (g[D] = n[D]);
    } else g = n;
    return (
      Nn(t),
      (n = Cr(e, t, a, g, i, l)),
      (D = Dr()),
      e !== null && !kt
        ? (jr(e, t, l), La(e, t, l))
        : (nt && D && sr(t), (t.flags |= 1), Ft(e, t, n, l), t.child)
    );
  }
  function N0(e, t, a, n, l) {
    if (e === null) {
      var i = a.type;
      return typeof i == "function" &&
        !cr(i) &&
        i.defaultProps === void 0 &&
        a.compare === null
        ? ((t.tag = 15), (t.type = i), C0(e, t, i, n, l))
        : ((e = Ri(a.type, null, n, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), !nc(e, l))) {
      var g = i.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : Ul), a(g, n) && e.ref === t.ref)
      )
        return La(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = Oa(i, n)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function C0(e, t, a, n, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Ul(i, n) && e.ref === t.ref)
        if (((kt = !1), (t.pendingProps = n = i), nc(e, l)))
          (e.flags & 131072) !== 0 && (kt = !0);
        else return ((t.lanes = e.lanes), La(e, t, l));
    }
    return $r(e, t, a, n, l);
  }
  function D0(e, t, a, n) {
    var l = n.children,
      i = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      n.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((i = i !== null ? i.baseLanes | a : a), e !== null)) {
          for (n = t.child = e.child, l = 0; n !== null;)
            ((l = l | n.lanes | n.childLanes), (n = n.sibling));
          n = l & ~i;
        } else ((n = 0), (t.child = null));
        return j0(e, t, i, a, n);
      }
      if ((a & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && Li(t, i !== null ? i.cachePool : null),
          i !== null ? Bf(t, i) : Mr(),
          Rf(t));
      else
        return (
          (n = t.lanes = 536870912),
          j0(e, t, i !== null ? i.baseLanes | a : a, a, n)
        );
    } else
      i !== null
        ? (Li(t, i.cachePool), Bf(t, i), nn(), (t.memoizedState = null))
        : (e !== null && Li(t, null), Mr(), nn());
    return (Ft(e, t, l, a), t.child);
  }
  function Pl(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function j0(e, t, a, n, l) {
    var i = xr();
    return (
      (i = i === null ? null : { parent: Bt._currentValue, pool: i }),
      (t.memoizedState = { baseLanes: a, cachePool: i }),
      e !== null && Li(t, null),
      Mr(),
      Rf(t),
      e !== null && nl(e, t, n, !0),
      (t.childLanes = l),
      null
    );
  }
  function tu(e, t) {
    return (
      (t = nu({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function O0(e, t, a) {
    return (
      On(t, e.child, null, a),
      (e = tu(t, t.pendingProps)),
      (e.flags |= 2),
      ra(t),
      (t.memoizedState = null),
      e
    );
  }
  function e2(e, t, a) {
    var n = t.pendingProps,
      l = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (nt) {
        if (n.mode === "hidden")
          return ((e = tu(t, n)), (t.lanes = 536870912), Pl(null, e));
        if (
          (Tr(t),
          (e = Et)
            ? ((e = Fs(e, ya)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Ja !== null ? { id: Ma, overflow: Aa } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = gf(e)),
                (a.return = t),
                (t.child = a),
                (Xt = t),
                (Et = null)))
            : (e = null),
          e === null)
        )
          throw Wa(t);
        return ((t.lanes = 536870912), null);
      }
      return tu(t, n);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var g = i.dehydrated;
      if ((Tr(t), l))
        if (t.flags & 256) ((t.flags &= -257), (t = O0(e, t, a)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(u(558));
      else if (
        (kt || nl(e, t, a, !1), (l = (a & e.childLanes) !== 0), kt || l)
      ) {
        if (
          ((n = xt),
          n !== null && ((g = St(n, a)), g !== 0 && g !== i.retryLane))
        )
          throw ((i.retryLane = g), zn(e, g), na(n, e, g), Jr);
        (du(), (t = O0(e, t, a)));
      } else
        ((e = i.treeContext),
          (Et = pa(g.nextSibling)),
          (Xt = t),
          (nt = !0),
          ($a = null),
          (ya = !1),
          e !== null && pf(t, e),
          (t = tu(t, n)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (e = Oa(e.child, { mode: n.mode, children: n.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function au(e, t) {
    var a = t.ref;
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(u(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function $r(e, t, a, n, l) {
    return (
      Nn(t),
      (a = Cr(e, t, a, n, void 0, l)),
      (n = Dr()),
      e !== null && !kt
        ? (jr(e, t, l), La(e, t, l))
        : (nt && n && sr(t), (t.flags |= 1), Ft(e, t, a, l), t.child)
    );
  }
  function B0(e, t, a, n, l, i) {
    return (
      Nn(t),
      (t.updateQueue = null),
      (a = Hf(t, n, a, l)),
      kf(e),
      (n = Dr()),
      e !== null && !kt
        ? (jr(e, t, i), La(e, t, i))
        : (nt && n && sr(t), (t.flags |= 1), Ft(e, t, a, i), t.child)
    );
  }
  function R0(e, t, a, n, l) {
    if ((Nn(t), t.stateNode === null)) {
      var i = Pn,
        g = a.contextType;
      (typeof g == "object" && g !== null && (i = Zt(g)),
        (i = new a(n, i)),
        (t.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = Vr),
        (t.stateNode = i),
        (i._reactInternals = t),
        (i = t.stateNode),
        (i.props = n),
        (i.state = t.memoizedState),
        (i.refs = {}),
        Sr(t),
        (g = a.contextType),
        (i.context = typeof g == "object" && g !== null ? Zt(g) : Pn),
        (i.state = t.memoizedState),
        (g = a.getDerivedStateFromProps),
        typeof g == "function" && (Qr(t, a, g, n), (i.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((g = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          g !== i.state && Vr.enqueueReplaceState(i, i.state, null),
          Kl(t, n, i, l),
          Vl(),
          (i.state = t.memoizedState)),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        (n = !0));
    } else if (e === null) {
      i = t.stateNode;
      var D = t.memoizedProps,
        q = Rn(a, D);
      i.props = q;
      var ue = i.context,
        me = a.contextType;
      ((g = Pn), typeof me == "object" && me !== null && (g = Zt(me)));
      var be = a.getDerivedStateFromProps;
      ((me =
        typeof be == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (D = t.pendingProps !== D),
        me ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((D || ue !== g) && _0(t, i, n, g)),
        (Pa = !1));
      var oe = t.memoizedState;
      ((i.state = oe),
        Kl(t, n, i, l),
        Vl(),
        (ue = t.memoizedState),
        D || oe !== ue || Pa
          ? (typeof be == "function" &&
              (Qr(t, a, be, n), (ue = t.memoizedState)),
            (q = Pa || x0(t, a, q, n, oe, ue, g))
              ? (me ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = n),
                (t.memoizedState = ue)),
            (i.props = n),
            (i.state = ue),
            (i.context = g),
            (n = q))
          : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
            (n = !1)));
    } else {
      ((i = t.stateNode),
        Er(e, t),
        (g = t.memoizedProps),
        (me = Rn(a, g)),
        (i.props = me),
        (be = t.pendingProps),
        (oe = i.context),
        (ue = a.contextType),
        (q = Pn),
        typeof ue == "object" && ue !== null && (q = Zt(ue)),
        (D = a.getDerivedStateFromProps),
        (ue =
          typeof D == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((g !== be || oe !== q) && _0(t, i, n, q)),
        (Pa = !1),
        (oe = t.memoizedState),
        (i.state = oe),
        Kl(t, n, i, l),
        Vl());
      var de = t.memoizedState;
      g !== be ||
      oe !== de ||
      Pa ||
      (e !== null && e.dependencies !== null && Hi(e.dependencies))
        ? (typeof D == "function" && (Qr(t, a, D, n), (de = t.memoizedState)),
          (me =
            Pa ||
            x0(t, a, me, n, oe, de, q) ||
            (e !== null && e.dependencies !== null && Hi(e.dependencies)))
            ? (ue ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(n, de, q),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(n, de, q)),
              typeof i.componentDidUpdate == "function" && (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (g === e.memoizedProps && oe === e.memoizedState) ||
                (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (g === e.memoizedProps && oe === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = n),
              (t.memoizedState = de)),
          (i.props = n),
          (i.state = de),
          (i.context = q),
          (n = me))
        : (typeof i.componentDidUpdate != "function" ||
            (g === e.memoizedProps && oe === e.memoizedState) ||
            (t.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (g === e.memoizedProps && oe === e.memoizedState) ||
            (t.flags |= 1024),
          (n = !1));
    }
    return (
      (i = n),
      au(e, t),
      (n = (t.flags & 128) !== 0),
      i || n
        ? ((i = t.stateNode),
          (a =
            n && typeof a.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (t.flags |= 1),
          e !== null && n
            ? ((t.child = On(t, e.child, null, l)),
              (t.child = On(t, null, a, l)))
            : Ft(e, t, a, l),
          (t.memoizedState = i.state),
          (e = t.child))
        : (e = La(e, t, l)),
      e
    );
  }
  function k0(e, t, a, n) {
    return (An(), (t.flags |= 256), Ft(e, t, a, n), t.child);
  }
  var Wr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Ir(e) {
    return { baseLanes: e, cachePool: zf() };
  }
  function Pr(e, t, a) {
    return ((e = e !== null ? e.childLanes & ~a : 0), t && (e |= oa), e);
  }
  function H0(e, t, a) {
    var n = t.pendingProps,
      l = !1,
      i = (t.flags & 128) !== 0,
      g;
    if (
      ((g = i) ||
        (g =
          e !== null && e.memoizedState === null ? !1 : (Dt.current & 2) !== 0),
      g && ((l = !0), (t.flags &= -129)),
      (g = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (nt) {
        if (
          (l ? an(t) : nn(),
          (e = Et)
            ? ((e = Fs(e, ya)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Ja !== null ? { id: Ma, overflow: Aa } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = gf(e)),
                (a.return = t),
                (t.child = a),
                (Xt = t),
                (Et = null)))
            : (e = null),
          e === null)
        )
          throw Wa(t);
        return (Rc(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var D = n.children;
      return (
        (n = n.fallback),
        l
          ? (nn(),
            (l = t.mode),
            (D = nu({ mode: "hidden", children: D }, l)),
            (n = Mn(n, l, a, null)),
            (D.return = t),
            (n.return = t),
            (D.sibling = n),
            (t.child = D),
            (n = t.child),
            (n.memoizedState = Ir(a)),
            (n.childLanes = Pr(e, g, a)),
            (t.memoizedState = Wr),
            Pl(null, n))
          : (an(t), ec(t, D))
      );
    }
    var q = e.memoizedState;
    if (q !== null && ((D = q.dehydrated), D !== null)) {
      if (i)
        t.flags & 256
          ? (an(t), (t.flags &= -257), (t = tc(e, t, a)))
          : t.memoizedState !== null
            ? (nn(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (nn(),
              (D = n.fallback),
              (l = t.mode),
              (n = nu({ mode: "visible", children: n.children }, l)),
              (D = Mn(D, l, a, null)),
              (D.flags |= 2),
              (n.return = t),
              (D.return = t),
              (n.sibling = D),
              (t.child = n),
              On(t, e.child, null, a),
              (n = t.child),
              (n.memoizedState = Ir(a)),
              (n.childLanes = Pr(e, g, a)),
              (t.memoizedState = Wr),
              (t = Pl(null, n)));
      else if ((an(t), Rc(D))) {
        if (((g = D.nextSibling && D.nextSibling.dataset), g)) var ue = g.dgst;
        ((g = ue),
          (n = Error(u(419))),
          (n.stack = ""),
          (n.digest = g),
          Yl({ value: n, source: null, stack: null }),
          (t = tc(e, t, a)));
      } else if (
        (kt || nl(e, t, a, !1), (g = (a & e.childLanes) !== 0), kt || g)
      ) {
        if (
          ((g = xt),
          g !== null && ((n = St(g, a)), n !== 0 && n !== q.retryLane))
        )
          throw ((q.retryLane = n), zn(e, n), na(g, e, n), Jr);
        (Bc(D) || du(), (t = tc(e, t, a)));
      } else
        Bc(D)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = q.treeContext),
            (Et = pa(D.nextSibling)),
            (Xt = t),
            (nt = !0),
            ($a = null),
            (ya = !1),
            e !== null && pf(t, e),
            (t = ec(t, n.children)),
            (t.flags |= 4096));
      return t;
    }
    return l
      ? (nn(),
        (D = n.fallback),
        (l = t.mode),
        (q = e.child),
        (ue = q.sibling),
        (n = Oa(q, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = q.subtreeFlags & 65011712),
        ue !== null
          ? (D = Oa(ue, D))
          : ((D = Mn(D, l, a, null)), (D.flags |= 2)),
        (D.return = t),
        (n.return = t),
        (n.sibling = D),
        (t.child = n),
        Pl(null, n),
        (n = t.child),
        (D = e.child.memoizedState),
        D === null
          ? (D = Ir(a))
          : ((l = D.cachePool),
            l !== null
              ? ((q = Bt._currentValue),
                (l = l.parent !== q ? { parent: q, pool: q } : l))
              : (l = zf()),
            (D = { baseLanes: D.baseLanes | a, cachePool: l })),
        (n.memoizedState = D),
        (n.childLanes = Pr(e, g, a)),
        (t.memoizedState = Wr),
        Pl(e.child, n))
      : (an(t),
        (a = e.child),
        (e = a.sibling),
        (a = Oa(a, { mode: "visible", children: n.children })),
        (a.return = t),
        (a.sibling = null),
        e !== null &&
          ((g = t.deletions),
          g === null ? ((t.deletions = [e]), (t.flags |= 16)) : g.push(e)),
        (t.child = a),
        (t.memoizedState = null),
        a);
  }
  function ec(e, t) {
    return (
      (t = nu({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function nu(e, t) {
    return ((e = ia(22, e, null, t)), (e.lanes = 0), e);
  }
  function tc(e, t, a) {
    return (
      On(t, e.child, null, a),
      (e = ec(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function U0(e, t, a) {
    e.lanes |= t;
    var n = e.alternate;
    (n !== null && (n.lanes |= t), gr(e.return, t, a));
  }
  function ac(e, t, a, n, l, i) {
    var g = e.memoizedState;
    g === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: a,
          tailMode: l,
          treeForkCount: i,
        })
      : ((g.isBackwards = t),
        (g.rendering = null),
        (g.renderingStartTime = 0),
        (g.last = n),
        (g.tail = a),
        (g.tailMode = l),
        (g.treeForkCount = i));
  }
  function L0(e, t, a) {
    var n = t.pendingProps,
      l = n.revealOrder,
      i = n.tail;
    n = n.children;
    var g = Dt.current,
      D = (g & 2) !== 0;
    if (
      (D ? ((g = (g & 1) | 2), (t.flags |= 128)) : (g &= 1),
      te(Dt, g),
      Ft(e, t, n, a),
      (n = nt ? Gl : 0),
      !D && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && U0(e, a, t);
        else if (e.tag === 19) U0(e, a, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (l) {
      case "forwards":
        for (a = t.child, l = null; a !== null;)
          ((e = a.alternate),
            e !== null && Fi(e) === null && (l = a),
            (a = a.sibling));
        ((a = l),
          a === null
            ? ((l = t.child), (t.child = null))
            : ((l = a.sibling), (a.sibling = null)),
          ac(t, !1, l, a, i, n));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, l = t.child, t.child = null; l !== null;) {
          if (((e = l.alternate), e !== null && Fi(e) === null)) {
            t.child = l;
            break;
          }
          ((e = l.sibling), (l.sibling = a), (a = l), (l = e));
        }
        ac(t, !0, a, null, i, n);
        break;
      case "together":
        ac(t, !1, null, null, void 0, n);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function La(e, t, a) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (rn |= t.lanes),
      (a & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((nl(e, t, a, !1), (a & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(u(153));
    if (t.child !== null) {
      for (
        e = t.child, a = Oa(e, e.pendingProps), t.child = a, a.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (a = a.sibling = Oa(e, e.pendingProps)),
          (a.return = t));
      a.sibling = null;
    }
    return t.child;
  }
  function nc(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && Hi(e)));
  }
  function t2(e, t, a) {
    switch (t.tag) {
      case 3:
        (Ge(t, t.stateNode.containerInfo),
          Ia(t, Bt, e.memoizedState.cache),
          An());
        break;
      case 27:
      case 5:
        _t(t);
        break;
      case 4:
        Ge(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ia(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Tr(t), null);
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null)
          return n.dehydrated !== null
            ? (an(t), (t.flags |= 128), null)
            : (a & t.child.childLanes) !== 0
              ? H0(e, t, a)
              : (an(t), (e = La(e, t, a)), e !== null ? e.sibling : null);
        an(t);
        break;
      case 19:
        var l = (e.flags & 128) !== 0;
        if (
          ((n = (a & t.childLanes) !== 0),
          n || (nl(e, t, a, !1), (n = (a & t.childLanes) !== 0)),
          l)
        ) {
          if (n) return L0(e, t, a);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          te(Dt, Dt.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), D0(e, t, a, t.pendingProps));
      case 24:
        Ia(t, Bt, e.memoizedState.cache);
    }
    return La(e, t, a);
  }
  function G0(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) kt = !0;
      else {
        if (!nc(e, a) && (t.flags & 128) === 0) return ((kt = !1), t2(e, t, a));
        kt = (e.flags & 131072) !== 0;
      }
    else ((kt = !1), nt && (t.flags & 1048576) !== 0 && bf(t, Gl, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (((e = Dn(t.elementType)), (t.type = e), typeof e == "function"))
            cr(e)
              ? ((n = Rn(e, n)), (t.tag = 1), (t = R0(null, t, e, n, a)))
              : ((t.tag = 0), (t = $r(null, t, e, n, a)));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === C) {
                ((t.tag = 11), (t = T0(null, t, e, n, a)));
                break e;
              } else if (l === k) {
                ((t.tag = 14), (t = N0(null, t, e, n, a)));
                break e;
              }
            }
            throw ((t = fe(e) || e), Error(u(306, t, "")));
          }
        }
        return t;
      case 0:
        return $r(e, t, t.type, t.pendingProps, a);
      case 1:
        return ((n = t.type), (l = Rn(n, t.pendingProps)), R0(e, t, n, l, a));
      case 3:
        e: {
          if ((Ge(t, t.stateNode.containerInfo), e === null))
            throw Error(u(387));
          n = t.pendingProps;
          var i = t.memoizedState;
          ((l = i.element), Er(e, t), Kl(t, n, null, a));
          var g = t.memoizedState;
          if (
            ((n = g.cache),
            Ia(t, Bt, n),
            n !== i.cache && yr(t, [Bt], a, !0),
            Vl(),
            (n = g.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: n, isDehydrated: !1, cache: g.cache }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              t = k0(e, t, n, a);
              break e;
            } else if (n !== l) {
              ((l = va(Error(u(424)), t)), Yl(l), (t = k0(e, t, n, a)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  Et = pa(e.firstChild),
                  Xt = t,
                  nt = !0,
                  $a = null,
                  ya = !0,
                  a = Df(t, null, n, a),
                  t.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
          else {
            if ((An(), n === l)) {
              t = La(e, t, a);
              break e;
            }
            Ft(e, t, n, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          au(e, t),
          e === null
            ? (a = Ws(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : nt ||
                ((a = t.type),
                (e = t.pendingProps),
                (n = pu(we.current).createElement(a)),
                (n[ft] = t),
                (n[lt] = e),
                Qt(n, a, e),
                Yt(n),
                (t.stateNode = n))
            : (t.memoizedState = Ws(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          _t(t),
          e === null &&
            nt &&
            ((n = t.stateNode = Ks(t.type, t.pendingProps, we.current)),
            (Xt = t),
            (ya = !0),
            (l = Et),
            dn(t.type) ? ((kc = l), (Et = pa(n.firstChild))) : (Et = l)),
          Ft(e, t, t.pendingProps.children, a),
          au(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            nt &&
            ((l = n = Et) &&
              ((n = D2(n, t.type, t.pendingProps, ya)),
              n !== null
                ? ((t.stateNode = n),
                  (Xt = t),
                  (Et = pa(n.firstChild)),
                  (ya = !1),
                  (l = !0))
                : (l = !1)),
            l || Wa(t)),
          _t(t),
          (l = t.type),
          (i = t.pendingProps),
          (g = e !== null ? e.memoizedProps : null),
          (n = i.children),
          Dc(l, i) ? (n = null) : g !== null && Dc(l, g) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((l = Cr(e, t, Qh, null, null, a)), (vi._currentValue = l)),
          au(e, t),
          Ft(e, t, n, a),
          t.child
        );
      case 6:
        return (
          e === null &&
            nt &&
            ((e = a = Et) &&
              ((a = j2(a, t.pendingProps, ya)),
              a !== null
                ? ((t.stateNode = a), (Xt = t), (Et = null), (e = !0))
                : (e = !1)),
            e || Wa(t)),
          null
        );
      case 13:
        return H0(e, t, a);
      case 4:
        return (
          Ge(t, t.stateNode.containerInfo),
          (n = t.pendingProps),
          e === null ? (t.child = On(t, null, n, a)) : Ft(e, t, n, a),
          t.child
        );
      case 11:
        return T0(e, t, t.type, t.pendingProps, a);
      case 7:
        return (Ft(e, t, t.pendingProps, a), t.child);
      case 8:
        return (Ft(e, t, t.pendingProps.children, a), t.child);
      case 12:
        return (Ft(e, t, t.pendingProps.children, a), t.child);
      case 10:
        return (
          (n = t.pendingProps),
          Ia(t, t.type, n.value),
          Ft(e, t, n.children, a),
          t.child
        );
      case 9:
        return (
          (l = t.type._context),
          (n = t.pendingProps.children),
          Nn(t),
          (l = Zt(l)),
          (n = n(l)),
          (t.flags |= 1),
          Ft(e, t, n, a),
          t.child
        );
      case 14:
        return N0(e, t, t.type, t.pendingProps, a);
      case 15:
        return C0(e, t, t.type, t.pendingProps, a);
      case 19:
        return L0(e, t, a);
      case 31:
        return e2(e, t, a);
      case 22:
        return D0(e, t, a, t.pendingProps);
      case 24:
        return (
          Nn(t),
          (n = Zt(Bt)),
          e === null
            ? ((l = xr()),
              l === null &&
                ((l = xt),
                (i = br()),
                (l.pooledCache = i),
                i.refCount++,
                i !== null && (l.pooledCacheLanes |= a),
                (l = i)),
              (t.memoizedState = { parent: n, cache: l }),
              Sr(t),
              Ia(t, Bt, l))
            : ((e.lanes & a) !== 0 && (Er(e, t), Kl(t, null, null, a), Vl()),
              (l = e.memoizedState),
              (i = t.memoizedState),
              l.parent !== n
                ? ((l = { parent: n, cache: n }),
                  (t.memoizedState = l),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = l),
                  Ia(t, Bt, n))
                : ((n = i.cache),
                  Ia(t, Bt, n),
                  n !== l.cache && yr(t, [Bt], a, !0))),
          Ft(e, t, t.pendingProps.children, a),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function Ga(e) {
    e.flags |= 4;
  }
  function lc(e, t, a, n, l) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (l & 335544128) === l))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (hs()) e.flags |= 8192;
        else throw ((jn = Yi), _r);
    } else e.flags &= -16777217;
  }
  function Y0(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !a1(t)))
      if (hs()) e.flags |= 8192;
      else throw ((jn = Yi), _r);
  }
  function lu(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? ze() : 536870912), (e.lanes |= t), (ml |= t)));
  }
  function ei(e, t) {
    if (!nt)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null;)
            (t.alternate !== null && (a = t), (t = t.sibling));
          a === null ? (e.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = e.tail;
          for (var n = null; a !== null;)
            (a.alternate !== null && (n = a), (a = a.sibling));
          n === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function wt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      n = 0;
    if (t)
      for (var l = e.child; l !== null;)
        ((a |= l.lanes | l.childLanes),
          (n |= l.subtreeFlags & 65011712),
          (n |= l.flags & 65011712),
          (l.return = e),
          (l = l.sibling));
    else
      for (l = e.child; l !== null;)
        ((a |= l.lanes | l.childLanes),
          (n |= l.subtreeFlags),
          (n |= l.flags),
          (l.return = e),
          (l = l.sibling));
    return ((e.subtreeFlags |= n), (e.childLanes = a), t);
  }
  function a2(e, t, a) {
    var n = t.pendingProps;
    switch ((dr(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (wt(t), null);
      case 1:
        return (wt(t), null);
      case 3:
        return (
          (a = t.stateNode),
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          ka(Bt),
          Ze(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (al(t)
              ? Ga(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), vr())),
          wt(t),
          null
        );
      case 26:
        var l = t.type,
          i = t.memoizedState;
        return (
          e === null
            ? (Ga(t),
              i !== null ? (wt(t), Y0(t, i)) : (wt(t), lc(t, l, null, n, a)))
            : i
              ? i !== e.memoizedState
                ? (Ga(t), wt(t), Y0(t, i))
                : (wt(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== n && Ga(t),
                wt(t),
                lc(t, l, e, n, a)),
          null
        );
      case 27:
        if (
          (ct(t),
          (a = we.current),
          (l = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== n && Ga(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(u(166));
            return (wt(t), null);
          }
          ((e = _e.current),
            al(t) ? xf(t) : ((e = Ks(l, n, a)), (t.stateNode = e), Ga(t)));
        }
        return (wt(t), null);
      case 5:
        if ((ct(t), (l = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== n && Ga(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(u(166));
            return (wt(t), null);
          }
          if (((i = _e.current), al(t))) xf(t);
          else {
            var g = pu(we.current);
            switch (i) {
              case 1:
                i = g.createElementNS("http://www.w3.org/2000/svg", l);
                break;
              case 2:
                i = g.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                break;
              default:
                switch (l) {
                  case "svg":
                    i = g.createElementNS("http://www.w3.org/2000/svg", l);
                    break;
                  case "math":
                    i = g.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l,
                    );
                    break;
                  case "script":
                    ((i = g.createElement("div")),
                      (i.innerHTML = "<script><\/script>"),
                      (i = i.removeChild(i.firstChild)));
                    break;
                  case "select":
                    ((i =
                      typeof n.is == "string"
                        ? g.createElement("select", { is: n.is })
                        : g.createElement("select")),
                      n.multiple
                        ? (i.multiple = !0)
                        : n.size && (i.size = n.size));
                    break;
                  default:
                    i =
                      typeof n.is == "string"
                        ? g.createElement(l, { is: n.is })
                        : g.createElement(l);
                }
            }
            ((i[ft] = t), (i[lt] = n));
            e: for (g = t.child; g !== null;) {
              if (g.tag === 5 || g.tag === 6) i.appendChild(g.stateNode);
              else if (g.tag !== 4 && g.tag !== 27 && g.child !== null) {
                ((g.child.return = g), (g = g.child));
                continue;
              }
              if (g === t) break e;
              for (; g.sibling === null;) {
                if (g.return === null || g.return === t) break e;
                g = g.return;
              }
              ((g.sibling.return = g.return), (g = g.sibling));
            }
            t.stateNode = i;
            e: switch ((Qt(i, l, n), l)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && Ga(t);
          }
        }
        return (
          wt(t),
          lc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== n && Ga(t);
        else {
          if (typeof n != "string" && t.stateNode === null) throw Error(u(166));
          if (((e = we.current), al(t))) {
            if (
              ((e = t.stateNode),
              (a = t.memoizedProps),
              (n = null),
              (l = Xt),
              l !== null)
            )
              switch (l.tag) {
                case 27:
                case 5:
                  n = l.memoizedProps;
              }
            ((e[ft] = t),
              (e = !!(
                e.nodeValue === a ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                Hs(e.nodeValue, a)
              )),
              e || Wa(t, !0));
          } else
            ((e = pu(e).createTextNode(n)), (e[ft] = t), (t.stateNode = e));
        }
        return (wt(t), null);
      case 31:
        if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((n = al(t)), a !== null)) {
            if (e === null) {
              if (!n) throw Error(u(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(u(557));
              e[ft] = t;
            } else
              (An(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (wt(t), (e = !1));
          } else
            ((a = vr()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = a),
              (e = !0));
          if (!e) return t.flags & 256 ? (ra(t), t) : (ra(t), null);
          if ((t.flags & 128) !== 0) throw Error(u(558));
        }
        return (wt(t), null);
      case 13:
        if (
          ((n = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((l = al(t)), n !== null && n.dehydrated !== null)) {
            if (e === null) {
              if (!l) throw Error(u(318));
              if (
                ((l = t.memoizedState),
                (l = l !== null ? l.dehydrated : null),
                !l)
              )
                throw Error(u(317));
              l[ft] = t;
            } else
              (An(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (wt(t), (l = !1));
          } else
            ((l = vr()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (l = !0));
          if (!l) return t.flags & 256 ? (ra(t), t) : (ra(t), null);
        }
        return (
          ra(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = a), t)
            : ((a = n !== null),
              (e = e !== null && e.memoizedState !== null),
              a &&
                ((n = t.child),
                (l = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (l = n.alternate.memoizedState.cachePool.pool),
                (i = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (i = n.memoizedState.cachePool.pool),
                i !== l && (n.flags |= 2048)),
              a !== e && a && (t.child.flags |= 8192),
              lu(t, t.updateQueue),
              wt(t),
              null)
        );
      case 4:
        return (Ze(), e === null && Mc(t.stateNode.containerInfo), wt(t), null);
      case 10:
        return (ka(t.type), wt(t), null);
      case 19:
        if ((V(Dt), (n = t.memoizedState), n === null)) return (wt(t), null);
        if (((l = (t.flags & 128) !== 0), (i = n.rendering), i === null))
          if (l) ei(n, !1);
          else {
            if (Ct !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((i = Fi(e)), i !== null)) {
                  for (
                    t.flags |= 128,
                      ei(n, !1),
                      e = i.updateQueue,
                      t.updateQueue = e,
                      lu(t, e),
                      t.subtreeFlags = 0,
                      e = a,
                      a = t.child;
                    a !== null;
                  )
                    (mf(a, e), (a = a.sibling));
                  return (
                    te(Dt, (Dt.current & 1) | 2),
                    nt && Ba(t, n.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            n.tail !== null &&
              Je() > ou &&
              ((t.flags |= 128), (l = !0), ei(n, !1), (t.lanes = 4194304));
          }
        else {
          if (!l)
            if (((e = Fi(i)), e !== null)) {
              if (
                ((t.flags |= 128),
                (l = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                lu(t, e),
                ei(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !i.alternate &&
                  !nt)
              )
                return (wt(t), null);
            } else
              2 * Je() - n.renderingStartTime > ou &&
                a !== 536870912 &&
                ((t.flags |= 128), (l = !0), ei(n, !1), (t.lanes = 4194304));
          n.isBackwards
            ? ((i.sibling = t.child), (t.child = i))
            : ((e = n.last),
              e !== null ? (e.sibling = i) : (t.child = i),
              (n.last = i));
        }
        return n.tail !== null
          ? ((e = n.tail),
            (n.rendering = e),
            (n.tail = e.sibling),
            (n.renderingStartTime = Je()),
            (e.sibling = null),
            (a = Dt.current),
            te(Dt, l ? (a & 1) | 2 : a & 1),
            nt && Ba(t, n.treeForkCount),
            e)
          : (wt(t), null);
      case 22:
      case 23:
        return (
          ra(t),
          Ar(),
          (n = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== n && (t.flags |= 8192)
            : n && (t.flags |= 8192),
          n
            ? (a & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (wt(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : wt(t),
          (a = t.updateQueue),
          a !== null && lu(t, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (n = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          n !== a && (t.flags |= 2048),
          e !== null && V(Cn),
          null
        );
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          ka(Bt),
          wt(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function n2(e, t) {
    switch ((dr(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          ka(Bt),
          Ze(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (ct(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((ra(t), t.alternate === null)) throw Error(u(340));
          An();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (ra(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(u(340));
          An();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (V(Dt), null);
      case 4:
        return (Ze(), null);
      case 10:
        return (ka(t.type), null);
      case 22:
      case 23:
        return (
          ra(t),
          Ar(),
          e !== null && V(Cn),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (ka(Bt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function q0(e, t) {
    switch ((dr(t), t.tag)) {
      case 3:
        (ka(Bt), Ze());
        break;
      case 26:
      case 27:
      case 5:
        ct(t);
        break;
      case 4:
        Ze();
        break;
      case 31:
        t.memoizedState !== null && ra(t);
        break;
      case 13:
        ra(t);
        break;
      case 19:
        V(Dt);
        break;
      case 10:
        ka(t.type);
        break;
      case 22:
      case 23:
        (ra(t), Ar(), e !== null && V(Cn));
        break;
      case 24:
        ka(Bt);
    }
  }
  function ti(e, t) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var l = n.next;
        a = l;
        do {
          if ((a.tag & e) === e) {
            n = void 0;
            var i = a.create,
              g = a.inst;
            ((n = i()), (g.destroy = n));
          }
          a = a.next;
        } while (a !== l);
      }
    } catch (D) {
      ht(t, t.return, D);
    }
  }
  function ln(e, t, a) {
    try {
      var n = t.updateQueue,
        l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            var g = n.inst,
              D = g.destroy;
            if (D !== void 0) {
              ((g.destroy = void 0), (l = t));
              var q = a,
                ue = D;
              try {
                ue();
              } catch (me) {
                ht(l, q, me);
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (me) {
      ht(t, t.return, me);
    }
  }
  function X0(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Of(t, a);
      } catch (n) {
        ht(e, e.return, n);
      }
    }
  }
  function Z0(e, t, a) {
    ((a.props = Rn(e.type, e.memoizedProps)), (a.state = e.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (n) {
      ht(e, t, n);
    }
  }
  function ai(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof a == "function" ? (e.refCleanup = a(n)) : (a.current = n);
      }
    } catch (l) {
      ht(e, t, l);
    }
  }
  function Ta(e, t) {
    var a = e.ref,
      n = e.refCleanup;
    if (a !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (l) {
          ht(e, t, l);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (l) {
          ht(e, t, l);
        }
      else a.current = null;
  }
  function F0(e) {
    var t = e.type,
      a = e.memoizedProps,
      n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && n.focus();
          break e;
        case "img":
          a.src ? (n.src = a.src) : a.srcSet && (n.srcset = a.srcSet);
      }
    } catch (l) {
      ht(e, e.return, l);
    }
  }
  function ic(e, t, a) {
    try {
      var n = e.stateNode;
      (z2(n, e.type, a, t), (n[lt] = t));
    } catch (l) {
      ht(e, e.return, l);
    }
  }
  function Q0(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && dn(e.type)) ||
      e.tag === 4
    );
  }
  function uc(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Q0(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && dn(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function rc(e, t, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((e = e.stateNode),
        t
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(e, t)
          : ((t =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            t.appendChild(e),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = Da)));
    else if (
      n !== 4 &&
      (n === 27 && dn(e.type) && ((a = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (rc(e, t, a), e = e.sibling; e !== null;)
        (rc(e, t, a), (e = e.sibling));
  }
  function iu(e, t, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e));
    else if (
      n !== 4 &&
      (n === 27 && dn(e.type) && (a = e.stateNode), (e = e.child), e !== null)
    )
      for (iu(e, t, a), e = e.sibling; e !== null;)
        (iu(e, t, a), (e = e.sibling));
  }
  function V0(e) {
    var t = e.stateNode,
      a = e.memoizedProps;
    try {
      for (var n = e.type, l = t.attributes; l.length;)
        t.removeAttributeNode(l[0]);
      (Qt(t, n, a), (t[ft] = e), (t[lt] = a));
    } catch (i) {
      ht(e, e.return, i);
    }
  }
  var Ya = !1,
    Ht = !1,
    cc = !1,
    K0 = typeof WeakSet == "function" ? WeakSet : Set,
    qt = null;
  function l2(e, t) {
    if (((e = e.containerInfo), (Nc = Mu), (e = uf(e)), tr(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var l = n.anchorOffset,
              i = n.focusNode;
            n = n.focusOffset;
            try {
              (a.nodeType, i.nodeType);
            } catch {
              a = null;
              break e;
            }
            var g = 0,
              D = -1,
              q = -1,
              ue = 0,
              me = 0,
              be = e,
              oe = null;
            t: for (;;) {
              for (
                var de;
                be !== a || (l !== 0 && be.nodeType !== 3) || (D = g + l),
                  be !== i || (n !== 0 && be.nodeType !== 3) || (q = g + n),
                  be.nodeType === 3 && (g += be.nodeValue.length),
                  (de = be.firstChild) !== null;
              )
                ((oe = be), (be = de));
              for (;;) {
                if (be === e) break t;
                if (
                  (oe === a && ++ue === l && (D = g),
                  oe === i && ++me === n && (q = g),
                  (de = be.nextSibling) !== null)
                )
                  break;
                ((be = oe), (oe = be.parentNode));
              }
              be = de;
            }
            a = D === -1 || q === -1 ? null : { start: D, end: q };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      Cc = { focusedElem: e, selectionRange: a }, Mu = !1, qt = t;
      qt !== null;
    )
      if (
        ((t = qt), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        ((e.return = t), (qt = e));
      else
        for (; qt !== null;) {
          switch (((t = qt), (i = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                (e = e !== null ? e.events : null),
                e !== null)
              )
                for (a = 0; a < e.length; a++)
                  ((l = e[a]), (l.ref.impl = l.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && i !== null) {
                ((e = void 0),
                  (a = t),
                  (l = i.memoizedProps),
                  (i = i.memoizedState),
                  (n = a.stateNode));
                try {
                  var ke = Rn(a.type, l);
                  ((e = n.getSnapshotBeforeUpdate(ke, i)),
                    (n.__reactInternalSnapshotBeforeUpdate = e));
                } catch (Xe) {
                  ht(a, a.return, Xe);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)
                )
                  Oc(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Oc(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(u(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (qt = e));
            break;
          }
          qt = t.return;
        }
  }
  function J0(e, t, a) {
    var n = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (Xa(e, a), n & 4 && ti(5, a));
        break;
      case 1:
        if ((Xa(e, a), n & 4))
          if (((e = a.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (g) {
              ht(a, a.return, g);
            }
          else {
            var l = Rn(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(l, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (g) {
              ht(a, a.return, g);
            }
          }
        (n & 64 && X0(a), n & 512 && ai(a, a.return));
        break;
      case 3:
        if ((Xa(e, a), n & 64 && ((e = a.updateQueue), e !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Of(e, t);
          } catch (g) {
            ht(a, a.return, g);
          }
        }
        break;
      case 27:
        t === null && n & 4 && V0(a);
      case 26:
      case 5:
        (Xa(e, a), t === null && n & 4 && F0(a), n & 512 && ai(a, a.return));
        break;
      case 12:
        Xa(e, a);
        break;
      case 31:
        (Xa(e, a), n & 4 && I0(e, a));
        break;
      case 13:
        (Xa(e, a),
          n & 4 && P0(e, a),
          n & 64 &&
            ((e = a.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((a = h2.bind(null, a)), O2(e, a)))));
        break;
      case 22:
        if (((n = a.memoizedState !== null || Ya), !n)) {
          ((t = (t !== null && t.memoizedState !== null) || Ht), (l = Ya));
          var i = Ht;
          ((Ya = n),
            (Ht = t) && !i ? Za(e, a, (a.subtreeFlags & 8772) !== 0) : Xa(e, a),
            (Ya = l),
            (Ht = i));
        }
        break;
      case 30:
        break;
      default:
        Xa(e, a);
    }
  }
  function $0(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), $0(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && Uu(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var At = null,
    Pt = !1;
  function qa(e, t, a) {
    for (a = a.child; a !== null;) (W0(e, t, a), (a = a.sibling));
  }
  function W0(e, t, a) {
    if (Te && typeof Te.onCommitFiberUnmount == "function")
      try {
        Te.onCommitFiberUnmount(Se, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (Ht || Ta(a, t),
          qa(e, t, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        Ht || Ta(a, t);
        var n = At,
          l = Pt;
        (dn(a.type) && ((At = a.stateNode), (Pt = !1)),
          qa(e, t, a),
          si(a.stateNode),
          (At = n),
          (Pt = l));
        break;
      case 5:
        Ht || Ta(a, t);
      case 6:
        if (
          ((n = At),
          (l = Pt),
          (At = null),
          qa(e, t, a),
          (At = n),
          (Pt = l),
          At !== null)
        )
          if (Pt)
            try {
              (At.nodeType === 9
                ? At.body
                : At.nodeName === "HTML"
                  ? At.ownerDocument.body
                  : At
              ).removeChild(a.stateNode);
            } catch (i) {
              ht(a, t, i);
            }
          else
            try {
              At.removeChild(a.stateNode);
            } catch (i) {
              ht(a, t, i);
            }
        break;
      case 18:
        At !== null &&
          (Pt
            ? ((e = At),
              Xs(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                a.stateNode,
              ),
              El(e))
            : Xs(At, a.stateNode));
        break;
      case 4:
        ((n = At),
          (l = Pt),
          (At = a.stateNode.containerInfo),
          (Pt = !0),
          qa(e, t, a),
          (At = n),
          (Pt = l));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (ln(2, a, t), Ht || ln(4, a, t), qa(e, t, a));
        break;
      case 1:
        (Ht ||
          (Ta(a, t),
          (n = a.stateNode),
          typeof n.componentWillUnmount == "function" && Z0(a, t, n)),
          qa(e, t, a));
        break;
      case 21:
        qa(e, t, a);
        break;
      case 22:
        ((Ht = (n = Ht) || a.memoizedState !== null), qa(e, t, a), (Ht = n));
        break;
      default:
        qa(e, t, a);
    }
  }
  function I0(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        El(e);
      } catch (a) {
        ht(t, t.return, a);
      }
    }
  }
  function P0(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        El(e);
      } catch (a) {
        ht(t, t.return, a);
      }
  }
  function i2(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new K0()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new K0()),
          t
        );
      default:
        throw Error(u(435, e.tag));
    }
  }
  function uu(e, t) {
    var a = i2(e);
    t.forEach(function (n) {
      if (!a.has(n)) {
        a.add(n);
        var l = v2.bind(null, e, n);
        n.then(l, l);
      }
    });
  }
  function ea(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var l = a[n],
          i = e,
          g = t,
          D = g;
        e: for (; D !== null;) {
          switch (D.tag) {
            case 27:
              if (dn(D.type)) {
                ((At = D.stateNode), (Pt = !1));
                break e;
              }
              break;
            case 5:
              ((At = D.stateNode), (Pt = !1));
              break e;
            case 3:
            case 4:
              ((At = D.stateNode.containerInfo), (Pt = !0));
              break e;
          }
          D = D.return;
        }
        if (At === null) throw Error(u(160));
        (W0(i, g, l),
          (At = null),
          (Pt = !1),
          (i = l.alternate),
          i !== null && (i.return = null),
          (l.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (es(t, e), (t = t.sibling));
  }
  var Ea = null;
  function es(e, t) {
    var a = e.alternate,
      n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (ea(t, e),
          ta(e),
          n & 4 && (ln(3, e, e.return), ti(3, e), ln(5, e, e.return)));
        break;
      case 1:
        (ea(t, e),
          ta(e),
          n & 512 && (Ht || a === null || Ta(a, a.return)),
          n & 64 &&
            Ya &&
            ((e = e.updateQueue),
            e !== null &&
              ((n = e.callbacks),
              n !== null &&
                ((a = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = a === null ? n : a.concat(n))))));
        break;
      case 26:
        var l = Ea;
        if (
          (ea(t, e),
          ta(e),
          n & 512 && (Ht || a === null || Ta(a, a.return)),
          n & 4)
        ) {
          var i = a !== null ? a.memoizedState : null;
          if (((n = e.memoizedState), a === null))
            if (n === null)
              if (e.stateNode === null) {
                e: {
                  ((n = e.type),
                    (a = e.memoizedProps),
                    (l = l.ownerDocument || l));
                  t: switch (n) {
                    case "title":
                      ((i = l.getElementsByTagName("title")[0]),
                        (!i ||
                          i[Nl] ||
                          i[ft] ||
                          i.namespaceURI === "http://www.w3.org/2000/svg" ||
                          i.hasAttribute("itemprop")) &&
                          ((i = l.createElement(n)),
                          l.head.insertBefore(
                            i,
                            l.querySelector("head > title"),
                          )),
                        Qt(i, n, a),
                        (i[ft] = e),
                        Yt(i),
                        (n = i));
                      break e;
                    case "link":
                      var g = e1("link", "href", l).get(n + (a.href || ""));
                      if (g) {
                        for (var D = 0; D < g.length; D++)
                          if (
                            ((i = g[D]),
                            i.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              i.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              i.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              i.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            g.splice(D, 1);
                            break t;
                          }
                      }
                      ((i = l.createElement(n)),
                        Qt(i, n, a),
                        l.head.appendChild(i));
                      break;
                    case "meta":
                      if (
                        (g = e1("meta", "content", l).get(
                          n + (a.content || ""),
                        ))
                      ) {
                        for (D = 0; D < g.length; D++)
                          if (
                            ((i = g[D]),
                            i.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              i.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              i.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              i.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              i.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            g.splice(D, 1);
                            break t;
                          }
                      }
                      ((i = l.createElement(n)),
                        Qt(i, n, a),
                        l.head.appendChild(i));
                      break;
                    default:
                      throw Error(u(468, n));
                  }
                  ((i[ft] = e), Yt(i), (n = i));
                }
                e.stateNode = n;
              } else t1(l, e.type, e.stateNode);
            else e.stateNode = Ps(l, n, e.memoizedProps);
          else
            i !== n
              ? (i === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : i.count--,
                n === null
                  ? t1(l, e.type, e.stateNode)
                  : Ps(l, n, e.memoizedProps))
              : n === null &&
                e.stateNode !== null &&
                ic(e, e.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        (ea(t, e),
          ta(e),
          n & 512 && (Ht || a === null || Ta(a, a.return)),
          a !== null && n & 4 && ic(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          (ea(t, e),
          ta(e),
          n & 512 && (Ht || a === null || Ta(a, a.return)),
          e.flags & 32)
        ) {
          l = e.stateNode;
          try {
            Qn(l, "");
          } catch (ke) {
            ht(e, e.return, ke);
          }
        }
        (n & 4 &&
          e.stateNode != null &&
          ((l = e.memoizedProps), ic(e, l, a !== null ? a.memoizedProps : l)),
          n & 1024 && (cc = !0));
        break;
      case 6:
        if ((ea(t, e), ta(e), n & 4)) {
          if (e.stateNode === null) throw Error(u(162));
          ((n = e.memoizedProps), (a = e.stateNode));
          try {
            a.nodeValue = n;
          } catch (ke) {
            ht(e, e.return, ke);
          }
        }
        break;
      case 3:
        if (
          ((Su = null),
          (l = Ea),
          (Ea = xu(t.containerInfo)),
          ea(t, e),
          (Ea = l),
          ta(e),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            El(t.containerInfo);
          } catch (ke) {
            ht(e, e.return, ke);
          }
        cc && ((cc = !1), ts(e));
        break;
      case 4:
        ((n = Ea),
          (Ea = xu(e.stateNode.containerInfo)),
          ea(t, e),
          ta(e),
          (Ea = n));
        break;
      case 12:
        (ea(t, e), ta(e));
        break;
      case 31:
        (ea(t, e),
          ta(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), uu(e, n))));
        break;
      case 13:
        (ea(t, e),
          ta(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (cu = Je()),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), uu(e, n))));
        break;
      case 22:
        l = e.memoizedState !== null;
        var q = a !== null && a.memoizedState !== null,
          ue = Ya,
          me = Ht;
        if (
          ((Ya = ue || l),
          (Ht = me || q),
          ea(t, e),
          (Ht = me),
          (Ya = ue),
          ta(e),
          n & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = l ? t._visibility & -2 : t._visibility | 1,
              l && (a === null || q || Ya || Ht || kn(e)),
              a = null,
              t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                q = a = t;
                try {
                  if (((i = q.stateNode), l))
                    ((g = i.style),
                      typeof g.setProperty == "function"
                        ? g.setProperty("display", "none", "important")
                        : (g.display = "none"));
                  else {
                    D = q.stateNode;
                    var be = q.memoizedProps.style,
                      oe =
                        be != null && be.hasOwnProperty("display")
                          ? be.display
                          : null;
                    D.style.display =
                      oe == null || typeof oe == "boolean"
                        ? ""
                        : ("" + oe).trim();
                  }
                } catch (ke) {
                  ht(q, q.return, ke);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                q = t;
                try {
                  q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                } catch (ke) {
                  ht(q, q.return, ke);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                q = t;
                try {
                  var de = q.stateNode;
                  l ? Zs(de, !0) : Zs(q.stateNode, !1);
                } catch (ke) {
                  ht(q, q.return, ke);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              (a === t && (a = null), (t = t.return));
            }
            (a === t && (a = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        n & 4 &&
          ((n = e.updateQueue),
          n !== null &&
            ((a = n.retryQueue),
            a !== null && ((n.retryQueue = null), uu(e, a))));
        break;
      case 19:
        (ea(t, e),
          ta(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), uu(e, n))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (ea(t, e), ta(e));
    }
  }
  function ta(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, n = e.return; n !== null;) {
          if (Q0(n)) {
            a = n;
            break;
          }
          n = n.return;
        }
        if (a == null) throw Error(u(160));
        switch (a.tag) {
          case 27:
            var l = a.stateNode,
              i = uc(e);
            iu(e, i, l);
            break;
          case 5:
            var g = a.stateNode;
            a.flags & 32 && (Qn(g, ""), (a.flags &= -33));
            var D = uc(e);
            iu(e, D, g);
            break;
          case 3:
          case 4:
            var q = a.stateNode.containerInfo,
              ue = uc(e);
            rc(e, ue, q);
            break;
          default:
            throw Error(u(161));
        }
      } catch (me) {
        ht(e, e.return, me);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function ts(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (ts(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function Xa(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (J0(e, t.alternate, t), (t = t.sibling));
  }
  function kn(e) {
    for (e = e.child; e !== null;) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (ln(4, t, t.return), kn(t));
          break;
        case 1:
          Ta(t, t.return);
          var a = t.stateNode;
          (typeof a.componentWillUnmount == "function" && Z0(t, t.return, a),
            kn(t));
          break;
        case 27:
          si(t.stateNode);
        case 26:
        case 5:
          (Ta(t, t.return), kn(t));
          break;
        case 22:
          t.memoizedState === null && kn(t);
          break;
        case 30:
          kn(t);
          break;
        default:
          kn(t);
      }
      e = e.sibling;
    }
  }
  function Za(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var n = t.alternate,
        l = e,
        i = t,
        g = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (Za(l, i, a), ti(4, i));
          break;
        case 1:
          if (
            (Za(l, i, a),
            (n = i),
            (l = n.stateNode),
            typeof l.componentDidMount == "function")
          )
            try {
              l.componentDidMount();
            } catch (ue) {
              ht(n, n.return, ue);
            }
          if (((n = i), (l = n.updateQueue), l !== null)) {
            var D = n.stateNode;
            try {
              var q = l.shared.hiddenCallbacks;
              if (q !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < q.length; l++)
                  jf(q[l], D);
            } catch (ue) {
              ht(n, n.return, ue);
            }
          }
          (a && g & 64 && X0(i), ai(i, i.return));
          break;
        case 27:
          V0(i);
        case 26:
        case 5:
          (Za(l, i, a), a && n === null && g & 4 && F0(i), ai(i, i.return));
          break;
        case 12:
          Za(l, i, a);
          break;
        case 31:
          (Za(l, i, a), a && g & 4 && I0(l, i));
          break;
        case 13:
          (Za(l, i, a), a && g & 4 && P0(l, i));
          break;
        case 22:
          (i.memoizedState === null && Za(l, i, a), ai(i, i.return));
          break;
        case 30:
          break;
        default:
          Za(l, i, a);
      }
      t = t.sibling;
    }
  }
  function oc(e, t) {
    var a = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && ql(a)));
  }
  function fc(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && ql(e)));
  }
  function wa(e, t, a, n) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (as(e, t, a, n), (t = t.sibling));
  }
  function as(e, t, a, n) {
    var l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (wa(e, t, a, n), l & 2048 && ti(9, t));
        break;
      case 1:
        wa(e, t, a, n);
        break;
      case 3:
        (wa(e, t, a, n),
          l & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && ql(e))));
        break;
      case 12:
        if (l & 2048) {
          (wa(e, t, a, n), (e = t.stateNode));
          try {
            var i = t.memoizedProps,
              g = i.id,
              D = i.onPostCommit;
            typeof D == "function" &&
              D(
                g,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (q) {
            ht(t, t.return, q);
          }
        } else wa(e, t, a, n);
        break;
      case 31:
        wa(e, t, a, n);
        break;
      case 13:
        wa(e, t, a, n);
        break;
      case 23:
        break;
      case 22:
        ((i = t.stateNode),
          (g = t.alternate),
          t.memoizedState !== null
            ? i._visibility & 2
              ? wa(e, t, a, n)
              : ni(e, t)
            : i._visibility & 2
              ? wa(e, t, a, n)
              : ((i._visibility |= 2),
                dl(e, t, a, n, (t.subtreeFlags & 10256) !== 0 || !1)),
          l & 2048 && oc(g, t));
        break;
      case 24:
        (wa(e, t, a, n), l & 2048 && fc(t.alternate, t));
        break;
      default:
        wa(e, t, a, n);
    }
  }
  function dl(e, t, a, n, l) {
    for (
      l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var i = e,
        g = t,
        D = a,
        q = n,
        ue = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          (dl(i, g, D, q, l), ti(8, g));
          break;
        case 23:
          break;
        case 22:
          var me = g.stateNode;
          (g.memoizedState !== null
            ? me._visibility & 2
              ? dl(i, g, D, q, l)
              : ni(i, g)
            : ((me._visibility |= 2), dl(i, g, D, q, l)),
            l && ue & 2048 && oc(g.alternate, g));
          break;
        case 24:
          (dl(i, g, D, q, l), l && ue & 2048 && fc(g.alternate, g));
          break;
        default:
          dl(i, g, D, q, l);
      }
      t = t.sibling;
    }
  }
  function ni(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var a = e,
          n = t,
          l = n.flags;
        switch (n.tag) {
          case 22:
            (ni(a, n), l & 2048 && oc(n.alternate, n));
            break;
          case 24:
            (ni(a, n), l & 2048 && fc(n.alternate, n));
            break;
          default:
            ni(a, n);
        }
        t = t.sibling;
      }
  }
  var li = 8192;
  function hl(e, t, a) {
    if (e.subtreeFlags & li)
      for (e = e.child; e !== null;) (ns(e, t, a), (e = e.sibling));
  }
  function ns(e, t, a) {
    switch (e.tag) {
      case 26:
        (hl(e, t, a),
          e.flags & li &&
            e.memoizedState !== null &&
            F2(a, Ea, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        hl(e, t, a);
        break;
      case 3:
      case 4:
        var n = Ea;
        ((Ea = xu(e.stateNode.containerInfo)), hl(e, t, a), (Ea = n));
        break;
      case 22:
        e.memoizedState === null &&
          ((n = e.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = li), (li = 16777216), hl(e, t, a), (li = n))
            : hl(e, t, a));
        break;
      default:
        hl(e, t, a);
    }
  }
  function ls(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function ii(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          ((qt = n), us(n, e));
        }
      ls(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (is(e), (e = e.sibling));
  }
  function is(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (ii(e), e.flags & 2048 && ln(9, e, e.return));
        break;
      case 3:
        ii(e);
        break;
      case 12:
        ii(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), ru(e))
          : ii(e);
        break;
      default:
        ii(e);
    }
  }
  function ru(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          ((qt = n), us(n, e));
        }
      ls(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (ln(8, t, t.return), ru(t));
          break;
        case 22:
          ((a = t.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), ru(t)));
          break;
        default:
          ru(t);
      }
      e = e.sibling;
    }
  }
  function us(e, t) {
    for (; qt !== null;) {
      var a = qt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          ln(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var n = a.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          ql(a.memoizedState.cache);
      }
      if (((n = a.child), n !== null)) ((n.return = a), (qt = n));
      else
        e: for (a = e; qt !== null;) {
          n = qt;
          var l = n.sibling,
            i = n.return;
          if (($0(n), n === a)) {
            qt = null;
            break e;
          }
          if (l !== null) {
            ((l.return = i), (qt = l));
            break e;
          }
          qt = i;
        }
    }
  }
  var u2 = {
      getCacheForType: function (e) {
        var t = Zt(Bt),
          a = t.data.get(e);
        return (a === void 0 && ((a = e()), t.data.set(e, a)), a);
      },
      cacheSignal: function () {
        return Zt(Bt).controller.signal;
      },
    },
    r2 = typeof WeakMap == "function" ? WeakMap : Map,
    rt = 0,
    xt = null,
    Pe = null,
    tt = 0,
    dt = 0,
    ca = null,
    un = !1,
    vl = !1,
    sc = !1,
    Fa = 0,
    Ct = 0,
    rn = 0,
    Hn = 0,
    dc = 0,
    oa = 0,
    ml = 0,
    ui = null,
    aa = null,
    hc = !1,
    cu = 0,
    rs = 0,
    ou = 1 / 0,
    fu = null,
    cn = null,
    Lt = 0,
    on = null,
    gl = null,
    Qa = 0,
    vc = 0,
    mc = null,
    cs = null,
    ri = 0,
    gc = null;
  function fa() {
    return (rt & 2) !== 0 && tt !== 0 ? tt & -tt : Y.T !== null ? Sc() : pn();
  }
  function os() {
    if (oa === 0)
      if ((tt & 536870912) === 0 || nt) {
        var e = ce;
        ((ce <<= 1), (ce & 3932160) === 0 && (ce = 262144), (oa = e));
      } else oa = 536870912;
    return ((e = ua.current), e !== null && (e.flags |= 32), oa);
  }
  function na(e, t, a) {
    (((e === xt && (dt === 2 || dt === 9)) || e.cancelPendingCommit !== null) &&
      (yl(e, 0), fn(e, tt, oa, !1)),
      Ue(e, a),
      ((rt & 2) === 0 || e !== xt) &&
        (e === xt &&
          ((rt & 2) === 0 && (Hn |= a), Ct === 4 && fn(e, tt, oa, !1)),
        Na(e)));
  }
  function fs(e, t, a) {
    if ((rt & 6) !== 0) throw Error(u(327));
    var n = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || I(e, t),
      l = n ? f2(e, t) : bc(e, t, !0),
      i = n;
    do {
      if (l === 0) {
        vl && !n && fn(e, t, 0, !1);
        break;
      } else {
        if (((a = e.current.alternate), i && !c2(a))) {
          ((l = bc(e, t, !1)), (i = !1));
          continue;
        }
        if (l === 2) {
          if (((i = t), e.errorRecoveryDisabledLanes & i)) var g = 0;
          else
            ((g = e.pendingLanes & -536870913),
              (g = g !== 0 ? g : g & 536870912 ? 536870912 : 0));
          if (g !== 0) {
            t = g;
            e: {
              var D = e;
              l = ui;
              var q = D.current.memoizedState.isDehydrated;
              if ((q && (yl(D, g).flags |= 256), (g = bc(D, g, !1)), g !== 2)) {
                if (sc && !q) {
                  ((D.errorRecoveryDisabledLanes |= i), (Hn |= i), (l = 4));
                  break e;
                }
                ((i = aa),
                  (aa = l),
                  i !== null &&
                    (aa === null ? (aa = i) : aa.push.apply(aa, i)));
              }
              l = g;
            }
            if (((i = !1), l !== 2)) continue;
          }
        }
        if (l === 1) {
          (yl(e, 0), fn(e, t, 0, !0));
          break;
        }
        e: {
          switch (((n = e), (i = l), i)) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              fn(n, t, oa, !un);
              break e;
            case 2:
              aa = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && ((l = cu + 300 - Je()), 10 < l)) {
            if ((fn(n, t, oa, !un), G(n, 0, !0) !== 0)) break e;
            ((Qa = t),
              (n.timeoutHandle = Ys(
                ss.bind(
                  null,
                  n,
                  a,
                  aa,
                  fu,
                  hc,
                  t,
                  oa,
                  Hn,
                  ml,
                  un,
                  i,
                  "Throttled",
                  -0,
                  0,
                ),
                l,
              )));
            break e;
          }
          ss(n, a, aa, fu, hc, t, oa, Hn, ml, un, i, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Na(e);
  }
  function ss(e, t, a, n, l, i, g, D, q, ue, me, be, oe, de) {
    if (
      ((e.timeoutHandle = -1),
      (be = t.subtreeFlags),
      be & 8192 || (be & 16785408) === 16785408)
    ) {
      ((be = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Da,
      }),
        ns(t, i, be));
      var ke =
        (i & 62914560) === i ? cu - Je() : (i & 4194048) === i ? rs - Je() : 0;
      if (((ke = Q2(be, ke)), ke !== null)) {
        ((Qa = i),
          (e.cancelPendingCommit = ke(
            ps.bind(null, e, t, i, a, n, l, g, D, q, me, be, null, oe, de),
          )),
          fn(e, i, g, !ue));
        return;
      }
    }
    ps(e, t, i, a, n, l, g, D, q);
  }
  function c2(e) {
    for (var t = e; ;) {
      var a = t.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var n = 0; n < a.length; n++) {
          var l = a[n],
            i = l.getSnapshot;
          l = l.value;
          try {
            if (!la(i(), l)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
        ((a.return = t), (t = a));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function fn(e, t, a, n) {
    ((t &= ~dc),
      (t &= ~Hn),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      n && (e.warmLanes |= t),
      (n = e.expirationTimes));
    for (var l = t; 0 < l;) {
      var i = 31 - se(l),
        g = 1 << i;
      ((n[i] = -1), (l &= ~g));
    }
    a !== 0 && ot(e, a, t);
  }
  function su() {
    return (rt & 6) === 0 ? (ci(0), !1) : !0;
  }
  function yc() {
    if (Pe !== null) {
      if (dt === 0) var e = Pe.return;
      else ((e = Pe), (Ra = Tn = null), Or(e), (rl = null), (Zl = 0), (e = Pe));
      for (; e !== null;) (q0(e.alternate, e), (e = e.return));
      Pe = null;
    }
  }
  function yl(e, t) {
    var a = e.timeoutHandle;
    (a !== -1 && ((e.timeoutHandle = -1), T2(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      (Qa = 0),
      yc(),
      (xt = e),
      (Pe = a = Oa(e.current, null)),
      (tt = t),
      (dt = 0),
      (ca = null),
      (un = !1),
      (vl = I(e, t)),
      (sc = !1),
      (ml = oa = dc = Hn = rn = Ct = 0),
      (aa = ui = null),
      (hc = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n;) {
        var l = 31 - se(n),
          i = 1 << l;
        ((t |= e[l]), (n &= ~i));
      }
    return ((Fa = t), ji(), a);
  }
  function ds(e, t) {
    ((Ke = null),
      (Y.H = Il),
      t === ul || t === Gi
        ? ((t = Tf()), (dt = 3))
        : t === _r
          ? ((t = Tf()), (dt = 4))
          : (dt =
              t === Jr
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (ca = t),
      Pe === null && ((Ct = 1), eu(e, va(t, e.current))));
  }
  function hs() {
    var e = ua.current;
    return e === null
      ? !0
      : (tt & 4194048) === tt
        ? ba === null
        : (tt & 62914560) === tt || (tt & 536870912) !== 0
          ? e === ba
          : !1;
  }
  function vs() {
    var e = Y.H;
    return ((Y.H = Il), e === null ? Il : e);
  }
  function ms() {
    var e = Y.A;
    return ((Y.A = u2), e);
  }
  function du() {
    ((Ct = 4),
      un || ((tt & 4194048) !== tt && ua.current !== null) || (vl = !0),
      ((rn & 134217727) === 0 && (Hn & 134217727) === 0) ||
        xt === null ||
        fn(xt, tt, oa, !1));
  }
  function bc(e, t, a) {
    var n = rt;
    rt |= 2;
    var l = vs(),
      i = ms();
    ((xt !== e || tt !== t) && ((fu = null), yl(e, t)), (t = !1));
    var g = Ct;
    e: do
      try {
        if (dt !== 0 && Pe !== null) {
          var D = Pe,
            q = ca;
          switch (dt) {
            case 8:
              (yc(), (g = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ua.current === null && (t = !0);
              var ue = dt;
              if (((dt = 0), (ca = null), bl(e, D, q, ue), a && vl)) {
                g = 0;
                break e;
              }
              break;
            default:
              ((ue = dt), (dt = 0), (ca = null), bl(e, D, q, ue));
          }
        }
        (o2(), (g = Ct));
        break;
      } catch (me) {
        ds(e, me);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Ra = Tn = null),
      (rt = n),
      (Y.H = l),
      (Y.A = i),
      Pe === null && ((xt = null), (tt = 0), ji()),
      g
    );
  }
  function o2() {
    for (; Pe !== null;) gs(Pe);
  }
  function f2(e, t) {
    var a = rt;
    rt |= 2;
    var n = vs(),
      l = ms();
    xt !== e || tt !== t
      ? ((fu = null), (ou = Je() + 500), yl(e, t))
      : (vl = I(e, t));
    e: do
      try {
        if (dt !== 0 && Pe !== null) {
          t = Pe;
          var i = ca;
          t: switch (dt) {
            case 1:
              ((dt = 0), (ca = null), bl(e, t, i, 1));
              break;
            case 2:
            case 9:
              if (Mf(i)) {
                ((dt = 0), (ca = null), ys(t));
                break;
              }
              ((t = function () {
                ((dt !== 2 && dt !== 9) || xt !== e || (dt = 7), Na(e));
              }),
                i.then(t, t));
              break e;
            case 3:
              dt = 7;
              break e;
            case 4:
              dt = 5;
              break e;
            case 7:
              Mf(i)
                ? ((dt = 0), (ca = null), ys(t))
                : ((dt = 0), (ca = null), bl(e, t, i, 7));
              break;
            case 5:
              var g = null;
              switch (Pe.tag) {
                case 26:
                  g = Pe.memoizedState;
                case 5:
                case 27:
                  var D = Pe;
                  if (g ? a1(g) : D.stateNode.complete) {
                    ((dt = 0), (ca = null));
                    var q = D.sibling;
                    if (q !== null) Pe = q;
                    else {
                      var ue = D.return;
                      ue !== null ? ((Pe = ue), hu(ue)) : (Pe = null);
                    }
                    break t;
                  }
              }
              ((dt = 0), (ca = null), bl(e, t, i, 5));
              break;
            case 6:
              ((dt = 0), (ca = null), bl(e, t, i, 6));
              break;
            case 8:
              (yc(), (Ct = 6));
              break e;
            default:
              throw Error(u(462));
          }
        }
        s2();
        break;
      } catch (me) {
        ds(e, me);
      }
    while (!0);
    return (
      (Ra = Tn = null),
      (Y.H = n),
      (Y.A = l),
      (rt = a),
      Pe !== null ? 0 : ((xt = null), (tt = 0), ji(), Ct)
    );
  }
  function s2() {
    for (; Pe !== null && !Ye();) gs(Pe);
  }
  function gs(e) {
    var t = G0(e.alternate, e, Fa);
    ((e.memoizedProps = e.pendingProps), t === null ? hu(e) : (Pe = t));
  }
  function ys(e) {
    var t = e,
      a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = B0(a, t, t.pendingProps, t.type, void 0, tt);
        break;
      case 11:
        t = B0(a, t, t.pendingProps, t.type.render, t.ref, tt);
        break;
      case 5:
        Or(t);
      default:
        (q0(a, t), (t = Pe = mf(t, Fa)), (t = G0(a, t, Fa)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? hu(e) : (Pe = t));
  }
  function bl(e, t, a, n) {
    ((Ra = Tn = null), Or(t), (rl = null), (Zl = 0));
    var l = t.return;
    try {
      if (Ph(e, l, t, a, tt)) {
        ((Ct = 1), eu(e, va(a, e.current)), (Pe = null));
        return;
      }
    } catch (i) {
      if (l !== null) throw ((Pe = l), i);
      ((Ct = 1), eu(e, va(a, e.current)), (Pe = null));
      return;
    }
    t.flags & 32768
      ? (nt || n === 1
          ? (e = !0)
          : vl || (tt & 536870912) !== 0
            ? (e = !1)
            : ((un = e = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = ua.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        bs(t, e))
      : hu(t);
  }
  function hu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        bs(t, un);
        return;
      }
      e = t.return;
      var a = a2(t.alternate, t, Fa);
      if (a !== null) {
        Pe = a;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        Pe = t;
        return;
      }
      Pe = t = e;
    } while (t !== null);
    Ct === 0 && (Ct = 5);
  }
  function bs(e, t) {
    do {
      var a = n2(e.alternate, e);
      if (a !== null) {
        ((a.flags &= 32767), (Pe = a));
        return;
      }
      if (
        ((a = e.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        Pe = e;
        return;
      }
      Pe = e = a;
    } while (e !== null);
    ((Ct = 6), (Pe = null));
  }
  function ps(e, t, a, n, l, i, g, D, q) {
    e.cancelPendingCommit = null;
    do vu();
    while (Lt !== 0);
    if ((rt & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      if (
        ((i = t.lanes | t.childLanes),
        (i |= ur),
        pt(e, a, i, g, D, q),
        e === xt && ((Pe = xt = null), (tt = 0)),
        (gl = t),
        (on = e),
        (Qa = a),
        (vc = i),
        (mc = l),
        (cs = n),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            m2(He, function () {
              return (ws(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (n = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || n)
      ) {
        ((n = Y.T), (Y.T = null), (l = W.p), (W.p = 2), (g = rt), (rt |= 4));
        try {
          l2(e, t, a);
        } finally {
          ((rt = g), (W.p = l), (Y.T = n));
        }
      }
      ((Lt = 1), xs(), _s(), Ss());
    }
  }
  function xs() {
    if (Lt === 1) {
      Lt = 0;
      var e = on,
        t = gl,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = Y.T), (Y.T = null));
        var n = W.p;
        W.p = 2;
        var l = rt;
        rt |= 4;
        try {
          es(t, e);
          var i = Cc,
            g = uf(e.containerInfo),
            D = i.focusedElem,
            q = i.selectionRange;
          if (
            g !== D &&
            D &&
            D.ownerDocument &&
            lf(D.ownerDocument.documentElement, D)
          ) {
            if (q !== null && tr(D)) {
              var ue = q.start,
                me = q.end;
              if ((me === void 0 && (me = ue), "selectionStart" in D))
                ((D.selectionStart = ue),
                  (D.selectionEnd = Math.min(me, D.value.length)));
              else {
                var be = D.ownerDocument || document,
                  oe = (be && be.defaultView) || window;
                if (oe.getSelection) {
                  var de = oe.getSelection(),
                    ke = D.textContent.length,
                    Xe = Math.min(q.start, ke),
                    yt = q.end === void 0 ? Xe : Math.min(q.end, ke);
                  !de.extend && Xe > yt && ((g = yt), (yt = Xe), (Xe = g));
                  var P = nf(D, Xe),
                    F = nf(D, yt);
                  if (
                    P &&
                    F &&
                    (de.rangeCount !== 1 ||
                      de.anchorNode !== P.node ||
                      de.anchorOffset !== P.offset ||
                      de.focusNode !== F.node ||
                      de.focusOffset !== F.offset)
                  ) {
                    var ie = be.createRange();
                    (ie.setStart(P.node, P.offset),
                      de.removeAllRanges(),
                      Xe > yt
                        ? (de.addRange(ie), de.extend(F.node, F.offset))
                        : (ie.setEnd(F.node, F.offset), de.addRange(ie)));
                  }
                }
              }
            }
            for (be = [], de = D; (de = de.parentNode);)
              de.nodeType === 1 &&
                be.push({
                  element: de,
                  left: de.scrollLeft,
                  top: de.scrollTop,
                });
            for (
              typeof D.focus == "function" && D.focus(), D = 0;
              D < be.length;
              D++
            ) {
              var ge = be[D];
              ((ge.element.scrollLeft = ge.left),
                (ge.element.scrollTop = ge.top));
            }
          }
          ((Mu = !!Nc), (Cc = Nc = null));
        } finally {
          ((rt = l), (W.p = n), (Y.T = a));
        }
      }
      ((e.current = t), (Lt = 2));
    }
  }
  function _s() {
    if (Lt === 2) {
      Lt = 0;
      var e = on,
        t = gl,
        a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        ((a = Y.T), (Y.T = null));
        var n = W.p;
        W.p = 2;
        var l = rt;
        rt |= 4;
        try {
          J0(e, t.alternate, t);
        } finally {
          ((rt = l), (W.p = n), (Y.T = a));
        }
      }
      Lt = 3;
    }
  }
  function Ss() {
    if (Lt === 4 || Lt === 3) {
      ((Lt = 0), Ie());
      var e = on,
        t = gl,
        a = Qa,
        n = cs;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (Lt = 5)
        : ((Lt = 0), (gl = on = null), Es(e, e.pendingLanes));
      var l = e.pendingLanes;
      if (
        (l === 0 && (cn = null),
        Gt(a),
        (t = t.stateNode),
        Te && typeof Te.onCommitFiberRoot == "function")
      )
        try {
          Te.onCommitFiberRoot(Se, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((t = Y.T), (l = W.p), (W.p = 2), (Y.T = null));
        try {
          for (var i = e.onRecoverableError, g = 0; g < n.length; g++) {
            var D = n[g];
            i(D.value, { componentStack: D.stack });
          }
        } finally {
          ((Y.T = t), (W.p = l));
        }
      }
      ((Qa & 3) !== 0 && vu(),
        Na(e),
        (l = e.pendingLanes),
        (a & 261930) !== 0 && (l & 42) !== 0
          ? e === gc
            ? ri++
            : ((ri = 0), (gc = e))
          : (ri = 0),
        ci(0));
    }
  }
  function Es(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), ql(t)));
  }
  function vu() {
    return (xs(), _s(), Ss(), ws());
  }
  function ws() {
    if (Lt !== 5) return !1;
    var e = on,
      t = vc;
    vc = 0;
    var a = Gt(Qa),
      n = Y.T,
      l = W.p;
    try {
      ((W.p = 32 > a ? 32 : a), (Y.T = null), (a = mc), (mc = null));
      var i = on,
        g = Qa;
      if (((Lt = 0), (gl = on = null), (Qa = 0), (rt & 6) !== 0))
        throw Error(u(331));
      var D = rt;
      if (
        ((rt |= 4),
        is(i.current),
        as(i, i.current, g, a),
        (rt = D),
        ci(0, !1),
        Te && typeof Te.onPostCommitFiberRoot == "function")
      )
        try {
          Te.onPostCommitFiberRoot(Se, i);
        } catch {}
      return !0;
    } finally {
      ((W.p = l), (Y.T = n), Es(e, t));
    }
  }
  function zs(e, t, a) {
    ((t = va(a, t)),
      (t = Kr(e.stateNode, t, 2)),
      (e = tn(e, t, 2)),
      e !== null && (Ue(e, 2), Na(e)));
  }
  function ht(e, t, a) {
    if (e.tag === 3) zs(e, e, a);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          zs(t, e, a);
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (cn === null || !cn.has(n)))
          ) {
            ((e = va(a, e)),
              (a = M0(2)),
              (n = tn(t, a, 2)),
              n !== null && (A0(a, n, t, e), Ue(n, 2), Na(n)));
            break;
          }
        }
        t = t.return;
      }
  }
  function pc(e, t, a) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new r2();
      var l = new Set();
      n.set(t, l);
    } else ((l = n.get(t)), l === void 0 && ((l = new Set()), n.set(t, l)));
    l.has(a) ||
      ((sc = !0), l.add(a), (e = d2.bind(null, e, t, a)), t.then(e, e));
  }
  function d2(e, t, a) {
    var n = e.pingCache;
    (n !== null && n.delete(t),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      xt === e &&
        (tt & a) === a &&
        (Ct === 4 || (Ct === 3 && (tt & 62914560) === tt && 300 > Je() - cu)
          ? (rt & 2) === 0 && yl(e, 0)
          : (dc |= a),
        ml === tt && (ml = 0)),
      Na(e));
  }
  function Ms(e, t) {
    (t === 0 && (t = ze()), (e = zn(e, t)), e !== null && (Ue(e, t), Na(e)));
  }
  function h2(e) {
    var t = e.memoizedState,
      a = 0;
    (t !== null && (a = t.retryLane), Ms(e, a));
  }
  function v2(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode,
          l = e.memoizedState;
        l !== null && (a = l.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    (n !== null && n.delete(t), Ms(e, a));
  }
  function m2(e, t) {
    return Me(e, t);
  }
  var mu = null,
    pl = null,
    xc = !1,
    gu = !1,
    _c = !1,
    sn = 0;
  function Na(e) {
    (e !== pl &&
      e.next === null &&
      (pl === null ? (mu = pl = e) : (pl = pl.next = e)),
      (gu = !0),
      xc || ((xc = !0), y2()));
  }
  function ci(e, t) {
    if (!_c && gu) {
      _c = !0;
      do
        for (var a = !1, n = mu; n !== null;) {
          if (e !== 0) {
            var l = n.pendingLanes;
            if (l === 0) var i = 0;
            else {
              var g = n.suspendedLanes,
                D = n.pingedLanes;
              ((i = (1 << (31 - se(42 | e) + 1)) - 1),
                (i &= l & ~(g & ~D)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((a = !0), Cs(n, i));
          } else
            ((i = tt),
              (i = G(
                n,
                n === xt ? i : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || I(n, i) || ((a = !0), Cs(n, i)));
          n = n.next;
        }
      while (a);
      _c = !1;
    }
  }
  function g2() {
    As();
  }
  function As() {
    gu = xc = !1;
    var e = 0;
    sn !== 0 && A2() && (e = sn);
    for (var t = Je(), a = null, n = mu; n !== null;) {
      var l = n.next,
        i = Ts(n, t);
      (i === 0
        ? ((n.next = null),
          a === null ? (mu = l) : (a.next = l),
          l === null && (pl = a))
        : ((a = n), (e !== 0 || (i & 3) !== 0) && (gu = !0)),
        (n = l));
    }
    ((Lt !== 0 && Lt !== 5) || ci(e), sn !== 0 && (sn = 0));
  }
  function Ts(e, t) {
    for (
      var a = e.suspendedLanes,
        n = e.pingedLanes,
        l = e.expirationTimes,
        i = e.pendingLanes & -62914561;
      0 < i;
    ) {
      var g = 31 - se(i),
        D = 1 << g,
        q = l[g];
      (q === -1
        ? ((D & a) === 0 || (D & n) !== 0) && (l[g] = Ne(D, t))
        : q <= t && (e.expiredLanes |= D),
        (i &= ~D));
    }
    if (
      ((t = xt),
      (a = tt),
      (a = G(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (n = e.callbackNode),
      a === 0 ||
        (e === t && (dt === 2 || dt === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && Ce(n),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((a & 3) === 0 || I(e, a)) {
      if (((t = a & -a), t === e.callbackPriority)) return t;
      switch ((n !== null && Ce(n), Gt(a))) {
        case 2:
        case 8:
          a = Fe;
          break;
        case 32:
          a = He;
          break;
        case 268435456:
          a = Jt;
          break;
        default:
          a = He;
      }
      return (
        (n = Ns.bind(null, e)),
        (a = Me(a, n)),
        (e.callbackPriority = t),
        (e.callbackNode = a),
        t
      );
    }
    return (
      n !== null && n !== null && Ce(n),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function Ns(e, t) {
    if (Lt !== 0 && Lt !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var a = e.callbackNode;
    if (vu() && e.callbackNode !== a) return null;
    var n = tt;
    return (
      (n = G(
        e,
        e === xt ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (fs(e, n, t),
          Ts(e, Je()),
          e.callbackNode != null && e.callbackNode === a
            ? Ns.bind(null, e)
            : null)
    );
  }
  function Cs(e, t) {
    if (vu()) return null;
    fs(e, t, !0);
  }
  function y2() {
    N2(function () {
      (rt & 6) !== 0 ? Me(Re, g2) : As();
    });
  }
  function Sc() {
    if (sn === 0) {
      var e = ll;
      (e === 0 && ((e = o), (o <<= 1), (o & 261888) === 0 && (o = 256)),
        (sn = e));
    }
    return sn;
  }
  function Ds(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : wi("" + e);
  }
  function js(e, t) {
    var a = t.ownerDocument.createElement("input");
    return (
      (a.name = t.name),
      (a.value = t.value),
      e.id && a.setAttribute("form", e.id),
      t.parentNode.insertBefore(a, t),
      (e = new FormData(e)),
      a.parentNode.removeChild(a),
      e
    );
  }
  function b2(e, t, a, n, l) {
    if (t === "submit" && a && a.stateNode === l) {
      var i = Ds((l[lt] || null).action),
        g = n.submitter;
      g &&
        ((t = (t = g[lt] || null)
          ? Ds(t.formAction)
          : g.getAttribute("formAction")),
        t !== null && ((i = t), (g = null)));
      var D = new Ti("action", "action", null, n, l);
      e.push({
        event: D,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (sn !== 0) {
                  var q = g ? js(l, g) : new FormData(l);
                  qr(
                    a,
                    { pending: !0, data: q, method: l.method, action: i },
                    null,
                    q,
                  );
                }
              } else
                typeof i == "function" &&
                  (D.preventDefault(),
                  (q = g ? js(l, g) : new FormData(l)),
                  qr(
                    a,
                    { pending: !0, data: q, method: l.method, action: i },
                    i,
                    q,
                  ));
            },
            currentTarget: l,
          },
        ],
      });
    }
  }
  for (var Ec = 0; Ec < ir.length; Ec++) {
    var wc = ir[Ec],
      p2 = wc.toLowerCase(),
      x2 = wc[0].toUpperCase() + wc.slice(1);
    Sa(p2, "on" + x2);
  }
  (Sa(of, "onAnimationEnd"),
    Sa(ff, "onAnimationIteration"),
    Sa(sf, "onAnimationStart"),
    Sa("dblclick", "onDoubleClick"),
    Sa("focusin", "onFocus"),
    Sa("focusout", "onBlur"),
    Sa(kh, "onTransitionRun"),
    Sa(Hh, "onTransitionStart"),
    Sa(Uh, "onTransitionCancel"),
    Sa(df, "onTransitionEnd"),
    Zn("onMouseEnter", ["mouseout", "mouseover"]),
    Zn("onMouseLeave", ["mouseout", "mouseover"]),
    Zn("onPointerEnter", ["pointerout", "pointerover"]),
    Zn("onPointerLeave", ["pointerout", "pointerover"]),
    _n(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    _n(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    _n("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    _n(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    _n(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    _n(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var oi =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    _2 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(oi),
    );
  function Os(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var n = e[a],
        l = n.event;
      n = n.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var g = n.length - 1; 0 <= g; g--) {
            var D = n[g],
              q = D.instance,
              ue = D.currentTarget;
            if (((D = D.listener), q !== i && l.isPropagationStopped()))
              break e;
            ((i = D), (l.currentTarget = ue));
            try {
              i(l);
            } catch (me) {
              Di(me);
            }
            ((l.currentTarget = null), (i = q));
          }
        else
          for (g = 0; g < n.length; g++) {
            if (
              ((D = n[g]),
              (q = D.instance),
              (ue = D.currentTarget),
              (D = D.listener),
              q !== i && l.isPropagationStopped())
            )
              break e;
            ((i = D), (l.currentTarget = ue));
            try {
              i(l);
            } catch (me) {
              Di(me);
            }
            ((l.currentTarget = null), (i = q));
          }
      }
    }
  }
  function et(e, t) {
    var a = t[Wt];
    a === void 0 && (a = t[Wt] = new Set());
    var n = e + "__bubble";
    a.has(n) || (Bs(t, e, 2, !1), a.add(n));
  }
  function zc(e, t, a) {
    var n = 0;
    (t && (n |= 4), Bs(a, e, n, t));
  }
  var yu = "_reactListening" + Math.random().toString(36).slice(2);
  function Mc(e) {
    if (!e[yu]) {
      ((e[yu] = !0),
        Mo.forEach(function (a) {
          a !== "selectionchange" && (_2.has(a) || zc(a, !1, e), zc(a, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[yu] || ((t[yu] = !0), zc("selectionchange", !1, t));
    }
  }
  function Bs(e, t, a, n) {
    switch (o1(t)) {
      case 2:
        var l = J2;
        break;
      case 8:
        l = $2;
        break;
      default:
        l = Yc;
    }
    ((a = l.bind(null, t, a, e)),
      (l = void 0),
      !Qu ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      n
        ? l !== void 0
          ? e.addEventListener(t, a, { capture: !0, passive: l })
          : e.addEventListener(t, a, !0)
        : l !== void 0
          ? e.addEventListener(t, a, { passive: l })
          : e.addEventListener(t, a, !1));
  }
  function Ac(e, t, a, n, l) {
    var i = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (;;) {
        if (n === null) return;
        var g = n.tag;
        if (g === 3 || g === 4) {
          var D = n.stateNode.containerInfo;
          if (D === l) break;
          if (g === 4)
            for (g = n.return; g !== null;) {
              var q = g.tag;
              if ((q === 3 || q === 4) && g.stateNode.containerInfo === l)
                return;
              g = g.return;
            }
          for (; D !== null;) {
            if (((g = Yn(D)), g === null)) return;
            if (((q = g.tag), q === 5 || q === 6 || q === 26 || q === 27)) {
              n = i = g;
              continue e;
            }
            D = D.parentNode;
          }
        }
        n = n.return;
      }
    Uo(function () {
      var ue = i,
        me = Zu(a),
        be = [];
      e: {
        var oe = hf.get(e);
        if (oe !== void 0) {
          var de = Ti,
            ke = e;
          switch (e) {
            case "keypress":
              if (Mi(a) === 0) break e;
            case "keydown":
            case "keyup":
              de = vh;
              break;
            case "focusin":
              ((ke = "focus"), (de = $u));
              break;
            case "focusout":
              ((ke = "blur"), (de = $u));
              break;
            case "beforeblur":
            case "afterblur":
              de = $u;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              de = Yo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              de = ah;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              de = yh;
              break;
            case of:
            case ff:
            case sf:
              de = ih;
              break;
            case df:
              de = ph;
              break;
            case "scroll":
            case "scrollend":
              de = eh;
              break;
            case "wheel":
              de = _h;
              break;
            case "copy":
            case "cut":
            case "paste":
              de = rh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              de = Xo;
              break;
            case "toggle":
            case "beforetoggle":
              de = Eh;
          }
          var Xe = (t & 4) !== 0,
            yt = !Xe && (e === "scroll" || e === "scrollend"),
            P = Xe ? (oe !== null ? oe + "Capture" : null) : oe;
          Xe = [];
          for (var F = ue, ie; F !== null;) {
            var ge = F;
            if (
              ((ie = ge.stateNode),
              (ge = ge.tag),
              (ge !== 5 && ge !== 26 && ge !== 27) ||
                ie === null ||
                P === null ||
                ((ge = Dl(F, P)), ge != null && Xe.push(fi(F, ge, ie))),
              yt)
            )
              break;
            F = F.return;
          }
          0 < Xe.length &&
            ((oe = new de(oe, ke, null, a, me)),
            be.push({ event: oe, listeners: Xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((oe = e === "mouseover" || e === "pointerover"),
            (de = e === "mouseout" || e === "pointerout"),
            oe &&
              a !== Xu &&
              (ke = a.relatedTarget || a.fromElement) &&
              (Yn(ke) || ke[Vt]))
          )
            break e;
          if (
            (de || oe) &&
            ((oe =
              me.window === me
                ? me
                : (oe = me.ownerDocument)
                  ? oe.defaultView || oe.parentWindow
                  : window),
            de
              ? ((ke = a.relatedTarget || a.toElement),
                (de = ue),
                (ke = ke ? Yn(ke) : null),
                ke !== null &&
                  ((yt = M(ke)),
                  (Xe = ke.tag),
                  ke !== yt || (Xe !== 5 && Xe !== 27 && Xe !== 6)) &&
                  (ke = null))
              : ((de = null), (ke = ue)),
            de !== ke)
          ) {
            if (
              ((Xe = Yo),
              (ge = "onMouseLeave"),
              (P = "onMouseEnter"),
              (F = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((Xe = Xo),
                (ge = "onPointerLeave"),
                (P = "onPointerEnter"),
                (F = "pointer")),
              (yt = de == null ? oe : Cl(de)),
              (ie = ke == null ? oe : Cl(ke)),
              (oe = new Xe(ge, F + "leave", de, a, me)),
              (oe.target = yt),
              (oe.relatedTarget = ie),
              (ge = null),
              Yn(me) === ue &&
                ((Xe = new Xe(P, F + "enter", ke, a, me)),
                (Xe.target = ie),
                (Xe.relatedTarget = yt),
                (ge = Xe)),
              (yt = ge),
              de && ke)
            )
              t: {
                for (Xe = S2, P = de, F = ke, ie = 0, ge = P; ge; ge = Xe(ge))
                  ie++;
                ge = 0;
                for (var qe = F; qe; qe = Xe(qe)) ge++;
                for (; 0 < ie - ge;) ((P = Xe(P)), ie--);
                for (; 0 < ge - ie;) ((F = Xe(F)), ge--);
                for (; ie--;) {
                  if (P === F || (F !== null && P === F.alternate)) {
                    Xe = P;
                    break t;
                  }
                  ((P = Xe(P)), (F = Xe(F)));
                }
                Xe = null;
              }
            else Xe = null;
            (de !== null && Rs(be, oe, de, Xe, !1),
              ke !== null && yt !== null && Rs(be, yt, ke, Xe, !0));
          }
        }
        e: {
          if (
            ((oe = ue ? Cl(ue) : window),
            (de = oe.nodeName && oe.nodeName.toLowerCase()),
            de === "select" || (de === "input" && oe.type === "file"))
          )
            var it = Wo;
          else if (Jo(oe))
            if (Io) it = Oh;
            else {
              it = Dh;
              var Le = Ch;
            }
          else
            ((de = oe.nodeName),
              !de ||
              de.toLowerCase() !== "input" ||
              (oe.type !== "checkbox" && oe.type !== "radio")
                ? ue && qu(ue.elementType) && (it = Wo)
                : (it = jh));
          if (it && (it = it(e, ue))) {
            $o(be, it, a, me);
            break e;
          }
          (Le && Le(e, oe, ue),
            e === "focusout" &&
              ue &&
              oe.type === "number" &&
              ue.memoizedProps.value != null &&
              Yu(oe, "number", oe.value));
        }
        switch (((Le = ue ? Cl(ue) : window), e)) {
          case "focusin":
            (Jo(Le) || Le.contentEditable === "true") &&
              (($n = Le), (ar = ue), (Ll = null));
            break;
          case "focusout":
            Ll = ar = $n = null;
            break;
          case "mousedown":
            nr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((nr = !1), rf(be, a, me));
            break;
          case "selectionchange":
            if (Rh) break;
          case "keydown":
          case "keyup":
            rf(be, a, me);
        }
        var $e;
        if (Iu)
          e: {
            switch (e) {
              case "compositionstart":
                var at = "onCompositionStart";
                break e;
              case "compositionend":
                at = "onCompositionEnd";
                break e;
              case "compositionupdate":
                at = "onCompositionUpdate";
                break e;
            }
            at = void 0;
          }
        else
          Jn
            ? Vo(e, a) && (at = "onCompositionEnd")
            : e === "keydown" &&
              a.keyCode === 229 &&
              (at = "onCompositionStart");
        (at &&
          (Zo &&
            a.locale !== "ko" &&
            (Jn || at !== "onCompositionStart"
              ? at === "onCompositionEnd" && Jn && ($e = Lo())
              : ((Ka = me),
                (Vu = "value" in Ka ? Ka.value : Ka.textContent),
                (Jn = !0))),
          (Le = bu(ue, at)),
          0 < Le.length &&
            ((at = new qo(at, e, null, a, me)),
            be.push({ event: at, listeners: Le }),
            $e
              ? (at.data = $e)
              : (($e = Ko(a)), $e !== null && (at.data = $e)))),
          ($e = zh ? Mh(e, a) : Ah(e, a)) &&
            ((at = bu(ue, "onBeforeInput")),
            0 < at.length &&
              ((Le = new qo("onBeforeInput", "beforeinput", null, a, me)),
              be.push({ event: Le, listeners: at }),
              (Le.data = $e))),
          b2(be, e, ue, a, me));
      }
      Os(be, t);
    });
  }
  function fi(e, t, a) {
    return { instance: e, listener: t, currentTarget: a };
  }
  function bu(e, t) {
    for (var a = t + "Capture", n = []; e !== null;) {
      var l = e,
        i = l.stateNode;
      if (
        ((l = l.tag),
        (l !== 5 && l !== 26 && l !== 27) ||
          i === null ||
          ((l = Dl(e, a)),
          l != null && n.unshift(fi(e, l, i)),
          (l = Dl(e, t)),
          l != null && n.push(fi(e, l, i))),
        e.tag === 3)
      )
        return n;
      e = e.return;
    }
    return [];
  }
  function S2(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Rs(e, t, a, n, l) {
    for (var i = t._reactName, g = []; a !== null && a !== n;) {
      var D = a,
        q = D.alternate,
        ue = D.stateNode;
      if (((D = D.tag), q !== null && q === n)) break;
      ((D !== 5 && D !== 26 && D !== 27) ||
        ue === null ||
        ((q = ue),
        l
          ? ((ue = Dl(a, i)), ue != null && g.unshift(fi(a, ue, q)))
          : l || ((ue = Dl(a, i)), ue != null && g.push(fi(a, ue, q)))),
        (a = a.return));
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var E2 = /\r\n?/g,
    w2 = /\u0000|\uFFFD/g;
  function ks(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        E2,
        `
`,
      )
      .replace(w2, "");
  }
  function Hs(e, t) {
    return ((t = ks(t)), ks(e) === t);
  }
  function gt(e, t, a, n, l, i) {
    switch (a) {
      case "children":
        typeof n == "string"
          ? t === "body" || (t === "textarea" && n === "") || Qn(e, n)
          : (typeof n == "number" || typeof n == "bigint") &&
            t !== "body" &&
            Qn(e, "" + n);
        break;
      case "className":
        Si(e, "class", n);
        break;
      case "tabIndex":
        Si(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Si(e, a, n);
        break;
      case "style":
        ko(e, n, i);
        break;
      case "data":
        if (t !== "object") {
          Si(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          e.removeAttribute(a);
          break;
        }
        ((n = wi("" + n)), e.setAttribute(a, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (a === "formAction"
              ? (t !== "input" && gt(e, t, "name", l.name, l, null),
                gt(e, t, "formEncType", l.formEncType, l, null),
                gt(e, t, "formMethod", l.formMethod, l, null),
                gt(e, t, "formTarget", l.formTarget, l, null))
              : (gt(e, t, "encType", l.encType, l, null),
                gt(e, t, "method", l.method, l, null),
                gt(e, t, "target", l.target, l, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        ((n = wi("" + n)), e.setAttribute(a, n));
        break;
      case "onClick":
        n != null && (e.onclick = Da);
        break;
      case "onScroll":
        n != null && et("scroll", e);
        break;
      case "onScrollEnd":
        n != null && et("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(u(61));
          if (((a = n.__html), a != null)) {
            if (l.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((a = wi("" + n)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(a, "" + n)
          : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(a, "")
          : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        n === !0
          ? e.setAttribute(a, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? e.setAttribute(a, n)
            : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? e.setAttribute(a, n)
          : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? e.removeAttribute(a)
          : e.setAttribute(a, n);
        break;
      case "popover":
        (et("beforetoggle", e), et("toggle", e), _i(e, "popover", n));
        break;
      case "xlinkActuate":
        Ca(e, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        Ca(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        Ca(e, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        Ca(e, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        Ca(e, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        Ca(e, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        Ca(e, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        Ca(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        Ca(e, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        _i(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = Id.get(a) || a), _i(e, a, n));
    }
  }
  function Tc(e, t, a, n, l, i) {
    switch (a) {
      case "style":
        ko(e, n, i);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(u(61));
          if (((a = n.__html), a != null)) {
            if (l.children != null) throw Error(u(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof n == "string"
          ? Qn(e, n)
          : (typeof n == "number" || typeof n == "bigint") && Qn(e, "" + n);
        break;
      case "onScroll":
        n != null && et("scroll", e);
        break;
      case "onScrollEnd":
        n != null && et("scrollend", e);
        break;
      case "onClick":
        n != null && (e.onclick = Da);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Ao.hasOwnProperty(a))
          e: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((l = a.endsWith("Capture")),
              (t = a.slice(2, l ? a.length - 7 : void 0)),
              (i = e[lt] || null),
              (i = i != null ? i[a] : null),
              typeof i == "function" && e.removeEventListener(t, i, l),
              typeof n == "function")
            ) {
              (typeof i != "function" &&
                i !== null &&
                (a in e
                  ? (e[a] = null)
                  : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(t, n, l));
              break e;
            }
            a in e
              ? (e[a] = n)
              : n === !0
                ? e.setAttribute(a, "")
                : _i(e, a, n);
          }
    }
  }
  function Qt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (et("error", e), et("load", e));
        var n = !1,
          l = !1,
          i;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var g = a[i];
            if (g != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  gt(e, t, i, g, a, null);
              }
          }
        (l && gt(e, t, "srcSet", a.srcSet, a, null),
          n && gt(e, t, "src", a.src, a, null));
        return;
      case "input":
        et("invalid", e);
        var D = (i = g = l = null),
          q = null,
          ue = null;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var me = a[n];
            if (me != null)
              switch (n) {
                case "name":
                  l = me;
                  break;
                case "type":
                  g = me;
                  break;
                case "checked":
                  q = me;
                  break;
                case "defaultChecked":
                  ue = me;
                  break;
                case "value":
                  i = me;
                  break;
                case "defaultValue":
                  D = me;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (me != null) throw Error(u(137, t));
                  break;
                default:
                  gt(e, t, n, me, a, null);
              }
          }
        jo(e, i, D, q, ue, g, l, !1);
        return;
      case "select":
        (et("invalid", e), (n = g = i = null));
        for (l in a)
          if (a.hasOwnProperty(l) && ((D = a[l]), D != null))
            switch (l) {
              case "value":
                i = D;
                break;
              case "defaultValue":
                g = D;
                break;
              case "multiple":
                n = D;
              default:
                gt(e, t, l, D, a, null);
            }
        ((t = i),
          (a = g),
          (e.multiple = !!n),
          t != null ? Fn(e, !!n, t, !1) : a != null && Fn(e, !!n, a, !0));
        return;
      case "textarea":
        (et("invalid", e), (i = l = n = null));
        for (g in a)
          if (a.hasOwnProperty(g) && ((D = a[g]), D != null))
            switch (g) {
              case "value":
                n = D;
                break;
              case "defaultValue":
                l = D;
                break;
              case "children":
                i = D;
                break;
              case "dangerouslySetInnerHTML":
                if (D != null) throw Error(u(91));
                break;
              default:
                gt(e, t, g, D, a, null);
            }
        Bo(e, n, l, i);
        return;
      case "option":
        for (q in a)
          a.hasOwnProperty(q) &&
            ((n = a[q]), n != null) &&
            (q === "selected"
              ? (e.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : gt(e, t, q, n, a, null));
        return;
      case "dialog":
        (et("beforetoggle", e),
          et("toggle", e),
          et("cancel", e),
          et("close", e));
        break;
      case "iframe":
      case "object":
        et("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < oi.length; n++) et(oi[n], e);
        break;
      case "image":
        (et("error", e), et("load", e));
        break;
      case "details":
        et("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (et("error", e), et("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (ue in a)
          if (a.hasOwnProperty(ue) && ((n = a[ue]), n != null))
            switch (ue) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                gt(e, t, ue, n, a, null);
            }
        return;
      default:
        if (qu(t)) {
          for (me in a)
            a.hasOwnProperty(me) &&
              ((n = a[me]), n !== void 0 && Tc(e, t, me, n, a, void 0));
          return;
        }
    }
    for (D in a)
      a.hasOwnProperty(D) && ((n = a[D]), n != null && gt(e, t, D, n, a, null));
  }
  function z2(e, t, a, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var l = null,
          i = null,
          g = null,
          D = null,
          q = null,
          ue = null,
          me = null;
        for (de in a) {
          var be = a[de];
          if (a.hasOwnProperty(de) && be != null)
            switch (de) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                q = be;
              default:
                n.hasOwnProperty(de) || gt(e, t, de, null, n, be);
            }
        }
        for (var oe in n) {
          var de = n[oe];
          if (
            ((be = a[oe]), n.hasOwnProperty(oe) && (de != null || be != null))
          )
            switch (oe) {
              case "type":
                i = de;
                break;
              case "name":
                l = de;
                break;
              case "checked":
                ue = de;
                break;
              case "defaultChecked":
                me = de;
                break;
              case "value":
                g = de;
                break;
              case "defaultValue":
                D = de;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (de != null) throw Error(u(137, t));
                break;
              default:
                de !== be && gt(e, t, oe, de, n, be);
            }
        }
        Gu(e, g, D, q, ue, me, i, l);
        return;
      case "select":
        de = g = D = oe = null;
        for (i in a)
          if (((q = a[i]), a.hasOwnProperty(i) && q != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                de = q;
              default:
                n.hasOwnProperty(i) || gt(e, t, i, null, n, q);
            }
        for (l in n)
          if (
            ((i = n[l]),
            (q = a[l]),
            n.hasOwnProperty(l) && (i != null || q != null))
          )
            switch (l) {
              case "value":
                oe = i;
                break;
              case "defaultValue":
                D = i;
                break;
              case "multiple":
                g = i;
              default:
                i !== q && gt(e, t, l, i, n, q);
            }
        ((t = D),
          (a = g),
          (n = de),
          oe != null
            ? Fn(e, !!a, oe, !1)
            : !!n != !!a &&
              (t != null ? Fn(e, !!a, t, !0) : Fn(e, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        de = oe = null;
        for (D in a)
          if (
            ((l = a[D]),
            a.hasOwnProperty(D) && l != null && !n.hasOwnProperty(D))
          )
            switch (D) {
              case "value":
                break;
              case "children":
                break;
              default:
                gt(e, t, D, null, n, l);
            }
        for (g in n)
          if (
            ((l = n[g]),
            (i = a[g]),
            n.hasOwnProperty(g) && (l != null || i != null))
          )
            switch (g) {
              case "value":
                oe = l;
                break;
              case "defaultValue":
                de = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(u(91));
                break;
              default:
                l !== i && gt(e, t, g, l, n, i);
            }
        Oo(e, oe, de);
        return;
      case "option":
        for (var ke in a)
          ((oe = a[ke]),
            a.hasOwnProperty(ke) &&
              oe != null &&
              !n.hasOwnProperty(ke) &&
              (ke === "selected"
                ? (e.selected = !1)
                : gt(e, t, ke, null, n, oe)));
        for (q in n)
          ((oe = n[q]),
            (de = a[q]),
            n.hasOwnProperty(q) &&
              oe !== de &&
              (oe != null || de != null) &&
              (q === "selected"
                ? (e.selected =
                    oe && typeof oe != "function" && typeof oe != "symbol")
                : gt(e, t, q, oe, n, de)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var Xe in a)
          ((oe = a[Xe]),
            a.hasOwnProperty(Xe) &&
              oe != null &&
              !n.hasOwnProperty(Xe) &&
              gt(e, t, Xe, null, n, oe));
        for (ue in n)
          if (
            ((oe = n[ue]),
            (de = a[ue]),
            n.hasOwnProperty(ue) && oe !== de && (oe != null || de != null))
          )
            switch (ue) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (oe != null) throw Error(u(137, t));
                break;
              default:
                gt(e, t, ue, oe, n, de);
            }
        return;
      default:
        if (qu(t)) {
          for (var yt in a)
            ((oe = a[yt]),
              a.hasOwnProperty(yt) &&
                oe !== void 0 &&
                !n.hasOwnProperty(yt) &&
                Tc(e, t, yt, void 0, n, oe));
          for (me in n)
            ((oe = n[me]),
              (de = a[me]),
              !n.hasOwnProperty(me) ||
                oe === de ||
                (oe === void 0 && de === void 0) ||
                Tc(e, t, me, oe, n, de));
          return;
        }
    }
    for (var P in a)
      ((oe = a[P]),
        a.hasOwnProperty(P) &&
          oe != null &&
          !n.hasOwnProperty(P) &&
          gt(e, t, P, null, n, oe));
    for (be in n)
      ((oe = n[be]),
        (de = a[be]),
        !n.hasOwnProperty(be) ||
          oe === de ||
          (oe == null && de == null) ||
          gt(e, t, be, oe, n, de));
  }
  function Us(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function M2() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, a = performance.getEntriesByType("resource"), n = 0;
        n < a.length;
        n++
      ) {
        var l = a[n],
          i = l.transferSize,
          g = l.initiatorType,
          D = l.duration;
        if (i && D && Us(g)) {
          for (g = 0, D = l.responseEnd, n += 1; n < a.length; n++) {
            var q = a[n],
              ue = q.startTime;
            if (ue > D) break;
            var me = q.transferSize,
              be = q.initiatorType;
            me &&
              Us(be) &&
              ((q = q.responseEnd),
              (g += me * (q < D ? 1 : (D - ue) / (q - ue))));
          }
          if ((--n, (t += (8 * (i + g)) / (l.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var Nc = null,
    Cc = null;
  function pu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Ls(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Gs(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Dc(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var jc = null;
  function A2() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === jc
        ? !1
        : ((jc = e), !0)
      : ((jc = null), !1);
  }
  var Ys = typeof setTimeout == "function" ? setTimeout : void 0,
    T2 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    qs = typeof Promise == "function" ? Promise : void 0,
    N2 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof qs < "u"
          ? function (e) {
              return qs.resolve(null).then(e).catch(C2);
            }
          : Ys;
  function C2(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function dn(e) {
    return e === "head";
  }
  function Xs(e, t) {
    var a = t,
      n = 0;
    do {
      var l = a.nextSibling;
      if ((e.removeChild(a), l && l.nodeType === 8))
        if (((a = l.data), a === "/$" || a === "/&")) {
          if (n === 0) {
            (e.removeChild(l), El(t));
            return;
          }
          n--;
        } else if (
          a === "$" ||
          a === "$?" ||
          a === "$~" ||
          a === "$!" ||
          a === "&"
        )
          n++;
        else if (a === "html") si(e.ownerDocument.documentElement);
        else if (a === "head") {
          ((a = e.ownerDocument.head), si(a));
          for (var i = a.firstChild; i;) {
            var g = i.nextSibling,
              D = i.nodeName;
            (i[Nl] ||
              D === "SCRIPT" ||
              D === "STYLE" ||
              (D === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
              a.removeChild(i),
              (i = g));
          }
        } else a === "body" && si(e.ownerDocument.body);
      a = l;
    } while (a);
    El(t);
  }
  function Zs(e, t) {
    var a = e;
    e = 0;
    do {
      var n = a.nextSibling;
      if (
        (a.nodeType === 1
          ? t
            ? ((a._stashedDisplay = a.style.display),
              (a.style.display = "none"))
            : ((a.style.display = a._stashedDisplay || ""),
              a.getAttribute("style") === "" && a.removeAttribute("style"))
          : a.nodeType === 3 &&
            (t
              ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
              : (a.nodeValue = a._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((a = n.data), a === "/$")) {
          if (e === 0) break;
          e--;
        } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
      a = n;
    } while (a);
  }
  function Oc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var a = t;
      switch (((t = t.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Oc(a), Uu(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function D2(e, t, a, n) {
    for (; e.nodeType === 1;) {
      var l = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (n) {
        if (!e[Nl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((i = e.getAttribute("rel")),
                i === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== l.rel ||
                e.getAttribute("href") !==
                  (l.href == null || l.href === "" ? null : l.href) ||
                e.getAttribute("crossorigin") !==
                  (l.crossOrigin == null ? null : l.crossOrigin) ||
                e.getAttribute("title") !== (l.title == null ? null : l.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((i = e.getAttribute("src")),
                (i !== (l.src == null ? null : l.src) ||
                  e.getAttribute("type") !== (l.type == null ? null : l.type) ||
                  e.getAttribute("crossorigin") !==
                    (l.crossOrigin == null ? null : l.crossOrigin)) &&
                  i &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && e.getAttribute("name") === i) return e;
      } else return e;
      if (((e = pa(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function j2(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !a) ||
        ((e = pa(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Fs(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = pa(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Bc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Rc(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function O2(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading") t();
    else {
      var n = function () {
        (t(), a.removeEventListener("DOMContentLoaded", n));
      };
      (a.addEventListener("DOMContentLoaded", n), (e._reactRetry = n));
    }
  }
  function pa(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var kc = null;
  function Qs(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0) return pa(e.nextSibling);
          t--;
        } else
          (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Vs(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else (a !== "/$" && a !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Ks(e, t, a) {
    switch (((t = pu(a)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(u(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(u(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function si(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    Uu(e);
  }
  var xa = new Map(),
    Js = new Set();
  function xu(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var Va = W.d;
  W.d = { f: B2, r: R2, D: k2, C: H2, L: U2, m: L2, X: Y2, S: G2, M: q2 };
  function B2() {
    var e = Va.f(),
      t = su();
    return e || t;
  }
  function R2(e) {
    var t = qn(e);
    t !== null && t.tag === 5 && t.type === "form" ? d0(t) : Va.r(e);
  }
  var xl = typeof document > "u" ? null : document;
  function $s(e, t, a) {
    var n = xl;
    if (n && typeof t == "string" && t) {
      var l = da(t);
      ((l = 'link[rel="' + e + '"][href="' + l + '"]'),
        typeof a == "string" && (l += '[crossorigin="' + a + '"]'),
        Js.has(l) ||
          (Js.add(l),
          (e = { rel: e, crossOrigin: a, href: t }),
          n.querySelector(l) === null &&
            ((t = n.createElement("link")),
            Qt(t, "link", e),
            Yt(t),
            n.head.appendChild(t))));
    }
  }
  function k2(e) {
    (Va.D(e), $s("dns-prefetch", e, null));
  }
  function H2(e, t) {
    (Va.C(e, t), $s("preconnect", e, t));
  }
  function U2(e, t, a) {
    Va.L(e, t, a);
    var n = xl;
    if (n && e && t) {
      var l = 'link[rel="preload"][as="' + da(t) + '"]';
      t === "image" && a && a.imageSrcSet
        ? ((l += '[imagesrcset="' + da(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (l += '[imagesizes="' + da(a.imageSizes) + '"]'))
        : (l += '[href="' + da(e) + '"]');
      var i = l;
      switch (t) {
        case "style":
          i = _l(e);
          break;
        case "script":
          i = Sl(e);
      }
      xa.has(i) ||
        ((e = h(
          {
            rel: "preload",
            href: t === "image" && a && a.imageSrcSet ? void 0 : e,
            as: t,
          },
          a,
        )),
        xa.set(i, e),
        n.querySelector(l) !== null ||
          (t === "style" && n.querySelector(di(i))) ||
          (t === "script" && n.querySelector(hi(i))) ||
          ((t = n.createElement("link")),
          Qt(t, "link", e),
          Yt(t),
          n.head.appendChild(t)));
    }
  }
  function L2(e, t) {
    Va.m(e, t);
    var a = xl;
    if (a && e) {
      var n = t && typeof t.as == "string" ? t.as : "script",
        l =
          'link[rel="modulepreload"][as="' + da(n) + '"][href="' + da(e) + '"]',
        i = l;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Sl(e);
      }
      if (
        !xa.has(i) &&
        ((e = h({ rel: "modulepreload", href: e }, t)),
        xa.set(i, e),
        a.querySelector(l) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(hi(i))) return;
        }
        ((n = a.createElement("link")),
          Qt(n, "link", e),
          Yt(n),
          a.head.appendChild(n));
      }
    }
  }
  function G2(e, t, a) {
    Va.S(e, t, a);
    var n = xl;
    if (n && e) {
      var l = Xn(n).hoistableStyles,
        i = _l(e);
      t = t || "default";
      var g = l.get(i);
      if (!g) {
        var D = { loading: 0, preload: null };
        if ((g = n.querySelector(di(i)))) D.loading = 5;
        else {
          ((e = h({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
            (a = xa.get(i)) && Hc(e, a));
          var q = (g = n.createElement("link"));
          (Yt(q),
            Qt(q, "link", e),
            (q._p = new Promise(function (ue, me) {
              ((q.onload = ue), (q.onerror = me));
            })),
            q.addEventListener("load", function () {
              D.loading |= 1;
            }),
            q.addEventListener("error", function () {
              D.loading |= 2;
            }),
            (D.loading |= 4),
            _u(g, t, n));
        }
        ((g = { type: "stylesheet", instance: g, count: 1, state: D }),
          l.set(i, g));
      }
    }
  }
  function Y2(e, t) {
    Va.X(e, t);
    var a = xl;
    if (a && e) {
      var n = Xn(a).hoistableScripts,
        l = Sl(e),
        i = n.get(l);
      i ||
        ((i = a.querySelector(hi(l))),
        i ||
          ((e = h({ src: e, async: !0 }, t)),
          (t = xa.get(l)) && Uc(e, t),
          (i = a.createElement("script")),
          Yt(i),
          Qt(i, "link", e),
          a.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        n.set(l, i));
    }
  }
  function q2(e, t) {
    Va.M(e, t);
    var a = xl;
    if (a && e) {
      var n = Xn(a).hoistableScripts,
        l = Sl(e),
        i = n.get(l);
      i ||
        ((i = a.querySelector(hi(l))),
        i ||
          ((e = h({ src: e, async: !0, type: "module" }, t)),
          (t = xa.get(l)) && Uc(e, t),
          (i = a.createElement("script")),
          Yt(i),
          Qt(i, "link", e),
          a.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        n.set(l, i));
    }
  }
  function Ws(e, t, a, n) {
    var l = (l = we.current) ? xu(l) : null;
    if (!l) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((t = _l(a.href)),
            (a = Xn(l).hoistableStyles),
            (n = a.get(t)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              a.set(t, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          e = _l(a.href);
          var i = Xn(l).hoistableStyles,
            g = i.get(e);
          if (
            (g ||
              ((l = l.ownerDocument || l),
              (g = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(e, g),
              (i = l.querySelector(di(e))) &&
                !i._p &&
                ((g.instance = i), (g.state.loading = 5)),
              xa.has(e) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                xa.set(e, a),
                i || X2(l, e, a, g.state))),
            t && n === null)
          )
            throw Error(u(528, ""));
          return g;
        }
        if (t && n !== null) throw Error(u(529, ""));
        return null;
      case "script":
        return (
          (t = a.async),
          (a = a.src),
          typeof a == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = Sl(a)),
              (a = Xn(l).hoistableScripts),
              (n = a.get(t)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(t, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(u(444, e));
    }
  }
  function _l(e) {
    return 'href="' + da(e) + '"';
  }
  function di(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Is(e) {
    return h({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function X2(e, t, a, n) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (n.loading = 1)
      : ((t = e.createElement("link")),
        (n.preload = t),
        t.addEventListener("load", function () {
          return (n.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (n.loading |= 2);
        }),
        Qt(t, "link", a),
        Yt(t),
        e.head.appendChild(t));
  }
  function Sl(e) {
    return '[src="' + da(e) + '"]';
  }
  function hi(e) {
    return "script[async]" + e;
  }
  function Ps(e, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var n = e.querySelector('style[data-href~="' + da(a.href) + '"]');
          if (n) return ((t.instance = n), Yt(n), n);
          var l = h({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (e.ownerDocument || e).createElement("style")),
            Yt(n),
            Qt(n, "style", l),
            _u(n, a.precedence, e),
            (t.instance = n)
          );
        case "stylesheet":
          l = _l(a.href);
          var i = e.querySelector(di(l));
          if (i) return ((t.state.loading |= 4), (t.instance = i), Yt(i), i);
          ((n = Is(a)),
            (l = xa.get(l)) && Hc(n, l),
            (i = (e.ownerDocument || e).createElement("link")),
            Yt(i));
          var g = i;
          return (
            (g._p = new Promise(function (D, q) {
              ((g.onload = D), (g.onerror = q));
            })),
            Qt(i, "link", n),
            (t.state.loading |= 4),
            _u(i, a.precedence, e),
            (t.instance = i)
          );
        case "script":
          return (
            (i = Sl(a.src)),
            (l = e.querySelector(hi(i)))
              ? ((t.instance = l), Yt(l), l)
              : ((n = a),
                (l = xa.get(i)) && ((n = h({}, a)), Uc(n, l)),
                (e = e.ownerDocument || e),
                (l = e.createElement("script")),
                Yt(l),
                Qt(l, "link", n),
                e.head.appendChild(l),
                (t.instance = l))
          );
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((n = t.instance), (t.state.loading |= 4), _u(n, a.precedence, e));
    return t.instance;
  }
  function _u(e, t, a) {
    for (
      var n = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        l = n.length ? n[n.length - 1] : null,
        i = l,
        g = 0;
      g < n.length;
      g++
    ) {
      var D = n[g];
      if (D.dataset.precedence === t) i = D;
      else if (i !== l) break;
    }
    i
      ? i.parentNode.insertBefore(e, i.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(e, t.firstChild));
  }
  function Hc(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function Uc(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var Su = null;
  function e1(e, t, a) {
    if (Su === null) {
      var n = new Map(),
        l = (Su = new Map());
      l.set(a, n);
    } else ((l = Su), (n = l.get(a)), n || ((n = new Map()), l.set(a, n)));
    if (n.has(e)) return n;
    for (
      n.set(e, null), a = a.getElementsByTagName(e), l = 0;
      l < a.length;
      l++
    ) {
      var i = a[l];
      if (
        !(
          i[Nl] ||
          i[ft] ||
          (e === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var g = i.getAttribute(t) || "";
        g = e + g;
        var D = n.get(g);
        D ? D.push(i) : n.set(g, [i]);
      }
    }
    return n;
  }
  function t1(e, t, a) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        a,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function Z2(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function a1(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function F2(e, t, a, n) {
    if (
      a.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var l = _l(n.href),
          i = t.querySelector(di(l));
        if (i) {
          ((t = i._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = Eu.bind(e)), t.then(e, e)),
            (a.state.loading |= 4),
            (a.instance = i),
            Yt(i));
          return;
        }
        ((i = t.ownerDocument || t),
          (n = Is(n)),
          (l = xa.get(l)) && Hc(n, l),
          (i = i.createElement("link")),
          Yt(i));
        var g = i;
        ((g._p = new Promise(function (D, q) {
          ((g.onload = D), (g.onerror = q));
        })),
          Qt(i, "link", n),
          (a.instance = i));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(a, t),
        (t = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (e.count++,
          (a = Eu.bind(e)),
          t.addEventListener("load", a),
          t.addEventListener("error", a)));
    }
  }
  var Lc = 0;
  function Q2(e, t) {
    return (
      e.stylesheets && e.count === 0 && zu(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (a) {
            var n = setTimeout(function () {
              if ((e.stylesheets && zu(e, e.stylesheets), e.unsuspend)) {
                var i = e.unsuspend;
                ((e.unsuspend = null), i());
              }
            }, 6e4 + t);
            0 < e.imgBytes && Lc === 0 && (Lc = 62500 * M2());
            var l = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && zu(e, e.stylesheets), e.unsuspend))
                ) {
                  var i = e.unsuspend;
                  ((e.unsuspend = null), i());
                }
              },
              (e.imgBytes > Lc ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = a),
              function () {
                ((e.unsuspend = null), clearTimeout(n), clearTimeout(l));
              }
            );
          }
        : null
    );
  }
  function Eu() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) zu(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var wu = null;
  function zu(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (wu = new Map()),
        t.forEach(V2, e),
        (wu = null),
        Eu.call(e)));
  }
  function V2(e, t) {
    if (!(t.state.loading & 4)) {
      var a = wu.get(e);
      if (a) var n = a.get(null);
      else {
        ((a = new Map()), wu.set(e, a));
        for (
          var l = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            i = 0;
          i < l.length;
          i++
        ) {
          var g = l[i];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") &&
            (a.set(g.dataset.precedence, g), (n = g));
        }
        n && a.set(null, n);
      }
      ((l = t.instance),
        (g = l.getAttribute("data-precedence")),
        (i = a.get(g) || n),
        i === n && a.set(null, l),
        a.set(g, l),
        this.count++,
        (n = Eu.bind(this)),
        l.addEventListener("load", n),
        l.addEventListener("error", n),
        i
          ? i.parentNode.insertBefore(l, i.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(l, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var vi = {
    $$typeof: b,
    Provider: null,
    Consumer: null,
    _currentValue: $,
    _currentValue2: $,
    _threadCount: 0,
  };
  function K2(e, t, a, n, l, i, g, D, q) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Ae(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Ae(0)),
      (this.hiddenUpdates = Ae(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = l),
      (this.onCaughtError = i),
      (this.onRecoverableError = g),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = q),
      (this.incompleteTransitions = new Map()));
  }
  function n1(e, t, a, n, l, i, g, D, q, ue, me, be) {
    return (
      (e = new K2(e, t, a, g, q, ue, me, be, D)),
      (t = 1),
      i === !0 && (t |= 24),
      (i = ia(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (t = br()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (i.memoizedState = { element: n, isDehydrated: a, cache: t }),
      Sr(i),
      e
    );
  }
  function l1(e) {
    return e ? ((e = Pn), e) : Pn;
  }
  function i1(e, t, a, n, l, i) {
    ((l = l1(l)),
      n.context === null ? (n.context = l) : (n.pendingContext = l),
      (n = en(t)),
      (n.payload = { element: a }),
      (i = i === void 0 ? null : i),
      i !== null && (n.callback = i),
      (a = tn(e, n, t)),
      a !== null && (na(a, e, t), Ql(a, e, t)));
  }
  function u1(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Gc(e, t) {
    (u1(e, t), (e = e.alternate) && u1(e, t));
  }
  function r1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = zn(e, 67108864);
      (t !== null && na(t, e, 67108864), Gc(e, 67108864));
    }
  }
  function c1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = fa();
      t = Ot(t);
      var a = zn(e, t);
      (a !== null && na(a, e, t), Gc(e, t));
    }
  }
  var Mu = !0;
  function J2(e, t, a, n) {
    var l = Y.T;
    Y.T = null;
    var i = W.p;
    try {
      ((W.p = 2), Yc(e, t, a, n));
    } finally {
      ((W.p = i), (Y.T = l));
    }
  }
  function $2(e, t, a, n) {
    var l = Y.T;
    Y.T = null;
    var i = W.p;
    try {
      ((W.p = 8), Yc(e, t, a, n));
    } finally {
      ((W.p = i), (Y.T = l));
    }
  }
  function Yc(e, t, a, n) {
    if (Mu) {
      var l = qc(n);
      if (l === null) (Ac(e, t, n, Au, a), f1(e, n));
      else if (I2(l, e, t, a, n)) n.stopPropagation();
      else if ((f1(e, n), t & 4 && -1 < W2.indexOf(e))) {
        for (; l !== null;) {
          var i = qn(l);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var g = T(i.pendingLanes);
                  if (g !== 0) {
                    var D = i;
                    for (D.pendingLanes |= 2, D.entangledLanes |= 2; g;) {
                      var q = 1 << (31 - se(g));
                      ((D.entanglements[1] |= q), (g &= ~q));
                    }
                    (Na(i), (rt & 6) === 0 && ((ou = Je() + 500), ci(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((D = zn(i, 2)), D !== null && na(D, i, 2), su(), Gc(i, 2));
            }
          if (((i = qc(n)), i === null && Ac(e, t, n, Au, a), i === l)) break;
          l = i;
        }
        l !== null && n.stopPropagation();
      } else Ac(e, t, n, null, a);
    }
  }
  function qc(e) {
    return ((e = Zu(e)), Xc(e));
  }
  var Au = null;
  function Xc(e) {
    if (((Au = null), (e = Yn(e)), e !== null)) {
      var t = M(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (((e = f(t)), e !== null)) return e;
          e = null;
        } else if (a === 31) {
          if (((e = r(t)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((Au = e), null);
  }
  function o1(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Oe()) {
          case Re:
            return 2;
          case Fe:
            return 8;
          case He:
          case Ut:
            return 32;
          case Jt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Zc = !1,
    hn = null,
    vn = null,
    mn = null,
    mi = new Map(),
    gi = new Map(),
    gn = [],
    W2 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function f1(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        hn = null;
        break;
      case "dragenter":
      case "dragleave":
        vn = null;
        break;
      case "mouseover":
      case "mouseout":
        mn = null;
        break;
      case "pointerover":
      case "pointerout":
        mi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gi.delete(t.pointerId);
    }
  }
  function yi(e, t, a, n, l, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: a,
          eventSystemFlags: n,
          nativeEvent: i,
          targetContainers: [l],
        }),
        t !== null && ((t = qn(t)), t !== null && r1(t)),
        e)
      : ((e.eventSystemFlags |= n),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function I2(e, t, a, n, l) {
    switch (t) {
      case "focusin":
        return ((hn = yi(hn, e, t, a, n, l)), !0);
      case "dragenter":
        return ((vn = yi(vn, e, t, a, n, l)), !0);
      case "mouseover":
        return ((mn = yi(mn, e, t, a, n, l)), !0);
      case "pointerover":
        var i = l.pointerId;
        return (mi.set(i, yi(mi.get(i) || null, e, t, a, n, l)), !0);
      case "gotpointercapture":
        return (
          (i = l.pointerId),
          gi.set(i, yi(gi.get(i) || null, e, t, a, n, l)),
          !0
        );
    }
    return !1;
  }
  function s1(e) {
    var t = Yn(e.target);
    if (t !== null) {
      var a = M(t);
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = f(a)), t !== null)) {
            ((e.blockedOn = t),
              xn(e.priority, function () {
                c1(a);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = r(a)), t !== null)) {
            ((e.blockedOn = t),
              xn(e.priority, function () {
                c1(a);
              }));
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Tu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var a = qc(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var n = new a.constructor(a.type, a);
        ((Xu = n), a.target.dispatchEvent(n), (Xu = null));
      } else return ((t = qn(a)), t !== null && r1(t), (e.blockedOn = a), !1);
      t.shift();
    }
    return !0;
  }
  function d1(e, t, a) {
    Tu(e) && a.delete(t);
  }
  function P2() {
    ((Zc = !1),
      hn !== null && Tu(hn) && (hn = null),
      vn !== null && Tu(vn) && (vn = null),
      mn !== null && Tu(mn) && (mn = null),
      mi.forEach(d1),
      gi.forEach(d1));
  }
  function Nu(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Zc ||
        ((Zc = !0),
        m.unstable_scheduleCallback(m.unstable_NormalPriority, P2)));
  }
  var Cu = null;
  function h1(e) {
    Cu !== e &&
      ((Cu = e),
      m.unstable_scheduleCallback(m.unstable_NormalPriority, function () {
        Cu === e && (Cu = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t],
            n = e[t + 1],
            l = e[t + 2];
          if (typeof n != "function") {
            if (Xc(n || a) === null) continue;
            break;
          }
          var i = qn(a);
          i !== null &&
            (e.splice(t, 3),
            (t -= 3),
            qr(i, { pending: !0, data: l, method: a.method, action: n }, n, l));
        }
      }));
  }
  function El(e) {
    function t(q) {
      return Nu(q, e);
    }
    (hn !== null && Nu(hn, e),
      vn !== null && Nu(vn, e),
      mn !== null && Nu(mn, e),
      mi.forEach(t),
      gi.forEach(t));
    for (var a = 0; a < gn.length; a++) {
      var n = gn[a];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < gn.length && ((a = gn[0]), a.blockedOn === null);)
      (s1(a), a.blockedOn === null && gn.shift());
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (n = 0; n < a.length; n += 3) {
        var l = a[n],
          i = a[n + 1],
          g = l[lt] || null;
        if (typeof i == "function") g || h1(a);
        else if (g) {
          var D = null;
          if (i && i.hasAttribute("formAction")) {
            if (((l = i), (g = i[lt] || null))) D = g.formAction;
            else if (Xc(l) !== null) continue;
          } else D = g.action;
          (typeof D == "function" ? (a[n + 1] = D) : (a.splice(n, 3), (n -= 3)),
            h1(a));
        }
      }
  }
  function v1() {
    function e(i) {
      i.canIntercept &&
        i.info === "react-transition" &&
        i.intercept({
          handler: function () {
            return new Promise(function (g) {
              return (l = g);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (l !== null && (l(), (l = null)), n || setTimeout(a, 20));
    }
    function a() {
      if (!n && !navigation.transition) {
        var i = navigation.currentEntry;
        i &&
          i.url != null &&
          navigation.navigate(i.url, {
            state: i.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        l = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(a, 100),
        function () {
          ((n = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            l !== null && (l(), (l = null)));
        }
      );
    }
  }
  function Fc(e) {
    this._internalRoot = e;
  }
  ((Du.prototype.render = Fc.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(u(409));
      var a = t.current,
        n = fa();
      i1(a, n, e, t, null, null);
    }),
    (Du.prototype.unmount = Fc.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (i1(e.current, 2, null, e, null, null), su(), (t[Vt] = null));
        }
      }));
  function Du(e) {
    this._internalRoot = e;
  }
  Du.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = pn();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < gn.length && t !== 0 && t < gn[a].priority; a++);
      (gn.splice(a, 0, e), a === 0 && s1(e));
    }
  };
  var m1 = E.version;
  if (m1 !== "19.2.6") throw Error(u(527, m1, "19.2.6"));
  W.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(u(188))
        : ((e = Object.keys(e).join(",")), Error(u(268, e)));
    return (
      (e = d(t)),
      (e = e !== null ? x(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var ev = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.2.6",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ju = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ju.isDisabled && ju.supportsFiber)
      try {
        ((Se = ju.inject(ev)), (Te = ju));
      } catch {}
  }
  return (
    (pi.createRoot = function (e, t) {
      if (!p(e)) throw Error(u(299));
      var a = !1,
        n = "",
        l = S0,
        i = E0,
        g = w0;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (l = t.onUncaughtError),
          t.onCaughtError !== void 0 && (i = t.onCaughtError),
          t.onRecoverableError !== void 0 && (g = t.onRecoverableError)),
        (t = n1(e, 1, !1, null, null, a, n, null, l, i, g, v1)),
        (e[Vt] = t.current),
        Mc(e),
        new Fc(t)
      );
    }),
    (pi.hydrateRoot = function (e, t, a) {
      if (!p(e)) throw Error(u(299));
      var n = !1,
        l = "",
        i = S0,
        g = E0,
        D = w0,
        q = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (n = !0),
          a.identifierPrefix !== void 0 && (l = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (i = a.onUncaughtError),
          a.onCaughtError !== void 0 && (g = a.onCaughtError),
          a.onRecoverableError !== void 0 && (D = a.onRecoverableError),
          a.formState !== void 0 && (q = a.formState)),
        (t = n1(e, 1, !0, t, a ?? null, n, l, q, i, g, D, v1)),
        (t.context = l1(null)),
        (a = t.current),
        (n = fa()),
        (n = Ot(n)),
        (l = en(n)),
        (l.callback = null),
        tn(a, l, n),
        (a = n),
        (t.current.lanes = a),
        Ue(t, a),
        Na(t),
        (e[Vt] = t.current),
        Mc(e),
        new Du(t)
      );
    }),
    (pi.version = "19.2.6"),
    pi
  );
}
var z1;
function fv() {
  if (z1) return Kc.exports;
  z1 = 1;
  function m() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (E) {
        console.error(E);
      }
  }
  return (m(), (Kc.exports = ov()), Kc.exports);
}
var sv = fv();
const dv = (m) =>
  (m.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function hv(m, E, A = []) {
  if (E == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: dv(m),
    size: 24,
    node: E,
    ...(A.length > 0 ? { aliases: A } : {}),
  };
}
const vv = (m) => {
    let E = "",
      A = !1;
    for (const u of m) {
      if (u === "-" || u === "_" || u <= " ") {
        A = E.length > 0;
        continue;
      }
      (E.length === 0 ? (E += u.toLowerCase()) : (E += A ? u.toUpperCase() : u),
        (A = !1));
    }
    return E;
  },
  mv = (m) => {
    const E = vv(m);
    return E.charAt(0).toUpperCase() + E.slice(1);
  },
  mo = (...m) => {
    const E = new Set();
    for (const A of m)
      if (typeof A == "string") for (const u of A.split(/\s+/)) u && E.add(u);
    return [...E].join(" ");
  },
  wl = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  };
function Ic(m) {
  return m != null;
}
function gv(m, E = {}) {
  const A = E.attributeNames ?? {},
    u = (s) => A[s] ?? s,
    p = m.size ?? m.width ?? wl.width,
    M = m.size ?? m.height ?? wl.height,
    f =
      m.aliases
        ?.filter((s) => typeof s == "string" && s.trim() !== "")
        .map((s) => `lucide-${s}`) ?? [],
    r = [...(m.name ? [`lucide-${m.name}`] : []), ...f],
    c = E.className?.split(" ").filter(Boolean) ?? [],
    d = E.includeDefaultClasses === !1 ? mo(...c) : mo("lucide", ...r, ...c);
  let x = E.strokeWidth ?? wl["stroke-width"];
  if (E.absoluteStrokeWidth) {
    const s =
      (Number(x) * Number(m.size ?? m.width ?? wl.width)) /
      Number(E.size ?? E.width ?? wl.width);
    Number.isFinite(s) && (x = s);
  }
  return [
    "svg",
    {
      ...Object.entries(wl).reduce((s, [y, S]) => ((s[u(y)] = S), s), {}),
      ...("color" in E && E.color && { [u("stroke")]: E.color }),
      ...("size" in E &&
        Ic(E.size) && { [u("width")]: E.size, [u("height")]: E.size }),
      ...("width" in E && Ic(E.width) && { [u("width")]: E.width }),
      ...("height" in E && Ic(E.height) && { [u("height")]: E.height }),
      [u("stroke-width")]: x,
      ...(d && { [u("class")]: d }),
      [u("viewBox")]: `0 0 ${p} ${M}`,
      ...(E.hasA11yProp === !1 ? { [u("aria-hidden")]: "true" } : {}),
      ...("attributes" in E && E.attributes),
    },
    m.node.map((s) => {
      const [y, S, _] = s,
        v = E.nonScalingStroke
          ? { [u("vector-effect")]: "non-scaling-stroke", ...S }
          : S;
      return _ ? [y, v, _] : [y, v];
    }),
  ];
}
function yv(m, E = {}) {
  return gv(m, {
    ...E,
    attributeNames: {
      ...E.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect",
    },
  });
}
const bv = (m) => {
    if (m == null || typeof m != "object") return !1;
    for (const E in m)
      if (
        Object.prototype.hasOwnProperty.call(m, E) &&
        (E.startsWith("aria-") || E === "role" || E === "title") &&
        m[E] != null
      )
        return !0;
    return !1;
  },
  pv = De.createContext({}),
  xv = () => De.useContext(pv),
  _v = De.forwardRef(
    (
      {
        color: m,
        size: E,
        width: A,
        height: u,
        strokeWidth: p,
        absoluteStrokeWidth: M,
        nonScalingStroke: f,
        className: r = "",
        children: c,
        iconNode: d = [],
        icon: x = { node: d, aliases: [], size: 24 },
        ...h
      },
      s,
    ) => {
      const {
          size: y = 24,
          strokeWidth: S = 2,
          absoluteStrokeWidth: _ = !1,
          nonScalingStroke: v = !1,
          color: w = "currentColor",
          className: z = "",
        } = xv() ?? {},
        b = bv(h),
        [C, O, R = []] = yv(x, {
          color: m ?? w,
          width: A ?? E ?? y,
          height: u ?? E ?? y,
          strokeWidth: p ?? S,
          absoluteStrokeWidth: M ?? _,
          nonScalingStroke: f ?? v,
          className: mo(z, r),
          hasA11yProp: b,
          attributes: h,
        });
      return De.createElement(C, { ref: s, ...O }, [
        ...R.map(([k, U]) => De.createElement(k, U)),
        ...(Array.isArray(c) ? c : [c]),
      ]);
    },
  );
function vt(m, E = [], A = []) {
  const u = typeof m == "string" ? hv(m, E, A) : m,
    p = De.forwardRef(({ className: M, ...f }, r) =>
      De.createElement(_v, { ref: r, icon: u, className: M, ...f }),
    );
  return (u.name && (p.displayName = mv(u.name)), p);
}
const P1 = {
  name: "arrow-up-right",
  size: 24,
  node: [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }],
  ],
};
P1.node;
const Sv = vt(P1),
  ed = {
    name: "check",
    size: 24,
    node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  };
ed.node;
const Ev = vt(ed),
  td = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]],
  };
td.node;
const wv = vt(td),
  ad = {
    name: "chevron-right",
    size: 24,
    node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
  };
ad.node;
const zv = vt(ad),
  nd = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }],
    ],
    aliases: ["check-circle-2"],
  };
nd.node;
const Mv = vt(nd),
  ld = {
    name: "columns-2",
    size: 24,
    node: [
      [
        "rect",
        { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
      ],
      ["path", { d: "M12 3v18", key: "108xh3" }],
    ],
    aliases: ["columns"],
  };
ld.node;
const Av = vt(ld),
  id = {
    name: "copy",
    size: 24,
    node: [
      [
        "rect",
        {
          width: "14",
          height: "14",
          x: "8",
          y: "8",
          rx: "2",
          ry: "2",
          key: "17jyea",
        },
      ],
      [
        "path",
        {
          d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
          key: "zix9uf",
        },
      ],
    ],
  };
id.node;
const Tv = vt(id),
  ud = {
    name: "download",
    size: 24,
    node: [
      ["path", { d: "M12 15V3", key: "m9g1x1" }],
      [
        "path",
        { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" },
      ],
      ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }],
    ],
  };
ud.node;
const Bu = vt(ud),
  rd = {
    name: "eraser",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21",
          key: "g5wo59",
        },
      ],
      ["path", { d: "m5.082 11.09 8.828 8.828", key: "1wx5vj" }],
    ],
  };
rd.node;
const M1 = vt(rd),
  cd = {
    name: "file-up",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
          key: "1oefj6",
        },
      ],
      ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
      ["path", { d: "M12 12v6", key: "3ahymv" }],
      ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }],
    ],
  };
cd.node;
const Nv = vt(cd),
  od = {
    name: "git-commit-horizontal",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
      ["line", { x1: "3", x2: "9", y1: "12", y2: "12", key: "1dyftd" }],
      ["line", { x1: "15", x2: "21", y1: "12", y2: "12", key: "oup4p8" }],
    ],
    aliases: ["git-commit"],
  };
od.node;
const Cv = vt(od),
  fd = {
    name: "grid-3x3",
    size: 24,
    node: [
      [
        "rect",
        { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
      ],
      ["path", { d: "M3 9h18", key: "1pudct" }],
      ["path", { d: "M3 15h18", key: "5xshup" }],
      ["path", { d: "M9 3v18", key: "fh3hqa" }],
      ["path", { d: "M15 3v18", key: "14nvp0" }],
    ],
    aliases: ["grid", "grid-3-x-3"],
  };
fd.node;
const Dv = vt(fd),
  sd = {
    name: "layers",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
          key: "zw3jo",
        },
      ],
      [
        "path",
        {
          d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
          key: "1wduqc",
        },
      ],
      [
        "path",
        {
          d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
          key: "kqbvx6",
        },
      ],
    ],
    aliases: ["layers-3"],
  };
sd.node;
const jv = vt(sd),
  dd = {
    name: "loader-circle",
    size: 24,
    node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
    aliases: ["loader-2"],
  };
dd.node;
const Ov = vt(dd),
  hd = {
    name: "lock-open",
    size: 24,
    node: [
      [
        "rect",
        {
          width: "18",
          height: "11",
          x: "3",
          y: "11",
          rx: "2",
          ry: "2",
          key: "1w4ew1",
        },
      ],
      ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }],
    ],
    aliases: ["unlock"],
  };
hd.node;
const Bv = vt(hd),
  vd = {
    name: "lock",
    size: 24,
    node: [
      [
        "rect",
        {
          width: "18",
          height: "11",
          x: "3",
          y: "11",
          rx: "2",
          ry: "2",
          key: "1w4ew1",
        },
      ],
      ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
    ],
  };
vd.node;
const Rv = vt(vd),
  md = {
    name: "maximize-2",
    size: 24,
    node: [
      ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
      ["path", { d: "m21 3-7 7", key: "1l2asr" }],
      ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
      ["path", { d: "M9 21H3v-6", key: "wtvkvv" }],
    ],
  };
md.node;
const kv = vt(md),
  gd = {
    name: "minus",
    size: 24,
    node: [["path", { d: "M5 12h14", key: "1ays0h" }]],
  };
gd.node;
const Hv = vt(gd),
  yd = {
    name: "pen-tool",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18",
          key: "xomle8",
        },
      ],
      [
        "path",
        {
          d: "M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z",
          key: "1l2y8y",
        },
      ],
      ["path", { d: "m3 3 6.586 6.586", key: "1igwcn" }],
      ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }],
    ],
  };
yd.node;
const Uv = vt(yd),
  bd = {
    name: "plus",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "M12 5v14", key: "s699le" }],
    ],
  };
bd.node;
const Lv = vt(bd),
  pd = {
    name: "rotate-ccw",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
          key: "1357e3",
        },
      ],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ],
  };
pd.node;
const Gv = vt(pd),
  xd = {
    name: "route",
    size: 24,
    node: [
      [
        "path",
        { d: "M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15", key: "1f0jh4" },
      ],
      ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
      ["circle", { cx: "6", cy: "5", r: "3", key: "151irh" }],
    ],
  };
xd.node;
const Yv = vt(xd),
  _d = {
    name: "shield-check",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y",
        },
      ],
      ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
    ],
  };
_d.node;
const qv = vt(_d),
  Sd = {
    name: "sliders-horizontal",
    size: 24,
    node: [
      ["path", { d: "M10 5H3", key: "1qgfaw" }],
      ["path", { d: "M12 19H3", key: "yhmn1j" }],
      ["path", { d: "M14 3v4", key: "1sua03" }],
      ["path", { d: "M16 17v4", key: "1q0r14" }],
      ["path", { d: "M21 12h-9", key: "1o4lsq" }],
      ["path", { d: "M21 19h-5", key: "1rlt1p" }],
      ["path", { d: "M21 5h-7", key: "1oszz2" }],
      ["path", { d: "M8 10v4", key: "tgpxqk" }],
      ["path", { d: "M8 12H3", key: "a7s4jb" }],
    ],
  };
Sd.node;
const Xv = vt(Sd),
  Ed = {
    name: "sparkles",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
          key: "1s2grr",
        },
      ],
      ["path", { d: "M20 2v4", key: "1rf3ol" }],
      ["path", { d: "M22 4h-4", key: "gwowj6" }],
      ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }],
    ],
    aliases: ["stars"],
  };
Ed.node;
const Zv = vt(Ed),
  wd = {
    name: "trash",
    size: 24,
    node: [
      ["path", { d: "M10 11v6", key: "nco0om" }],
      ["path", { d: "M14 11v6", key: "outv1u" }],
      [
        "path",
        { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" },
      ],
      ["path", { d: "M3 6h18", key: "d0wm0j" }],
      ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }],
    ],
    aliases: ["trash-2"],
  };
wd.node;
const Fv = vt(wd),
  zd = {
    name: "undo-2",
    size: 24,
    node: [
      ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
      [
        "path",
        {
          d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11",
          key: "1hiwst",
        },
      ],
    ],
  };
zd.node;
const Qv = vt(zd),
  Md = {
    name: "upload",
    size: 24,
    node: [
      ["path", { d: "M12 3v12", key: "1x0j5s" }],
      ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
      [
        "path",
        { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" },
      ],
    ],
  };
Md.node;
const Ad = vt(Md),
  Td = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ],
  };
Td.node;
const Nd = vt(Td),
  A1 = {
    mode: "centerline",
    threshold: 140,
    noiseReduction: 20,
    smoothing: 45,
    simplify: 0.9,
    invert: !1,
    minPathLength: 6,
    spurLength: 7,
    gapClose: 0,
    maxResolution: 1400,
    byColor: !1,
  },
  Vv = {
    unit: "mm",
    width: 150,
    height: 150,
    lockAspect: !0,
    strokeWidthMm: 0.1,
    curveType: "bezier",
    optimizeOrder: !0,
    separateLayers: !0,
  },
  Kv = [
    {
      id: "dibujo",
      label: "Dibujo lineal",
      description: "1 pasada central para trazos y grabados",
      settings: {
        mode: "centerline",
        noiseReduction: 22,
        smoothing: 50,
        simplify: 0.9,
        minPathLength: 6,
        spurLength: 8,
        gapClose: 1,
      },
    },
    {
      id: "pieza",
      label: "Pieza / Logo",
      description: "Contornos precisos exteriores e interiores",
      settings: {
        mode: "outline",
        noiseReduction: 16,
        smoothing: 35,
        simplify: 0.7,
        minPathLength: 8,
        spurLength: 0,
        gapClose: 0,
      },
    },
    {
      id: "foto",
      label: "Fotografía",
      description: "Detección de bordes en tonos y sombras",
      settings: {
        mode: "edges",
        threshold: 95,
        noiseReduction: 40,
        smoothing: 45,
        simplify: 1,
        minPathLength: 10,
        spurLength: 6,
        gapClose: 0,
      },
    },
  ];
function Jv(m) {
  throw new Error(
    'Could not dynamically require "' +
      m +
      '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.',
  );
}
var Pc = { exports: {} },
  eo = {},
  T1;
function bn() {
  return (
    T1 ||
      ((T1 = 1),
      (function (m) {
        var E =
          typeof Uint8Array < "u" &&
          typeof Uint16Array < "u" &&
          typeof Int32Array < "u";
        function A(M, f) {
          return Object.prototype.hasOwnProperty.call(M, f);
        }
        ((m.assign = function (M) {
          for (var f = Array.prototype.slice.call(arguments, 1); f.length;) {
            var r = f.shift();
            if (r) {
              if (typeof r != "object")
                throw new TypeError(r + "must be non-object");
              for (var c in r) A(r, c) && (M[c] = r[c]);
            }
          }
          return M;
        }),
          (m.shrinkBuf = function (M, f) {
            return M.length === f
              ? M
              : M.subarray
                ? M.subarray(0, f)
                : ((M.length = f), M);
          }));
        var u = {
            arraySet: function (M, f, r, c, d) {
              if (f.subarray && M.subarray) {
                M.set(f.subarray(r, r + c), d);
                return;
              }
              for (var x = 0; x < c; x++) M[d + x] = f[r + x];
            },
            flattenChunks: function (M) {
              var f, r, c, d, x, h;
              for (c = 0, f = 0, r = M.length; f < r; f++) c += M[f].length;
              for (
                h = new Uint8Array(c), d = 0, f = 0, r = M.length;
                f < r;
                f++
              )
                ((x = M[f]), h.set(x, d), (d += x.length));
              return h;
            },
          },
          p = {
            arraySet: function (M, f, r, c, d) {
              for (var x = 0; x < c; x++) M[d + x] = f[r + x];
            },
            flattenChunks: function (M) {
              return [].concat.apply([], M);
            },
          };
        ((m.setTyped = function (M) {
          M
            ? ((m.Buf8 = Uint8Array),
              (m.Buf16 = Uint16Array),
              (m.Buf32 = Int32Array),
              m.assign(m, u))
            : ((m.Buf8 = Array),
              (m.Buf16 = Array),
              (m.Buf32 = Array),
              m.assign(m, p));
        }),
          m.setTyped(E));
      })(eo)),
    eo
  );
}
var zl = {},
  za = {},
  Un = {},
  N1;
function $v() {
  if (N1) return Un;
  N1 = 1;
  var m = bn(),
    E = 4,
    A = 0,
    u = 1,
    p = 2;
  function M(B) {
    for (var pe = B.length; --pe >= 0;) B[pe] = 0;
  }
  var f = 0,
    r = 1,
    c = 2,
    d = 3,
    x = 258,
    h = 29,
    s = 256,
    y = s + 1 + h,
    S = 30,
    _ = 19,
    v = 2 * y + 1,
    w = 15,
    z = 16,
    b = 7,
    C = 256,
    O = 16,
    R = 17,
    k = 18,
    U = [
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
      5, 5, 5, 0,
    ],
    Q = [
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
      11, 11, 12, 12, 13, 13,
    ],
    X = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7],
    Z = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
    re = 512,
    ae = new Array((y + 2) * 2);
  M(ae);
  var fe = new Array(S * 2);
  M(fe);
  var he = new Array(re);
  M(he);
  var Y = new Array(x - d + 1);
  M(Y);
  var W = new Array(h);
  M(W);
  var $ = new Array(S);
  M($);
  function le(B, pe, Se, Te, K) {
    ((this.static_tree = B),
      (this.extra_bits = pe),
      (this.extra_base = Se),
      (this.elems = Te),
      (this.max_length = K),
      (this.has_stree = B && B.length));
  }
  var Ee, H, V;
  function te(B, pe) {
    ((this.dyn_tree = B), (this.max_code = 0), (this.stat_desc = pe));
  }
  function _e(B) {
    return B < 256 ? he[B] : he[256 + (B >>> 7)];
  }
  function xe(B, pe) {
    ((B.pending_buf[B.pending++] = pe & 255),
      (B.pending_buf[B.pending++] = (pe >>> 8) & 255));
  }
  function we(B, pe, Se) {
    B.bi_valid > z - Se
      ? ((B.bi_buf |= (pe << B.bi_valid) & 65535),
        xe(B, B.bi_buf),
        (B.bi_buf = pe >> (z - B.bi_valid)),
        (B.bi_valid += Se - z))
      : ((B.bi_buf |= (pe << B.bi_valid) & 65535), (B.bi_valid += Se));
  }
  function je(B, pe, Se) {
    we(B, Se[pe * 2], Se[pe * 2 + 1]);
  }
  function Ge(B, pe) {
    var Se = 0;
    do ((Se |= B & 1), (B >>>= 1), (Se <<= 1));
    while (--pe > 0);
    return Se >>> 1;
  }
  function Ze(B) {
    B.bi_valid === 16
      ? (xe(B, B.bi_buf), (B.bi_buf = 0), (B.bi_valid = 0))
      : B.bi_valid >= 8 &&
        ((B.pending_buf[B.pending++] = B.bi_buf & 255),
        (B.bi_buf >>= 8),
        (B.bi_valid -= 8));
  }
  function _t(B, pe) {
    var Se = pe.dyn_tree,
      Te = pe.max_code,
      K = pe.stat_desc.static_tree,
      se = pe.stat_desc.has_stree,
      N = pe.stat_desc.extra_bits,
      J = pe.stat_desc.extra_base,
      Be = pe.stat_desc.max_length,
      o,
      ce,
      ee,
      T,
      G,
      I,
      Ne = 0;
    for (T = 0; T <= w; T++) B.bl_count[T] = 0;
    for (Se[B.heap[B.heap_max] * 2 + 1] = 0, o = B.heap_max + 1; o < v; o++)
      ((ce = B.heap[o]),
        (T = Se[Se[ce * 2 + 1] * 2 + 1] + 1),
        T > Be && ((T = Be), Ne++),
        (Se[ce * 2 + 1] = T),
        !(ce > Te) &&
          (B.bl_count[T]++,
          (G = 0),
          ce >= J && (G = N[ce - J]),
          (I = Se[ce * 2]),
          (B.opt_len += I * (T + G)),
          se && (B.static_len += I * (K[ce * 2 + 1] + G))));
    if (Ne !== 0) {
      do {
        for (T = Be - 1; B.bl_count[T] === 0;) T--;
        (B.bl_count[T]--,
          (B.bl_count[T + 1] += 2),
          B.bl_count[Be]--,
          (Ne -= 2));
      } while (Ne > 0);
      for (T = Be; T !== 0; T--)
        for (ce = B.bl_count[T]; ce !== 0;)
          ((ee = B.heap[--o]),
            !(ee > Te) &&
              (Se[ee * 2 + 1] !== T &&
                ((B.opt_len += (T - Se[ee * 2 + 1]) * Se[ee * 2]),
                (Se[ee * 2 + 1] = T)),
              ce--));
    }
  }
  function ct(B, pe, Se) {
    var Te = new Array(w + 1),
      K = 0,
      se,
      N;
    for (se = 1; se <= w; se++) Te[se] = K = (K + Se[se - 1]) << 1;
    for (N = 0; N <= pe; N++) {
      var J = B[N * 2 + 1];
      J !== 0 && (B[N * 2] = Ge(Te[J]++, J));
    }
  }
  function Ve() {
    var B,
      pe,
      Se,
      Te,
      K,
      se = new Array(w + 1);
    for (Se = 0, Te = 0; Te < h - 1; Te++)
      for (W[Te] = Se, B = 0; B < 1 << U[Te]; B++) Y[Se++] = Te;
    for (Y[Se - 1] = Te, K = 0, Te = 0; Te < 16; Te++)
      for ($[Te] = K, B = 0; B < 1 << Q[Te]; B++) he[K++] = Te;
    for (K >>= 7; Te < S; Te++)
      for ($[Te] = K << 7, B = 0; B < 1 << (Q[Te] - 7); B++) he[256 + K++] = Te;
    for (pe = 0; pe <= w; pe++) se[pe] = 0;
    for (B = 0; B <= 143;) ((ae[B * 2 + 1] = 8), B++, se[8]++);
    for (; B <= 255;) ((ae[B * 2 + 1] = 9), B++, se[9]++);
    for (; B <= 279;) ((ae[B * 2 + 1] = 7), B++, se[7]++);
    for (; B <= 287;) ((ae[B * 2 + 1] = 8), B++, se[8]++);
    for (ct(ae, y + 1, se), B = 0; B < S; B++)
      ((fe[B * 2 + 1] = 5), (fe[B * 2] = Ge(B, 5)));
    ((Ee = new le(ae, U, s + 1, y, w)),
      (H = new le(fe, Q, 0, S, w)),
      (V = new le(new Array(0), X, 0, _, b)));
  }
  function bt(B) {
    var pe;
    for (pe = 0; pe < y; pe++) B.dyn_ltree[pe * 2] = 0;
    for (pe = 0; pe < S; pe++) B.dyn_dtree[pe * 2] = 0;
    for (pe = 0; pe < _; pe++) B.bl_tree[pe * 2] = 0;
    ((B.dyn_ltree[C * 2] = 1),
      (B.opt_len = B.static_len = 0),
      (B.last_lit = B.matches = 0));
  }
  function zt(B) {
    (B.bi_valid > 8
      ? xe(B, B.bi_buf)
      : B.bi_valid > 0 && (B.pending_buf[B.pending++] = B.bi_buf),
      (B.bi_buf = 0),
      (B.bi_valid = 0));
  }
  function Mt(B, pe, Se, Te) {
    (zt(B),
      xe(B, Se),
      xe(B, ~Se),
      m.arraySet(B.pending_buf, B.window, pe, Se, B.pending),
      (B.pending += Se));
  }
  function ye(B, pe, Se, Te) {
    var K = pe * 2,
      se = Se * 2;
    return B[K] < B[se] || (B[K] === B[se] && Te[pe] <= Te[Se]);
  }
  function ve(B, pe, Se) {
    for (
      var Te = B.heap[Se], K = Se << 1;
      K <= B.heap_len &&
      (K < B.heap_len && ye(pe, B.heap[K + 1], B.heap[K], B.depth) && K++,
      !ye(pe, Te, B.heap[K], B.depth));
    )
      ((B.heap[Se] = B.heap[K]), (Se = K), (K <<= 1));
    B.heap[Se] = Te;
  }
  function ne(B, pe, Se) {
    var Te,
      K,
      se = 0,
      N,
      J;
    if (B.last_lit !== 0)
      do
        ((Te =
          (B.pending_buf[B.d_buf + se * 2] << 8) |
          B.pending_buf[B.d_buf + se * 2 + 1]),
          (K = B.pending_buf[B.l_buf + se]),
          se++,
          Te === 0
            ? je(B, K, pe)
            : ((N = Y[K]),
              je(B, N + s + 1, pe),
              (J = U[N]),
              J !== 0 && ((K -= W[N]), we(B, K, J)),
              Te--,
              (N = _e(Te)),
              je(B, N, Se),
              (J = Q[N]),
              J !== 0 && ((Te -= $[N]), we(B, Te, J))));
      while (se < B.last_lit);
    je(B, C, pe);
  }
  function j(B, pe) {
    var Se = pe.dyn_tree,
      Te = pe.stat_desc.static_tree,
      K = pe.stat_desc.has_stree,
      se = pe.stat_desc.elems,
      N,
      J,
      Be = -1,
      o;
    for (B.heap_len = 0, B.heap_max = v, N = 0; N < se; N++)
      Se[N * 2] !== 0
        ? ((B.heap[++B.heap_len] = Be = N), (B.depth[N] = 0))
        : (Se[N * 2 + 1] = 0);
    for (; B.heap_len < 2;)
      ((o = B.heap[++B.heap_len] = Be < 2 ? ++Be : 0),
        (Se[o * 2] = 1),
        (B.depth[o] = 0),
        B.opt_len--,
        K && (B.static_len -= Te[o * 2 + 1]));
    for (pe.max_code = Be, N = B.heap_len >> 1; N >= 1; N--) ve(B, Se, N);
    o = se;
    do
      ((N = B.heap[1]),
        (B.heap[1] = B.heap[B.heap_len--]),
        ve(B, Se, 1),
        (J = B.heap[1]),
        (B.heap[--B.heap_max] = N),
        (B.heap[--B.heap_max] = J),
        (Se[o * 2] = Se[N * 2] + Se[J * 2]),
        (B.depth[o] = (B.depth[N] >= B.depth[J] ? B.depth[N] : B.depth[J]) + 1),
        (Se[N * 2 + 1] = Se[J * 2 + 1] = o),
        (B.heap[1] = o++),
        ve(B, Se, 1));
    while (B.heap_len >= 2);
    ((B.heap[--B.heap_max] = B.heap[1]), _t(B, pe), ct(Se, Be, B.bl_count));
  }
  function Me(B, pe, Se) {
    var Te,
      K = -1,
      se,
      N = pe[1],
      J = 0,
      Be = 7,
      o = 4;
    for (
      N === 0 && ((Be = 138), (o = 3)), pe[(Se + 1) * 2 + 1] = 65535, Te = 0;
      Te <= Se;
      Te++
    )
      ((se = N),
        (N = pe[(Te + 1) * 2 + 1]),
        !(++J < Be && se === N) &&
          (J < o
            ? (B.bl_tree[se * 2] += J)
            : se !== 0
              ? (se !== K && B.bl_tree[se * 2]++, B.bl_tree[O * 2]++)
              : J <= 10
                ? B.bl_tree[R * 2]++
                : B.bl_tree[k * 2]++,
          (J = 0),
          (K = se),
          N === 0
            ? ((Be = 138), (o = 3))
            : se === N
              ? ((Be = 6), (o = 3))
              : ((Be = 7), (o = 4))));
  }
  function Ce(B, pe, Se) {
    var Te,
      K = -1,
      se,
      N = pe[1],
      J = 0,
      Be = 7,
      o = 4;
    for (N === 0 && ((Be = 138), (o = 3)), Te = 0; Te <= Se; Te++)
      if (((se = N), (N = pe[(Te + 1) * 2 + 1]), !(++J < Be && se === N))) {
        if (J < o)
          do je(B, se, B.bl_tree);
          while (--J !== 0);
        else
          se !== 0
            ? (se !== K && (je(B, se, B.bl_tree), J--),
              je(B, O, B.bl_tree),
              we(B, J - 3, 2))
            : J <= 10
              ? (je(B, R, B.bl_tree), we(B, J - 3, 3))
              : (je(B, k, B.bl_tree), we(B, J - 11, 7));
        ((J = 0),
          (K = se),
          N === 0
            ? ((Be = 138), (o = 3))
            : se === N
              ? ((Be = 6), (o = 3))
              : ((Be = 7), (o = 4)));
      }
  }
  function Ye(B) {
    var pe;
    for (
      Me(B, B.dyn_ltree, B.l_desc.max_code),
        Me(B, B.dyn_dtree, B.d_desc.max_code),
        j(B, B.bl_desc),
        pe = _ - 1;
      pe >= 3 && B.bl_tree[Z[pe] * 2 + 1] === 0;
      pe--
    );
    return ((B.opt_len += 3 * (pe + 1) + 5 + 5 + 4), pe);
  }
  function Ie(B, pe, Se, Te) {
    var K;
    for (
      we(B, pe - 257, 5), we(B, Se - 1, 5), we(B, Te - 4, 4), K = 0;
      K < Te;
      K++
    )
      we(B, B.bl_tree[Z[K] * 2 + 1], 3);
    (Ce(B, B.dyn_ltree, pe - 1), Ce(B, B.dyn_dtree, Se - 1));
  }
  function Je(B) {
    var pe = 4093624447,
      Se;
    for (Se = 0; Se <= 31; Se++, pe >>>= 1)
      if (pe & 1 && B.dyn_ltree[Se * 2] !== 0) return A;
    if (B.dyn_ltree[18] !== 0 || B.dyn_ltree[20] !== 0 || B.dyn_ltree[26] !== 0)
      return u;
    for (Se = 32; Se < s; Se++) if (B.dyn_ltree[Se * 2] !== 0) return u;
    return A;
  }
  var Oe = !1;
  function Re(B) {
    (Oe || (Ve(), (Oe = !0)),
      (B.l_desc = new te(B.dyn_ltree, Ee)),
      (B.d_desc = new te(B.dyn_dtree, H)),
      (B.bl_desc = new te(B.bl_tree, V)),
      (B.bi_buf = 0),
      (B.bi_valid = 0),
      bt(B));
  }
  function Fe(B, pe, Se, Te) {
    (we(B, (f << 1) + (Te ? 1 : 0), 3), Mt(B, pe, Se));
  }
  function He(B) {
    (we(B, r << 1, 3), je(B, C, ae), Ze(B));
  }
  function Ut(B, pe, Se, Te) {
    var K,
      se,
      N = 0;
    (B.level > 0
      ? (B.strm.data_type === p && (B.strm.data_type = Je(B)),
        j(B, B.l_desc),
        j(B, B.d_desc),
        (N = Ye(B)),
        (K = (B.opt_len + 3 + 7) >>> 3),
        (se = (B.static_len + 3 + 7) >>> 3),
        se <= K && (K = se))
      : (K = se = Se + 5),
      Se + 4 <= K && pe !== -1
        ? Fe(B, pe, Se, Te)
        : B.strategy === E || se === K
          ? (we(B, (r << 1) + (Te ? 1 : 0), 3), ne(B, ae, fe))
          : (we(B, (c << 1) + (Te ? 1 : 0), 3),
            Ie(B, B.l_desc.max_code + 1, B.d_desc.max_code + 1, N + 1),
            ne(B, B.dyn_ltree, B.dyn_dtree)),
      bt(B),
      Te && zt(B));
  }
  function Jt(B, pe, Se) {
    return (
      (B.pending_buf[B.d_buf + B.last_lit * 2] = (pe >>> 8) & 255),
      (B.pending_buf[B.d_buf + B.last_lit * 2 + 1] = pe & 255),
      (B.pending_buf[B.l_buf + B.last_lit] = Se & 255),
      B.last_lit++,
      pe === 0
        ? B.dyn_ltree[Se * 2]++
        : (B.matches++,
          pe--,
          B.dyn_ltree[(Y[Se] + s + 1) * 2]++,
          B.dyn_dtree[_e(pe) * 2]++),
      B.last_lit === B.lit_bufsize - 1
    );
  }
  return (
    (Un._tr_init = Re),
    (Un._tr_stored_block = Fe),
    (Un._tr_flush_block = Ut),
    (Un._tr_tally = Jt),
    (Un._tr_align = He),
    Un
  );
}
var to, C1;
function Cd() {
  if (C1) return to;
  C1 = 1;
  function m(E, A, u, p) {
    for (
      var M = (E & 65535) | 0, f = ((E >>> 16) & 65535) | 0, r = 0;
      u !== 0;
    ) {
      ((r = u > 2e3 ? 2e3 : u), (u -= r));
      do ((M = (M + A[p++]) | 0), (f = (f + M) | 0));
      while (--r);
      ((M %= 65521), (f %= 65521));
    }
    return M | (f << 16) | 0;
  }
  return ((to = m), to);
}
var ao, D1;
function Dd() {
  if (D1) return ao;
  D1 = 1;
  function m() {
    for (var u, p = [], M = 0; M < 256; M++) {
      u = M;
      for (var f = 0; f < 8; f++) u = u & 1 ? 3988292384 ^ (u >>> 1) : u >>> 1;
      p[M] = u;
    }
    return p;
  }
  var E = m();
  function A(u, p, M, f) {
    var r = E,
      c = f + M;
    u ^= -1;
    for (var d = f; d < c; d++) u = (u >>> 8) ^ r[(u ^ p[d]) & 255];
    return u ^ -1;
  }
  return ((ao = A), ao);
}
var no, j1;
function xo() {
  return (
    j1 ||
      ((j1 = 1),
      (no = {
        2: "need dictionary",
        1: "stream end",
        0: "",
        "-1": "file error",
        "-2": "stream error",
        "-3": "data error",
        "-4": "insufficient memory",
        "-5": "buffer error",
        "-6": "incompatible version",
      })),
    no
  );
}
var O1;
function Wv() {
  if (O1) return za;
  O1 = 1;
  var m = bn(),
    E = $v(),
    A = Cd(),
    u = Dd(),
    p = xo(),
    M = 0,
    f = 1,
    r = 3,
    c = 4,
    d = 5,
    x = 0,
    h = 1,
    s = -2,
    y = -3,
    S = -5,
    _ = -1,
    v = 1,
    w = 2,
    z = 3,
    b = 4,
    C = 0,
    O = 2,
    R = 8,
    k = 9,
    U = 15,
    Q = 8,
    X = 29,
    Z = 256,
    re = Z + 1 + X,
    ae = 30,
    fe = 19,
    he = 2 * re + 1,
    Y = 15,
    W = 3,
    $ = 258,
    le = $ + W + 1,
    Ee = 32,
    H = 42,
    V = 69,
    te = 73,
    _e = 91,
    xe = 103,
    we = 113,
    je = 666,
    Ge = 1,
    Ze = 2,
    _t = 3,
    ct = 4,
    Ve = 3;
  function bt(o, ce) {
    return ((o.msg = p[ce]), ce);
  }
  function zt(o) {
    return (o << 1) - (o > 4 ? 9 : 0);
  }
  function Mt(o) {
    for (var ce = o.length; --ce >= 0;) o[ce] = 0;
  }
  function ye(o) {
    var ce = o.state,
      ee = ce.pending;
    (ee > o.avail_out && (ee = o.avail_out),
      ee !== 0 &&
        (m.arraySet(o.output, ce.pending_buf, ce.pending_out, ee, o.next_out),
        (o.next_out += ee),
        (ce.pending_out += ee),
        (o.total_out += ee),
        (o.avail_out -= ee),
        (ce.pending -= ee),
        ce.pending === 0 && (ce.pending_out = 0)));
  }
  function ve(o, ce) {
    (E._tr_flush_block(
      o,
      o.block_start >= 0 ? o.block_start : -1,
      o.strstart - o.block_start,
      ce,
    ),
      (o.block_start = o.strstart),
      ye(o.strm));
  }
  function ne(o, ce) {
    o.pending_buf[o.pending++] = ce;
  }
  function j(o, ce) {
    ((o.pending_buf[o.pending++] = (ce >>> 8) & 255),
      (o.pending_buf[o.pending++] = ce & 255));
  }
  function Me(o, ce, ee, T) {
    var G = o.avail_in;
    return (
      G > T && (G = T),
      G === 0
        ? 0
        : ((o.avail_in -= G),
          m.arraySet(ce, o.input, o.next_in, G, ee),
          o.state.wrap === 1
            ? (o.adler = A(o.adler, ce, G, ee))
            : o.state.wrap === 2 && (o.adler = u(o.adler, ce, G, ee)),
          (o.next_in += G),
          (o.total_in += G),
          G)
    );
  }
  function Ce(o, ce) {
    var ee = o.max_chain_length,
      T = o.strstart,
      G,
      I,
      Ne = o.prev_length,
      ze = o.nice_match,
      Ae = o.strstart > o.w_size - le ? o.strstart - (o.w_size - le) : 0,
      Ue = o.window,
      pt = o.w_mask,
      ot = o.prev,
      We = o.strstart + $,
      St = Ue[T + Ne - 1],
      Ot = Ue[T + Ne];
    (o.prev_length >= o.good_match && (ee >>= 2),
      ze > o.lookahead && (ze = o.lookahead));
    do
      if (
        ((G = ce),
        !(
          Ue[G + Ne] !== Ot ||
          Ue[G + Ne - 1] !== St ||
          Ue[G] !== Ue[T] ||
          Ue[++G] !== Ue[T + 1]
        ))
      ) {
        ((T += 2), G++);
        do;
        while (
          Ue[++T] === Ue[++G] &&
          Ue[++T] === Ue[++G] &&
          Ue[++T] === Ue[++G] &&
          Ue[++T] === Ue[++G] &&
          Ue[++T] === Ue[++G] &&
          Ue[++T] === Ue[++G] &&
          Ue[++T] === Ue[++G] &&
          Ue[++T] === Ue[++G] &&
          T < We
        );
        if (((I = $ - (We - T)), (T = We - $), I > Ne)) {
          if (((o.match_start = ce), (Ne = I), I >= ze)) break;
          ((St = Ue[T + Ne - 1]), (Ot = Ue[T + Ne]));
        }
      }
    while ((ce = ot[ce & pt]) > Ae && --ee !== 0);
    return Ne <= o.lookahead ? Ne : o.lookahead;
  }
  function Ye(o) {
    var ce = o.w_size,
      ee,
      T,
      G,
      I,
      Ne;
    do {
      if (
        ((I = o.window_size - o.lookahead - o.strstart),
        o.strstart >= ce + (ce - le))
      ) {
        (m.arraySet(o.window, o.window, ce, ce, 0),
          (o.match_start -= ce),
          (o.strstart -= ce),
          (o.block_start -= ce),
          (T = o.hash_size),
          (ee = T));
        do ((G = o.head[--ee]), (o.head[ee] = G >= ce ? G - ce : 0));
        while (--T);
        ((T = ce), (ee = T));
        do ((G = o.prev[--ee]), (o.prev[ee] = G >= ce ? G - ce : 0));
        while (--T);
        I += ce;
      }
      if (o.strm.avail_in === 0) break;
      if (
        ((T = Me(o.strm, o.window, o.strstart + o.lookahead, I)),
        (o.lookahead += T),
        o.lookahead + o.insert >= W)
      )
        for (
          Ne = o.strstart - o.insert,
            o.ins_h = o.window[Ne],
            o.ins_h =
              ((o.ins_h << o.hash_shift) ^ o.window[Ne + 1]) & o.hash_mask;
          o.insert &&
          ((o.ins_h =
            ((o.ins_h << o.hash_shift) ^ o.window[Ne + W - 1]) & o.hash_mask),
          (o.prev[Ne & o.w_mask] = o.head[o.ins_h]),
          (o.head[o.ins_h] = Ne),
          Ne++,
          o.insert--,
          !(o.lookahead + o.insert < W));
        );
    } while (o.lookahead < le && o.strm.avail_in !== 0);
  }
  function Ie(o, ce) {
    var ee = 65535;
    for (ee > o.pending_buf_size - 5 && (ee = o.pending_buf_size - 5); ;) {
      if (o.lookahead <= 1) {
        if ((Ye(o), o.lookahead === 0 && ce === M)) return Ge;
        if (o.lookahead === 0) break;
      }
      ((o.strstart += o.lookahead), (o.lookahead = 0));
      var T = o.block_start + ee;
      if (
        ((o.strstart === 0 || o.strstart >= T) &&
          ((o.lookahead = o.strstart - T),
          (o.strstart = T),
          ve(o, !1),
          o.strm.avail_out === 0)) ||
        (o.strstart - o.block_start >= o.w_size - le &&
          (ve(o, !1), o.strm.avail_out === 0))
      )
        return Ge;
    }
    return (
      (o.insert = 0),
      ce === c
        ? (ve(o, !0), o.strm.avail_out === 0 ? _t : ct)
        : (o.strstart > o.block_start && (ve(o, !1), o.strm.avail_out === 0),
          Ge)
    );
  }
  function Je(o, ce) {
    for (var ee, T; ;) {
      if (o.lookahead < le) {
        if ((Ye(o), o.lookahead < le && ce === M)) return Ge;
        if (o.lookahead === 0) break;
      }
      if (
        ((ee = 0),
        o.lookahead >= W &&
          ((o.ins_h =
            ((o.ins_h << o.hash_shift) ^ o.window[o.strstart + W - 1]) &
            o.hash_mask),
          (ee = o.prev[o.strstart & o.w_mask] = o.head[o.ins_h]),
          (o.head[o.ins_h] = o.strstart)),
        ee !== 0 &&
          o.strstart - ee <= o.w_size - le &&
          (o.match_length = Ce(o, ee)),
        o.match_length >= W)
      )
        if (
          ((T = E._tr_tally(o, o.strstart - o.match_start, o.match_length - W)),
          (o.lookahead -= o.match_length),
          o.match_length <= o.max_lazy_match && o.lookahead >= W)
        ) {
          o.match_length--;
          do
            (o.strstart++,
              (o.ins_h =
                ((o.ins_h << o.hash_shift) ^ o.window[o.strstart + W - 1]) &
                o.hash_mask),
              (ee = o.prev[o.strstart & o.w_mask] = o.head[o.ins_h]),
              (o.head[o.ins_h] = o.strstart));
          while (--o.match_length !== 0);
          o.strstart++;
        } else
          ((o.strstart += o.match_length),
            (o.match_length = 0),
            (o.ins_h = o.window[o.strstart]),
            (o.ins_h =
              ((o.ins_h << o.hash_shift) ^ o.window[o.strstart + 1]) &
              o.hash_mask));
      else
        ((T = E._tr_tally(o, 0, o.window[o.strstart])),
          o.lookahead--,
          o.strstart++);
      if (T && (ve(o, !1), o.strm.avail_out === 0)) return Ge;
    }
    return (
      (o.insert = o.strstart < W - 1 ? o.strstart : W - 1),
      ce === c
        ? (ve(o, !0), o.strm.avail_out === 0 ? _t : ct)
        : o.last_lit && (ve(o, !1), o.strm.avail_out === 0)
          ? Ge
          : Ze
    );
  }
  function Oe(o, ce) {
    for (var ee, T, G; ;) {
      if (o.lookahead < le) {
        if ((Ye(o), o.lookahead < le && ce === M)) return Ge;
        if (o.lookahead === 0) break;
      }
      if (
        ((ee = 0),
        o.lookahead >= W &&
          ((o.ins_h =
            ((o.ins_h << o.hash_shift) ^ o.window[o.strstart + W - 1]) &
            o.hash_mask),
          (ee = o.prev[o.strstart & o.w_mask] = o.head[o.ins_h]),
          (o.head[o.ins_h] = o.strstart)),
        (o.prev_length = o.match_length),
        (o.prev_match = o.match_start),
        (o.match_length = W - 1),
        ee !== 0 &&
          o.prev_length < o.max_lazy_match &&
          o.strstart - ee <= o.w_size - le &&
          ((o.match_length = Ce(o, ee)),
          o.match_length <= 5 &&
            (o.strategy === v ||
              (o.match_length === W && o.strstart - o.match_start > 4096)) &&
            (o.match_length = W - 1)),
        o.prev_length >= W && o.match_length <= o.prev_length)
      ) {
        ((G = o.strstart + o.lookahead - W),
          (T = E._tr_tally(
            o,
            o.strstart - 1 - o.prev_match,
            o.prev_length - W,
          )),
          (o.lookahead -= o.prev_length - 1),
          (o.prev_length -= 2));
        do
          ++o.strstart <= G &&
            ((o.ins_h =
              ((o.ins_h << o.hash_shift) ^ o.window[o.strstart + W - 1]) &
              o.hash_mask),
            (ee = o.prev[o.strstart & o.w_mask] = o.head[o.ins_h]),
            (o.head[o.ins_h] = o.strstart));
        while (--o.prev_length !== 0);
        if (
          ((o.match_available = 0),
          (o.match_length = W - 1),
          o.strstart++,
          T && (ve(o, !1), o.strm.avail_out === 0))
        )
          return Ge;
      } else if (o.match_available) {
        if (
          ((T = E._tr_tally(o, 0, o.window[o.strstart - 1])),
          T && ve(o, !1),
          o.strstart++,
          o.lookahead--,
          o.strm.avail_out === 0)
        )
          return Ge;
      } else ((o.match_available = 1), o.strstart++, o.lookahead--);
    }
    return (
      o.match_available &&
        ((T = E._tr_tally(o, 0, o.window[o.strstart - 1])),
        (o.match_available = 0)),
      (o.insert = o.strstart < W - 1 ? o.strstart : W - 1),
      ce === c
        ? (ve(o, !0), o.strm.avail_out === 0 ? _t : ct)
        : o.last_lit && (ve(o, !1), o.strm.avail_out === 0)
          ? Ge
          : Ze
    );
  }
  function Re(o, ce) {
    for (var ee, T, G, I, Ne = o.window; ;) {
      if (o.lookahead <= $) {
        if ((Ye(o), o.lookahead <= $ && ce === M)) return Ge;
        if (o.lookahead === 0) break;
      }
      if (
        ((o.match_length = 0),
        o.lookahead >= W &&
          o.strstart > 0 &&
          ((G = o.strstart - 1),
          (T = Ne[G]),
          T === Ne[++G] && T === Ne[++G] && T === Ne[++G]))
      ) {
        I = o.strstart + $;
        do;
        while (
          T === Ne[++G] &&
          T === Ne[++G] &&
          T === Ne[++G] &&
          T === Ne[++G] &&
          T === Ne[++G] &&
          T === Ne[++G] &&
          T === Ne[++G] &&
          T === Ne[++G] &&
          G < I
        );
        ((o.match_length = $ - (I - G)),
          o.match_length > o.lookahead && (o.match_length = o.lookahead));
      }
      if (
        (o.match_length >= W
          ? ((ee = E._tr_tally(o, 1, o.match_length - W)),
            (o.lookahead -= o.match_length),
            (o.strstart += o.match_length),
            (o.match_length = 0))
          : ((ee = E._tr_tally(o, 0, o.window[o.strstart])),
            o.lookahead--,
            o.strstart++),
        ee && (ve(o, !1), o.strm.avail_out === 0))
      )
        return Ge;
    }
    return (
      (o.insert = 0),
      ce === c
        ? (ve(o, !0), o.strm.avail_out === 0 ? _t : ct)
        : o.last_lit && (ve(o, !1), o.strm.avail_out === 0)
          ? Ge
          : Ze
    );
  }
  function Fe(o, ce) {
    for (var ee; ;) {
      if (o.lookahead === 0 && (Ye(o), o.lookahead === 0)) {
        if (ce === M) return Ge;
        break;
      }
      if (
        ((o.match_length = 0),
        (ee = E._tr_tally(o, 0, o.window[o.strstart])),
        o.lookahead--,
        o.strstart++,
        ee && (ve(o, !1), o.strm.avail_out === 0))
      )
        return Ge;
    }
    return (
      (o.insert = 0),
      ce === c
        ? (ve(o, !0), o.strm.avail_out === 0 ? _t : ct)
        : o.last_lit && (ve(o, !1), o.strm.avail_out === 0)
          ? Ge
          : Ze
    );
  }
  function He(o, ce, ee, T, G) {
    ((this.good_length = o),
      (this.max_lazy = ce),
      (this.nice_length = ee),
      (this.max_chain = T),
      (this.func = G));
  }
  var Ut;
  Ut = [
    new He(0, 0, 0, 0, Ie),
    new He(4, 4, 8, 4, Je),
    new He(4, 5, 16, 8, Je),
    new He(4, 6, 32, 32, Je),
    new He(4, 4, 16, 16, Oe),
    new He(8, 16, 32, 32, Oe),
    new He(8, 16, 128, 128, Oe),
    new He(8, 32, 128, 256, Oe),
    new He(32, 128, 258, 1024, Oe),
    new He(32, 258, 258, 4096, Oe),
  ];
  function Jt(o) {
    ((o.window_size = 2 * o.w_size),
      Mt(o.head),
      (o.max_lazy_match = Ut[o.level].max_lazy),
      (o.good_match = Ut[o.level].good_length),
      (o.nice_match = Ut[o.level].nice_length),
      (o.max_chain_length = Ut[o.level].max_chain),
      (o.strstart = 0),
      (o.block_start = 0),
      (o.lookahead = 0),
      (o.insert = 0),
      (o.match_length = o.prev_length = W - 1),
      (o.match_available = 0),
      (o.ins_h = 0));
  }
  function B() {
    ((this.strm = null),
      (this.status = 0),
      (this.pending_buf = null),
      (this.pending_buf_size = 0),
      (this.pending_out = 0),
      (this.pending = 0),
      (this.wrap = 0),
      (this.gzhead = null),
      (this.gzindex = 0),
      (this.method = R),
      (this.last_flush = -1),
      (this.w_size = 0),
      (this.w_bits = 0),
      (this.w_mask = 0),
      (this.window = null),
      (this.window_size = 0),
      (this.prev = null),
      (this.head = null),
      (this.ins_h = 0),
      (this.hash_size = 0),
      (this.hash_bits = 0),
      (this.hash_mask = 0),
      (this.hash_shift = 0),
      (this.block_start = 0),
      (this.match_length = 0),
      (this.prev_match = 0),
      (this.match_available = 0),
      (this.strstart = 0),
      (this.match_start = 0),
      (this.lookahead = 0),
      (this.prev_length = 0),
      (this.max_chain_length = 0),
      (this.max_lazy_match = 0),
      (this.level = 0),
      (this.strategy = 0),
      (this.good_match = 0),
      (this.nice_match = 0),
      (this.dyn_ltree = new m.Buf16(he * 2)),
      (this.dyn_dtree = new m.Buf16((2 * ae + 1) * 2)),
      (this.bl_tree = new m.Buf16((2 * fe + 1) * 2)),
      Mt(this.dyn_ltree),
      Mt(this.dyn_dtree),
      Mt(this.bl_tree),
      (this.l_desc = null),
      (this.d_desc = null),
      (this.bl_desc = null),
      (this.bl_count = new m.Buf16(Y + 1)),
      (this.heap = new m.Buf16(2 * re + 1)),
      Mt(this.heap),
      (this.heap_len = 0),
      (this.heap_max = 0),
      (this.depth = new m.Buf16(2 * re + 1)),
      Mt(this.depth),
      (this.l_buf = 0),
      (this.lit_bufsize = 0),
      (this.last_lit = 0),
      (this.d_buf = 0),
      (this.opt_len = 0),
      (this.static_len = 0),
      (this.matches = 0),
      (this.insert = 0),
      (this.bi_buf = 0),
      (this.bi_valid = 0));
  }
  function pe(o) {
    var ce;
    return !o || !o.state
      ? bt(o, s)
      : ((o.total_in = o.total_out = 0),
        (o.data_type = O),
        (ce = o.state),
        (ce.pending = 0),
        (ce.pending_out = 0),
        ce.wrap < 0 && (ce.wrap = -ce.wrap),
        (ce.status = ce.wrap ? H : we),
        (o.adler = ce.wrap === 2 ? 0 : 1),
        (ce.last_flush = M),
        E._tr_init(ce),
        x);
  }
  function Se(o) {
    var ce = pe(o);
    return (ce === x && Jt(o.state), ce);
  }
  function Te(o, ce) {
    return !o || !o.state || o.state.wrap !== 2
      ? s
      : ((o.state.gzhead = ce), x);
  }
  function K(o, ce, ee, T, G, I) {
    if (!o) return s;
    var Ne = 1;
    if (
      (ce === _ && (ce = 6),
      T < 0 ? ((Ne = 0), (T = -T)) : T > 15 && ((Ne = 2), (T -= 16)),
      G < 1 ||
        G > k ||
        ee !== R ||
        T < 8 ||
        T > 15 ||
        ce < 0 ||
        ce > 9 ||
        I < 0 ||
        I > b)
    )
      return bt(o, s);
    T === 8 && (T = 9);
    var ze = new B();
    return (
      (o.state = ze),
      (ze.strm = o),
      (ze.wrap = Ne),
      (ze.gzhead = null),
      (ze.w_bits = T),
      (ze.w_size = 1 << ze.w_bits),
      (ze.w_mask = ze.w_size - 1),
      (ze.hash_bits = G + 7),
      (ze.hash_size = 1 << ze.hash_bits),
      (ze.hash_mask = ze.hash_size - 1),
      (ze.hash_shift = ~~((ze.hash_bits + W - 1) / W)),
      (ze.window = new m.Buf8(ze.w_size * 2)),
      (ze.head = new m.Buf16(ze.hash_size)),
      (ze.prev = new m.Buf16(ze.w_size)),
      (ze.lit_bufsize = 1 << (G + 6)),
      (ze.pending_buf_size = ze.lit_bufsize * 4),
      (ze.pending_buf = new m.Buf8(ze.pending_buf_size)),
      (ze.d_buf = 1 * ze.lit_bufsize),
      (ze.l_buf = 3 * ze.lit_bufsize),
      (ze.level = ce),
      (ze.strategy = I),
      (ze.method = ee),
      Se(o)
    );
  }
  function se(o, ce) {
    return K(o, ce, R, U, Q, C);
  }
  function N(o, ce) {
    var ee, T, G, I;
    if (!o || !o.state || ce > d || ce < 0) return o ? bt(o, s) : s;
    if (
      ((T = o.state),
      !o.output ||
        (!o.input && o.avail_in !== 0) ||
        (T.status === je && ce !== c))
    )
      return bt(o, o.avail_out === 0 ? S : s);
    if (
      ((T.strm = o), (ee = T.last_flush), (T.last_flush = ce), T.status === H)
    )
      if (T.wrap === 2)
        ((o.adler = 0),
          ne(T, 31),
          ne(T, 139),
          ne(T, 8),
          T.gzhead
            ? (ne(
                T,
                (T.gzhead.text ? 1 : 0) +
                  (T.gzhead.hcrc ? 2 : 0) +
                  (T.gzhead.extra ? 4 : 0) +
                  (T.gzhead.name ? 8 : 0) +
                  (T.gzhead.comment ? 16 : 0),
              ),
              ne(T, T.gzhead.time & 255),
              ne(T, (T.gzhead.time >> 8) & 255),
              ne(T, (T.gzhead.time >> 16) & 255),
              ne(T, (T.gzhead.time >> 24) & 255),
              ne(T, T.level === 9 ? 2 : T.strategy >= w || T.level < 2 ? 4 : 0),
              ne(T, T.gzhead.os & 255),
              T.gzhead.extra &&
                T.gzhead.extra.length &&
                (ne(T, T.gzhead.extra.length & 255),
                ne(T, (T.gzhead.extra.length >> 8) & 255)),
              T.gzhead.hcrc &&
                (o.adler = u(o.adler, T.pending_buf, T.pending, 0)),
              (T.gzindex = 0),
              (T.status = V))
            : (ne(T, 0),
              ne(T, 0),
              ne(T, 0),
              ne(T, 0),
              ne(T, 0),
              ne(T, T.level === 9 ? 2 : T.strategy >= w || T.level < 2 ? 4 : 0),
              ne(T, Ve),
              (T.status = we)));
      else {
        var Ne = (R + ((T.w_bits - 8) << 4)) << 8,
          ze = -1;
        (T.strategy >= w || T.level < 2
          ? (ze = 0)
          : T.level < 6
            ? (ze = 1)
            : T.level === 6
              ? (ze = 2)
              : (ze = 3),
          (Ne |= ze << 6),
          T.strstart !== 0 && (Ne |= Ee),
          (Ne += 31 - (Ne % 31)),
          (T.status = we),
          j(T, Ne),
          T.strstart !== 0 && (j(T, o.adler >>> 16), j(T, o.adler & 65535)),
          (o.adler = 1));
      }
    if (T.status === V)
      if (T.gzhead.extra) {
        for (
          G = T.pending;
          T.gzindex < (T.gzhead.extra.length & 65535) &&
          !(
            T.pending === T.pending_buf_size &&
            (T.gzhead.hcrc &&
              T.pending > G &&
              (o.adler = u(o.adler, T.pending_buf, T.pending - G, G)),
            ye(o),
            (G = T.pending),
            T.pending === T.pending_buf_size)
          );
        )
          (ne(T, T.gzhead.extra[T.gzindex] & 255), T.gzindex++);
        (T.gzhead.hcrc &&
          T.pending > G &&
          (o.adler = u(o.adler, T.pending_buf, T.pending - G, G)),
          T.gzindex === T.gzhead.extra.length &&
            ((T.gzindex = 0), (T.status = te)));
      } else T.status = te;
    if (T.status === te)
      if (T.gzhead.name) {
        G = T.pending;
        do {
          if (
            T.pending === T.pending_buf_size &&
            (T.gzhead.hcrc &&
              T.pending > G &&
              (o.adler = u(o.adler, T.pending_buf, T.pending - G, G)),
            ye(o),
            (G = T.pending),
            T.pending === T.pending_buf_size)
          ) {
            I = 1;
            break;
          }
          (T.gzindex < T.gzhead.name.length
            ? (I = T.gzhead.name.charCodeAt(T.gzindex++) & 255)
            : (I = 0),
            ne(T, I));
        } while (I !== 0);
        (T.gzhead.hcrc &&
          T.pending > G &&
          (o.adler = u(o.adler, T.pending_buf, T.pending - G, G)),
          I === 0 && ((T.gzindex = 0), (T.status = _e)));
      } else T.status = _e;
    if (T.status === _e)
      if (T.gzhead.comment) {
        G = T.pending;
        do {
          if (
            T.pending === T.pending_buf_size &&
            (T.gzhead.hcrc &&
              T.pending > G &&
              (o.adler = u(o.adler, T.pending_buf, T.pending - G, G)),
            ye(o),
            (G = T.pending),
            T.pending === T.pending_buf_size)
          ) {
            I = 1;
            break;
          }
          (T.gzindex < T.gzhead.comment.length
            ? (I = T.gzhead.comment.charCodeAt(T.gzindex++) & 255)
            : (I = 0),
            ne(T, I));
        } while (I !== 0);
        (T.gzhead.hcrc &&
          T.pending > G &&
          (o.adler = u(o.adler, T.pending_buf, T.pending - G, G)),
          I === 0 && (T.status = xe));
      } else T.status = xe;
    if (
      (T.status === xe &&
        (T.gzhead.hcrc
          ? (T.pending + 2 > T.pending_buf_size && ye(o),
            T.pending + 2 <= T.pending_buf_size &&
              (ne(T, o.adler & 255),
              ne(T, (o.adler >> 8) & 255),
              (o.adler = 0),
              (T.status = we)))
          : (T.status = we)),
      T.pending !== 0)
    ) {
      if ((ye(o), o.avail_out === 0)) return ((T.last_flush = -1), x);
    } else if (o.avail_in === 0 && zt(ce) <= zt(ee) && ce !== c)
      return bt(o, S);
    if (T.status === je && o.avail_in !== 0) return bt(o, S);
    if (
      o.avail_in !== 0 ||
      T.lookahead !== 0 ||
      (ce !== M && T.status !== je)
    ) {
      var Ae =
        T.strategy === w
          ? Fe(T, ce)
          : T.strategy === z
            ? Re(T, ce)
            : Ut[T.level].func(T, ce);
      if (((Ae === _t || Ae === ct) && (T.status = je), Ae === Ge || Ae === _t))
        return (o.avail_out === 0 && (T.last_flush = -1), x);
      if (
        Ae === Ze &&
        (ce === f
          ? E._tr_align(T)
          : ce !== d &&
            (E._tr_stored_block(T, 0, 0, !1),
            ce === r &&
              (Mt(T.head),
              T.lookahead === 0 &&
                ((T.strstart = 0), (T.block_start = 0), (T.insert = 0)))),
        ye(o),
        o.avail_out === 0)
      )
        return ((T.last_flush = -1), x);
    }
    return ce !== c
      ? x
      : T.wrap <= 0
        ? h
        : (T.wrap === 2
            ? (ne(T, o.adler & 255),
              ne(T, (o.adler >> 8) & 255),
              ne(T, (o.adler >> 16) & 255),
              ne(T, (o.adler >> 24) & 255),
              ne(T, o.total_in & 255),
              ne(T, (o.total_in >> 8) & 255),
              ne(T, (o.total_in >> 16) & 255),
              ne(T, (o.total_in >> 24) & 255))
            : (j(T, o.adler >>> 16), j(T, o.adler & 65535)),
          ye(o),
          T.wrap > 0 && (T.wrap = -T.wrap),
          T.pending !== 0 ? x : h);
  }
  function J(o) {
    var ce;
    return !o || !o.state
      ? s
      : ((ce = o.state.status),
        ce !== H &&
        ce !== V &&
        ce !== te &&
        ce !== _e &&
        ce !== xe &&
        ce !== we &&
        ce !== je
          ? bt(o, s)
          : ((o.state = null), ce === we ? bt(o, y) : x));
  }
  function Be(o, ce) {
    var ee = ce.length,
      T,
      G,
      I,
      Ne,
      ze,
      Ae,
      Ue,
      pt;
    if (
      !o ||
      !o.state ||
      ((T = o.state),
      (Ne = T.wrap),
      Ne === 2 || (Ne === 1 && T.status !== H) || T.lookahead)
    )
      return s;
    for (
      Ne === 1 && (o.adler = A(o.adler, ce, ee, 0)),
        T.wrap = 0,
        ee >= T.w_size &&
          (Ne === 0 &&
            (Mt(T.head), (T.strstart = 0), (T.block_start = 0), (T.insert = 0)),
          (pt = new m.Buf8(T.w_size)),
          m.arraySet(pt, ce, ee - T.w_size, T.w_size, 0),
          (ce = pt),
          (ee = T.w_size)),
        ze = o.avail_in,
        Ae = o.next_in,
        Ue = o.input,
        o.avail_in = ee,
        o.next_in = 0,
        o.input = ce,
        Ye(T);
      T.lookahead >= W;
    ) {
      ((G = T.strstart), (I = T.lookahead - (W - 1)));
      do
        ((T.ins_h =
          ((T.ins_h << T.hash_shift) ^ T.window[G + W - 1]) & T.hash_mask),
          (T.prev[G & T.w_mask] = T.head[T.ins_h]),
          (T.head[T.ins_h] = G),
          G++);
      while (--I);
      ((T.strstart = G), (T.lookahead = W - 1), Ye(T));
    }
    return (
      (T.strstart += T.lookahead),
      (T.block_start = T.strstart),
      (T.insert = T.lookahead),
      (T.lookahead = 0),
      (T.match_length = T.prev_length = W - 1),
      (T.match_available = 0),
      (o.next_in = Ae),
      (o.input = Ue),
      (o.avail_in = ze),
      (T.wrap = Ne),
      x
    );
  }
  return (
    (za.deflateInit = se),
    (za.deflateInit2 = K),
    (za.deflateReset = Se),
    (za.deflateResetKeep = pe),
    (za.deflateSetHeader = Te),
    (za.deflate = N),
    (za.deflateEnd = J),
    (za.deflateSetDictionary = Be),
    (za.deflateInfo = "pako deflate (from Nodeca project)"),
    za
  );
}
var Ln = {},
  B1;
function jd() {
  if (B1) return Ln;
  B1 = 1;
  var m = bn(),
    E = !0,
    A = !0;
  try {
    String.fromCharCode.apply(null, [0]);
  } catch {
    E = !1;
  }
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch {
    A = !1;
  }
  for (var u = new m.Buf8(256), p = 0; p < 256; p++)
    u[p] =
      p >= 252
        ? 6
        : p >= 248
          ? 5
          : p >= 240
            ? 4
            : p >= 224
              ? 3
              : p >= 192
                ? 2
                : 1;
  ((u[254] = u[254] = 1),
    (Ln.string2buf = function (f) {
      var r,
        c,
        d,
        x,
        h,
        s = f.length,
        y = 0;
      for (x = 0; x < s; x++)
        ((c = f.charCodeAt(x)),
          (c & 64512) === 55296 &&
            x + 1 < s &&
            ((d = f.charCodeAt(x + 1)),
            (d & 64512) === 56320 &&
              ((c = 65536 + ((c - 55296) << 10) + (d - 56320)), x++)),
          (y += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4));
      for (r = new m.Buf8(y), h = 0, x = 0; h < y; x++)
        ((c = f.charCodeAt(x)),
          (c & 64512) === 55296 &&
            x + 1 < s &&
            ((d = f.charCodeAt(x + 1)),
            (d & 64512) === 56320 &&
              ((c = 65536 + ((c - 55296) << 10) + (d - 56320)), x++)),
          c < 128
            ? (r[h++] = c)
            : c < 2048
              ? ((r[h++] = 192 | (c >>> 6)), (r[h++] = 128 | (c & 63)))
              : c < 65536
                ? ((r[h++] = 224 | (c >>> 12)),
                  (r[h++] = 128 | ((c >>> 6) & 63)),
                  (r[h++] = 128 | (c & 63)))
                : ((r[h++] = 240 | (c >>> 18)),
                  (r[h++] = 128 | ((c >>> 12) & 63)),
                  (r[h++] = 128 | ((c >>> 6) & 63)),
                  (r[h++] = 128 | (c & 63))));
      return r;
    }));
  function M(f, r) {
    if (r < 65534 && ((f.subarray && A) || (!f.subarray && E)))
      return String.fromCharCode.apply(null, m.shrinkBuf(f, r));
    for (var c = "", d = 0; d < r; d++) c += String.fromCharCode(f[d]);
    return c;
  }
  return (
    (Ln.buf2binstring = function (f) {
      return M(f, f.length);
    }),
    (Ln.binstring2buf = function (f) {
      for (var r = new m.Buf8(f.length), c = 0, d = r.length; c < d; c++)
        r[c] = f.charCodeAt(c);
      return r;
    }),
    (Ln.buf2string = function (f, r) {
      var c,
        d,
        x,
        h,
        s = r || f.length,
        y = new Array(s * 2);
      for (d = 0, c = 0; c < s;) {
        if (((x = f[c++]), x < 128)) {
          y[d++] = x;
          continue;
        }
        if (((h = u[x]), h > 4)) {
          ((y[d++] = 65533), (c += h - 1));
          continue;
        }
        for (x &= h === 2 ? 31 : h === 3 ? 15 : 7; h > 1 && c < s;)
          ((x = (x << 6) | (f[c++] & 63)), h--);
        if (h > 1) {
          y[d++] = 65533;
          continue;
        }
        x < 65536
          ? (y[d++] = x)
          : ((x -= 65536),
            (y[d++] = 55296 | ((x >> 10) & 1023)),
            (y[d++] = 56320 | (x & 1023)));
      }
      return M(y, d);
    }),
    (Ln.utf8border = function (f, r) {
      var c;
      for (
        r = r || f.length, r > f.length && (r = f.length), c = r - 1;
        c >= 0 && (f[c] & 192) === 128;
      )
        c--;
      return c < 0 || c === 0 ? r : c + u[f[c]] > r ? c : r;
    }),
    Ln
  );
}
var lo, R1;
function Od() {
  if (R1) return lo;
  R1 = 1;
  function m() {
    ((this.input = null),
      (this.next_in = 0),
      (this.avail_in = 0),
      (this.total_in = 0),
      (this.output = null),
      (this.next_out = 0),
      (this.avail_out = 0),
      (this.total_out = 0),
      (this.msg = ""),
      (this.state = null),
      (this.data_type = 2),
      (this.adler = 0));
  }
  return ((lo = m), lo);
}
var k1;
function Iv() {
  if (k1) return zl;
  k1 = 1;
  var m = Wv(),
    E = bn(),
    A = jd(),
    u = xo(),
    p = Od(),
    M = Object.prototype.toString,
    f = 0,
    r = 4,
    c = 0,
    d = 1,
    x = 2,
    h = -1,
    s = 0,
    y = 8;
  function S(z) {
    if (!(this instanceof S)) return new S(z);
    this.options = E.assign(
      {
        level: h,
        method: y,
        chunkSize: 16384,
        windowBits: 15,
        memLevel: 8,
        strategy: s,
        to: "",
      },
      z || {},
    );
    var b = this.options;
    (b.raw && b.windowBits > 0
      ? (b.windowBits = -b.windowBits)
      : b.gzip && b.windowBits > 0 && b.windowBits < 16 && (b.windowBits += 16),
      (this.err = 0),
      (this.msg = ""),
      (this.ended = !1),
      (this.chunks = []),
      (this.strm = new p()),
      (this.strm.avail_out = 0));
    var C = m.deflateInit2(
      this.strm,
      b.level,
      b.method,
      b.windowBits,
      b.memLevel,
      b.strategy,
    );
    if (C !== c) throw new Error(u[C]);
    if ((b.header && m.deflateSetHeader(this.strm, b.header), b.dictionary)) {
      var O;
      if (
        (typeof b.dictionary == "string"
          ? (O = A.string2buf(b.dictionary))
          : M.call(b.dictionary) === "[object ArrayBuffer]"
            ? (O = new Uint8Array(b.dictionary))
            : (O = b.dictionary),
        (C = m.deflateSetDictionary(this.strm, O)),
        C !== c)
      )
        throw new Error(u[C]);
      this._dict_set = !0;
    }
  }
  ((S.prototype.push = function (z, b) {
    var C = this.strm,
      O = this.options.chunkSize,
      R,
      k;
    if (this.ended) return !1;
    ((k = b === ~~b ? b : b === !0 ? r : f),
      typeof z == "string"
        ? (C.input = A.string2buf(z))
        : M.call(z) === "[object ArrayBuffer]"
          ? (C.input = new Uint8Array(z))
          : (C.input = z),
      (C.next_in = 0),
      (C.avail_in = C.input.length));
    do {
      if (
        (C.avail_out === 0 &&
          ((C.output = new E.Buf8(O)), (C.next_out = 0), (C.avail_out = O)),
        (R = m.deflate(C, k)),
        R !== d && R !== c)
      )
        return (this.onEnd(R), (this.ended = !0), !1);
      (C.avail_out === 0 || (C.avail_in === 0 && (k === r || k === x))) &&
        (this.options.to === "string"
          ? this.onData(A.buf2binstring(E.shrinkBuf(C.output, C.next_out)))
          : this.onData(E.shrinkBuf(C.output, C.next_out)));
    } while ((C.avail_in > 0 || C.avail_out === 0) && R !== d);
    return k === r
      ? ((R = m.deflateEnd(this.strm)),
        this.onEnd(R),
        (this.ended = !0),
        R === c)
      : (k === x && (this.onEnd(c), (C.avail_out = 0)), !0);
  }),
    (S.prototype.onData = function (z) {
      this.chunks.push(z);
    }),
    (S.prototype.onEnd = function (z) {
      (z === c &&
        (this.options.to === "string"
          ? (this.result = this.chunks.join(""))
          : (this.result = E.flattenChunks(this.chunks))),
        (this.chunks = []),
        (this.err = z),
        (this.msg = this.strm.msg));
    }));
  function _(z, b) {
    var C = new S(b);
    if ((C.push(z, !0), C.err)) throw C.msg || u[C.err];
    return C.result;
  }
  function v(z, b) {
    return ((b = b || {}), (b.raw = !0), _(z, b));
  }
  function w(z, b) {
    return ((b = b || {}), (b.gzip = !0), _(z, b));
  }
  return (
    (zl.Deflate = S),
    (zl.deflate = _),
    (zl.deflateRaw = v),
    (zl.gzip = w),
    zl
  );
}
var Ml = {},
  _a = {},
  io,
  H1;
function Pv() {
  if (H1) return io;
  H1 = 1;
  var m = 30,
    E = 12;
  return (
    (io = function (u, p) {
      var M,
        f,
        r,
        c,
        d,
        x,
        h,
        s,
        y,
        S,
        _,
        v,
        w,
        z,
        b,
        C,
        O,
        R,
        k,
        U,
        Q,
        X,
        Z,
        re,
        ae;
      ((M = u.state),
        (f = u.next_in),
        (re = u.input),
        (r = f + (u.avail_in - 5)),
        (c = u.next_out),
        (ae = u.output),
        (d = c - (p - u.avail_out)),
        (x = c + (u.avail_out - 257)),
        (h = M.dmax),
        (s = M.wsize),
        (y = M.whave),
        (S = M.wnext),
        (_ = M.window),
        (v = M.hold),
        (w = M.bits),
        (z = M.lencode),
        (b = M.distcode),
        (C = (1 << M.lenbits) - 1),
        (O = (1 << M.distbits) - 1));
      e: do {
        (w < 15 &&
          ((v += re[f++] << w), (w += 8), (v += re[f++] << w), (w += 8)),
          (R = z[v & C]));
        t: for (;;) {
          if (
            ((k = R >>> 24),
            (v >>>= k),
            (w -= k),
            (k = (R >>> 16) & 255),
            k === 0)
          )
            ae[c++] = R & 65535;
          else if (k & 16) {
            ((U = R & 65535),
              (k &= 15),
              k &&
                (w < k && ((v += re[f++] << w), (w += 8)),
                (U += v & ((1 << k) - 1)),
                (v >>>= k),
                (w -= k)),
              w < 15 &&
                ((v += re[f++] << w), (w += 8), (v += re[f++] << w), (w += 8)),
              (R = b[v & O]));
            a: for (;;) {
              if (
                ((k = R >>> 24),
                (v >>>= k),
                (w -= k),
                (k = (R >>> 16) & 255),
                k & 16)
              ) {
                if (
                  ((Q = R & 65535),
                  (k &= 15),
                  w < k &&
                    ((v += re[f++] << w),
                    (w += 8),
                    w < k && ((v += re[f++] << w), (w += 8))),
                  (Q += v & ((1 << k) - 1)),
                  Q > h)
                ) {
                  ((u.msg = "invalid distance too far back"), (M.mode = m));
                  break e;
                }
                if (((v >>>= k), (w -= k), (k = c - d), Q > k)) {
                  if (((k = Q - k), k > y && M.sane)) {
                    ((u.msg = "invalid distance too far back"), (M.mode = m));
                    break e;
                  }
                  if (((X = 0), (Z = _), S === 0)) {
                    if (((X += s - k), k < U)) {
                      U -= k;
                      do ae[c++] = _[X++];
                      while (--k);
                      ((X = c - Q), (Z = ae));
                    }
                  } else if (S < k) {
                    if (((X += s + S - k), (k -= S), k < U)) {
                      U -= k;
                      do ae[c++] = _[X++];
                      while (--k);
                      if (((X = 0), S < U)) {
                        ((k = S), (U -= k));
                        do ae[c++] = _[X++];
                        while (--k);
                        ((X = c - Q), (Z = ae));
                      }
                    }
                  } else if (((X += S - k), k < U)) {
                    U -= k;
                    do ae[c++] = _[X++];
                    while (--k);
                    ((X = c - Q), (Z = ae));
                  }
                  for (; U > 2;)
                    ((ae[c++] = Z[X++]),
                      (ae[c++] = Z[X++]),
                      (ae[c++] = Z[X++]),
                      (U -= 3));
                  U && ((ae[c++] = Z[X++]), U > 1 && (ae[c++] = Z[X++]));
                } else {
                  X = c - Q;
                  do
                    ((ae[c++] = ae[X++]),
                      (ae[c++] = ae[X++]),
                      (ae[c++] = ae[X++]),
                      (U -= 3));
                  while (U > 2);
                  U && ((ae[c++] = ae[X++]), U > 1 && (ae[c++] = ae[X++]));
                }
              } else if ((k & 64) === 0) {
                R = b[(R & 65535) + (v & ((1 << k) - 1))];
                continue a;
              } else {
                ((u.msg = "invalid distance code"), (M.mode = m));
                break e;
              }
              break;
            }
          } else if ((k & 64) === 0) {
            R = z[(R & 65535) + (v & ((1 << k) - 1))];
            continue t;
          } else if (k & 32) {
            M.mode = E;
            break e;
          } else {
            ((u.msg = "invalid literal/length code"), (M.mode = m));
            break e;
          }
          break;
        }
      } while (f < r && c < x);
      ((U = w >> 3),
        (f -= U),
        (w -= U << 3),
        (v &= (1 << w) - 1),
        (u.next_in = f),
        (u.next_out = c),
        (u.avail_in = f < r ? 5 + (r - f) : 5 - (f - r)),
        (u.avail_out = c < x ? 257 + (x - c) : 257 - (c - x)),
        (M.hold = v),
        (M.bits = w));
    }),
    io
  );
}
var uo, U1;
function em() {
  if (U1) return uo;
  U1 = 1;
  var m = bn(),
    E = 15,
    A = 852,
    u = 592,
    p = 0,
    M = 1,
    f = 2,
    r = [
      3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59,
      67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0,
    ],
    c = [
      16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19,
      19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78,
    ],
    d = [
      1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513,
      769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0,
    ],
    x = [
      16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23,
      24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64,
    ];
  return (
    (uo = function (s, y, S, _, v, w, z, b) {
      var C = b.bits,
        O = 0,
        R = 0,
        k = 0,
        U = 0,
        Q = 0,
        X = 0,
        Z = 0,
        re = 0,
        ae = 0,
        fe = 0,
        he,
        Y,
        W,
        $,
        le,
        Ee = null,
        H = 0,
        V,
        te = new m.Buf16(E + 1),
        _e = new m.Buf16(E + 1),
        xe = null,
        we = 0,
        je,
        Ge,
        Ze;
      for (O = 0; O <= E; O++) te[O] = 0;
      for (R = 0; R < _; R++) te[y[S + R]]++;
      for (Q = C, U = E; U >= 1 && te[U] === 0; U--);
      if ((Q > U && (Q = U), U === 0))
        return (
          (v[w++] = (1 << 24) | (64 << 16) | 0),
          (v[w++] = (1 << 24) | (64 << 16) | 0),
          (b.bits = 1),
          0
        );
      for (k = 1; k < U && te[k] === 0; k++);
      for (Q < k && (Q = k), re = 1, O = 1; O <= E; O++)
        if (((re <<= 1), (re -= te[O]), re < 0)) return -1;
      if (re > 0 && (s === p || U !== 1)) return -1;
      for (_e[1] = 0, O = 1; O < E; O++) _e[O + 1] = _e[O] + te[O];
      for (R = 0; R < _; R++) y[S + R] !== 0 && (z[_e[y[S + R]]++] = R);
      if (
        (s === p
          ? ((Ee = xe = z), (V = 19))
          : s === M
            ? ((Ee = r), (H -= 257), (xe = c), (we -= 257), (V = 256))
            : ((Ee = d), (xe = x), (V = -1)),
        (fe = 0),
        (R = 0),
        (O = k),
        (le = w),
        (X = Q),
        (Z = 0),
        (W = -1),
        (ae = 1 << Q),
        ($ = ae - 1),
        (s === M && ae > A) || (s === f && ae > u))
      )
        return 1;
      for (;;) {
        ((je = O - Z),
          z[R] < V
            ? ((Ge = 0), (Ze = z[R]))
            : z[R] > V
              ? ((Ge = xe[we + z[R]]), (Ze = Ee[H + z[R]]))
              : ((Ge = 96), (Ze = 0)),
          (he = 1 << (O - Z)),
          (Y = 1 << X),
          (k = Y));
        do
          ((Y -= he),
            (v[le + (fe >> Z) + Y] = (je << 24) | (Ge << 16) | Ze | 0));
        while (Y !== 0);
        for (he = 1 << (O - 1); fe & he;) he >>= 1;
        if (
          (he !== 0 ? ((fe &= he - 1), (fe += he)) : (fe = 0),
          R++,
          --te[O] === 0)
        ) {
          if (O === U) break;
          O = y[S + z[R]];
        }
        if (O > Q && (fe & $) !== W) {
          for (
            Z === 0 && (Z = Q), le += k, X = O - Z, re = 1 << X;
            X + Z < U && ((re -= te[X + Z]), !(re <= 0));
          )
            (X++, (re <<= 1));
          if (((ae += 1 << X), (s === M && ae > A) || (s === f && ae > u)))
            return 1;
          ((W = fe & $), (v[W] = (Q << 24) | (X << 16) | (le - w) | 0));
        }
      }
      return (
        fe !== 0 && (v[le + fe] = ((O - Z) << 24) | (64 << 16) | 0),
        (b.bits = Q),
        0
      );
    }),
    uo
  );
}
var L1;
function tm() {
  if (L1) return _a;
  L1 = 1;
  var m = bn(),
    E = Cd(),
    A = Dd(),
    u = Pv(),
    p = em(),
    M = 0,
    f = 1,
    r = 2,
    c = 4,
    d = 5,
    x = 6,
    h = 0,
    s = 1,
    y = 2,
    S = -2,
    _ = -3,
    v = -4,
    w = -5,
    z = 8,
    b = 1,
    C = 2,
    O = 3,
    R = 4,
    k = 5,
    U = 6,
    Q = 7,
    X = 8,
    Z = 9,
    re = 10,
    ae = 11,
    fe = 12,
    he = 13,
    Y = 14,
    W = 15,
    $ = 16,
    le = 17,
    Ee = 18,
    H = 19,
    V = 20,
    te = 21,
    _e = 22,
    xe = 23,
    we = 24,
    je = 25,
    Ge = 26,
    Ze = 27,
    _t = 28,
    ct = 29,
    Ve = 30,
    bt = 31,
    zt = 32,
    Mt = 852,
    ye = 592,
    ve = 15,
    ne = ve;
  function j(K) {
    return (
      ((K >>> 24) & 255) +
      ((K >>> 8) & 65280) +
      ((K & 65280) << 8) +
      ((K & 255) << 24)
    );
  }
  function Me() {
    ((this.mode = 0),
      (this.last = !1),
      (this.wrap = 0),
      (this.havedict = !1),
      (this.flags = 0),
      (this.dmax = 0),
      (this.check = 0),
      (this.total = 0),
      (this.head = null),
      (this.wbits = 0),
      (this.wsize = 0),
      (this.whave = 0),
      (this.wnext = 0),
      (this.window = null),
      (this.hold = 0),
      (this.bits = 0),
      (this.length = 0),
      (this.offset = 0),
      (this.extra = 0),
      (this.lencode = null),
      (this.distcode = null),
      (this.lenbits = 0),
      (this.distbits = 0),
      (this.ncode = 0),
      (this.nlen = 0),
      (this.ndist = 0),
      (this.have = 0),
      (this.next = null),
      (this.lens = new m.Buf16(320)),
      (this.work = new m.Buf16(288)),
      (this.lendyn = null),
      (this.distdyn = null),
      (this.sane = 0),
      (this.back = 0),
      (this.was = 0));
  }
  function Ce(K) {
    var se;
    return !K || !K.state
      ? S
      : ((se = K.state),
        (K.total_in = K.total_out = se.total = 0),
        (K.msg = ""),
        se.wrap && (K.adler = se.wrap & 1),
        (se.mode = b),
        (se.last = 0),
        (se.havedict = 0),
        (se.dmax = 32768),
        (se.head = null),
        (se.hold = 0),
        (se.bits = 0),
        (se.lencode = se.lendyn = new m.Buf32(Mt)),
        (se.distcode = se.distdyn = new m.Buf32(ye)),
        (se.sane = 1),
        (se.back = -1),
        h);
  }
  function Ye(K) {
    var se;
    return !K || !K.state
      ? S
      : ((se = K.state), (se.wsize = 0), (se.whave = 0), (se.wnext = 0), Ce(K));
  }
  function Ie(K, se) {
    var N, J;
    return !K ||
      !K.state ||
      ((J = K.state),
      se < 0
        ? ((N = 0), (se = -se))
        : ((N = (se >> 4) + 1), se < 48 && (se &= 15)),
      se && (se < 8 || se > 15))
      ? S
      : (J.window !== null && J.wbits !== se && (J.window = null),
        (J.wrap = N),
        (J.wbits = se),
        Ye(K));
  }
  function Je(K, se) {
    var N, J;
    return K
      ? ((J = new Me()),
        (K.state = J),
        (J.window = null),
        (N = Ie(K, se)),
        N !== h && (K.state = null),
        N)
      : S;
  }
  function Oe(K) {
    return Je(K, ne);
  }
  var Re = !0,
    Fe,
    He;
  function Ut(K) {
    if (Re) {
      var se;
      for (Fe = new m.Buf32(512), He = new m.Buf32(32), se = 0; se < 144;)
        K.lens[se++] = 8;
      for (; se < 256;) K.lens[se++] = 9;
      for (; se < 280;) K.lens[se++] = 7;
      for (; se < 288;) K.lens[se++] = 8;
      for (p(f, K.lens, 0, 288, Fe, 0, K.work, { bits: 9 }), se = 0; se < 32;)
        K.lens[se++] = 5;
      (p(r, K.lens, 0, 32, He, 0, K.work, { bits: 5 }), (Re = !1));
    }
    ((K.lencode = Fe), (K.lenbits = 9), (K.distcode = He), (K.distbits = 5));
  }
  function Jt(K, se, N, J) {
    var Be,
      o = K.state;
    return (
      o.window === null &&
        ((o.wsize = 1 << o.wbits),
        (o.wnext = 0),
        (o.whave = 0),
        (o.window = new m.Buf8(o.wsize))),
      J >= o.wsize
        ? (m.arraySet(o.window, se, N - o.wsize, o.wsize, 0),
          (o.wnext = 0),
          (o.whave = o.wsize))
        : ((Be = o.wsize - o.wnext),
          Be > J && (Be = J),
          m.arraySet(o.window, se, N - J, Be, o.wnext),
          (J -= Be),
          J
            ? (m.arraySet(o.window, se, N - J, J, 0),
              (o.wnext = J),
              (o.whave = o.wsize))
            : ((o.wnext += Be),
              o.wnext === o.wsize && (o.wnext = 0),
              o.whave < o.wsize && (o.whave += Be))),
      0
    );
  }
  function B(K, se) {
    var N,
      J,
      Be,
      o,
      ce,
      ee,
      T,
      G,
      I,
      Ne,
      ze,
      Ae,
      Ue,
      pt,
      ot = 0,
      We,
      St,
      Ot,
      Gt,
      pn,
      xn,
      st,
      ft,
      lt = new m.Buf8(4),
      Vt,
      Wt,
      xi = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
    if (!K || !K.state || !K.output || (!K.input && K.avail_in !== 0)) return S;
    ((N = K.state),
      N.mode === fe && (N.mode = he),
      (ce = K.next_out),
      (Be = K.output),
      (T = K.avail_out),
      (o = K.next_in),
      (J = K.input),
      (ee = K.avail_in),
      (G = N.hold),
      (I = N.bits),
      (Ne = ee),
      (ze = T),
      (ft = h));
    e: for (;;)
      switch (N.mode) {
        case b:
          if (N.wrap === 0) {
            N.mode = he;
            break;
          }
          for (; I < 16;) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          if (N.wrap & 2 && G === 35615) {
            ((N.check = 0),
              (lt[0] = G & 255),
              (lt[1] = (G >>> 8) & 255),
              (N.check = A(N.check, lt, 2, 0)),
              (G = 0),
              (I = 0),
              (N.mode = C));
            break;
          }
          if (
            ((N.flags = 0),
            N.head && (N.head.done = !1),
            !(N.wrap & 1) || (((G & 255) << 8) + (G >> 8)) % 31)
          ) {
            ((K.msg = "incorrect header check"), (N.mode = Ve));
            break;
          }
          if ((G & 15) !== z) {
            ((K.msg = "unknown compression method"), (N.mode = Ve));
            break;
          }
          if (((G >>>= 4), (I -= 4), (st = (G & 15) + 8), N.wbits === 0))
            N.wbits = st;
          else if (st > N.wbits) {
            ((K.msg = "invalid window size"), (N.mode = Ve));
            break;
          }
          ((N.dmax = 1 << st),
            (K.adler = N.check = 1),
            (N.mode = G & 512 ? re : fe),
            (G = 0),
            (I = 0));
          break;
        case C:
          for (; I < 16;) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          if (((N.flags = G), (N.flags & 255) !== z)) {
            ((K.msg = "unknown compression method"), (N.mode = Ve));
            break;
          }
          if (N.flags & 57344) {
            ((K.msg = "unknown header flags set"), (N.mode = Ve));
            break;
          }
          (N.head && (N.head.text = (G >> 8) & 1),
            N.flags & 512 &&
              ((lt[0] = G & 255),
              (lt[1] = (G >>> 8) & 255),
              (N.check = A(N.check, lt, 2, 0))),
            (G = 0),
            (I = 0),
            (N.mode = O));
        case O:
          for (; I < 32;) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          (N.head && (N.head.time = G),
            N.flags & 512 &&
              ((lt[0] = G & 255),
              (lt[1] = (G >>> 8) & 255),
              (lt[2] = (G >>> 16) & 255),
              (lt[3] = (G >>> 24) & 255),
              (N.check = A(N.check, lt, 4, 0))),
            (G = 0),
            (I = 0),
            (N.mode = R));
        case R:
          for (; I < 16;) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          (N.head && ((N.head.xflags = G & 255), (N.head.os = G >> 8)),
            N.flags & 512 &&
              ((lt[0] = G & 255),
              (lt[1] = (G >>> 8) & 255),
              (N.check = A(N.check, lt, 2, 0))),
            (G = 0),
            (I = 0),
            (N.mode = k));
        case k:
          if (N.flags & 1024) {
            for (; I < 16;) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            ((N.length = G),
              N.head && (N.head.extra_len = G),
              N.flags & 512 &&
                ((lt[0] = G & 255),
                (lt[1] = (G >>> 8) & 255),
                (N.check = A(N.check, lt, 2, 0))),
              (G = 0),
              (I = 0));
          } else N.head && (N.head.extra = null);
          N.mode = U;
        case U:
          if (
            N.flags & 1024 &&
            ((Ae = N.length),
            Ae > ee && (Ae = ee),
            Ae &&
              (N.head &&
                ((st = N.head.extra_len - N.length),
                N.head.extra || (N.head.extra = new Array(N.head.extra_len)),
                m.arraySet(N.head.extra, J, o, Ae, st)),
              N.flags & 512 && (N.check = A(N.check, J, Ae, o)),
              (ee -= Ae),
              (o += Ae),
              (N.length -= Ae)),
            N.length)
          )
            break e;
          ((N.length = 0), (N.mode = Q));
        case Q:
          if (N.flags & 2048) {
            if (ee === 0) break e;
            Ae = 0;
            do
              ((st = J[o + Ae++]),
                N.head &&
                  st &&
                  N.length < 65536 &&
                  (N.head.name += String.fromCharCode(st)));
            while (st && Ae < ee);
            if (
              (N.flags & 512 && (N.check = A(N.check, J, Ae, o)),
              (ee -= Ae),
              (o += Ae),
              st)
            )
              break e;
          } else N.head && (N.head.name = null);
          ((N.length = 0), (N.mode = X));
        case X:
          if (N.flags & 4096) {
            if (ee === 0) break e;
            Ae = 0;
            do
              ((st = J[o + Ae++]),
                N.head &&
                  st &&
                  N.length < 65536 &&
                  (N.head.comment += String.fromCharCode(st)));
            while (st && Ae < ee);
            if (
              (N.flags & 512 && (N.check = A(N.check, J, Ae, o)),
              (ee -= Ae),
              (o += Ae),
              st)
            )
              break e;
          } else N.head && (N.head.comment = null);
          N.mode = Z;
        case Z:
          if (N.flags & 512) {
            for (; I < 16;) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            if (G !== (N.check & 65535)) {
              ((K.msg = "header crc mismatch"), (N.mode = Ve));
              break;
            }
            ((G = 0), (I = 0));
          }
          (N.head && ((N.head.hcrc = (N.flags >> 9) & 1), (N.head.done = !0)),
            (K.adler = N.check = 0),
            (N.mode = fe));
          break;
        case re:
          for (; I < 32;) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          ((K.adler = N.check = j(G)), (G = 0), (I = 0), (N.mode = ae));
        case ae:
          if (N.havedict === 0)
            return (
              (K.next_out = ce),
              (K.avail_out = T),
              (K.next_in = o),
              (K.avail_in = ee),
              (N.hold = G),
              (N.bits = I),
              y
            );
          ((K.adler = N.check = 1), (N.mode = fe));
        case fe:
          if (se === d || se === x) break e;
        case he:
          if (N.last) {
            ((G >>>= I & 7), (I -= I & 7), (N.mode = Ze));
            break;
          }
          for (; I < 3;) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          switch (((N.last = G & 1), (G >>>= 1), (I -= 1), G & 3)) {
            case 0:
              N.mode = Y;
              break;
            case 1:
              if ((Ut(N), (N.mode = V), se === x)) {
                ((G >>>= 2), (I -= 2));
                break e;
              }
              break;
            case 2:
              N.mode = le;
              break;
            case 3:
              ((K.msg = "invalid block type"), (N.mode = Ve));
          }
          ((G >>>= 2), (I -= 2));
          break;
        case Y:
          for (G >>>= I & 7, I -= I & 7; I < 32;) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          if ((G & 65535) !== ((G >>> 16) ^ 65535)) {
            ((K.msg = "invalid stored block lengths"), (N.mode = Ve));
            break;
          }
          if (
            ((N.length = G & 65535), (G = 0), (I = 0), (N.mode = W), se === x)
          )
            break e;
        case W:
          N.mode = $;
        case $:
          if (((Ae = N.length), Ae)) {
            if ((Ae > ee && (Ae = ee), Ae > T && (Ae = T), Ae === 0)) break e;
            (m.arraySet(Be, J, o, Ae, ce),
              (ee -= Ae),
              (o += Ae),
              (T -= Ae),
              (ce += Ae),
              (N.length -= Ae));
            break;
          }
          N.mode = fe;
          break;
        case le:
          for (; I < 14;) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          if (
            ((N.nlen = (G & 31) + 257),
            (G >>>= 5),
            (I -= 5),
            (N.ndist = (G & 31) + 1),
            (G >>>= 5),
            (I -= 5),
            (N.ncode = (G & 15) + 4),
            (G >>>= 4),
            (I -= 4),
            N.nlen > 286 || N.ndist > 30)
          ) {
            ((K.msg = "too many length or distance symbols"), (N.mode = Ve));
            break;
          }
          ((N.have = 0), (N.mode = Ee));
        case Ee:
          for (; N.have < N.ncode;) {
            for (; I < 3;) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            ((N.lens[xi[N.have++]] = G & 7), (G >>>= 3), (I -= 3));
          }
          for (; N.have < 19;) N.lens[xi[N.have++]] = 0;
          if (
            ((N.lencode = N.lendyn),
            (N.lenbits = 7),
            (Vt = { bits: N.lenbits }),
            (ft = p(M, N.lens, 0, 19, N.lencode, 0, N.work, Vt)),
            (N.lenbits = Vt.bits),
            ft)
          ) {
            ((K.msg = "invalid code lengths set"), (N.mode = Ve));
            break;
          }
          ((N.have = 0), (N.mode = H));
        case H:
          for (; N.have < N.nlen + N.ndist;) {
            for (
              ;
              (ot = N.lencode[G & ((1 << N.lenbits) - 1)]),
                (We = ot >>> 24),
                (St = (ot >>> 16) & 255),
                (Ot = ot & 65535),
                !(We <= I);
            ) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            if (Ot < 16) ((G >>>= We), (I -= We), (N.lens[N.have++] = Ot));
            else {
              if (Ot === 16) {
                for (Wt = We + 2; I < Wt;) {
                  if (ee === 0) break e;
                  (ee--, (G += J[o++] << I), (I += 8));
                }
                if (((G >>>= We), (I -= We), N.have === 0)) {
                  ((K.msg = "invalid bit length repeat"), (N.mode = Ve));
                  break;
                }
                ((st = N.lens[N.have - 1]),
                  (Ae = 3 + (G & 3)),
                  (G >>>= 2),
                  (I -= 2));
              } else if (Ot === 17) {
                for (Wt = We + 3; I < Wt;) {
                  if (ee === 0) break e;
                  (ee--, (G += J[o++] << I), (I += 8));
                }
                ((G >>>= We),
                  (I -= We),
                  (st = 0),
                  (Ae = 3 + (G & 7)),
                  (G >>>= 3),
                  (I -= 3));
              } else {
                for (Wt = We + 7; I < Wt;) {
                  if (ee === 0) break e;
                  (ee--, (G += J[o++] << I), (I += 8));
                }
                ((G >>>= We),
                  (I -= We),
                  (st = 0),
                  (Ae = 11 + (G & 127)),
                  (G >>>= 7),
                  (I -= 7));
              }
              if (N.have + Ae > N.nlen + N.ndist) {
                ((K.msg = "invalid bit length repeat"), (N.mode = Ve));
                break;
              }
              for (; Ae--;) N.lens[N.have++] = st;
            }
          }
          if (N.mode === Ve) break;
          if (N.lens[256] === 0) {
            ((K.msg = "invalid code -- missing end-of-block"), (N.mode = Ve));
            break;
          }
          if (
            ((N.lenbits = 9),
            (Vt = { bits: N.lenbits }),
            (ft = p(f, N.lens, 0, N.nlen, N.lencode, 0, N.work, Vt)),
            (N.lenbits = Vt.bits),
            ft)
          ) {
            ((K.msg = "invalid literal/lengths set"), (N.mode = Ve));
            break;
          }
          if (
            ((N.distbits = 6),
            (N.distcode = N.distdyn),
            (Vt = { bits: N.distbits }),
            (ft = p(r, N.lens, N.nlen, N.ndist, N.distcode, 0, N.work, Vt)),
            (N.distbits = Vt.bits),
            ft)
          ) {
            ((K.msg = "invalid distances set"), (N.mode = Ve));
            break;
          }
          if (((N.mode = V), se === x)) break e;
        case V:
          N.mode = te;
        case te:
          if (ee >= 6 && T >= 258) {
            ((K.next_out = ce),
              (K.avail_out = T),
              (K.next_in = o),
              (K.avail_in = ee),
              (N.hold = G),
              (N.bits = I),
              u(K, ze),
              (ce = K.next_out),
              (Be = K.output),
              (T = K.avail_out),
              (o = K.next_in),
              (J = K.input),
              (ee = K.avail_in),
              (G = N.hold),
              (I = N.bits),
              N.mode === fe && (N.back = -1));
            break;
          }
          for (
            N.back = 0;
            (ot = N.lencode[G & ((1 << N.lenbits) - 1)]),
              (We = ot >>> 24),
              (St = (ot >>> 16) & 255),
              (Ot = ot & 65535),
              !(We <= I);
          ) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          if (St && (St & 240) === 0) {
            for (
              Gt = We, pn = St, xn = Ot;
              (ot = N.lencode[xn + ((G & ((1 << (Gt + pn)) - 1)) >> Gt)]),
                (We = ot >>> 24),
                (St = (ot >>> 16) & 255),
                (Ot = ot & 65535),
                !(Gt + We <= I);
            ) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            ((G >>>= Gt), (I -= Gt), (N.back += Gt));
          }
          if (
            ((G >>>= We), (I -= We), (N.back += We), (N.length = Ot), St === 0)
          ) {
            N.mode = Ge;
            break;
          }
          if (St & 32) {
            ((N.back = -1), (N.mode = fe));
            break;
          }
          if (St & 64) {
            ((K.msg = "invalid literal/length code"), (N.mode = Ve));
            break;
          }
          ((N.extra = St & 15), (N.mode = _e));
        case _e:
          if (N.extra) {
            for (Wt = N.extra; I < Wt;) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            ((N.length += G & ((1 << N.extra) - 1)),
              (G >>>= N.extra),
              (I -= N.extra),
              (N.back += N.extra));
          }
          ((N.was = N.length), (N.mode = xe));
        case xe:
          for (
            ;
            (ot = N.distcode[G & ((1 << N.distbits) - 1)]),
              (We = ot >>> 24),
              (St = (ot >>> 16) & 255),
              (Ot = ot & 65535),
              !(We <= I);
          ) {
            if (ee === 0) break e;
            (ee--, (G += J[o++] << I), (I += 8));
          }
          if ((St & 240) === 0) {
            for (
              Gt = We, pn = St, xn = Ot;
              (ot = N.distcode[xn + ((G & ((1 << (Gt + pn)) - 1)) >> Gt)]),
                (We = ot >>> 24),
                (St = (ot >>> 16) & 255),
                (Ot = ot & 65535),
                !(Gt + We <= I);
            ) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            ((G >>>= Gt), (I -= Gt), (N.back += Gt));
          }
          if (((G >>>= We), (I -= We), (N.back += We), St & 64)) {
            ((K.msg = "invalid distance code"), (N.mode = Ve));
            break;
          }
          ((N.offset = Ot), (N.extra = St & 15), (N.mode = we));
        case we:
          if (N.extra) {
            for (Wt = N.extra; I < Wt;) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            ((N.offset += G & ((1 << N.extra) - 1)),
              (G >>>= N.extra),
              (I -= N.extra),
              (N.back += N.extra));
          }
          if (N.offset > N.dmax) {
            ((K.msg = "invalid distance too far back"), (N.mode = Ve));
            break;
          }
          N.mode = je;
        case je:
          if (T === 0) break e;
          if (((Ae = ze - T), N.offset > Ae)) {
            if (((Ae = N.offset - Ae), Ae > N.whave && N.sane)) {
              ((K.msg = "invalid distance too far back"), (N.mode = Ve));
              break;
            }
            (Ae > N.wnext
              ? ((Ae -= N.wnext), (Ue = N.wsize - Ae))
              : (Ue = N.wnext - Ae),
              Ae > N.length && (Ae = N.length),
              (pt = N.window));
          } else ((pt = Be), (Ue = ce - N.offset), (Ae = N.length));
          (Ae > T && (Ae = T), (T -= Ae), (N.length -= Ae));
          do Be[ce++] = pt[Ue++];
          while (--Ae);
          N.length === 0 && (N.mode = te);
          break;
        case Ge:
          if (T === 0) break e;
          ((Be[ce++] = N.length), T--, (N.mode = te));
          break;
        case Ze:
          if (N.wrap) {
            for (; I < 32;) {
              if (ee === 0) break e;
              (ee--, (G |= J[o++] << I), (I += 8));
            }
            if (
              ((ze -= T),
              (K.total_out += ze),
              (N.total += ze),
              ze &&
                (K.adler = N.check =
                  N.flags
                    ? A(N.check, Be, ze, ce - ze)
                    : E(N.check, Be, ze, ce - ze)),
              (ze = T),
              (N.flags ? G : j(G)) !== N.check)
            ) {
              ((K.msg = "incorrect data check"), (N.mode = Ve));
              break;
            }
            ((G = 0), (I = 0));
          }
          N.mode = _t;
        case _t:
          if (N.wrap && N.flags) {
            for (; I < 32;) {
              if (ee === 0) break e;
              (ee--, (G += J[o++] << I), (I += 8));
            }
            if (G !== (N.total & 4294967295)) {
              ((K.msg = "incorrect length check"), (N.mode = Ve));
              break;
            }
            ((G = 0), (I = 0));
          }
          N.mode = ct;
        case ct:
          ft = s;
          break e;
        case Ve:
          ft = _;
          break e;
        case bt:
          return v;
        case zt:
        default:
          return S;
      }
    return (
      (K.next_out = ce),
      (K.avail_out = T),
      (K.next_in = o),
      (K.avail_in = ee),
      (N.hold = G),
      (N.bits = I),
      (N.wsize ||
        (ze !== K.avail_out && N.mode < Ve && (N.mode < Ze || se !== c))) &&
        Jt(K, K.output, K.next_out, ze - K.avail_out),
      (Ne -= K.avail_in),
      (ze -= K.avail_out),
      (K.total_in += Ne),
      (K.total_out += ze),
      (N.total += ze),
      N.wrap &&
        ze &&
        (K.adler = N.check =
          N.flags
            ? A(N.check, Be, ze, K.next_out - ze)
            : E(N.check, Be, ze, K.next_out - ze)),
      (K.data_type =
        N.bits +
        (N.last ? 64 : 0) +
        (N.mode === fe ? 128 : 0) +
        (N.mode === V || N.mode === W ? 256 : 0)),
      ((Ne === 0 && ze === 0) || se === c) && ft === h && (ft = w),
      ft
    );
  }
  function pe(K) {
    if (!K || !K.state) return S;
    var se = K.state;
    return (se.window && (se.window = null), (K.state = null), h);
  }
  function Se(K, se) {
    var N;
    return !K || !K.state || ((N = K.state), (N.wrap & 2) === 0)
      ? S
      : ((N.head = se), (se.done = !1), h);
  }
  function Te(K, se) {
    var N = se.length,
      J,
      Be,
      o;
    return !K || !K.state || ((J = K.state), J.wrap !== 0 && J.mode !== ae)
      ? S
      : J.mode === ae && ((Be = 1), (Be = E(Be, se, N, 0)), Be !== J.check)
        ? _
        : ((o = Jt(K, se, N, N)),
          o ? ((J.mode = bt), v) : ((J.havedict = 1), h));
  }
  return (
    (_a.inflateReset = Ye),
    (_a.inflateReset2 = Ie),
    (_a.inflateResetKeep = Ce),
    (_a.inflateInit = Oe),
    (_a.inflateInit2 = Je),
    (_a.inflate = B),
    (_a.inflateEnd = pe),
    (_a.inflateGetHeader = Se),
    (_a.inflateSetDictionary = Te),
    (_a.inflateInfo = "pako inflate (from Nodeca project)"),
    _a
  );
}
var ro, G1;
function Bd() {
  return (
    G1 ||
      ((G1 = 1),
      (ro = {
        Z_NO_FLUSH: 0,
        Z_PARTIAL_FLUSH: 1,
        Z_SYNC_FLUSH: 2,
        Z_FULL_FLUSH: 3,
        Z_FINISH: 4,
        Z_BLOCK: 5,
        Z_TREES: 6,
        Z_OK: 0,
        Z_STREAM_END: 1,
        Z_NEED_DICT: 2,
        Z_ERRNO: -1,
        Z_STREAM_ERROR: -2,
        Z_DATA_ERROR: -3,
        Z_BUF_ERROR: -5,
        Z_NO_COMPRESSION: 0,
        Z_BEST_SPEED: 1,
        Z_BEST_COMPRESSION: 9,
        Z_DEFAULT_COMPRESSION: -1,
        Z_FILTERED: 1,
        Z_HUFFMAN_ONLY: 2,
        Z_RLE: 3,
        Z_FIXED: 4,
        Z_DEFAULT_STRATEGY: 0,
        Z_BINARY: 0,
        Z_TEXT: 1,
        Z_UNKNOWN: 2,
        Z_DEFLATED: 8,
      })),
    ro
  );
}
var co, Y1;
function am() {
  if (Y1) return co;
  Y1 = 1;
  function m() {
    ((this.text = 0),
      (this.time = 0),
      (this.xflags = 0),
      (this.os = 0),
      (this.extra = null),
      (this.extra_len = 0),
      (this.name = ""),
      (this.comment = ""),
      (this.hcrc = 0),
      (this.done = !1));
  }
  return ((co = m), co);
}
var q1;
function nm() {
  if (q1) return Ml;
  q1 = 1;
  var m = tm(),
    E = bn(),
    A = jd(),
    u = Bd(),
    p = xo(),
    M = Od(),
    f = am(),
    r = Object.prototype.toString;
  function c(h) {
    if (!(this instanceof c)) return new c(h);
    this.options = E.assign(
      { chunkSize: 16384, windowBits: 0, to: "" },
      h || {},
    );
    var s = this.options;
    (s.raw &&
      s.windowBits >= 0 &&
      s.windowBits < 16 &&
      ((s.windowBits = -s.windowBits),
      s.windowBits === 0 && (s.windowBits = -15)),
      s.windowBits >= 0 &&
        s.windowBits < 16 &&
        !(h && h.windowBits) &&
        (s.windowBits += 32),
      s.windowBits > 15 &&
        s.windowBits < 48 &&
        (s.windowBits & 15) === 0 &&
        (s.windowBits |= 15),
      (this.err = 0),
      (this.msg = ""),
      (this.ended = !1),
      (this.chunks = []),
      (this.strm = new M()),
      (this.strm.avail_out = 0));
    var y = m.inflateInit2(this.strm, s.windowBits);
    if (y !== u.Z_OK) throw new Error(p[y]);
    if (
      ((this.header = new f()),
      m.inflateGetHeader(this.strm, this.header),
      s.dictionary &&
        (typeof s.dictionary == "string"
          ? (s.dictionary = A.string2buf(s.dictionary))
          : r.call(s.dictionary) === "[object ArrayBuffer]" &&
            (s.dictionary = new Uint8Array(s.dictionary)),
        s.raw &&
          ((y = m.inflateSetDictionary(this.strm, s.dictionary)),
          y !== u.Z_OK)))
    )
      throw new Error(p[y]);
  }
  ((c.prototype.push = function (h, s) {
    var y = this.strm,
      S = this.options.chunkSize,
      _ = this.options.dictionary,
      v,
      w,
      z,
      b,
      C,
      O = !1;
    if (this.ended) return !1;
    ((w = s === ~~s ? s : s === !0 ? u.Z_FINISH : u.Z_NO_FLUSH),
      typeof h == "string"
        ? (y.input = A.binstring2buf(h))
        : r.call(h) === "[object ArrayBuffer]"
          ? (y.input = new Uint8Array(h))
          : (y.input = h),
      (y.next_in = 0),
      (y.avail_in = y.input.length));
    do {
      if (
        (y.avail_out === 0 &&
          ((y.output = new E.Buf8(S)), (y.next_out = 0), (y.avail_out = S)),
        (v = m.inflate(y, u.Z_NO_FLUSH)),
        v === u.Z_NEED_DICT && _ && (v = m.inflateSetDictionary(this.strm, _)),
        v === u.Z_BUF_ERROR && O === !0 && ((v = u.Z_OK), (O = !1)),
        v !== u.Z_STREAM_END && v !== u.Z_OK)
      )
        return (this.onEnd(v), (this.ended = !0), !1);
      (y.next_out &&
        (y.avail_out === 0 ||
          v === u.Z_STREAM_END ||
          (y.avail_in === 0 && (w === u.Z_FINISH || w === u.Z_SYNC_FLUSH))) &&
        (this.options.to === "string"
          ? ((z = A.utf8border(y.output, y.next_out)),
            (b = y.next_out - z),
            (C = A.buf2string(y.output, z)),
            (y.next_out = b),
            (y.avail_out = S - b),
            b && E.arraySet(y.output, y.output, z, b, 0),
            this.onData(C))
          : this.onData(E.shrinkBuf(y.output, y.next_out))),
        y.avail_in === 0 && y.avail_out === 0 && (O = !0));
    } while ((y.avail_in > 0 || y.avail_out === 0) && v !== u.Z_STREAM_END);
    return (
      v === u.Z_STREAM_END && (w = u.Z_FINISH),
      w === u.Z_FINISH
        ? ((v = m.inflateEnd(this.strm)),
          this.onEnd(v),
          (this.ended = !0),
          v === u.Z_OK)
        : (w === u.Z_SYNC_FLUSH && (this.onEnd(u.Z_OK), (y.avail_out = 0)), !0)
    );
  }),
    (c.prototype.onData = function (h) {
      this.chunks.push(h);
    }),
    (c.prototype.onEnd = function (h) {
      (h === u.Z_OK &&
        (this.options.to === "string"
          ? (this.result = this.chunks.join(""))
          : (this.result = E.flattenChunks(this.chunks))),
        (this.chunks = []),
        (this.err = h),
        (this.msg = this.strm.msg));
    }));
  function d(h, s) {
    var y = new c(s);
    if ((y.push(h, !0), y.err)) throw y.msg || p[y.err];
    return y.result;
  }
  function x(h, s) {
    return ((s = s || {}), (s.raw = !0), d(h, s));
  }
  return (
    (Ml.Inflate = c),
    (Ml.inflate = d),
    (Ml.inflateRaw = x),
    (Ml.ungzip = d),
    Ml
  );
}
var oo, X1;
function lm() {
  if (X1) return oo;
  X1 = 1;
  var m = bn().assign,
    E = Iv(),
    A = nm(),
    u = Bd(),
    p = {};
  return (m(p, E, A, u), (oo = p), oo);
}
var Z1;
function im() {
  return (
    Z1 ||
      ((Z1 = 1),
      (function (m) {
        (function () {
          var E = {};
          m.exports = E;
          var A;
          typeof Jv == "function" ? (A = lm()) : (A = self.pako);
          function u() {
            typeof process > "u" && console.log.apply(console, arguments);
          }
          (function (p, M) {
            ((function () {
              var f =
                  typeof Symbol == "function" &&
                  typeof Symbol.iterator == "symbol"
                    ? function (d) {
                        return typeof d;
                      }
                    : function (d) {
                        return d &&
                          typeof Symbol == "function" &&
                          d.constructor === Symbol &&
                          d !== Symbol.prototype
                          ? "symbol"
                          : typeof d;
                      },
                r = (function () {
                  function d(x) {
                    this.message = "JPEG error: " + x;
                  }
                  return (
                    (d.prototype = Error()),
                    (d.prototype.name = "JpegError"),
                    (d.constructor = d)
                  );
                })(),
                c = (function () {
                  function d(x, h) {
                    ((this.message = x), (this.g = h));
                  }
                  return (
                    (d.prototype = Error()),
                    (d.prototype.name = "DNLMarkerError"),
                    (d.constructor = d)
                  );
                })();
              (function () {
                function d() {
                  ((this.M = null), (this.B = -1));
                }
                function x(_, v) {
                  for (var w = 0, z = [], b, C, O = 16; 0 < O && !_[O - 1];)
                    O--;
                  z.push({ children: [], index: 0 });
                  var R = z[0],
                    k;
                  for (b = 0; b < O; b++) {
                    for (C = 0; C < _[b]; C++) {
                      for (
                        R = z.pop(), R.children[R.index] = v[w];
                        0 < R.index;
                      )
                        R = z.pop();
                      for (R.index++, z.push(R); z.length <= b;)
                        (z.push((k = { children: [], index: 0 })),
                          (R.children[R.index] = k.children),
                          (R = k));
                      w++;
                    }
                    b + 1 < O &&
                      (z.push((k = { children: [], index: 0 })),
                      (R.children[R.index] = k.children),
                      (R = k));
                  }
                  return z[0].children;
                }
                function h(_, v, w, z, b, C, O, R, k) {
                  function U() {
                    if (0 < H) return (H--, (Ee >> H) & 1);
                    if (((Ee = _[v++]), Ee === 255)) {
                      var ve = _[v++];
                      if (ve) {
                        if (ve === 220 && W) {
                          v += 2;
                          var ne = (_[v++] << 8) | _[v++];
                          if (0 < ne && ne !== w.g)
                            throw new c(
                              "Found DNL marker (0xFFDC) while parsing scan data",
                              ne,
                            );
                        }
                        throw new r(
                          "unexpected marker " + ((Ee << 8) | ve).toString(16),
                        );
                      }
                    }
                    return ((H = 7), Ee >>> 7);
                  }
                  function Q(ve) {
                    for (;;) {
                      if (((ve = ve[U()]), typeof ve == "number")) return ve;
                      if ((typeof ve > "u" ? "undefined" : f(ve)) !== "object")
                        throw new r("invalid huffman sequence");
                    }
                  }
                  function X(ve) {
                    for (var ne = 0; 0 < ve;) ((ne = (ne << 1) | U()), ve--);
                    return ne;
                  }
                  function Z(ve) {
                    if (ve === 1) return U() === 1 ? 1 : -1;
                    var ne = X(ve);
                    return ne >= 1 << (ve - 1) ? ne : ne + (-1 << ve) + 1;
                  }
                  function re(ve, ne) {
                    var j = Q(ve.D);
                    for (
                      j = j === 0 ? 0 : Z(j), ve.a[ne] = ve.m += j, j = 1;
                      64 > j;
                    ) {
                      var Me = Q(ve.o),
                        Ce = Me & 15;
                      if (((Me >>= 4), Ce === 0)) {
                        if (15 > Me) break;
                        j += 16;
                      } else ((j += Me), (ve.a[ne + S[j]] = Z(Ce)), j++);
                    }
                  }
                  function ae(ve, ne) {
                    var j = Q(ve.D);
                    ((j = j === 0 ? 0 : Z(j) << k), (ve.a[ne] = ve.m += j));
                  }
                  function fe(ve, ne) {
                    ve.a[ne] |= U() << k;
                  }
                  function he(ve, ne) {
                    if (0 < V) V--;
                    else
                      for (var j = C; j <= O;) {
                        var Me = Q(ve.o),
                          Ce = Me & 15;
                        if (((Me >>= 4), Ce === 0)) {
                          if (15 > Me) {
                            V = X(Me) + (1 << Me) - 1;
                            break;
                          }
                          j += 16;
                        } else
                          ((j += Me),
                            (ve.a[ne + S[j]] = Z(Ce) * (1 << k)),
                            j++);
                      }
                  }
                  function Y(ve, ne) {
                    for (var j = C, Me = 0, Ce; j <= O;) {
                      Ce = ne + S[j];
                      var Ye = 0 > ve.a[Ce] ? -1 : 1;
                      switch (te) {
                        case 0:
                          if (
                            ((Me = Q(ve.o)),
                            (Ce = Me & 15),
                            (Me >>= 4),
                            Ce === 0)
                          )
                            15 > Me
                              ? ((V = X(Me) + (1 << Me)), (te = 4))
                              : ((Me = 16), (te = 1));
                          else {
                            if (Ce !== 1) throw new r("invalid ACn encoding");
                            ((_e = Z(Ce)), (te = Me ? 2 : 3));
                          }
                          continue;
                        case 1:
                        case 2:
                          ve.a[Ce]
                            ? (ve.a[Ce] += Ye * (U() << k))
                            : (Me--, Me === 0 && (te = te === 2 ? 3 : 0));
                          break;
                        case 3:
                          ve.a[Ce]
                            ? (ve.a[Ce] += Ye * (U() << k))
                            : ((ve.a[Ce] = _e << k), (te = 0));
                          break;
                        case 4:
                          ve.a[Ce] && (ve.a[Ce] += Ye * (U() << k));
                      }
                      j++;
                    }
                    te === 4 && (V--, V === 0 && (te = 0));
                  }
                  for (
                    var W =
                        9 < arguments.length && arguments[9] !== void 0
                          ? arguments[9]
                          : !1,
                      $ = w.P,
                      le = v,
                      Ee = 0,
                      H = 0,
                      V = 0,
                      te = 0,
                      _e,
                      xe = z.length,
                      we,
                      je,
                      Ge,
                      Ze,
                      _t = w.S
                        ? C === 0
                          ? R === 0
                            ? ae
                            : fe
                          : R === 0
                            ? he
                            : Y
                        : re,
                      ct = 0,
                      Ve = xe === 1 ? z[0].c * z[0].l : $ * w.O,
                      bt,
                      zt;
                    ct < Ve;
                  ) {
                    var Mt = b ? Math.min(Ve - ct, b) : Ve;
                    for (we = 0; we < xe; we++) z[we].m = 0;
                    if (((V = 0), xe === 1)) {
                      var ye = z[0];
                      for (Ze = 0; Ze < Mt; Ze++)
                        (_t(
                          ye,
                          64 * ((ye.c + 1) * ((ct / ye.c) | 0) + (ct % ye.c)),
                        ),
                          ct++);
                    } else
                      for (Ze = 0; Ze < Mt; Ze++) {
                        for (we = 0; we < xe; we++)
                          for (
                            ye = z[we], bt = ye.h, zt = ye.j, je = 0;
                            je < zt;
                            je++
                          )
                            for (Ge = 0; Ge < bt; Ge++)
                              _t(
                                ye,
                                64 *
                                  ((ye.c + 1) * (((ct / $) | 0) * ye.j + je) +
                                    ((ct % $) * ye.h + Ge)),
                              );
                        ct++;
                      }
                    if (
                      ((H = 0),
                      (ye = y(_, v)) &&
                        ye.f &&
                        ((0, _util.warn)(
                          "decodeScan - unexpected MCU data, current marker is: " +
                            ye.f,
                        ),
                        (v = ye.offset)),
                      (ye = ye && ye.F),
                      !ye || 65280 >= ye)
                    )
                      throw new r("marker was not found");
                    if (65488 <= ye && 65495 >= ye) v += 2;
                    else break;
                  }
                  return (
                    (ye = y(_, v)) &&
                      ye.f &&
                      ((0, _util.warn)(
                        "decodeScan - unexpected Scan data, current marker is: " +
                          ye.f,
                      ),
                      (v = ye.offset)),
                    v - le
                  );
                }
                function s(_, v) {
                  for (
                    var w = v.c, z = v.l, b = new Int16Array(64), C = 0;
                    C < z;
                    C++
                  )
                    for (var O = 0; O < w; O++) {
                      var R = 64 * ((v.c + 1) * C + O),
                        k = b,
                        U = v.G,
                        Q = v.a;
                      if (!U)
                        throw new r("missing required Quantization Table.");
                      for (var X = 0; 64 > X; X += 8) {
                        var Z = Q[R + X],
                          re = Q[R + X + 1],
                          ae = Q[R + X + 2],
                          fe = Q[R + X + 3],
                          he = Q[R + X + 4],
                          Y = Q[R + X + 5],
                          W = Q[R + X + 6],
                          $ = Q[R + X + 7];
                        if (
                          ((Z *= U[X]), (re | ae | fe | he | Y | W | $) === 0)
                        )
                          ((Z = (5793 * Z + 512) >> 10),
                            (k[X] = Z),
                            (k[X + 1] = Z),
                            (k[X + 2] = Z),
                            (k[X + 3] = Z),
                            (k[X + 4] = Z),
                            (k[X + 5] = Z),
                            (k[X + 6] = Z),
                            (k[X + 7] = Z));
                        else {
                          ((re *= U[X + 1]),
                            (ae *= U[X + 2]),
                            (fe *= U[X + 3]),
                            (he *= U[X + 4]),
                            (Y *= U[X + 5]),
                            (W *= U[X + 6]),
                            ($ *= U[X + 7]));
                          var le = (5793 * Z + 128) >> 8,
                            Ee = (5793 * he + 128) >> 8,
                            H = ae,
                            V = W;
                          ((he = (2896 * (re - $) + 128) >> 8),
                            ($ = (2896 * (re + $) + 128) >> 8),
                            (fe <<= 4),
                            (Y <<= 4),
                            (le = (le + Ee + 1) >> 1),
                            (Ee = le - Ee),
                            (Z = (3784 * H + 1567 * V + 128) >> 8),
                            (H = (1567 * H - 3784 * V + 128) >> 8),
                            (V = Z),
                            (he = (he + Y + 1) >> 1),
                            (Y = he - Y),
                            ($ = ($ + fe + 1) >> 1),
                            (fe = $ - fe),
                            (le = (le + V + 1) >> 1),
                            (V = le - V),
                            (Ee = (Ee + H + 1) >> 1),
                            (H = Ee - H),
                            (Z = (2276 * he + 3406 * $ + 2048) >> 12),
                            (he = (3406 * he - 2276 * $ + 2048) >> 12),
                            ($ = Z),
                            (Z = (799 * fe + 4017 * Y + 2048) >> 12),
                            (fe = (4017 * fe - 799 * Y + 2048) >> 12),
                            (Y = Z),
                            (k[X] = le + $),
                            (k[X + 7] = le - $),
                            (k[X + 1] = Ee + Y),
                            (k[X + 6] = Ee - Y),
                            (k[X + 2] = H + fe),
                            (k[X + 5] = H - fe),
                            (k[X + 3] = V + he),
                            (k[X + 4] = V - he));
                        }
                      }
                      for (U = 0; 8 > U; ++U)
                        ((Z = k[U]),
                          (re = k[U + 8]),
                          (ae = k[U + 16]),
                          (fe = k[U + 24]),
                          (he = k[U + 32]),
                          (Y = k[U + 40]),
                          (W = k[U + 48]),
                          ($ = k[U + 56]),
                          (re | ae | fe | he | Y | W | $) === 0
                            ? ((Z = (5793 * Z + 8192) >> 14),
                              (Z =
                                -2040 > Z
                                  ? 0
                                  : 2024 <= Z
                                    ? 255
                                    : (Z + 2056) >> 4),
                              (Q[R + U] = Z),
                              (Q[R + U + 8] = Z),
                              (Q[R + U + 16] = Z),
                              (Q[R + U + 24] = Z),
                              (Q[R + U + 32] = Z),
                              (Q[R + U + 40] = Z),
                              (Q[R + U + 48] = Z),
                              (Q[R + U + 56] = Z))
                            : ((le = (5793 * Z + 2048) >> 12),
                              (Ee = (5793 * he + 2048) >> 12),
                              (H = ae),
                              (V = W),
                              (he = (2896 * (re - $) + 2048) >> 12),
                              ($ = (2896 * (re + $) + 2048) >> 12),
                              (le = ((le + Ee + 1) >> 1) + 4112),
                              (Ee = le - Ee),
                              (Z = (3784 * H + 1567 * V + 2048) >> 12),
                              (H = (1567 * H - 3784 * V + 2048) >> 12),
                              (V = Z),
                              (he = (he + Y + 1) >> 1),
                              (Y = he - Y),
                              ($ = ($ + fe + 1) >> 1),
                              (fe = $ - fe),
                              (le = (le + V + 1) >> 1),
                              (V = le - V),
                              (Ee = (Ee + H + 1) >> 1),
                              (H = Ee - H),
                              (Z = (2276 * he + 3406 * $ + 2048) >> 12),
                              (he = (3406 * he - 2276 * $ + 2048) >> 12),
                              ($ = Z),
                              (Z = (799 * fe + 4017 * Y + 2048) >> 12),
                              (fe = (4017 * fe - 799 * Y + 2048) >> 12),
                              (Y = Z),
                              (Z = le + $),
                              ($ = le - $),
                              (re = Ee + Y),
                              (W = Ee - Y),
                              (ae = H + fe),
                              (Y = H - fe),
                              (fe = V + he),
                              (he = V - he),
                              (Z = 16 > Z ? 0 : 4080 <= Z ? 255 : Z >> 4),
                              (re = 16 > re ? 0 : 4080 <= re ? 255 : re >> 4),
                              (ae = 16 > ae ? 0 : 4080 <= ae ? 255 : ae >> 4),
                              (fe = 16 > fe ? 0 : 4080 <= fe ? 255 : fe >> 4),
                              (he = 16 > he ? 0 : 4080 <= he ? 255 : he >> 4),
                              (Y = 16 > Y ? 0 : 4080 <= Y ? 255 : Y >> 4),
                              (W = 16 > W ? 0 : 4080 <= W ? 255 : W >> 4),
                              ($ = 16 > $ ? 0 : 4080 <= $ ? 255 : $ >> 4),
                              (Q[R + U] = Z),
                              (Q[R + U + 8] = re),
                              (Q[R + U + 16] = ae),
                              (Q[R + U + 24] = fe),
                              (Q[R + U + 32] = he),
                              (Q[R + U + 40] = Y),
                              (Q[R + U + 48] = W),
                              (Q[R + U + 56] = $)));
                    }
                  return v.a;
                }
                function y(_, v) {
                  var w =
                      2 < arguments.length && arguments[2] !== void 0
                        ? arguments[2]
                        : v,
                    z = _.length - 1;
                  if (((w = w < v ? w : v), v >= z)) return null;
                  var b = (_[v] << 8) | _[v + 1];
                  if (65472 <= b && 65534 >= b)
                    return { f: null, F: b, offset: v };
                  for (
                    var C = (_[w] << 8) | _[w + 1];
                    !(65472 <= C && 65534 >= C);
                  ) {
                    if (++w >= z) return null;
                    C = (_[w] << 8) | _[w + 1];
                  }
                  return { f: b.toString(16), F: C, offset: w };
                }
                var S = new Uint8Array([
                  0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12,
                  19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35,
                  42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51,
                  58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62,
                  63,
                ]);
                ((d.prototype = {
                  parse: function (_) {
                    function v() {
                      var H = (_[O] << 8) | _[O + 1];
                      return ((O += 2), H);
                    }
                    function w() {
                      var H = v();
                      H = O + H - 2;
                      var V = y(_, H, O);
                      return (
                        V &&
                          V.f &&
                          ((0, _util.warn)(
                            "readDataBlock - incorrect length, current marker is: " +
                              V.f,
                          ),
                          (H = V.offset)),
                        (H = _.subarray(O, H)),
                        (O += H.length),
                        H
                      );
                    }
                    function z(H) {
                      for (
                        var V = Math.ceil(H.v / 8 / H.s),
                          te = Math.ceil(H.g / 8 / H.u),
                          _e = 0;
                        _e < H.b.length;
                        _e++
                      ) {
                        le = H.b[_e];
                        var xe = Math.ceil((Math.ceil(H.v / 8) * le.h) / H.s),
                          we = Math.ceil((Math.ceil(H.g / 8) * le.j) / H.u);
                        ((le.a = new Int16Array(
                          64 * te * le.j * (V * le.h + 1),
                        )),
                          (le.c = xe),
                          (le.l = we));
                      }
                      ((H.P = V), (H.O = te));
                    }
                    var b = (
                        1 < arguments.length && arguments[1] !== void 0
                          ? arguments[1]
                          : {}
                      ).N,
                      C = b === void 0 ? null : b,
                      O = 0,
                      R = null,
                      k = 0;
                    b = [];
                    var U = [],
                      Q = [],
                      X = v();
                    if (X !== 65496) throw new r("SOI not found");
                    for (X = v(); X !== 65497;) {
                      switch (X) {
                        case 65504:
                        case 65505:
                        case 65506:
                        case 65507:
                        case 65508:
                        case 65509:
                        case 65510:
                        case 65511:
                        case 65512:
                        case 65513:
                        case 65514:
                        case 65515:
                        case 65516:
                        case 65517:
                        case 65518:
                        case 65519:
                        case 65534:
                          var Z = w();
                          X === 65518 &&
                            Z[0] === 65 &&
                            Z[1] === 100 &&
                            Z[2] === 111 &&
                            Z[3] === 98 &&
                            Z[4] === 101 &&
                            (R = {
                              version: (Z[5] << 8) | Z[6],
                              Y: (Z[7] << 8) | Z[8],
                              Z: (Z[9] << 8) | Z[10],
                              W: Z[11],
                            });
                          break;
                        case 65499:
                          X = v() + O - 2;
                          for (var re; O < X;) {
                            var ae = _[O++],
                              fe = new Uint16Array(64);
                            if (ae >> 4 === 0)
                              for (Z = 0; 64 > Z; Z++)
                                ((re = S[Z]), (fe[re] = _[O++]));
                            else if (ae >> 4 === 1)
                              for (Z = 0; 64 > Z; Z++)
                                ((re = S[Z]), (fe[re] = v()));
                            else throw new r("DQT - invalid table spec");
                            b[ae & 15] = fe;
                          }
                          break;
                        case 65472:
                        case 65473:
                        case 65474:
                          if (he)
                            throw new r("Only single frame JPEGs supported");
                          v();
                          var he = {};
                          for (
                            he.X = X === 65473,
                              he.S = X === 65474,
                              he.precision = _[O++],
                              X = v(),
                              he.g = C || X,
                              he.v = v(),
                              he.b = [],
                              he.C = {},
                              Z = _[O++],
                              X = fe = ae = 0;
                            X < Z;
                            X++
                          ) {
                            re = _[O];
                            var Y = _[O + 1] >> 4,
                              W = _[O + 1] & 15;
                            (ae < Y && (ae = Y),
                              fe < W && (fe = W),
                              (Y = he.b.push({
                                h: Y,
                                j: W,
                                T: _[O + 2],
                                G: null,
                              })),
                              (he.C[re] = Y - 1),
                              (O += 3));
                          }
                          ((he.s = ae), (he.u = fe), z(he));
                          break;
                        case 65476:
                          for (re = v(), X = 2; X < re;) {
                            for (
                              ae = _[O++], fe = new Uint8Array(16), Z = Y = 0;
                              16 > Z;
                              Z++, O++
                            )
                              Y += fe[Z] = _[O];
                            for (W = new Uint8Array(Y), Z = 0; Z < Y; Z++, O++)
                              W[Z] = _[O];
                            ((X += 17 + Y),
                              ((ae >> 4 === 0 ? Q : U)[ae & 15] = x(fe, W)));
                          }
                          break;
                        case 65501:
                          v();
                          var $ = v();
                          break;
                        case 65498:
                          for (
                            Z = ++k === 1 && !C,
                              v(),
                              ae = _[O++],
                              re = [],
                              X = 0;
                            X < ae;
                            X++
                          ) {
                            fe = he.C[_[O++]];
                            var le = he.b[fe];
                            ((fe = _[O++]),
                              (le.D = Q[fe >> 4]),
                              (le.o = U[fe & 15]),
                              re.push(le));
                          }
                          ((X = _[O++]), (ae = _[O++]), (fe = _[O++]));
                          try {
                            var Ee = h(
                              _,
                              O,
                              he,
                              re,
                              $,
                              X,
                              ae,
                              fe >> 4,
                              fe & 15,
                              Z,
                            );
                            O += Ee;
                          } catch (H) {
                            if (H instanceof c)
                              return (
                                (0, _util.warn)(
                                  'Attempting to re-parse JPEG image using "scanLines" parameter found in DNL marker (0xFFDC) segment.',
                                ),
                                this.parse(_, { N: H.g })
                              );
                            throw H;
                          }
                          break;
                        case 65500:
                          O += 4;
                          break;
                        case 65535:
                          _[O] !== 255 && O--;
                          break;
                        default:
                          if (
                            _[O - 3] === 255 &&
                            192 <= _[O - 2] &&
                            254 >= _[O - 2]
                          )
                            O -= 3;
                          else if ((Z = y(_, O - 2)) && Z.f)
                            ((0, _util.warn)(
                              "JpegImage.parse - unexpected data, current marker is: " +
                                Z.f,
                            ),
                              (O = Z.offset));
                          else throw new r("unknown marker " + X.toString(16));
                      }
                      X = v();
                    }
                    for (
                      this.width = he.v,
                        this.height = he.g,
                        this.A = R,
                        this.b = [],
                        X = 0;
                      X < he.b.length;
                      X++
                    )
                      ((le = he.b[X]),
                        ($ = b[le.T]) && (le.G = $),
                        this.b.push({
                          R: s(he, le),
                          U: le.h / he.s,
                          V: le.j / he.u,
                          c: le.c,
                          l: le.l,
                        }));
                    this.i = this.b.length;
                  },
                  L: function (_, v) {
                    var w = this.width / _,
                      z = this.height / v,
                      b,
                      C,
                      O = this.b.length,
                      R = _ * v * O,
                      k = new Uint8ClampedArray(R),
                      U = new Uint32Array(_);
                    for (C = 0; C < O; C++) {
                      var Q = this.b[C],
                        X = Q.U * w,
                        Z = Q.V * z,
                        re = C,
                        ae = Q.R,
                        fe = (Q.c + 1) << 3;
                      for (b = 0; b < _; b++)
                        ((Q = 0 | (b * X)),
                          (U[b] = ((Q & 4294967288) << 3) | (Q & 7)));
                      for (X = 0; X < v; X++)
                        for (
                          Q = 0 | (X * Z),
                            Q = (fe * (Q & 4294967288)) | ((Q & 7) << 3),
                            b = 0;
                          b < _;
                          b++
                        )
                          ((k[re] = ae[Q + U[b]]), (re += O));
                    }
                    if ((z = this.M))
                      for (C = 0; C < R;)
                        for (w = Q = 0; Q < O; Q++, C++, w += 2)
                          k[C] = ((k[C] * z[w]) >> 8) + z[w + 1];
                    return k;
                  },
                  w: function () {
                    return this.A
                      ? !!this.A.W
                      : this.i === 3
                        ? this.B !== 0
                        : this.B === 1;
                  },
                  I: function (_) {
                    for (var v, w, z, b = 0, C = _.length; b < C; b += 3)
                      ((v = _[b]),
                        (w = _[b + 1]),
                        (z = _[b + 2]),
                        (_[b] = v - 179.456 + 1.402 * z),
                        (_[b + 1] = v + 135.459 - 0.344 * w - 0.714 * z),
                        (_[b + 2] = v - 226.816 + 1.772 * w));
                    return _;
                  },
                  K: function (_) {
                    for (
                      var v, w, z, b, C = 0, O = 0, R = _.length;
                      O < R;
                      O += 4
                    )
                      ((v = _[O]),
                        (w = _[O + 1]),
                        (z = _[O + 2]),
                        (b = _[O + 3]),
                        (_[C++] =
                          -122.67195406894 +
                          w *
                            (-660635669420364e-19 * w +
                              0.000437130475926232 * z -
                              54080610064599e-18 * v +
                              0.00048449797120281 * b -
                              0.154362151871126) +
                          z *
                            (-0.000957964378445773 * z +
                              0.000817076911346625 * v -
                              0.00477271405408747 * b +
                              1.53380253221734) +
                          v *
                            (0.000961250184130688 * v -
                              0.00266257332283933 * b +
                              0.48357088451265) +
                          b * (-0.000336197177618394 * b + 0.484791561490776)),
                        (_[C++] =
                          107.268039397724 +
                          w *
                            (219927104525741e-19 * w -
                              0.000640992018297945 * z +
                              0.000659397001245577 * v +
                              0.000426105652938837 * b -
                              0.176491792462875) +
                          z *
                            (-0.000778269941513683 * z +
                              0.00130872261408275 * v +
                              0.000770482631801132 * b -
                              0.151051492775562) +
                          v *
                            (0.00126935368114843 * v -
                              0.00265090189010898 * b +
                              0.25802910206845) +
                          b * (-0.000318913117588328 * b - 0.213742400323665)),
                        (_[C++] =
                          -20.810012546947 +
                          w *
                            (-0.000570115196973677 * w -
                              263409051004589e-19 * z +
                              0.0020741088115012 * v -
                              0.00288260236853442 * b +
                              0.814272968359295) +
                          z *
                            (-153496057440975e-19 * z -
                              0.000132689043961446 * v +
                              0.000560833691242812 * b -
                              0.195152027534049) +
                          v *
                            (0.00174418132927582 * v -
                              0.00255243321439347 * b +
                              0.116935020465145) +
                          b * (-0.000343531996510555 * b + 0.24165260232407)));
                    return _.subarray(0, C);
                  },
                  J: function (_) {
                    for (var v, w, z, b = 0, C = _.length; b < C; b += 4)
                      ((v = _[b]),
                        (w = _[b + 1]),
                        (z = _[b + 2]),
                        (_[b] = 434.456 - v - 1.402 * z),
                        (_[b + 1] = 119.541 - v + 0.344 * w + 0.714 * z),
                        (_[b + 2] = 481.816 - v - 1.772 * w));
                    return _;
                  },
                  H: function (_) {
                    for (
                      var v, w, z, b, C = 0, O = 1 / 255, R = 0, k = _.length;
                      R < k;
                      R += 4
                    )
                      ((v = _[R] * O),
                        (w = _[R + 1] * O),
                        (z = _[R + 2] * O),
                        (b = _[R + 3] * O),
                        (_[C++] =
                          255 +
                          v *
                            (-4.387332384609988 * v +
                              54.48615194189176 * w +
                              18.82290502165302 * z +
                              212.25662451639585 * b -
                              285.2331026137004) +
                          w *
                            (1.7149763477362134 * w -
                              5.6096736904047315 * z -
                              17.873870861415444 * b -
                              5.497006427196366) +
                          z *
                            (-2.5217340131683033 * z -
                              21.248923337353073 * b +
                              17.5119270841813) -
                          b * (21.86122147463605 * b + 189.48180835922747)),
                        (_[C++] =
                          255 +
                          v *
                            (8.841041422036149 * v +
                              60.118027045597366 * w +
                              6.871425592049007 * z +
                              31.159100130055922 * b -
                              79.2970844816548) +
                          w *
                            (-15.310361306967817 * w +
                              17.575251261109482 * z +
                              131.35250912493976 * b -
                              190.9453302588951) +
                          z *
                            (4.444339102852739 * z +
                              9.8632861493405 * b -
                              24.86741582555878) -
                          b * (20.737325471181034 * b + 187.80453709719578)),
                        (_[C++] =
                          255 +
                          v *
                            (0.8842522430003296 * v +
                              8.078677503112928 * w +
                              30.89978309703729 * z -
                              0.23883238689178934 * b -
                              14.183576799673286) +
                          w *
                            (10.49593273432072 * w +
                              63.02378494754052 * z +
                              50.606957656360734 * b -
                              112.23884253719248) +
                          z *
                            (0.03296041114873217 * z +
                              115.60384449646641 * b -
                              193.58209356861505) -
                          b * (22.33816807309886 * b + 180.12613974708367)));
                    return _.subarray(0, C);
                  },
                  getData: function (_, v, w) {
                    if (4 < this.i) throw new r("Unsupported color mode");
                    if (((_ = this.L(_, v)), this.i === 1 && w)) {
                      ((w = _.length), (v = new Uint8ClampedArray(3 * w)));
                      for (var z = 0, b = 0; b < w; b++) {
                        var C = _[b];
                        ((v[z++] = C), (v[z++] = C), (v[z++] = C));
                      }
                      return v;
                    }
                    if (this.i === 3 && this.w()) return this.I(_);
                    if (this.i === 4) {
                      if (this.w()) return w ? this.K(_) : this.J(_);
                      if (w) return this.H(_);
                    }
                    return _;
                  },
                }),
                  (p.JpegDecoder = d));
              })();
            })(),
              (p.encodeImage = function (f, r, c, d) {
                var x = {
                  t256: [r],
                  t257: [c],
                  t258: [8, 8, 8, 8],
                  t259: [1],
                  t262: [2],
                  t273: [1e3],
                  t277: [4],
                  t278: [c],
                  t279: [r * c * 4],
                  t282: [1],
                  t283: [1],
                  t284: [1],
                  t286: [0],
                  t287: [0],
                  t296: [1],
                  t305: ["Photopea (UTIF.js)"],
                  t338: [1],
                };
                if (d) for (var h in d) x[h] = d[h];
                for (
                  var s = new Uint8Array(p.encode([x])),
                    y = new Uint8Array(f),
                    S = new Uint8Array(1e3 + r * c * 4),
                    h = 0;
                  h < s.length;
                  h++
                )
                  S[h] = s[h];
                for (var h = 0; h < y.length; h++) S[1e3 + h] = y[h];
                return S.buffer;
              }),
              (p.encode = function (f) {
                var r = new Uint8Array(2e4),
                  c = 4,
                  d = p._binBE;
                ((r[0] = 77), (r[1] = 77), (r[3] = 42));
                var x = 8;
                (d.writeUint(r, c, x), (c += 4));
                for (var h = 0; h < f.length; h++) {
                  var s = p._writeIFD(d, r, x, f[h]);
                  ((x = s[1]), h < f.length - 1 && d.writeUint(r, s[0], x));
                }
                return r.slice(0, x).buffer;
              }),
              (p.decode = function (f) {
                p.decode._decodeG3.allow2D = null;
                var r = new Uint8Array(f),
                  c = 0,
                  d = p._binBE.readASCII(r, c, 2);
                c += 2;
                var x = d == "II" ? p._binLE : p._binBE;
                (x.readUshort(r, c), (c += 2));
                var h = x.readUint(r, c);
                c += 4;
                for (var s = []; ;) {
                  var y = p._readIFD(x, r, h, s, 0, !1);
                  if (((h = x.readUint(r, y)), h == 0)) break;
                }
                return s;
              }),
              (p.decodeImage = function (f, r, c) {
                var d = new Uint8Array(f),
                  x = p._binBE.readASCII(d, 0, 2);
                if (r.t256 != null) {
                  ((r.isLE = x == "II"),
                    (r.width = r.t256[0]),
                    (r.height = r.t257[0]));
                  var h = r.t259 ? r.t259[0] : 1,
                    s = r.t266 ? r.t266[0] : 1;
                  r.t284 &&
                    r.t284[0] == 2 &&
                    u("PlanarConfiguration 2 should not be used!");
                  var y;
                  (r.t258
                    ? (y = Math.min(32, r.t258[0]) * r.t258.length)
                    : (y = r.t277 ? r.t277[0] : 1),
                    h == 1 &&
                      r.t279 != null &&
                      r.t278 &&
                      r.t262[0] == 32803 &&
                      (y = Math.round(
                        (r.t279[0] * 8) / (r.width * r.t278[0]),
                      )));
                  var S = Math.ceil((r.width * y) / 8) * 8,
                    _ = r.t273;
                  _ == null && (_ = r.t324);
                  var v = r.t279;
                  (h == 1 && _.length == 1 && (v = [r.height * (S >>> 3)]),
                    v == null && (v = r.t325));
                  var w = new Uint8Array(r.height * (S >>> 3)),
                    z = 0;
                  if (r.t322 != null) {
                    for (
                      var b = r.t322[0],
                        C = r.t323[0],
                        O = Math.floor((r.width + b - 1) / b),
                        R = Math.floor((r.height + C - 1) / C),
                        k = new Uint8Array(Math.ceil((b * C * y) / 8) | 0),
                        U = 0;
                      U < R;
                      U++
                    )
                      for (var Q = 0; Q < O; Q++) {
                        for (var X = U * O + Q, Z = 0; Z < k.length; Z++)
                          k[Z] = 0;
                        (p.decode._decompress(r, c, d, _[X], v[X], h, k, 0, s),
                          h == 6
                            ? (w = k)
                            : p._copyTile(
                                k,
                                Math.ceil((b * y) / 8) | 0,
                                C,
                                w,
                                Math.ceil((r.width * y) / 8) | 0,
                                r.height,
                                Math.ceil((Q * b * y) / 8) | 0,
                                U * C,
                              ));
                      }
                    z = w.length * 8;
                  } else {
                    var re = r.t278 ? r.t278[0] : r.height;
                    re = Math.min(re, r.height);
                    for (var X = 0; X < _.length; X++)
                      (p.decode._decompress(
                        r,
                        c,
                        d,
                        _[X],
                        v[X],
                        h,
                        w,
                        Math.ceil(z / 8) | 0,
                        s,
                      ),
                        (z += S * re));
                    z = Math.min(z, w.length * 8);
                  }
                  r.data = new Uint8Array(w.buffer, 0, Math.ceil(z / 8) | 0);
                }
              }),
              (p.decode._decompress = function (f, r, c, d, x, h, s, y, S) {
                if (h == 1 || (x == s.length && h != 32767))
                  for (var _ = 0; _ < x; _++) s[y + _] = c[d + _];
                else if (h == 3) p.decode._decodeG3(c, d, x, s, y, f.width, S);
                else if (h == 4) p.decode._decodeG4(c, d, x, s, y, f.width, S);
                else if (h == 5) p.decode._decodeLZW(c, d, s, y);
                else if (h == 6) p.decode._decodeOldJPEG(f, c, d, x, s, y);
                else if (h == 7) p.decode._decodeNewJPEG(f, c, d, x, s, y);
                else if (h == 8)
                  for (
                    var v = new Uint8Array(c.buffer, d, x),
                      w = M.inflate(v),
                      z = 0;
                    z < w.length;
                    z++
                  )
                    s[y + z] = w[z];
                else
                  h == 32767
                    ? p.decode._decodeARW(f, c, d, x, s, y)
                    : h == 32773
                      ? p.decode._decodePackBits(c, d, x, s, y)
                      : h == 32809
                        ? p.decode._decodeThunder(c, d, x, s, y)
                        : h == 34713
                          ? p.decode._decodeNikon(f, r, c, d, x, s, y)
                          : u("Unknown compression", h);
                var b = f.t258 ? Math.min(32, f.t258[0]) : 1,
                  C = f.t277 ? f.t277[0] : 1,
                  O = (b * C) >>> 3,
                  R = f.t278 ? f.t278[0] : f.height,
                  k = Math.ceil((b * C * f.width) / 8);
                if (b == 16 && !f.isLE && f.t33422 == null)
                  for (var U = 0; U < R; U++)
                    for (var Q = y + U * k, X = 1; X < k; X += 2) {
                      var Z = s[Q + X];
                      ((s[Q + X] = s[Q + X - 1]), (s[Q + X - 1] = Z));
                    }
                if (f.t317 && f.t317[0] == 2)
                  for (var U = 0; U < R; U++) {
                    var re = y + U * k;
                    if (b == 16)
                      for (var _ = O; _ < k; _ += 2) {
                        var ae =
                          ((s[re + _ + 1] << 8) | s[re + _]) +
                          ((s[re + _ - O + 1] << 8) | s[re + _ - O]);
                        ((s[re + _] = ae & 255),
                          (s[re + _ + 1] = (ae >>> 8) & 255));
                      }
                    else if (C == 3)
                      for (var _ = 3; _ < k; _ += 3)
                        ((s[re + _] = (s[re + _] + s[re + _ - 3]) & 255),
                          (s[re + _ + 1] =
                            (s[re + _ + 1] + s[re + _ - 2]) & 255),
                          (s[re + _ + 2] =
                            (s[re + _ + 2] + s[re + _ - 1]) & 255));
                    else
                      for (var _ = O; _ < k; _++)
                        s[re + _] = (s[re + _] + s[re + _ - O]) & 255;
                  }
              }),
              (p.decode._ljpeg_diff = function (f, r, c) {
                var d = p.decode._getbithuff,
                  x,
                  h;
                return (
                  (x = d(f, r, c[0], c)),
                  (h = d(f, r, x, 0)),
                  (h & (1 << (x - 1))) == 0 && (h -= (1 << x) - 1),
                  h
                );
              }),
              (p.decode._decodeARW = function (f, r, c, d, x, h) {
                var s = f.t256[0],
                  y = f.t257[0],
                  S = f.t258[0],
                  _ = f.isLE ? p._binLE : p._binBE,
                  v = s * y == d || s * y * 1.5 == d;
                if (!v) {
                  y += 8;
                  var w = [c, 0, 0, 0],
                    z = new Uint16Array(32770),
                    b = [
                      3857, 3856, 3599, 3342, 3085, 2828, 2571, 2314, 2057,
                      1800, 1543, 1286, 1029, 772, 771, 768, 514, 513,
                    ],
                    te,
                    C,
                    O,
                    he,
                    fe,
                    R = 0,
                    k = p.decode._ljpeg_diff;
                  for (z[0] = 15, O = te = 0; te < 18; te++)
                    for (var U = 32768 >>> (b[te] >>> 8), C = 0; C < U; C++)
                      z[++O] = b[te];
                  for (he = s; he--;)
                    for (fe = 0; fe < y + 1; fe += 2)
                      if ((fe == y && (fe = 1), (R += k(r, w, z)), fe < y)) {
                        var Q = R & 4095;
                        p.decode._putsF(x, (fe * s + he) * S, Q << (16 - S));
                      }
                  return;
                }
                if (s * y * 1.5 == d) {
                  for (var te = 0; te < d; te += 3) {
                    var X = r[c + te + 0],
                      Z = r[c + te + 1],
                      re = r[c + te + 2];
                    ((x[h + te] = (Z << 4) | (X >>> 4)),
                      (x[h + te + 1] = (X << 4) | (re >>> 4)),
                      (x[h + te + 2] = (re << 4) | (Z >>> 4)));
                  }
                  return;
                }
                var ae = new Uint16Array(16),
                  fe,
                  he,
                  Y,
                  W,
                  $,
                  le,
                  Ee,
                  H,
                  V,
                  te,
                  _e,
                  xe = new Uint8Array(s + 1);
                for (fe = 0; fe < y; fe++) {
                  for (var we = 0; we < s; we++) xe[we] = r[c++];
                  for (_e = 0, he = 0; he < s - 30; _e += 16) {
                    for (
                      W = 2047 & (Y = _.readUint(xe, _e)),
                        $ = 2047 & (Y >>> 11),
                        le = 15 & (Y >>> 22),
                        Ee = 15 & (Y >>> 26),
                        H = 0;
                      H < 4 && 128 << H <= W - $;
                      H++
                    );
                    for (V = 30, te = 0; te < 16; te++)
                      te == le
                        ? (ae[te] = W)
                        : te == Ee
                          ? (ae[te] = $)
                          : ((ae[te] =
                              (((_.readUshort(xe, _e + (V >> 3)) >>> (V & 7)) &
                                127) <<
                                H) +
                              $),
                            ae[te] > 2047 && (ae[te] = 2047),
                            (V += 7));
                    for (te = 0; te < 16; te++, he += 2) {
                      var Q = ae[te] << 1;
                      p.decode._putsF(x, (fe * s + he) * S, Q << (16 - S));
                    }
                    he -= he & 1 ? 1 : 31;
                  }
                }
              }),
              (p.decode._decodeNikon = function (f, r, c, d, x, h, s) {
                var y = [
                    [
                      0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 5, 4,
                      3, 6, 2, 7, 1, 0, 8, 9, 11, 10, 12,
                    ],
                    [
                      0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 57, 90,
                      56, 39, 22, 5, 4, 3, 2, 1, 0, 11, 12, 12,
                    ],
                    [
                      0, 0, 1, 4, 2, 3, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 4,
                      6, 3, 7, 2, 8, 1, 9, 0, 10, 11, 12,
                    ],
                    [
                      0, 0, 1, 4, 3, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 5, 6,
                      4, 7, 8, 3, 9, 2, 1, 0, 10, 11, 12, 13, 14,
                    ],
                    [
                      0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 8, 92,
                      75, 58, 41, 7, 6, 5, 4, 3, 2, 1, 0, 13, 14,
                    ],
                    [
                      0, 0, 1, 4, 2, 2, 3, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 7, 6,
                      8, 5, 9, 4, 10, 3, 11, 12, 2, 0, 1, 13, 14,
                    ],
                  ],
                  S = f.t256[0],
                  _ = f.t257[0],
                  v = f.t258[0],
                  w = 0,
                  z = 0,
                  b = p.decode._make_decoder,
                  C = p.decode._getbithuff,
                  O = r[0].exifIFD.makerNote,
                  R = O.t150 ? O.t150 : O.t140,
                  k = 0,
                  U = R[k++],
                  Q = R[k++];
                ((U == 73 || Q == 88) && (k += 2110),
                  U == 70 && (w = 2),
                  v == 14 && (w += 3));
                for (
                  var X = [
                      [0, 0],
                      [0, 0],
                    ],
                    Z = f.isLE ? p._binLE : p._binBE,
                    Y = 0;
                  Y < 2;
                  Y++
                )
                  for (var re = 0; re < 2; re++)
                    ((X[Y][re] = Z.readShort(R, k)), (k += 2));
                var ae = (1 << v) & 32767,
                  fe = 0,
                  he = Z.readShort(R, k);
                ((k += 2),
                  he > 1 && (fe = Math.floor(ae / (he - 1))),
                  U == 68 && Q == 32 && fe > 0 && (z = Z.readShort(R, 562)));
                var Y,
                  W,
                  $,
                  le,
                  Ee,
                  H,
                  V = [0, 0],
                  te = b(y[w]),
                  _e = [d, 0, 0, 0];
                for (W = 0; W < _; W++)
                  for (z && W == z && (te = b(y[w + 1])), $ = 0; $ < S; $++) {
                    ((Y = C(c, _e, te[0], te)),
                      (le = Y & 15),
                      (Ee = Y >>> 4),
                      (H = (((C(c, _e, le - Ee, 0) << 1) + 1) << Ee) >>> 1),
                      (H & (1 << (le - 1))) == 0 &&
                        (H -= (1 << le) - (Ee == 0 ? 1 : 0)),
                      $ < 2 ? (V[$] = X[W & 1][$] += H) : (V[$ & 1] += H));
                    var xe = Math.min(Math.max(V[$ & 1], 0), (1 << v) - 1),
                      we = (W * S + $) * v;
                    p.decode._putsF(h, we, xe << (16 - v));
                  }
              }),
              (p.decode._putsF = function (f, r, c) {
                c = c << (8 - (r & 7));
                var d = r >>> 3;
                ((f[d] |= c >>> 16), (f[d + 1] |= c >>> 8), (f[d + 2] |= c));
              }),
              (p.decode._getbithuff = function (f, r, c, d) {
                var x = 0;
                p.decode._get_byte;
                var h,
                  s = r[0],
                  y = r[1],
                  S = r[2],
                  _ = r[3];
                if (c == 0 || S < 0) return 0;
                for (; !_ && S < c && (h = f[s++]) != -1 && !(_ = x);)
                  ((y = (y << 8) + h), (S += 8));
                if (
                  ((h = (y << (32 - S)) >>> (32 - c)),
                  d ? ((S -= d[h + 1] >>> 8), (h = d[h + 1] & 255)) : (S -= c),
                  S < 0)
                )
                  throw "e";
                return ((r[0] = s), (r[1] = y), (r[2] = S), (r[3] = _), h);
              }),
              (p.decode._make_decoder = function (f) {
                var r,
                  c,
                  d,
                  x,
                  h,
                  s = [];
                for (r = 16; r != 0 && !f[r]; r--);
                var y = 17;
                for (s[0] = r, d = c = 1; c <= r; c++)
                  for (x = 0; x < f[c]; x++, ++y)
                    for (h = 0; h < 1 << (r - c); h++)
                      d <= 1 << r && (s[d++] = (c << 8) | f[y]);
                return s;
              }),
              (p.decode._decodeNewJPEG = function (f, r, c, d, x, h) {
                var s = f.t347,
                  y = s ? s.length : 0,
                  S = new Uint8Array(y + d);
                if (s) {
                  for (
                    var _ = 216, v = 217, w = 0, z = 0;
                    z < y - 1 && !(s[z] == 255 && s[z + 1] == v);
                    z++
                  )
                    S[w++] = s[z];
                  var b = r[c],
                    C = r[c + 1];
                  (b != 255 || C != _) && ((S[w++] = b), (S[w++] = C));
                  for (var z = 2; z < d; z++) S[w++] = r[c + z];
                } else for (var z = 0; z < d; z++) S[z] = r[c + z];
                if (f.t262[0] == 32803 || f.t262[0] == 34892) {
                  var O = f.t258[0],
                    R = p.LosslessJpegDecode(S),
                    k = R.length;
                  if (O == 16)
                    if (f.isLE)
                      for (var z = 0; z < k; z++)
                        ((x[h + (z << 1)] = R[z] & 255),
                          (x[h + (z << 1) + 1] = R[z] >>> 8));
                    else
                      for (var z = 0; z < k; z++)
                        ((x[h + (z << 1)] = R[z] >>> 8),
                          (x[h + (z << 1) + 1] = R[z] & 255));
                  else if (O == 14 || O == 12)
                    for (var U = 16 - O, z = 0; z < k; z++)
                      p.decode._putsF(x, z * O, R[z] << U);
                  else throw new Error("unsupported bit depth " + O);
                } else {
                  var Q = new p.JpegDecoder();
                  Q.parse(S);
                  for (
                    var X = Q.getData(Q.width, Q.height), z = 0;
                    z < X.length;
                    z++
                  )
                    x[h + z] = X[z];
                }
                f.t262[0] == 6 && (f.t262[0] = 2);
              }),
              (p.decode._decodeOldJPEGInit = function (f, r, c, d) {
                var x = 216,
                  h = 219,
                  s = 196,
                  y = 221,
                  S = 192,
                  _ = 218,
                  v = 0,
                  w = 0,
                  z,
                  b,
                  C = !1,
                  O,
                  R,
                  k,
                  U = f.t513,
                  Q = U ? U[0] : 0,
                  X = f.t514,
                  Z = X ? X[0] : 0,
                  re = f.t324 || f.t273 || U,
                  ae = f.t530,
                  fe = 0,
                  he = 0,
                  Y = f.t277 ? f.t277[0] : 1,
                  W = f.t515;
                if ((re && ((w = re[0]), (C = re.length > 1)), !C)) {
                  if (r[c] == 255 && r[c + 1] == x) return { jpegOffset: c };
                  if (
                    U != null &&
                    (r[c + Q] == 255 && r[c + Q + 1] == x
                      ? (v = c + Q)
                      : u("JPEGInterchangeFormat does not point to SOI"),
                    X == null
                      ? u("JPEGInterchangeFormatLength field is missing")
                      : (Q >= w || Q + Z <= w) &&
                        u("JPEGInterchangeFormatLength field value is invalid"),
                    v != null)
                  )
                    return { jpegOffset: v };
                }
                if (
                  (ae != null && ((fe = ae[0]), (he = ae[1])),
                  U != null && X != null)
                )
                  if (Z >= 2 && Q + Z <= w) {
                    for (
                      r[c + Q + Z - 2] == 255 && r[c + Q + Z - 1] == x
                        ? (z = new Uint8Array(Z - 2))
                        : (z = new Uint8Array(Z)),
                        O = 0;
                      O < z.length;
                      O++
                    )
                      z[O] = r[c + Q + O];
                    u(
                      "Incorrect JPEG interchange format: using JPEGInterchangeFormat offset to derive tables",
                    );
                  } else
                    u(
                      "JPEGInterchangeFormat+JPEGInterchangeFormatLength > offset to first strip or tile",
                    );
                if (z == null) {
                  var $ = 0,
                    le = [];
                  ((le[$++] = 255), (le[$++] = x));
                  var Ee = f.t519;
                  if (Ee == null) throw new Error("JPEGQTables tag is missing");
                  for (O = 0; O < Ee.length; O++)
                    for (
                      le[$++] = 255,
                        le[$++] = h,
                        le[$++] = 0,
                        le[$++] = 67,
                        le[$++] = O,
                        R = 0;
                      R < 64;
                      R++
                    )
                      le[$++] = r[c + Ee[O] + R];
                  for (k = 0; k < 2; k++) {
                    var H = f[k == 0 ? "t520" : "t521"];
                    if (H == null)
                      throw new Error(
                        (k == 0 ? "JPEGDCTables" : "JPEGACTables") +
                          " tag is missing",
                      );
                    for (O = 0; O < H.length; O++) {
                      ((le[$++] = 255), (le[$++] = s));
                      var V = 19;
                      for (R = 0; R < 16; R++) V += r[c + H[O] + R];
                      for (
                        le[$++] = V >>> 8,
                          le[$++] = V & 255,
                          le[$++] = O | (k << 4),
                          R = 0;
                        R < 16;
                        R++
                      )
                        le[$++] = r[c + H[O] + R];
                      for (R = 0; R < V; R++) le[$++] = r[c + H[O] + 16 + R];
                    }
                  }
                  if (
                    ((le[$++] = 255),
                    (le[$++] = S),
                    (le[$++] = 0),
                    (le[$++] = 8 + 3 * Y),
                    (le[$++] = 8),
                    (le[$++] = (f.height >>> 8) & 255),
                    (le[$++] = f.height & 255),
                    (le[$++] = (f.width >>> 8) & 255),
                    (le[$++] = f.width & 255),
                    (le[$++] = Y),
                    Y == 1)
                  )
                    ((le[$++] = 1), (le[$++] = 17), (le[$++] = 0));
                  else
                    for (O = 0; O < 3; O++)
                      ((le[$++] = O + 1),
                        (le[$++] = O != 0 ? 17 : ((fe & 15) << 4) | (he & 15)),
                        (le[$++] = O));
                  (W != null &&
                    W[0] != 0 &&
                    ((le[$++] = 255),
                    (le[$++] = y),
                    (le[$++] = 0),
                    (le[$++] = 4),
                    (le[$++] = (W[0] >>> 8) & 255),
                    (le[$++] = W[0] & 255)),
                    (z = new Uint8Array(le)));
                }
                var te = -1;
                for (O = 0; O < z.length - 1;) {
                  if (z[O] == 255 && z[O + 1] == S) {
                    te = O;
                    break;
                  }
                  O++;
                }
                if (te == -1) {
                  var _e = new Uint8Array(z.length + 10 + 3 * Y);
                  _e.set(z);
                  var xe = z.length;
                  if (
                    ((te = z.length),
                    (z = _e),
                    (z[xe++] = 255),
                    (z[xe++] = S),
                    (z[xe++] = 0),
                    (z[xe++] = 8 + 3 * Y),
                    (z[xe++] = 8),
                    (z[xe++] = (f.height >>> 8) & 255),
                    (z[xe++] = f.height & 255),
                    (z[xe++] = (f.width >>> 8) & 255),
                    (z[xe++] = f.width & 255),
                    (z[xe++] = Y),
                    Y == 1)
                  )
                    ((z[xe++] = 1), (z[xe++] = 17), (z[xe++] = 0));
                  else
                    for (O = 0; O < 3; O++)
                      ((z[xe++] = O + 1),
                        (z[xe++] = O != 0 ? 17 : ((fe & 15) << 4) | (he & 15)),
                        (z[xe++] = O));
                }
                if (r[w] == 255 && r[w + 1] == _) {
                  var we = (r[w + 2] << 8) | r[w + 3];
                  for (
                    b = new Uint8Array(we + 2),
                      b[0] = r[w],
                      b[1] = r[w + 1],
                      b[2] = r[w + 2],
                      b[3] = r[w + 3],
                      O = 0;
                    O < we - 2;
                    O++
                  )
                    b[O + 4] = r[w + O + 4];
                } else {
                  b = new Uint8Array(8 + 2 * Y);
                  var je = 0;
                  if (
                    ((b[je++] = 255),
                    (b[je++] = _),
                    (b[je++] = 0),
                    (b[je++] = 6 + 2 * Y),
                    (b[je++] = Y),
                    Y == 1)
                  )
                    ((b[je++] = 1), (b[je++] = 0));
                  else
                    for (O = 0; O < 3; O++)
                      ((b[je++] = O + 1), (b[je++] = (O << 4) | O));
                  ((b[je++] = 0), (b[je++] = 63), (b[je++] = 0));
                }
                return {
                  jpegOffset: c,
                  tables: z,
                  sosMarker: b,
                  sofPosition: te,
                };
              }),
              (p.decode._decodeOldJPEG = function (f, r, c, d, x, h) {
                var s,
                  y,
                  S,
                  _,
                  v,
                  w = p.decode._decodeOldJPEGInit(f, r, c, d);
                if (w.jpegOffset != null)
                  for (
                    y = c + d - w.jpegOffset, _ = new Uint8Array(y), s = 0;
                    s < y;
                    s++
                  )
                    _[s] = r[w.jpegOffset + s];
                else {
                  for (
                    S = w.tables.length,
                      _ = new Uint8Array(S + w.sosMarker.length + d + 2),
                      _.set(w.tables),
                      v = S,
                      _[w.sofPosition + 5] = (f.height >>> 8) & 255,
                      _[w.sofPosition + 6] = f.height & 255,
                      _[w.sofPosition + 7] = (f.width >>> 8) & 255,
                      _[w.sofPosition + 8] = f.width & 255,
                      (r[c] != 255 || r[c + 1] != SOS) &&
                        (_.set(w.sosMarker, v), (v += sosMarker.length)),
                      s = 0;
                    s < d;
                    s++
                  )
                    _[v++] = r[c + s];
                  ((_[v++] = 255), (_[v++] = EOI));
                }
                var z = new p.JpegDecoder();
                z.parse(_);
                for (
                  var b = z.getData(z.width, z.height), s = 0;
                  s < b.length;
                  s++
                )
                  x[h + s] = b[s];
                f.t262 && f.t262[0] == 6 && (f.t262[0] = 2);
              }),
              (p.decode._decodePackBits = function (f, r, c, d, x) {
                for (
                  var h = new Int8Array(f.buffer),
                    s = new Int8Array(d.buffer),
                    y = r + c;
                  r < y;
                ) {
                  var S = h[r];
                  if ((r++, S >= 0 && S < 128))
                    for (var _ = 0; _ < S + 1; _++) ((s[x] = h[r]), x++, r++);
                  if (S >= -127 && S < 0) {
                    for (var _ = 0; _ < -S + 1; _++) ((s[x] = h[r]), x++);
                    r++;
                  }
                }
              }),
              (p.decode._decodeThunder = function (f, r, c, d, x) {
                for (
                  var h = [0, 1, 0, -1],
                    s = [0, 1, 2, 3, 0, -3, -2, -1],
                    y = r + c,
                    S = x * 2,
                    _ = 0;
                  r < y;
                ) {
                  var v = f[r],
                    w = v >>> 6,
                    z = v & 63;
                  if (
                    (r++,
                    w == 3 &&
                      ((_ = z & 15),
                      (d[S >>> 1] |= _ << (4 * ((1 - S) & 1))),
                      S++),
                    w == 0)
                  )
                    for (var b = 0; b < z; b++)
                      ((d[S >>> 1] |= _ << (4 * ((1 - S) & 1))), S++);
                  if (w == 2)
                    for (var b = 0; b < 2; b++) {
                      var C = (z >>> (3 * (1 - b))) & 7;
                      C != 4 &&
                        ((_ += s[C]),
                        (d[S >>> 1] |= _ << (4 * ((1 - S) & 1))),
                        S++);
                    }
                  if (w == 1)
                    for (var b = 0; b < 3; b++) {
                      var C = (z >>> (2 * (2 - b))) & 3;
                      C != 2 &&
                        ((_ += h[C]),
                        (d[S >>> 1] |= _ << (4 * ((1 - S) & 1))),
                        S++);
                    }
                }
              }),
              (p.decode._dmap = {
                1: 0,
                "011": 1,
                "000011": 2,
                "0000011": 3,
                "010": -1,
                "000010": -2,
                "0000010": -3,
              }),
              (p.decode._lens = (function () {
                var f = function (S, _, v, w) {
                    for (var z = 0; z < _.length; z++) S[_[z]] = v + z * w;
                  },
                  r =
                    "00110101,000111,0111,1000,1011,1100,1110,1111,10011,10100,00111,01000,001000,000011,110100,110101,101010,101011,0100111,0001100,0001000,0010111,0000011,0000100,0101000,0101011,0010011,0100100,0011000,00000010,00000011,00011010,00011011,00010010,00010011,00010100,00010101,00010110,00010111,00101000,00101001,00101010,00101011,00101100,00101101,00000100,00000101,00001010,00001011,01010010,01010011,01010100,01010101,00100100,00100101,01011000,01011001,01011010,01011011,01001010,01001011,00110010,00110011,00110100",
                  c =
                    "0000110111,010,11,10,011,0011,0010,00011,000101,000100,0000100,0000101,0000111,00000100,00000111,000011000,0000010111,0000011000,0000001000,00001100111,00001101000,00001101100,00000110111,00000101000,00000010111,00000011000,000011001010,000011001011,000011001100,000011001101,000001101000,000001101001,000001101010,000001101011,000011010010,000011010011,000011010100,000011010101,000011010110,000011010111,000001101100,000001101101,000011011010,000011011011,000001010100,000001010101,000001010110,000001010111,000001100100,000001100101,000001010010,000001010011,000000100100,000000110111,000000111000,000000100111,000000101000,000001011000,000001011001,000000101011,000000101100,000001011010,000001100110,000001100111",
                  d =
                    "11011,10010,010111,0110111,00110110,00110111,01100100,01100101,01101000,01100111,011001100,011001101,011010010,011010011,011010100,011010101,011010110,011010111,011011000,011011001,011011010,011011011,010011000,010011001,010011010,011000,010011011",
                  x =
                    "0000001111,000011001000,000011001001,000001011011,000000110011,000000110100,000000110101,0000001101100,0000001101101,0000001001010,0000001001011,0000001001100,0000001001101,0000001110010,0000001110011,0000001110100,0000001110101,0000001110110,0000001110111,0000001010010,0000001010011,0000001010100,0000001010101,0000001011010,0000001011011,0000001100100,0000001100101",
                  h =
                    "00000001000,00000001100,00000001101,000000010010,000000010011,000000010100,000000010101,000000010110,000000010111,000000011100,000000011101,000000011110,000000011111";
                ((r = r.split(",")),
                  (c = c.split(",")),
                  (d = d.split(",")),
                  (x = x.split(",")),
                  (h = h.split(",")));
                var s = {},
                  y = {};
                return (
                  f(s, r, 0, 1),
                  f(s, d, 64, 64),
                  f(s, h, 1792, 64),
                  f(y, c, 0, 1),
                  f(y, x, 64, 64),
                  f(y, h, 1792, 64),
                  [s, y]
                );
              })()),
              (p.decode._decodeG4 = function (f, r, c, d, x, h, s) {
                for (
                  var y = p.decode,
                    S = r << 3,
                    _ = 0,
                    v = "",
                    w = [],
                    z = [],
                    b = 0;
                  b < h;
                  b++
                )
                  z.push(0);
                z = y._makeDiff(z);
                for (
                  var C = 0,
                    O = 0,
                    R = 0,
                    k = 0,
                    U = 0,
                    Q = 0,
                    X = "",
                    Z = 0,
                    re = Math.ceil(h / 8) * 8;
                  S >>> 3 < r + c;
                ) {
                  ((R = y._findDiff(z, C + (C == 0 ? 0 : 1), 1 - U)),
                    (k = y._findDiff(z, R, U)));
                  var ae = 0;
                  if (
                    (s == 1 && (ae = (f[S >>> 3] >>> (7 - (S & 7))) & 1),
                    s == 2 && (ae = (f[S >>> 3] >>> (S & 7)) & 1),
                    S++,
                    (v += ae),
                    X == "H")
                  ) {
                    if (y._lens[U][v] != null) {
                      var fe = y._lens[U][v];
                      ((v = ""),
                        (_ += fe),
                        fe < 64 &&
                          (y._addNtimes(w, _, U),
                          (C += _),
                          (U = 1 - U),
                          (_ = 0),
                          Z--,
                          Z == 0 && (X = "")));
                    }
                  } else
                    (v == "0001" &&
                      ((v = ""), y._addNtimes(w, k - C, U), (C = k)),
                      v == "001" && ((v = ""), (X = "H"), (Z = 2)),
                      y._dmap[v] != null &&
                        ((O = R + y._dmap[v]),
                        y._addNtimes(w, O - C, U),
                        (C = O),
                        (v = ""),
                        (U = 1 - U)));
                  w.length == h &&
                    X == "" &&
                    (y._writeBits(w, d, x * 8 + Q * re),
                    (U = 0),
                    Q++,
                    (C = 0),
                    (z = y._makeDiff(w)),
                    (w = []));
                }
              }),
              (p.decode._findDiff = function (f, r, c) {
                for (var d = 0; d < f.length; d += 2)
                  if (f[d] >= r && f[d + 1] == c) return f[d];
              }),
              (p.decode._makeDiff = function (f) {
                var r = [];
                f[0] == 1 && r.push(0, 1);
                for (var c = 1; c < f.length; c++)
                  f[c - 1] != f[c] && r.push(c, f[c]);
                return (r.push(f.length, 0, f.length, 1), r);
              }),
              (p.decode._decodeG3 = function (f, r, c, d, x, h, s) {
                for (
                  var y = p.decode,
                    S = r << 3,
                    _ = 0,
                    v = "",
                    w = [],
                    z = [],
                    b = 0;
                  b < h;
                  b++
                )
                  w.push(0);
                for (
                  var C = 0,
                    O = 0,
                    R = 0,
                    k = 0,
                    U = 0,
                    Q = -1,
                    X = "",
                    Z = 0,
                    re = !1,
                    ae = Math.ceil(h / 8) * 8;
                  S >>> 3 < r + c;
                ) {
                  ((R = y._findDiff(z, C + (C == 0 ? 0 : 1), 1 - U)),
                    (k = y._findDiff(z, R, U)));
                  var fe = 0;
                  if (
                    (s == 1 && (fe = (f[S >>> 3] >>> (7 - (S & 7))) & 1),
                    s == 2 && (fe = (f[S >>> 3] >>> (S & 7)) & 1),
                    S++,
                    (v += fe),
                    re)
                  ) {
                    if (y._lens[U][v] != null) {
                      var he = y._lens[U][v];
                      ((v = ""),
                        (_ += he),
                        he < 64 &&
                          (y._addNtimes(w, _, U), (U = 1 - U), (_ = 0)));
                    }
                  } else if (X == "H") {
                    if (y._lens[U][v] != null) {
                      var he = y._lens[U][v];
                      ((v = ""),
                        (_ += he),
                        he < 64 &&
                          (y._addNtimes(w, _, U),
                          (C += _),
                          (U = 1 - U),
                          (_ = 0),
                          Z--,
                          Z == 0 && (X = "")));
                    }
                  } else
                    (v == "0001" &&
                      ((v = ""), y._addNtimes(w, k - C, U), (C = k)),
                      v == "001" && ((v = ""), (X = "H"), (Z = 2)),
                      y._dmap[v] != null &&
                        ((O = R + y._dmap[v]),
                        y._addNtimes(w, O - C, U),
                        (C = O),
                        (v = ""),
                        (U = 1 - U)));
                  v.endsWith("000000000001") &&
                    (Q >= 0 && y._writeBits(w, d, x * 8 + Q * ae),
                    s == 1 && (re = ((f[S >>> 3] >>> (7 - (S & 7))) & 1) == 1),
                    s == 2 && (re = ((f[S >>> 3] >>> (S & 7)) & 1) == 1),
                    S++,
                    y._decodeG3.allow2D == null && (y._decodeG3.allow2D = re),
                    y._decodeG3.allow2D || ((re = !0), S--),
                    (v = ""),
                    (U = 0),
                    Q++,
                    (C = 0),
                    (z = y._makeDiff(w)),
                    (w = []));
                }
                w.length == h && y._writeBits(w, d, x * 8 + Q * ae);
              }),
              (p.decode._addNtimes = function (f, r, c) {
                for (var d = 0; d < r; d++) f.push(c);
              }),
              (p.decode._writeBits = function (f, r, c) {
                for (var d = 0; d < f.length; d++)
                  r[(c + d) >>> 3] |= f[d] << (7 - ((c + d) & 7));
              }),
              (p.decode._decodeLZW = function (f, r, c, d) {
                if (p.decode._lzwTab == null) {
                  for (
                    var x = new Uint32Array(65535),
                      h = new Uint16Array(65535),
                      v = new Uint8Array(2e6),
                      s = 0;
                    s < 256;
                    s++
                  )
                    ((v[s << 2] = s), (x[s] = s << 2), (h[s] = 1));
                  p.decode._lzwTab = [x, h, v];
                }
                for (
                  var y = p.decode._copyData,
                    S = p.decode._lzwTab[0],
                    _ = p.decode._lzwTab[1],
                    v = p.decode._lzwTab[2],
                    w = 258,
                    z = 1032,
                    b = 9,
                    C = r << 3,
                    O = 256,
                    R = 257,
                    k = 0,
                    U = 0,
                    Q = 0;
                  (k =
                    (f[C >>> 3] << 16) |
                    (f[(C + 8) >>> 3] << 8) |
                    f[(C + 16) >>> 3]),
                    (U = (k >> (24 - (C & 7) - b)) & ((1 << b) - 1)),
                    (C += b),
                    U != R;
                ) {
                  if (U == O) {
                    if (
                      ((b = 9),
                      (w = 258),
                      (z = 1032),
                      (k =
                        (f[C >>> 3] << 16) |
                        (f[(C + 8) >>> 3] << 8) |
                        f[(C + 16) >>> 3]),
                      (U = (k >> (24 - (C & 7) - b)) & ((1 << b) - 1)),
                      (C += b),
                      U == R)
                    )
                      break;
                    ((c[d] = U), d++);
                  } else if (U < w) {
                    var X = S[U],
                      Z = _[U];
                    if ((y(v, X, c, d, Z), (d += Z), Q >= w))
                      ((S[w] = z),
                        (v[S[w]] = X[0]),
                        (_[w] = 1),
                        (z = (z + 1 + 3) & -4),
                        w++);
                    else {
                      S[w] = z;
                      var re = S[Q],
                        ae = _[Q];
                      (y(v, re, v, z, ae),
                        (v[z + ae] = v[X]),
                        ae++,
                        (_[w] = ae),
                        w++,
                        (z = (z + ae + 3) & -4));
                    }
                    w + 1 == 1 << b && b++;
                  } else {
                    if (Q >= w) ((S[w] = z), (_[w] = 0), w++);
                    else {
                      S[w] = z;
                      var re = S[Q],
                        ae = _[Q];
                      (y(v, re, v, z, ae),
                        (v[z + ae] = v[z]),
                        ae++,
                        (_[w] = ae),
                        w++,
                        y(v, z, c, d, ae),
                        (d += ae),
                        (z = (z + ae + 3) & -4));
                    }
                    w + 1 == 1 << b && b++;
                  }
                  Q = U;
                }
              }),
              (p.decode._copyData = function (f, r, c, d, x) {
                for (var h = 0; h < x; h += 4)
                  ((c[d + h] = f[r + h]),
                    (c[d + h + 1] = f[r + h + 1]),
                    (c[d + h + 2] = f[r + h + 2]),
                    (c[d + h + 3] = f[r + h + 3]));
              }),
              (p.tags = {}),
              (p.ttypes = {
                256: 3,
                257: 3,
                258: 3,
                259: 3,
                262: 3,
                273: 4,
                274: 3,
                277: 3,
                278: 4,
                279: 4,
                282: 5,
                283: 5,
                284: 3,
                286: 5,
                287: 5,
                296: 3,
                305: 2,
                306: 2,
                338: 3,
                513: 4,
                514: 4,
                34665: 4,
              }),
              (p._readIFD = function (f, r, c, d, x, h) {
                var s = f.readUshort(r, c);
                c += 2;
                var y = {};
                (d.push(y),
                  h && u("   ".repeat(x), d.length - 1, ">>>----------------"));
                for (var S = 0; S < s; S++) {
                  var _ = f.readUshort(r, c);
                  c += 2;
                  var v = f.readUshort(r, c);
                  c += 2;
                  var w = f.readUint(r, c);
                  c += 4;
                  var z = f.readUint(r, c);
                  c += 4;
                  var b = [];
                  if (
                    ((v == 1 || v == 7) &&
                      (b = new Uint8Array(r.buffer, w < 5 ? c - 4 : z, w)),
                    v == 2)
                  ) {
                    var C = w < 5 ? c - 4 : z,
                      O = r[C];
                    O < 128
                      ? b.push(f.readASCII(r, C, w - 1))
                      : (b = new Uint8Array(r.buffer, C, w - 1));
                  }
                  if (v == 3)
                    for (var R = 0; R < w; R++)
                      b.push(f.readUshort(r, (w < 3 ? c - 4 : z) + 2 * R));
                  if (v == 4)
                    for (var R = 0; R < w; R++)
                      b.push(f.readUint(r, (w < 2 ? c - 4 : z) + 4 * R));
                  if (v == 5)
                    for (var R = 0; R < w; R++)
                      b.push(
                        f.readUint(r, z + R * 8) / f.readUint(r, z + R * 8 + 4),
                      );
                  if (v == 8)
                    for (var R = 0; R < w; R++)
                      b.push(f.readShort(r, (w < 3 ? c - 4 : z) + 2 * R));
                  if (v == 9)
                    for (var R = 0; R < w; R++)
                      b.push(f.readInt(r, (w < 2 ? c - 4 : z) + 4 * R));
                  if (v == 10)
                    for (var R = 0; R < w; R++)
                      b.push(
                        f.readInt(r, z + R * 8) / f.readInt(r, z + R * 8 + 4),
                      );
                  if (v == 11)
                    for (var R = 0; R < w; R++)
                      b.push(f.readFloat(r, z + R * 4));
                  if (v == 12)
                    for (var R = 0; R < w; R++)
                      b.push(f.readDouble(r, z + R * 8));
                  if (
                    ((y["t" + _] = b),
                    w != 0 &&
                      b.length == 0 &&
                      u("unknown TIFF tag type: ", v, "num:", w),
                    h && u("   ".repeat(x), _, v, p.tags[_], b),
                    !(_ == 330 && y.t272 && y.t272[0] == "DSLR-A100"))
                  ) {
                    if (
                      _ == 330 ||
                      _ == 34665 ||
                      (_ == 50740 && f.readUshort(r, f.readUint(b, 0)) < 300)
                    ) {
                      for (
                        var k = _ == 50740 ? [f.readUint(b, 0)] : b,
                          U = [],
                          R = 0;
                        R < k.length;
                        R++
                      )
                        p._readIFD(f, r, k[R], U, x + 1, h);
                      (_ == 330 && (y.subIFD = U),
                        _ == 34665 && (y.exifIFD = U[0]),
                        _ == 50740 && (y.dngPrvt = U[0]));
                    }
                  }
                  if (_ == 37500) {
                    var Q = b;
                    if (f.readASCII(Q, 0, 5) == "Nikon")
                      y.makerNote = p.decode(Q.slice(10).buffer)[0];
                    else if (f.readUshort(r, z) < 300) {
                      var X = [];
                      (p._readIFD(f, r, z, X, x + 1, h), (y.makerNote = X[0]));
                    }
                  }
                }
                return (h && u("   ".repeat(x), "<<<---------------"), c);
              }),
              (p._writeIFD = function (f, r, c, d) {
                var x = Object.keys(d);
                (f.writeUshort(r, c, x.length), (c += 2));
                for (var h = c + x.length * 12 + 4, s = 0; s < x.length; s++) {
                  var y = x[s],
                    S = parseInt(y.slice(1)),
                    _ = p.ttypes[S];
                  if (_ == null) throw new Error("unknown type of tag: " + S);
                  var v = d[y];
                  _ == 2 && (v = v[0] + "\0");
                  var w = v.length;
                  (f.writeUshort(r, c, S),
                    (c += 2),
                    f.writeUshort(r, c, _),
                    (c += 2),
                    f.writeUint(r, c, w),
                    (c += 4));
                  var z = [-1, 1, 1, 2, 4, 8, 0, 0, 0, 0, 0, 0, 8][_] * w,
                    b = c;
                  if (
                    (z > 4 && (f.writeUint(r, c, h), (b = h)),
                    _ == 2 && f.writeASCII(r, b, v),
                    _ == 3)
                  )
                    for (var C = 0; C < w; C++)
                      f.writeUshort(r, b + 2 * C, v[C]);
                  if (_ == 4)
                    for (var C = 0; C < w; C++) f.writeUint(r, b + 4 * C, v[C]);
                  if (_ == 5)
                    for (var C = 0; C < w; C++)
                      (f.writeUint(r, b + 8 * C, Math.round(v[C] * 1e4)),
                        f.writeUint(r, b + 8 * C + 4, 1e4));
                  if (_ == 12)
                    for (var C = 0; C < w; C++)
                      f.writeDouble(r, b + 8 * C, v[C]);
                  (z > 4 && ((z += z & 1), (h += z)), (c += 4));
                }
                return [c, h];
              }),
              (p.toRGBA8 = function (f) {
                var r = f.width,
                  c = f.height,
                  d = r * c,
                  x = d * 4,
                  h = f.data,
                  s = new Uint8Array(d * 4),
                  y = f.t262 ? f.t262[0] : 2,
                  S = f.t258 ? Math.min(32, f.t258[0]) : 1;
                if (y == 0)
                  for (var _ = Math.ceil((S * r) / 8), v = 0; v < c; v++) {
                    var w = v * _,
                      z = v * r;
                    if (S == 1)
                      for (var b = 0; b < r; b++) {
                        var C = (z + b) << 2,
                          O = (h[w + (b >> 3)] >> (7 - (b & 7))) & 1;
                        ((s[C] = s[C + 1] = s[C + 2] = (1 - O) * 255),
                          (s[C + 3] = 255));
                      }
                    if (S == 4)
                      for (var b = 0; b < r; b++) {
                        var C = (z + b) << 2,
                          O = (h[w + (b >> 1)] >> (4 - 4 * (b & 1))) & 15;
                        ((s[C] = s[C + 1] = s[C + 2] = (15 - O) * 17),
                          (s[C + 3] = 255));
                      }
                    if (S == 8)
                      for (var b = 0; b < r; b++) {
                        var C = (z + b) << 2,
                          O = h[w + b];
                        ((s[C] = s[C + 1] = s[C + 2] = 255 - O),
                          (s[C + 3] = 255));
                      }
                  }
                else if (y == 1)
                  for (var _ = Math.ceil((S * r) / 8), v = 0; v < c; v++) {
                    var w = v * _,
                      z = v * r;
                    if (S == 1)
                      for (var b = 0; b < r; b++) {
                        var C = (z + b) << 2,
                          O = (h[w + (b >> 3)] >> (7 - (b & 7))) & 1;
                        ((s[C] = s[C + 1] = s[C + 2] = O * 255),
                          (s[C + 3] = 255));
                      }
                    if (S == 2)
                      for (var b = 0; b < r; b++) {
                        var C = (z + b) << 2,
                          O = (h[w + (b >> 2)] >> (6 - 2 * (b & 3))) & 3;
                        ((s[C] = s[C + 1] = s[C + 2] = O * 85),
                          (s[C + 3] = 255));
                      }
                    if (S == 8)
                      for (var b = 0; b < r; b++) {
                        var C = (z + b) << 2,
                          O = h[w + b];
                        ((s[C] = s[C + 1] = s[C + 2] = O), (s[C + 3] = 255));
                      }
                    if (S == 16)
                      for (var b = 0; b < r; b++) {
                        var C = (z + b) << 2,
                          O = h[w + (2 * b + 1)];
                        ((s[C] = s[C + 1] = s[C + 2] = Math.min(255, O)),
                          (s[C + 3] = 255));
                      }
                  }
                else if (y == 2) {
                  var R = f.t258 ? f.t258.length : 3;
                  if (S == 8) {
                    if (R == 4) for (var b = 0; b < x; b++) s[b] = h[b];
                    if (R == 3)
                      for (var b = 0; b < d; b++) {
                        var C = b << 2,
                          k = b * 3;
                        ((s[C] = h[k]),
                          (s[C + 1] = h[k + 1]),
                          (s[C + 2] = h[k + 2]),
                          (s[C + 3] = 255));
                      }
                  } else {
                    if (R == 4)
                      for (var b = 0; b < d; b++) {
                        var C = b << 2,
                          k = b * 8 + 1;
                        ((s[C] = h[k]),
                          (s[C + 1] = h[k + 2]),
                          (s[C + 2] = h[k + 4]),
                          (s[C + 3] = h[k + 6]));
                      }
                    if (R == 3)
                      for (var b = 0; b < d; b++) {
                        var C = b << 2,
                          k = b * 6 + 1;
                        ((s[C] = h[k]),
                          (s[C + 1] = h[k + 2]),
                          (s[C + 2] = h[k + 4]),
                          (s[C + 3] = 255));
                      }
                  }
                } else if (y == 3)
                  for (var U = f.t320, b = 0; b < d; b++) {
                    var C = b << 2,
                      Q = h[b];
                    ((s[C] = U[Q] >> 8),
                      (s[C + 1] = U[256 + Q] >> 8),
                      (s[C + 2] = U[512 + Q] >> 8),
                      (s[C + 3] = 255));
                  }
                else if (y == 5)
                  for (
                    var R = f.t258 ? f.t258.length : 4,
                      X = R > 4 ? 1 : 0,
                      b = 0;
                    b < d;
                    b++
                  ) {
                    var C = b << 2,
                      Z = b * R,
                      re = 255 - h[Z],
                      ae = 255 - h[Z + 1],
                      fe = 255 - h[Z + 2],
                      he = (255 - h[Z + 3]) * (1 / 255);
                    ((s[C] = ~~(re * he + 0.5)),
                      (s[C + 1] = ~~(ae * he + 0.5)),
                      (s[C + 2] = ~~(fe * he + 0.5)),
                      (s[C + 3] = 255 * (1 - X) + h[Z + 4] * X));
                  }
                else u("Unknown Photometric interpretation: " + y);
                return s;
              }),
              (p.replaceIMG = function (f) {
                f == null && (f = document.getElementsByTagName("img"));
                for (
                  var r = ["tif", "tiff", "dng", "cr2", "nef"], c = 0;
                  c < f.length;
                  c++
                ) {
                  var d = f[c],
                    x = d.getAttribute("src");
                  if (x != null) {
                    var h = x.split(".").pop().toLowerCase();
                    if (r.indexOf(h) != -1) {
                      var s = new XMLHttpRequest();
                      (p._xhrs.push(s),
                        p._imgs.push(d),
                        s.open("GET", x),
                        (s.responseType = "arraybuffer"),
                        (s.onload = p._imgLoaded),
                        s.send());
                    }
                  }
                }
              }),
              (p._xhrs = []),
              (p._imgs = []),
              (p._imgLoaded = function (f) {
                var r = f.target.response,
                  c = p.decode(r),
                  d = c,
                  x = 0,
                  h = d[0];
                c[0].subIFD && (d = d.concat(c[0].subIFD));
                for (var s = 0; s < d.length; s++) {
                  var z = d[s];
                  if (!(z.t258 == null || z.t258.length < 3)) {
                    var y = z.t256 * z.t257;
                    y > x && ((x = y), (h = z));
                  }
                }
                p.decodeImage(r, h, c);
                var S = p.toRGBA8(h),
                  _ = h.width,
                  v = h.height,
                  w = p._xhrs.indexOf(f.target),
                  z = p._imgs[w];
                (p._xhrs.splice(w, 1), p._imgs.splice(w, 1));
                var b = document.createElement("canvas");
                ((b.width = _), (b.height = v));
                for (
                  var C = b.getContext("2d"),
                    O = C.createImageData(_, v),
                    s = 0;
                  s < S.length;
                  s++
                )
                  O.data[s] = S[s];
                (C.putImageData(O, 0, 0), z.setAttribute("src", b.toDataURL()));
              }),
              (p._binBE = {
                nextZero: function (f, r) {
                  for (; f[r] != 0;) r++;
                  return r;
                },
                readUshort: function (f, r) {
                  return (f[r] << 8) | f[r + 1];
                },
                readShort: function (f, r) {
                  var c = p._binBE.ui8;
                  return (
                    (c[0] = f[r + 1]),
                    (c[1] = f[r + 0]),
                    p._binBE.i16[0]
                  );
                },
                readInt: function (f, r) {
                  var c = p._binBE.ui8;
                  return (
                    (c[0] = f[r + 3]),
                    (c[1] = f[r + 2]),
                    (c[2] = f[r + 1]),
                    (c[3] = f[r + 0]),
                    p._binBE.i32[0]
                  );
                },
                readUint: function (f, r) {
                  var c = p._binBE.ui8;
                  return (
                    (c[0] = f[r + 3]),
                    (c[1] = f[r + 2]),
                    (c[2] = f[r + 1]),
                    (c[3] = f[r + 0]),
                    p._binBE.ui32[0]
                  );
                },
                readASCII: function (f, r, c) {
                  for (var d = "", x = 0; x < c; x++)
                    d += String.fromCharCode(f[r + x]);
                  return d;
                },
                readFloat: function (f, r) {
                  for (var c = p._binBE.ui8, d = 0; d < 4; d++)
                    c[d] = f[r + 3 - d];
                  return p._binBE.fl32[0];
                },
                readDouble: function (f, r) {
                  for (var c = p._binBE.ui8, d = 0; d < 8; d++)
                    c[d] = f[r + 7 - d];
                  return p._binBE.fl64[0];
                },
                writeUshort: function (f, r, c) {
                  ((f[r] = (c >> 8) & 255), (f[r + 1] = c & 255));
                },
                writeUint: function (f, r, c) {
                  ((f[r] = (c >> 24) & 255),
                    (f[r + 1] = (c >> 16) & 255),
                    (f[r + 2] = (c >> 8) & 255),
                    (f[r + 3] = (c >> 0) & 255));
                },
                writeASCII: function (f, r, c) {
                  for (var d = 0; d < c.length; d++) f[r + d] = c.charCodeAt(d);
                },
                writeDouble: function (f, r, c) {
                  p._binBE.fl64[0] = c;
                  for (var d = 0; d < 8; d++) f[r + d] = p._binBE.ui8[7 - d];
                },
              }),
              (p._binBE.ui8 = new Uint8Array(8)),
              (p._binBE.i16 = new Int16Array(p._binBE.ui8.buffer)),
              (p._binBE.i32 = new Int32Array(p._binBE.ui8.buffer)),
              (p._binBE.ui32 = new Uint32Array(p._binBE.ui8.buffer)),
              (p._binBE.fl32 = new Float32Array(p._binBE.ui8.buffer)),
              (p._binBE.fl64 = new Float64Array(p._binBE.ui8.buffer)),
              (p._binLE = {
                nextZero: p._binBE.nextZero,
                readUshort: function (f, r) {
                  return (f[r + 1] << 8) | f[r];
                },
                readShort: function (f, r) {
                  var c = p._binBE.ui8;
                  return (
                    (c[0] = f[r + 0]),
                    (c[1] = f[r + 1]),
                    p._binBE.i16[0]
                  );
                },
                readInt: function (f, r) {
                  var c = p._binBE.ui8;
                  return (
                    (c[0] = f[r + 0]),
                    (c[1] = f[r + 1]),
                    (c[2] = f[r + 2]),
                    (c[3] = f[r + 3]),
                    p._binBE.i32[0]
                  );
                },
                readUint: function (f, r) {
                  var c = p._binBE.ui8;
                  return (
                    (c[0] = f[r + 0]),
                    (c[1] = f[r + 1]),
                    (c[2] = f[r + 2]),
                    (c[3] = f[r + 3]),
                    p._binBE.ui32[0]
                  );
                },
                readASCII: p._binBE.readASCII,
                readFloat: function (f, r) {
                  for (var c = p._binBE.ui8, d = 0; d < 4; d++) c[d] = f[r + d];
                  return p._binBE.fl32[0];
                },
                readDouble: function (f, r) {
                  for (var c = p._binBE.ui8, d = 0; d < 8; d++) c[d] = f[r + d];
                  return p._binBE.fl64[0];
                },
              }),
              (p._copyTile = function (f, r, c, d, x, h, s, y) {
                for (
                  var S = Math.min(r, x - s), _ = Math.min(c, h - y), v = 0;
                  v < _;
                  v++
                )
                  for (var w = (y + v) * x + s, z = v * r, b = 0; b < S; b++)
                    d[w + b] = f[z + b];
              }),
              (p.LosslessJpegDecode = (function () {
                function f(x) {
                  ((this.w = x), (this.N = 0), (this._ = 0), (this.G = 0));
                }
                f.prototype = {
                  t: function (x) {
                    this.N = Math.max(0, Math.min(this.w.length, x));
                  },
                  i: function () {
                    return this.w[this.N++];
                  },
                  l: function () {
                    var x = this.N;
                    return ((this.N += 2), (this.w[x] << 8) | this.w[x + 1]);
                  },
                  J: function () {
                    return (
                      this._ == 0 &&
                        ((this.G = this.w[this.N]),
                        (this.N += 1 + ((this.G + 1) >>> 8)),
                        (this._ = 8)),
                      (this.G >>> --this._) & 1
                    );
                  },
                  Z: function (x) {
                    var h = this._,
                      s = this.G,
                      y = Math.min(h, x);
                    ((x -= y), (h -= y));
                    for (var S = (s >>> h) & ((1 << y) - 1); x > 0;)
                      ((s = this.w[this.N]),
                        (this.N += 1 + ((s + 1) >>> 8)),
                        (y = Math.min(8, x)),
                        (x -= y),
                        (h = 8 - y),
                        (S <<= y),
                        (S |= (s >>> h) & ((1 << y) - 1)));
                    return ((this._ = h), (this.G = s), S);
                  },
                };
                var r = {};
                ((r.X = function () {
                  return [0, 0, -1];
                }),
                  (r.s = function (x, h, s) {
                    x[r.Y(x, 0, s) + 2] = h;
                  }),
                  (r.Y = function (x, h, s) {
                    if (x[h + 2] != -1) return 0;
                    if (s == 0) return h;
                    for (var y = 0; y < 2; y++) {
                      x[h + y] == 0 &&
                        ((x[h + y] = x.length),
                        x.push(0),
                        x.push(0),
                        x.push(-1));
                      var S = r.Y(x, x[h + y], s - 1);
                      if (S != 0) return S;
                    }
                    return 0;
                  }),
                  (r.B = function (x, h) {
                    for (var s = 0, y = 0, S = 0, _ = h._, v = h.G, w = h.N; ;)
                      if (
                        (_ == 0 &&
                          ((v = h.w[w]), (w += 1 + ((v + 1) >>> 8)), (_ = 8)),
                        (S = (v >>> --_) & 1),
                        (s = x[s + S]),
                        (y = x[s + 2]),
                        y != -1)
                      )
                        return ((h._ = _), (h.G = v), (h.N = w), y);
                    return -1;
                  }));
                function c(x) {
                  ((this.z = new f(x)), this.D(this.z));
                }
                ((c.prototype = {
                  $: function (x, h) {
                    ((this.Q = x.i()), (this.F = x.l()), (this.o = x.l()));
                    var s = (this.O = x.i());
                    this.L = [];
                    for (var y = 0; y < s; y++) {
                      var S = x.i();
                      (x.i(), x.i(), (this.L[S] = y));
                    }
                    x.t(x.N + h - (6 + s * 3));
                  },
                  e: function () {
                    var x = 0,
                      h = this.z.i();
                    this.H == null && (this.H = {});
                    for (
                      var s = (this.H[h] = r.X()), y = [], S = 0;
                      S < 16;
                      S++
                    )
                      ((y[S] = this.z.i()), (x += y[S]));
                    for (var S = 0; S < 16; S++)
                      for (var _ = 0; _ < y[S]; _++) r.s(s, this.z.i(), S + 1);
                    return x + 17;
                  },
                  W: function (x) {
                    for (; x > 0;) x -= this.e();
                  },
                  p: function (x, h) {
                    var s = x.i();
                    this.U || (this.U = []);
                    for (var y = 0; y < s; y++) {
                      var S = x.i(),
                        _ = x.i();
                      this.U[this.L[S]] = this.H[_ >>> 4];
                    }
                    ((this.g = x.i()), x.t(x.N + h - (2 + s * 2)));
                  },
                  D: function (x) {
                    var h = !1,
                      s = x.l();
                    if (s === c.q)
                      do {
                        var s = x.l(),
                          y = x.l() - 2;
                        switch (s) {
                          case c.m:
                            this.$(x, y);
                            break;
                          case c.K:
                            this.W(y);
                            break;
                          case c.V:
                            (this.p(x, y), (h = !0));
                            break;
                          default:
                            x.t(x.N + y);
                            break;
                        }
                      } while (!h);
                  },
                  I: function (x, h) {
                    var s = r.B(h, x);
                    if (s == 16) return -32768;
                    var y = x.Z(s);
                    return (
                      (y & (1 << (s - 1))) == 0 && (y -= (1 << s) - 1),
                      y
                    );
                  },
                  B: function (x, h) {
                    for (
                      var s = this.z,
                        y = this.O,
                        S = this.F,
                        _ = this.I,
                        v = this.g,
                        w = this.o * y,
                        z = this.U,
                        b = 0;
                      b < y;
                      b++
                    )
                      x[b] = _(s, z[b]) + (1 << (this.Q - 1));
                    for (var C = y; C < w; C += y)
                      for (var b = 0; b < y; b++)
                        x[C + b] = _(s, z[b]) + x[C + b - y];
                    for (var O = h, R = 1; R < S; R++) {
                      for (var b = 0; b < y; b++)
                        x[O + b] = _(s, z[b]) + x[O + b - h];
                      for (var C = y; C < w; C += y)
                        for (var b = 0; b < y; b++) {
                          var k = O + C + b,
                            U = x[k - y];
                          (v == 6 &&
                            (U = x[k - h] + ((U - x[k - y - h]) >>> 1)),
                            (x[k] = U + _(s, z[b])));
                        }
                      O += h;
                    }
                  },
                }),
                  (c.m = 65475),
                  (c.K = 65476),
                  (c.q = 65496),
                  (c.V = 65498));
                function d(x) {
                  var h = new c(x),
                    s = h.Q > 8 ? Uint16Array : Uint8Array,
                    y = new s(h.o * h.F * h.O),
                    S = h.o * h.O;
                  return (h.B(y, S), y);
                }
                return d;
              })()));
          })(E, A);
        })();
      })(Pc)),
    Pc.exports
  );
}
var fo = im();
const Ru = 2400;
function um(m) {
  const E = m.name.split(".").pop()?.toLowerCase() ?? "",
    A = {
      png: "PNG",
      jpg: "JPEG",
      jpeg: "JPEG",
      jfif: "JPEG",
      webp: "WebP",
      bmp: "BMP",
      dib: "BMP",
      gif: "GIF",
      avif: "AVIF",
      tif: "TIFF",
      tiff: "TIFF",
      svg: "SVG",
      ico: "ICO",
      heic: "HEIC",
      heif: "HEIF",
    };
  return A[E]
    ? A[E]
    : m.type.startsWith("image/")
      ? m.type.replace("image/", "").replace("+xml", "").toUpperCase()
      : "IMG";
}
function rm(m) {
  const E = m.name.split(".").pop()?.toLowerCase() ?? "";
  return E === "tif" || E === "tiff" || m.type === "image/tiff";
}
function cm(m) {
  const E = m.name.split(".").pop()?.toLowerCase() ?? "";
  return (
    E === "heic" ||
    E === "heif" ||
    m.type === "image/heic" ||
    m.type === "image/heif"
  );
}
function go(m, E) {
  const A = Math.min(1, 320 / Math.max(m.width, m.height)),
    u = Math.max(1, Math.round(m.width * A)),
    p = Math.max(1, Math.round(m.height * A)),
    M = document.createElement("canvas");
  ((M.width = u), (M.height = p));
  const f = M.getContext("2d", { willReadFrequently: !0 });
  if (!f) throw new Error("No se pudo inicializar el contexto gráfico 2D.");
  f.drawImage(m, 0, 0, u, p);
  const r = f.getImageData(0, 0, u, p).data,
    c = u * p;
  let d = 0,
    x = 0,
    h = 0;
  for (let z = 0; z < c; z++) {
    const b = z * 4;
    r[b + 3] < 100
      ? d++
      : (x++, (h += 0.299 * r[b] + 0.587 * r[b + 1] + 0.114 * r[b + 2]));
  }
  const s = d / c > 0.03,
    y = x > 0 ? h / x : 0,
    S = s && y > 195,
    _ = new Uint8Array(c);
  for (let z = 0; z < c; z++) {
    const b = z * 4,
      C = r[b + 3] / 255;
    if (S) {
      const O = 0.299 * r[b] + 0.587 * r[b + 1] + 0.114 * r[b + 2],
        R = C * (O / 255);
      _[z] = Math.round((1 - R) * 255);
    } else {
      const O = 0.299 * r[b] + 0.587 * r[b + 1] + 0.114 * r[b + 2];
      _[z] = Math.round(O * C + 255 * (1 - C));
    }
  }
  const v = traceEngine.otsu(_);
  let w = !1;
  if (!s && u > 4 && p > 4) {
    let z = 0,
      b = 0;
    for (let R = 0; R < u; R++) ((z += _[R] + _[(p - 1) * u + R]), (b += 2));
    for (let R = 1; R < p - 1; R++)
      ((z += _[R * u] + _[R * u + (u - 1)]), (b += 2));
    const C = z / b;
    let O = 0;
    for (let R = 0; R < c; R++) _[R] < 90 && O++;
    C < 65 && O / c > 0.55 && (w = !0);
  }
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: E.name,
    format: E.format,
    originalWidth: E.originalWidth,
    originalHeight: E.originalHeight,
    fileSizeBytes: E.fileSizeBytes,
    hasTransparency: s,
    lightOnTransparent: S,
    suggestedInvert: w,
    otsuThreshold: v,
    color: S ? null : analyzeColor(m),
    displayCanvas: m,
  };
}
async function om(m) {
  const E = await m.arrayBuffer(),
    A = fo.decode(E);
  if (!A || A.length === 0)
    throw new Error("El archivo TIFF no contiene imágenes válidas.");
  const u = A[0];
  fo.decodeImage(E, u, A);
  const p = u.width,
    M = u.height;
  if (!p || !M)
    throw new Error("No se pudieron leer las dimensiones del archivo TIFF.");
  const f = fo.toRGBA8(u),
    r = document.createElement("canvas");
  ((r.width = p), (r.height = M));
  const c = r.getContext("2d");
  if (!c) throw new Error("Error creando lienzo para TIFF.");
  const d = c.createImageData(p, M);
  if ((d.data.set(f), c.putImageData(d, 0, 0), Math.max(p, M) <= Ru))
    return { canvas: r, originalWidth: p, originalHeight: M };
  const x = Ru / Math.max(p, M),
    h = Math.max(1, Math.round(p * x)),
    s = Math.max(1, Math.round(M * x)),
    y = document.createElement("canvas");
  ((y.width = h), (y.height = s));
  const S = y.getContext("2d");
  return (
    S &&
      ((S.imageSmoothingEnabled = !0),
      (S.imageSmoothingQuality = "high"),
      S.drawImage(r, 0, 0, h, s)),
    { canvas: y, originalWidth: p, originalHeight: M }
  );
}
function fm(m) {
  return new Promise((E, A) => {
    const u = new Image();
    ((u.crossOrigin = "anonymous"),
      (u.onload = () => E(u)),
      (u.onerror = () =>
        A(new Error("No se pudo decodificar la imagen seleccionada."))),
      (u.src = m));
  });
}
async function sm(m) {
  const E = um(m);
  if (rm(m)) {
    const { canvas: u, originalWidth: p, originalHeight: M } = await om(m);
    return go(u, {
      name: m.name,
      format: E,
      originalWidth: p,
      originalHeight: M,
      fileSizeBytes: m.size,
    });
  }
  const A = URL.createObjectURL(m);
  try {
    let u;
    try {
      u = await fm(A);
    } catch {
      throw cm(m)
        ? new Error(
            "Este navegador no admite archivos HEIC directamente. Conviértelo a PNG o JPG e inténtalo de nuevo.",
          )
        : new Error(
            "Formato no compatible o archivo dañado. Usa PNG, JPG, WebP, BMP, GIF, TIFF, AVIF o SVG.",
          );
    }
    let p = u.naturalWidth || u.width || 1e3,
      M = u.naturalHeight || u.height || 1e3;
    const f = E === "SVG";
    let r = p,
      c = M;
    if (f && Math.max(p, M) < 800) {
      const h = 1e3 / Math.max(p, M);
      ((r = Math.round(p * h)), (c = Math.round(M * h)), (p = r), (M = c));
    } else if (Math.max(p, M) > Ru) {
      const h = Ru / Math.max(p, M);
      ((r = Math.max(1, Math.round(p * h))),
        (c = Math.max(1, Math.round(M * h))));
    }
    const d = document.createElement("canvas");
    ((d.width = r), (d.height = c));
    const x = d.getContext("2d");
    if (!x) throw new Error("No se pudo crear el lienzo de procesamiento.");
    return (
      (x.imageSmoothingEnabled = !0),
      (x.imageSmoothingQuality = "high"),
      x.drawImage(u, 0, 0, r, c),
      go(d, {
        name: m.name || "imagen-pegada.png",
        format: E,
        originalWidth: p,
        originalHeight: M,
        fileSizeBytes: m.size,
      })
    );
  } finally {
    URL.revokeObjectURL(A);
  }
}
function dm(m, E, A = "PNG") {
  return go(m, {
    name: E,
    format: A,
    originalWidth: m.width,
    originalHeight: m.height,
    fileSizeBytes: 0,
  });
}
/** Distancia de un punto a un trazo ya aplanado. */
function vm(m, E) {
  const A = E.flat,
    u = A.length;
  let p = 1 / 0;
  for (let M = E.closed ? 0 : 1; M < u; M++) {
    const f = A[(M - 1 + u) % u],
      r = A[M],
      c = r.x - f.x,
      d = r.y - f.y,
      x = c * c + d * d,
      h = x ? Math.max(0, Math.min(1, ((m.x - f.x) * c + (m.y - f.y) * d) / x)) : 0;
    p = Math.min(p, Math.hypot(m.x - f.x - h * c, m.y - f.y - h * d));
  }
  return p;
}
function Q1(m) {
  return (
    m
      .replace(/\.[^/.]+$/, "")
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "vector"
  );
}
function J1(m, E, A) {
  const u = new Blob([m], { type: A }),
    p = URL.createObjectURL(u),
    M = document.createElement("a");
  ((M.href = p),
    (M.download = E),
    document.body.appendChild(M),
    M.click(),
    document.body.removeChild(M),
    setTimeout(() => URL.revokeObjectURL(p), 1500));
}
const Mm = ({
  image: m,
  isProcessing: E,
  canExport: A,
  onTriggerUpload: u,
  onClearImage: p,
  onExportSvg: M,
  onExportDxf: f,
  onToggleMobileInspector: r,
}) =>
  L.jsxs("header", {
    className:
      "h-14 shrink-0 bg-white border-b border-[#E2E6EC] px-3.5 sm:px-5 flex items-center justify-between gap-3 z-20",
    children: [
      L.jsxs("div", {
        className: "flex items-center gap-2.5 min-w-0",
        children: [
          L.jsx("div", {
            className:
              "w-8 h-8 rounded-lg bg-[#0055FF] flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(0,85,255,0.28)]",
            "aria-hidden": "true",
            children: L.jsxs("svg", {
              width: "18",
              height: "18",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "#FFFFFF",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                L.jsx("path", { d: "M4 19C4 11 11 5 20 5" }),
                L.jsx("circle", {
                  cx: "4",
                  cy: "19",
                  r: "2.2",
                  fill: "#0055FF",
                  stroke: "#FFFFFF",
                  strokeWidth: "2",
                }),
                L.jsx("circle", {
                  cx: "20",
                  cy: "5",
                  r: "2.2",
                  fill: "#0055FF",
                  stroke: "#FFFFFF",
                  strokeWidth: "2",
                }),
                L.jsx("path", {
                  d: "M4 5h6M5 4v6",
                  strokeOpacity: "0.65",
                  strokeWidth: "1.5",
                }),
                L.jsx("path", {
                  d: "M16 19h4M19 16v4",
                  strokeOpacity: "0.65",
                  strokeWidth: "1.5",
                }),
              ],
            }),
          }),
          L.jsxs("div", {
            className: "flex items-baseline gap-2 min-w-0",
            children: [
              L.jsxs("span", {
                className:
                  "text-[15px] font-semibold tracking-[-0.02em] text-[#111827] whitespace-nowrap",
                children: [
                  "Trazador",
                  L.jsx("span", {
                    className: "text-[#0055FF]",
                    children: "CNC",
                  }),
                ],
              }),
              L.jsx("span", {
                className:
                  "hidden xl:inline text-[11px] font-medium text-[#6B7280] tracking-tight whitespace-nowrap",
                children: "Vector Lineal",
              }),
            ],
          }),
        ],
      }),
      m &&
        L.jsxs("div", {
          className:
            "hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#F4F6F9] border border-[#E2E6EC] max-w-[360px] min-w-0",
          children: [
            L.jsx("span", {
              className:
                "px-1.5 py-0.5 rounded bg-white border border-[#DCE1E8] text-[10px] font-semibold font-mono-num text-[#374151] shrink-0",
              children: m.format,
            }),
            L.jsx("span", {
              className: "text-[12px] font-medium text-[#1F2937] truncate",
              title: m.name,
              children: m.name,
            }),
            L.jsxs("span", {
              className: "text-[11px] text-[#6B7280] font-mono-num shrink-0",
              children: [m.originalWidth, "×", m.originalHeight],
            }),
            E &&
              L.jsx(Ov, {
                className:
                  "w-3.5 h-3.5 text-[#0055FF] animate-spin shrink-0 ml-0.5",
              }),
            L.jsx("button", {
              type: "button",
              onClick: p,
              title: "Cerrar imagen",
              className:
                "ml-0.5 p-0.5 rounded text-[#6B7280] hover:text-[#DC2626] hover:bg-white transition-colors cursor-pointer shrink-0",
              children: L.jsx(Fv, { className: "w-3.5 h-3.5" }),
            }),
          ],
        }),
      L.jsxs("div", {
        className: "flex items-center gap-2 shrink-0",
        children: [
          L.jsxs("button", {
            type: "button",
            onClick: u,
            className:
              "h-8.5 px-3 rounded-md border border-[#D5DAE2] bg-white hover:bg-[#F7F8FA] active:bg-[#EFF1F5] text-[12.5px] font-medium text-[#1F2937] inline-flex items-center gap-1.5 transition-colors cursor-pointer",
            children: [
              L.jsx(Nv, {
                className: "w-3.5 h-3.5 text-[#4B5563]",
                strokeWidth: 1.75,
              }),
              L.jsx("span", {
                className: "hidden sm:inline",
                children: m ? "Cambiar imagen" : "Subir imagen",
              }),
            ],
          }),
          m &&
            L.jsxs(L.Fragment, {
              children: [
                L.jsxs("button", {
                  type: "button",
                  onClick: f,
                  disabled: !A,
                  className:
                    "hidden sm:inline-flex h-8.5 px-3 rounded-md border border-[#D5DAE2] bg-white hover:border-[#9CA3AF] hover:bg-[#F7F8FA] disabled:opacity-45 disabled:cursor-not-allowed text-[12.5px] font-medium text-[#111827] items-center gap-1.5 transition-colors cursor-pointer",
                  title:
                    "Descargar archivo DXF R12 para AutoCAD, LightBurn, VCarve, Fusion 360",
                  children: [
                    L.jsx(Bu, {
                      className: "w-3.5 h-3.5 text-[#374151]",
                      strokeWidth: 1.75,
                    }),
                    L.jsx("span", { children: "DXF" }),
                  ],
                }),
                L.jsxs("button", {
                  type: "button",
                  onClick: M,
                  disabled: !A,
                  className:
                    "h-8.5 px-3.5 rounded-md bg-[#0055FF] hover:bg-[#0044CC] active:bg-[#0039AD] disabled:opacity-45 disabled:cursor-not-allowed text-[12.5px] font-medium text-white inline-flex items-center gap-1.5 shadow-[0_1px_2px_rgba(0,85,255,0.22)] transition-colors cursor-pointer",
                  title: "Descargar archivo SVG lineal puro sin rellenos",
                  children: [
                    L.jsx(Bu, { className: "w-3.5 h-3.5", strokeWidth: 1.9 }),
                    L.jsx("span", { children: "Exportar SVG" }),
                  ],
                }),
              ],
            }),
          L.jsx("button", {
            type: "button",
            onClick: r,
            className:
              "lg:hidden h-8.5 w-8.5 rounded-md border border-[#D5DAE2] bg-white hover:bg-[#F7F8FA] text-[#374151] inline-flex items-center justify-center cursor-pointer",
            title: "Abrir parámetros de trazado",
            "aria-label": "Abrir parámetros de trazado",
            children: L.jsx(Xv, { className: "w-4 h-4" }),
          }),
        ],
      }),
    ],
  });
function Hu(m, E, A = "#FFFFFF") {
  const u = document.createElement("canvas");
  ((u.width = m), (u.height = E));
  const p = u.getContext("2d");
  return ((p.fillStyle = A), p.fillRect(0, 0, m, E), [u, p]);
}
function Am(m) {
  let E = m >>> 0;
  return () => {
    ((E |= 0), (E = (E + 1831565813) | 0));
    let A = Math.imul(E ^ (E >>> 15), 1 | E);
    return (
      (A = (A + Math.imul(A ^ (A >>> 7), 61 | A)) ^ A),
      ((A ^ (A >>> 14)) >>> 0) / 4294967296
    );
  };
}
function Tm() {
  const [E, A] = Hu(760, 760, "#FBFBF9"),
    u = 760 / 2,
    p = 760 / 2,
    M = Am(42);
  A.fillStyle = "rgba(40, 40, 40, 0.7)";
  for (let r = 0; r < 24; r++) {
    const c = 40 + M() * 680,
      d = 40 + M() * 680,
      x = 0.8 + M() * 1.1;
    (A.beginPath(), A.arc(c, d, x, 0, Math.PI * 2), A.fill());
  }
  ((A.strokeStyle = "#171A21"),
    (A.lineCap = "round"),
    (A.lineJoin = "round"),
    (A.lineWidth = 11),
    A.beginPath(),
    A.arc(u, p, 305, 0, Math.PI * 2),
    A.stroke(),
    (A.lineWidth = 10));
  const f = 8;
  for (let r = 0; r < f; r++) {
    const c = (r * Math.PI * 2) / f,
      d = ((r + 0.5) * Math.PI * 2) / f;
    (A.save(),
      A.translate(u, p),
      A.rotate(c),
      A.beginPath(),
      A.moveTo(64, 0),
      A.bezierCurveTo(135, -72, 232, -52, 272, 0),
      A.bezierCurveTo(232, 52, 135, 72, 64, 0),
      A.stroke(),
      (A.lineWidth = 8),
      A.beginPath(),
      A.moveTo(96, 0),
      A.lineTo(222, 0),
      A.stroke(),
      A.restore());
    const x = u + Math.cos(d) * 244,
      h = p + Math.sin(d) * 244;
    ((A.lineWidth = 8),
      A.beginPath(),
      A.arc(x, h, 19, 0, Math.PI * 2),
      A.stroke());
  }
  return (
    (A.lineWidth = 10),
    A.beginPath(),
    A.arc(u, p, 62, 0, Math.PI * 2),
    A.stroke(),
    (A.lineWidth = 9),
    A.beginPath(),
    A.arc(u, p, 26, 0, Math.PI * 2),
    A.stroke(),
    E
  );
}
function Nm() {
  const [E, A] = Hu(760, 760, "#FFFFFF"),
    u = 760 / 2,
    p = 760 / 2,
    M = 14,
    f = 310,
    r = 258,
    c = (Math.PI * 2) / M;
  ((A.fillStyle = "#111827"), A.beginPath());
  for (let d = 0; d < M; d++) {
    const x = d * c,
      h = x,
      s = x + c * 0.17,
      y = x + c * 0.27,
      S = x + c * 0.56,
      _ = x + c * 0.66,
      v = u + Math.cos(h) * r,
      w = p + Math.sin(h) * r;
    (d === 0 ? A.moveTo(v, w) : A.lineTo(v, w),
      A.lineTo(u + Math.cos(s) * r, p + Math.sin(s) * r),
      A.lineTo(u + Math.cos(y) * f, p + Math.sin(y) * f),
      A.lineTo(u + Math.cos(S) * f, p + Math.sin(S) * f),
      A.lineTo(u + Math.cos(_) * r, p + Math.sin(_) * r));
  }
  (A.closePath(), A.fill(), (A.fillStyle = "#FFFFFF"));
  for (let d = 0; d < 6; d++) {
    const x = (d * Math.PI * 2) / 6,
      h = u + Math.cos(x) * 165,
      s = p + Math.sin(x) * 165;
    (A.beginPath(), A.arc(h, s, 44, 0, Math.PI * 2), A.fill());
  }
  return (
    A.beginPath(),
    A.arc(u, p, 62, 0, Math.PI * 2),
    A.fill(),
    A.fillRect(u - 16, p - 82, 32, 34),
    E
  );
}
function Cm() {
  const [A, u] = Hu(860, 560, "#FFFFFF"),
    p = 72,
    M = 66,
    f = 860 - p * 2,
    r = 560 - M * 2,
    c = 34;
  ((u.fillStyle = "#151922"),
    u.beginPath(),
    u.moveTo(p + c, M),
    u.lineTo(860 / 2 - 120, M),
    u.lineTo(860 / 2 - 90, M + 34),
    u.lineTo(860 / 2 + 90, M + 34),
    u.lineTo(860 / 2 + 120, M),
    u.lineTo(p + f - c, M),
    u.quadraticCurveTo(p + f, M, p + f, M + c),
    u.lineTo(p + f, M + r - c),
    u.quadraticCurveTo(p + f, M + r, p + f - c, M + r),
    u.lineTo(860 / 2 + 120, M + r),
    u.lineTo(860 / 2 + 90, M + r - 34),
    u.lineTo(860 / 2 - 90, M + r - 34),
    u.lineTo(860 / 2 - 120, M + r),
    u.lineTo(p + c, M + r),
    u.quadraticCurveTo(p, M + r, p, M + r - c),
    u.lineTo(p, M + c),
    u.quadraticCurveTo(p, M, p + c, M),
    u.closePath(),
    u.fill(),
    (u.fillStyle = "#FFFFFF"),
    u.beginPath(),
    u.arc(860 / 2, 560 / 2, 92, 0, Math.PI * 2),
    u.fill());
  const d = [
    [p + 68, M + 68],
    [p + f - 68, M + 68],
    [p + 68, M + r - 68],
    [p + f - 68, M + r - 68],
  ];
  for (const [h, s] of d)
    (u.beginPath(), u.arc(h, s, 26, 0, Math.PI * 2), u.fill());
  const x = (h, s, y, S) => {
    const _ = y / 2;
    (u.beginPath(),
      u.arc(h, s - (S / 2 - _), _, Math.PI, 0),
      u.arc(h, s + (S / 2 - _), _, 0, Math.PI),
      u.closePath(),
      u.fill());
  };
  return (x(p + 168, 560 / 2, 46, 176), x(p + f - 168, 560 / 2, 46, 176), A);
}
function Dm() {
  const [A, u] = Hu(800, 600, "#EFEFEF"),
    p = u.createLinearGradient(0, 0, 0, 380);
  (p.addColorStop(0, "#E8E8EC"),
    p.addColorStop(1, "#B8BCC4"),
    (u.fillStyle = p),
    u.fillRect(40, 40, 720, 520),
    (u.strokeStyle = "#22252A"),
    (u.lineWidth = 3),
    u.strokeRect(40, 40, 720, 520),
    (u.fillStyle = "#FFFFFF"),
    u.beginPath(),
    u.arc(250, 175, 68, 0, Math.PI * 2),
    u.fill());
  const M = u.createLinearGradient(0, 200, 0, 400);
  (M.addColorStop(0, "#858B96"),
    M.addColorStop(1, "#6C727D"),
    (u.fillStyle = M),
    u.beginPath(),
    u.moveTo(40, 390),
    u.lineTo(185, 245),
    u.lineTo(315, 340),
    u.lineTo(445, 215),
    u.lineTo(620, 355),
    u.lineTo(760, 290),
    u.lineTo(760, 420),
    u.lineTo(40, 420),
    u.closePath(),
    u.fill(),
    (u.fillStyle = "#3A3F47"),
    u.beginPath(),
    u.moveTo(430, 445),
    u.lineTo(500, 375),
    u.lineTo(655, 368),
    u.lineTo(760, 415),
    u.lineTo(760, 460),
    u.lineTo(430, 460),
    u.closePath(),
    u.fill(),
    (u.fillStyle = "#F5F6F8"),
    u.beginPath(),
    u.moveTo(548, 372),
    u.lineTo(564, 178),
    u.lineTo(608, 178),
    u.lineTo(624, 372),
    u.closePath(),
    u.fill(),
    (u.fillStyle = "#252930"),
    u.beginPath(),
    u.moveTo(553, 315),
    u.lineTo(557, 265),
    u.lineTo(615, 265),
    u.lineTo(619, 315),
    u.closePath(),
    u.fill(),
    (u.fillStyle = "#1E2229"),
    u.fillRect(558, 166, 56, 12),
    (u.fillStyle = "#FFFFFF"),
    u.fillRect(567, 134, 38, 32),
    (u.fillStyle = "#1E2229"),
    u.beginPath(),
    u.moveTo(556, 134),
    u.lineTo(586, 102),
    u.lineTo(616, 134),
    u.closePath(),
    u.fill());
  const f = [
    { y: 420, color: "#525864" },
    { y: 458, color: "#3B404A" },
    { y: 498, color: "#272B33" },
    { y: 534, color: "#191C22" },
  ];
  for (let r = 0; r < f.length; r++) {
    const c = f[r];
    ((u.fillStyle = c.color), u.beginPath(), u.moveTo(40, c.y));
    for (let d = 40; d <= 760; d += 20) {
      const x = c.y + Math.sin((d + r * 55) * 0.032) * 7;
      u.lineTo(d, x);
    }
    (u.lineTo(760, 560), u.lineTo(40, 560), u.closePath(), u.fill());
  }
  return A;
}
const $1 = [
    {
      id: "roseton",
      title: "Rosetón Lineal",
      subtitle: "Línea central · 1 pasada",
      filename: "roseton-lineal.png",
      recommendedMode: "centerline",
      recommendedWidthMm: 180,
      recommendedSettings: {
        mode: "centerline",
        threshold: 145,
        noiseReduction: 24,
        smoothing: 50,
        simplify: 0.9,
        invert: !1,
        minPathLength: 8,
        spurLength: 9,
        gapClose: 0,
      },
      render: Tm,
    },
    {
      id: "engranaje",
      title: "Engranaje CNC",
      subtitle: "Contorno · Ext / Int",
      filename: "engranaje-mecanico.png",
      recommendedMode: "outline",
      recommendedWidthMm: 120,
      recommendedSettings: {
        mode: "outline",
        threshold: 130,
        noiseReduction: 15,
        smoothing: 35,
        simplify: 0.7,
        invert: !1,
        minPathLength: 8,
        spurLength: 0,
        gapClose: 0,
      },
      render: Nm,
    },
    {
      id: "soporte",
      title: "Soporte Técnico",
      subtitle: "Contorno · Placa y ojales",
      filename: "soporte-brida.png",
      recommendedMode: "outline",
      recommendedWidthMm: 160,
      recommendedSettings: {
        mode: "outline",
        threshold: 130,
        noiseReduction: 15,
        smoothing: 35,
        simplify: 0.7,
        invert: !1,
        minPathLength: 8,
        spurLength: 0,
        gapClose: 0,
      },
      render: Cm,
    },
    {
      id: "paisaje",
      title: "Faro Sombreado",
      subtitle: "Bordes · Escala de grises",
      filename: "faro-grabado.png",
      recommendedMode: "edges",
      recommendedWidthMm: 200,
      recommendedSettings: {
        mode: "edges",
        threshold: 70,
        noiseReduction: 30,
        smoothing: 45,
        simplify: 0.9,
        invert: !1,
        minPathLength: 10,
        spurLength: 6,
        gapClose: 0,
      },
      render: Dm,
    },
  ],
  jm = ({
    isDragging: m,
    errorMessage: E,
    onTriggerUpload: A,
    onSelectSample: u,
  }) => {
    const p = De.useMemo(() => {
      const M = {};
      for (const f of $1) {
        const r = f.render(),
          c = document.createElement("canvas"),
          d = 180 / Math.max(r.width, r.height);
        ((c.width = Math.round(r.width * d)),
          (c.height = Math.round(r.height * d)));
        const x = c.getContext("2d");
        (x &&
          ((x.imageSmoothingEnabled = !0),
          (x.imageSmoothingQuality = "high"),
          x.drawImage(r, 0, 0, c.width, c.height)),
          (M[f.id] = c.toDataURL("image/png")));
      }
      return M;
    }, []);
    return L.jsx("div", {
      className:
        "w-full h-full cad-grid-bg overflow-y-auto cad-scroll flex flex-col items-center justify-center p-5 sm:p-8",
      children: L.jsxs("div", {
        className:
          "w-full max-w-[680px] flex flex-col items-center gap-7 my-auto",
        children: [
          L.jsxs("button", {
            type: "button",
            onClick: A,
            className: `group w-full rounded-xl bg-white border-2 border-dashed px-6 py-10 sm:py-12 flex flex-col items-center text-center transition-all cursor-pointer shadow-[0_1px_3px_rgba(15,23,42,0.04)] ${m ? "border-[#0055FF] bg-[#F0F5FF] scale-[1.01]" : "border-[#CBD2DC] hover:border-[#0055FF] hover:bg-[#FCFDFF]"}`,
            children: [
              L.jsx("div", {
                className: `w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${m ? "bg-[#0055FF] text-white" : "bg-[#EEF3FF] text-[#0055FF] group-hover:bg-[#0055FF] group-hover:text-white"}`,
                children: L.jsx(Ad, {
                  className: "w-5 h-5",
                  strokeWidth: 1.85,
                }),
              }),
              L.jsx("h1", {
                className:
                  "text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#111827] mb-1.5",
                children: m
                  ? "Suelta tu imagen para vectorizarla"
                  : "Convierte imágenes a vectores lineales para CNC",
              }),
              L.jsxs("p", {
                className:
                  "text-[13.5px] text-[#4B5563] max-w-[460px] leading-relaxed mb-5",
                children: [
                  "Arrastra una imagen aquí, haz clic para seleccionarla o pégala con",
                  " ",
                  L.jsx("kbd", {
                    className:
                      "px-1.5 py-0.5 rounded bg-[#F3F4F6] border border-[#D5DAE2] text-[11px] font-mono-num text-[#374151]",
                    children: "Ctrl+V",
                  }),
                  ". Genera trazos limpios de una sola pasada en ",
                  L.jsx("strong", { children: "SVG" }),
                  " y",
                  " ",
                  L.jsx("strong", { children: "DXF" }),
                  ".",
                ],
              }),
              L.jsx("span", {
                className:
                  "inline-flex items-center gap-2 h-9.5 px-5 rounded-md bg-[#0055FF] group-hover:bg-[#0044CC] text-white text-[13px] font-medium shadow-[0_1px_2px_rgba(0,85,255,0.24)] transition-colors",
                children: "Seleccionar imagen",
              }),
              L.jsxs("div", {
                className:
                  "mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] font-mono-num text-[#6B7280]",
                children: [
                  L.jsx("span", { children: "PNG" }),
                  L.jsx("span", { className: "text-[#CBD2DC]", children: "·" }),
                  L.jsx("span", { children: "JPEG" }),
                  L.jsx("span", { className: "text-[#CBD2DC]", children: "·" }),
                  L.jsx("span", { children: "WebP" }),
                  L.jsx("span", { className: "text-[#CBD2DC]", children: "·" }),
                  L.jsx("span", { children: "BMP" }),
                  L.jsx("span", { className: "text-[#CBD2DC]", children: "·" }),
                  L.jsx("span", { children: "GIF" }),
                  L.jsx("span", { className: "text-[#CBD2DC]", children: "·" }),
                  L.jsx("span", { children: "TIFF" }),
                  L.jsx("span", { className: "text-[#CBD2DC]", children: "·" }),
                  L.jsx("span", { children: "AVIF" }),
                  L.jsx("span", { className: "text-[#CBD2DC]", children: "·" }),
                  L.jsx("span", { children: "SVG" }),
                ],
              }),
            ],
          }),
          E &&
            L.jsx("div", {
              role: "alert",
              className:
                "w-full px-4 py-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[12.5px] text-[#991B1B] text-center",
              children: E,
            }),
          L.jsxs("div", {
            className: "w-full",
            children: [
              L.jsxs("div", {
                className: "flex items-center justify-between mb-2.5 px-0.5",
                children: [
                  L.jsx("span", {
                    className:
                      "text-[11px] font-semibold uppercase tracking-[0.07em] text-[#6B7280]",
                    children: "Probar con un ejemplo",
                  }),
                  L.jsxs("span", {
                    className:
                      "inline-flex items-center gap-1 text-[11px] text-[#6B7280]",
                    children: [
                      L.jsx(qv, { className: "w-3.5 h-3.5 text-[#059669]" }),
                      "Procesamiento 100% local",
                    ],
                  }),
                ],
              }),
              L.jsx("div", {
                className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
                children: $1.map((M) =>
                  L.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => u(M),
                      className:
                        "group bg-white border border-[#E2E6EC] hover:border-[#0055FF] rounded-lg p-2.5 text-left transition-all cursor-pointer shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:shadow-[0_3px_10px_rgba(0,85,255,0.08)]",
                      children: [
                        L.jsx("div", {
                          className:
                            "h-[82px] w-full rounded bg-[#F8F9FB] border border-[#ECEFF4] flex items-center justify-center overflow-hidden mb-2 p-1.5",
                          children: L.jsx("img", {
                            src: p[M.id],
                            alt: M.title,
                            className:
                              "max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-200",
                            draggable: !1,
                          }),
                        }),
                        L.jsxs("div", {
                          className: "flex items-start justify-between gap-1",
                          children: [
                            L.jsxs("div", {
                              className: "min-w-0",
                              children: [
                                L.jsx("div", {
                                  className:
                                    "text-[12px] font-semibold text-[#111827] truncate group-hover:text-[#0055FF] transition-colors",
                                  children: M.title,
                                }),
                                L.jsx("div", {
                                  className:
                                    "text-[10.5px] text-[#6B7280] truncate",
                                  children: M.subtitle,
                                }),
                              ],
                            }),
                            L.jsx(Sv, {
                              className:
                                "w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#0055FF] shrink-0 mt-0.5 transition-colors",
                            }),
                          ],
                        }),
                      ],
                    },
                    M.id,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    });
  },
  Om = ({
    image: m,
    paths: E,
    traceWidth: A,
    traceHeight: u,
    traceSettings: p,
    exportSettings: M,
    viewMode: f,
    onChangeViewMode: r,
    deletedCount: c,
    onDeletePath: d,
    onUndoDelete: x,
    isProcessing: h,
  }) => {
    const s = De.useRef(null),
      y = De.useRef(null),
      [S, _] = De.useState({ width: 800, height: 600 }),
      [v, w] = De.useState({ x: 80, y: 60, zoom: 1 }),
      [z, b] = De.useState(0.5),
      [C, O] = De.useState(0.35),
      [R, k] = De.useState(!1),
      [U, Q] = De.useState(!1),
      [X, Z] = De.useState(!1),
      [re, ae] = De.useState(!1),
      [fe, he] = De.useState(null),
      [Y, W] = De.useState(null),
      [$, le] = De.useState(!1),
      Ee = De.useRef({
        type: "none",
        startX: 0,
        startY: 0,
        originX: 0,
        originY: 0,
        moved: !1,
      }),
      H = De.useRef(""),
      touches = De.useRef(new Map()),
      pinch = De.useRef(null),
      pinchInfo = () => {
        const [ne, j] = [...touches.current.values()];
        return {
          x: (ne.x + j.x) / 2,
          y: (ne.y + j.y) / 2,
          d: Math.max(10, Math.hypot(ne.x - j.x, ne.y - j.y)),
        };
      },
      V = A > 0 ? A : m.displayCanvas.width,
      te = u > 0 ? u : m.displayCanvas.height,
      _e = M.curveType === "bezier",
      xe = De.useMemo(
        () =>
          E.map((ne) => ({
            path: ne,
            segments:
              _e ? ne.segs : null,
            start: _e ? ne.start : ne.points[0],
            nodes: _e
              ? (ne.closed ? [] : [ne.start]).concat(ne.segs.map((j) => j.p1))
              : ne.points,
          })),
        [E, _e],
      ),
      we = De.useMemo(() => {
        let ne = !1,
          j = !1;
        for (const Me of E)
          if (
            (Me.kind === "inner" ? (ne = !0) : Me.kind === "outer" && (j = !0),
            ne && j)
          )
            return !0;
        return !1;
      }, [E]),
      je = De.useCallback(
        (ne = S.width, j = S.height, Me = V, Ce = te) => {
          if (ne <= 0 || j <= 0 || Me <= 0 || Ce <= 0) return;
          const Ye = ne < 520 ? 38 : 68,
            Ie = ne < 520 ? 24 : 52,
            Je = 58,
            Oe = 86,
            Re = Math.max(80, ne - Ye - Ie),
            Fe = Math.max(80, j - Je - Oe),
            He = Math.max(0.12, Math.min(4, Math.min(Re / Me, Fe / Ce))),
            Ut = Me * He,
            Jt = Ce * He,
            B = Ye + (Re - Ut) / 2,
            pe = Je + (Fe - Jt) / 2;
          w({ x: B, y: pe, zoom: He });
        },
        [S.width, S.height, V, te],
      );
    (De.useEffect(() => {
      const ne = s.current;
      if (!ne) return;
      const j = () => {
        const Ce = ne.getBoundingClientRect();
        Ce.width > 0 &&
          Ce.height > 0 &&
          _({ width: Math.round(Ce.width), height: Math.round(Ce.height) });
      };
      j();
      const Me = new ResizeObserver(j);
      return (Me.observe(ne), () => Me.disconnect());
    }, []),
      De.useEffect(() => {
        if (S.width <= 0 || S.height <= 0 || V <= 0 || te <= 0) return;
        const ne = `${m.id}:${V}x${te}`;
        H.current !== ne && ((H.current = ne), je(S.width, S.height, V, te));
      }, [m.id, V, te, S.width, S.height, je]),
      De.useEffect(() => {
        (ae(!1), he(null));
      }, [m.id]));
    const Ge = De.useCallback((ne, j, Me) => {
        w((Ce) => {
          const Ye = Math.max(0.12, Math.min(14, Ce.zoom * ne)),
            Ie = Ye / Ce.zoom;
          return { zoom: Ye, x: j - (j - Ce.x) * Ie, y: Me - (Me - Ce.y) * Ie };
        });
      }, []),
      Ze = De.useCallback(() => {
        const ne = (S.width - V) / 2,
          j = (S.height - te) / 2;
        w({ x: ne, y: j, zoom: 1 });
      }, [S.width, S.height, V, te]);
    (De.useEffect(() => {
      const ne = y.current;
      if (!ne) return;
      const j = (Me) => {
        Me.preventDefault();
        const Ce = ne.getBoundingClientRect(),
          Ye = Me.clientX - Ce.left,
          Ie = Me.clientY - Ce.top,
          Oe = -Me.deltaY > 0 ? 1.11 : 1 / 1.11;
        Ge(Oe, Ye, Ie);
      };
      return (
        ne.addEventListener("wheel", j, { passive: !1 }),
        () => ne.removeEventListener("wheel", j)
      );
    }, [Ge]),
      De.useEffect(() => {
        const ne = (j) => {
          j.target instanceof HTMLInputElement ||
            j.target instanceof HTMLTextAreaElement ||
            j.target instanceof HTMLSelectElement ||
            (j.key === "Escape" && re
              ? (ae(!1), he(null))
              : (j.ctrlKey || j.metaKey) &&
                j.key.toLowerCase() === "z" &&
                c > 0 &&
                (j.preventDefault(), x()));
        };
        return (
          window.addEventListener("keydown", ne),
          () => window.removeEventListener("keydown", ne)
        );
      }, [re, c, x]));
    const _t = De.useCallback(
        (ne, j) => {
          const Me = (ne - v.x) / v.zoom,
            Ce = (j - v.y) / v.zoom;
          if (f === "split" && Me < V * z) return null;
          const Ye = 11 / v.zoom;
          let Ie = null,
            Je = Ye;
          const Oe = { x: Me, y: Ce };
          for (let Re = 0; Re < E.length; Re++) {
            const Fe = E[Re],
              He = Fe.bbox;
            if (
              Me < He.minX - Ye ||
              Me > He.maxX + Ye ||
              Ce < He.minY - Ye ||
              Ce > He.maxY + Ye
            )
              continue;
            const Ut = vm(Oe, Fe);
            Ut < Je && ((Je = Ut), (Ie = Fe));
          }
          return Ie;
        },
        [v, f, V, z, E],
      ),
      ct = (ne) => {
        if (ne.button !== 0 && ne.pointerType === "mouse") return;
        const j = ne.currentTarget.getBoundingClientRect(),
          Me = ne.clientX - j.left,
          Ce = ne.clientY - j.top;
        ne.currentTarget.setPointerCapture(ne.pointerId);
        touches.current.set(ne.pointerId, { x: Me, y: Ce });
        if (touches.current.size === 2) {
          pinch.current = { ...pinchInfo(), view: v };
          Ee.current.type = "none";
          return;
        }
        if (touches.current.size > 2) return;
        if (f === "split") {
          const Ye = v.x + V * v.zoom * z,
            Ie = v.y - 16,
            Je = v.y + te * v.zoom + 16;
          if (Math.abs(Me - Ye) <= 16 && Ce >= Ie && Ce <= Je) {
            Ee.current = {
              type: "split",
              startX: Me,
              startY: Ce,
              originX: z,
              originY: 0,
              moved: !1,
            };
            return;
          }
        }
        Ee.current = {
          type: "pan",
          startX: Me,
          startY: Ce,
          originX: v.x,
          originY: v.y,
          moved: !1,
        };
      },
      Ve = (ne) => {
        const j = ne.currentTarget.getBoundingClientRect(),
          Me = ne.clientX - j.left,
          Ce = ne.clientY - j.top;
        W({ x: Me, y: Ce });
        touches.current.has(ne.pointerId) &&
          touches.current.set(ne.pointerId, { x: Me, y: Ce });
        if (pinch.current) {
          if (touches.current.size < 2) return;
          const Ie = pinchInfo(),
            Je = pinch.current,
            Oe = Math.max(0.12, Math.min(14, (Je.view.zoom * Ie.d) / Je.d)),
            Re = Oe / Je.view.zoom;
          w({
            zoom: Oe,
            x: Ie.x - (Je.x - Je.view.x) * Re,
            y: Ie.y - (Je.y - Je.view.y) * Re,
          });
          return;
        }
        const Ye = Ee.current;
        if (Ye.type === "split") {
          const Ie = V * v.zoom;
          if (Ie > 0) {
            const Je = Math.max(0.03, Math.min(0.97, (Me - v.x) / Ie));
            b(Je);
          }
          Ye.moved = !0;
          return;
        }
        if (Ye.type === "pan") {
          const Ie = Me - Ye.startX,
            Je = Ce - Ye.startY;
          (Math.hypot(Ie, Je) > 4 && (Ye.moved = !0),
            Ye.moved &&
              w((Oe) => ({ ...Oe, x: Ye.originX + Ie, y: Ye.originY + Je })));
          return;
        }
        if (f === "split") {
          const Ie = v.x + V * v.zoom * z,
            Je = v.y - 16,
            Oe = v.y + te * v.zoom + 16;
          le(Math.abs(Me - Ie) <= 16 && Ce >= Je && Ce <= Oe);
        } else $ && le(!1);
        re ? he(_t(Me, Ce)) : fe && he(null);
      },
      bt = (ne) => {
        const j = Ee.current;
        touches.current.delete(ne.pointerId);
        touches.current.size === 0 && (pinch.current = null);
        if (
          (ne.currentTarget.hasPointerCapture(ne.pointerId) &&
            ne.currentTarget.releasePointerCapture(ne.pointerId),
          j.type === "pan" && !j.moved && re)
        ) {
          const Me = ne.currentTarget.getBoundingClientRect(),
            Ce = ne.clientX - Me.left,
            Ye = ne.clientY - Me.top,
            Ie = _t(Ce, Ye);
          Ie && (d(Ie.id), he(null));
        }
        Ee.current.type = "none";
      },
      zt = () => {
        (W(null), he(null), le(!1));
      };
    De.useEffect(() => {
      const ne = y.current;
      if (!ne) return;
      const j = ne.getContext("2d");
      if (!j) return;
      const Me = Math.min(window.devicePixelRatio || 1, 2),
        Ce = S.width,
        Ye = S.height;
      ((ne.width !== Math.round(Ce * Me) ||
        ne.height !== Math.round(Ye * Me)) &&
        ((ne.width = Math.round(Ce * Me)), (ne.height = Math.round(Ye * Me))),
        j.save(),
        j.scale(Me, Me),
        (j.fillStyle = "#F1F3F6"),
        j.fillRect(0, 0, Ce, Ye));
      const Ie = 16,
        Je = 80;
      ((j.strokeStyle = "rgba(15, 23, 42, 0.028)"),
        (j.lineWidth = 1),
        j.beginPath());
      for (let J = 0.5; J < Ce; J += Ie) (j.moveTo(J, 0), j.lineTo(J, Ye));
      for (let J = 0.5; J < Ye; J += Ie) (j.moveTo(0, J), j.lineTo(Ce, J));
      (j.stroke(), (j.strokeStyle = "rgba(15, 23, 42, 0.055)"), j.beginPath());
      for (let J = 0.5; J < Ce; J += Je) (j.moveTo(J, 0), j.lineTo(J, Ye));
      for (let J = 0.5; J < Ye; J += Je) (j.moveTo(0, J), j.lineTo(Ce, J));
      j.stroke();
      const Oe = v.x,
        Re = v.y,
        Fe = V * v.zoom,
        He = te * v.zoom;
      (j.save(),
        (j.shadowColor = "rgba(15, 23, 42, 0.09)"),
        (j.shadowBlur = 18),
        (j.shadowOffsetY = 4),
        (j.fillStyle = "#FFFFFF"),
        j.fillRect(Oe, Re, Fe, He),
        j.restore());
      const Ut = (J, Be, o, ce) => {
          if (!m.hasTransparency) return;
          const ee = 10;
          (j.save(), j.beginPath(), j.rect(J, Be, o, ce), j.clip());
          const T = m.lightOnTransparent ? "#2D3340" : "#F3F4F6",
            G = m.lightOnTransparent ? "#3A4150" : "#E5E7EB";
          ((j.fillStyle = T), j.fillRect(J, Be, o, ce), (j.fillStyle = G));
          const I = Math.floor((J - Oe) / ee),
            Ne = Math.ceil((J + o - Oe) / ee),
            ze = Math.floor((Be - Re) / ee),
            Ae = Math.ceil((Be + ce - Re) / ee);
          for (let Ue = ze; Ue < Ae; Ue++)
            for (let pt = I; pt < Ne; pt++)
              (Ue + pt) % 2 === 0 &&
                j.fillRect(Oe + pt * ee, Re + Ue * ee, ee, ee);
          j.restore();
        },
        Jt = (J, Be, o, ce) => {
          if (!X) return;
          const ee = Math.max(1, M.width),
            T = Math.max(1, M.height),
            G = Fe / ee,
            I = He / T,
            Ne = M.unit === "in" ? 0.5 : ee > 300 ? 25 : 10,
            ze = Ne * G,
            Ae = Ne * I;
          if (!(ze < 8 || Ae < 8)) {
            (j.save(),
              j.beginPath(),
              j.rect(J, Be, o, ce),
              j.clip(),
              (j.strokeStyle = "rgba(0, 85, 255, 0.08)"),
              (j.lineWidth = 1),
              j.beginPath());
            for (let Ue = Oe + ze; Ue < Oe + Fe; Ue += ze)
              (j.moveTo(Ue, Re), j.lineTo(Ue, Re + He));
            for (let Ue = Re + He - Ae; Ue > Re; Ue -= Ae)
              (j.moveTo(Oe, Ue), j.lineTo(Oe + Fe, Ue));
            (j.stroke(), j.restore());
          }
        },
        B = () => {
          (j.save(), j.translate(Oe, Re), j.scale(v.zoom, v.zoom));
          const J = 1 / v.zoom;
          if (U && xe.length > 0) {
            (j.save(),
              (j.strokeStyle = "rgba(100, 116, 139, 0.45)"),
              (j.lineWidth = 1 * J),
              j.setLineDash([4 * J, 4 * J]),
              j.beginPath());
            let ee = 0,
              T = te;
            for (let G = 0; G < xe.length; G++) {
              const I = xe[G].path;
              const Ne = I.flat[0];
              (j.moveTo(ee, T), j.lineTo(Ne.x, Ne.y));
              const ze = I.closed ? Ne : I.flat[I.flat.length - 1];
              ((ee = ze.x), (T = ze.y));
            }
            (j.stroke(), j.restore());
          }
          ((j.lineCap = "round"), (j.lineJoin = "round"));
          const Be = 1.55 * J,
            o = M.separateLayers,
            ce = (ee) => {
              const T = ee.path.points;
              if (!(T.length < 2)) {
                if ((j.beginPath(), j.moveTo(ee.start.x, ee.start.y), ee.segments))
                  for (let G = 0; G < ee.segments.length; G++) {
                    const I = ee.segments[G];
                    I.type === "line"
                      ? j.lineTo(I.p1.x, I.p1.y)
                      : j.bezierCurveTo(
                          I.cp1.x,
                          I.cp1.y,
                          I.cp2.x,
                          I.cp2.y,
                          I.p1.x,
                          I.p1.y,
                        );
                  }
                else
                  for (let G = 1; G < T.length; G++) j.lineTo(T[G].x, T[G].y);
                ee.path.closed && j.closePath();
              }
            };
          for (let ee = 0; ee < xe.length; ee++) {
            const T = xe[ee],
              G = T.path;
            if (re && fe?.id === G.id) {
              (ce(T),
                (j.strokeStyle = "rgba(220, 38, 38, 0.25)"),
                (j.lineWidth = 7 * J),
                j.stroke(),
                (j.strokeStyle = "#DC2626"),
                (j.lineWidth = 2.4 * J),
                j.stroke());
              continue;
            }
            const Ne = o && G.kind === "inner" ? "#DC2626" : "#0055FF";
            (ce(T), (j.strokeStyle = Ne), (j.lineWidth = Be), j.stroke());
          }
          if (U && xe.length > 0) {
            const ee = 2.8 * J,
              T = 6.5 * J;
            for (let G = 0; G < xe.length; G++) {
              const I = xe[G].path.flat;
              if (I.length < 2) continue;
              const Ne = I[0],
                ze = I[1];
              ((j.fillStyle = "#059669"),
                j.beginPath(),
                j.arc(Ne.x, Ne.y, ee, 0, Math.PI * 2),
                j.fill());
              const Ae = ze.x - Ne.x,
                Ue = ze.y - Ne.y,
                pt = Math.hypot(Ae, Ue);
              if (pt > T * 0.6) {
                const ot = Math.atan2(Ue, Ae),
                  We = Ne.x + (Ae / pt) * Math.min(pt * 0.5, T * 1.4),
                  St = Ne.y + (Ue / pt) * Math.min(pt * 0.5, T * 1.4);
                ((j.strokeStyle = "#059669"),
                  (j.lineWidth = 1.3 * J),
                  j.beginPath(),
                  j.moveTo(
                    We - Math.cos(ot - 0.5) * T * 0.65,
                    St - Math.sin(ot - 0.5) * T * 0.65,
                  ),
                  j.lineTo(We, St),
                  j.lineTo(
                    We - Math.cos(ot + 0.5) * T * 0.65,
                    St - Math.sin(ot + 0.5) * T * 0.65,
                  ),
                  j.stroke());
              }
            }
          }
          if (R) {
            const ee = 2.2 * J,
              T = ee * 2;
            j.lineWidth = 1 * J;
            let G = 0;
            const I = 12e3;
            for (let Ne = 0; Ne < xe.length && G < I; Ne++) {
              const ze = xe[Ne].path,
                Ae = xe[Ne].nodes;
              ((j.strokeStyle =
                o && ze.kind === "inner" ? "#B91C1C" : "#0044CC"),
                (j.fillStyle = "#FFFFFF"));
              for (let Ue = 0; Ue < Ae.length && G < I; Ue++) {
                const pt = Ae[Ue];
                (j.fillRect(pt.x - ee, pt.y - ee, T, T),
                  j.strokeRect(pt.x - ee, pt.y - ee, T, T),
                  G++);
              }
            }
          }
          j.restore();
        };
      if (((j.imageSmoothingEnabled = v.zoom < 3), f === "split")) {
        const J = Oe + Fe * z;
        (j.save(),
          j.beginPath(),
          j.rect(Oe, Re, J - Oe, He),
          j.clip(),
          Ut(Oe, Re, J - Oe, He),
          j.drawImage(m.displayCanvas, Oe, Re, Fe, He),
          j.restore(),
          j.save(),
          j.beginPath(),
          j.rect(J, Re, Oe + Fe - J, He),
          j.clip(),
          (j.fillStyle = "#FFFFFF"),
          j.fillRect(J, Re, Oe + Fe - J, He),
          Jt(J, Re, Oe + Fe - J, He),
          B(),
          j.restore(),
          (j.strokeStyle = "#CBD2DC"),
          (j.lineWidth = 1),
          j.strokeRect(Math.round(Oe) + 0.5, Math.round(Re) + 0.5, Fe, He),
          j.save(),
          (j.strokeStyle = "#0055FF"),
          (j.lineWidth = 1.5),
          j.beginPath(),
          j.moveTo(J, Re - 6),
          j.lineTo(J, Re + He + 6),
          j.stroke());
        const Be = Math.max(Re + 24, Math.min(Re + He - 24, Re + He * 0.5));
        ((j.shadowColor = "rgba(15, 23, 42, 0.16)"),
          (j.shadowBlur = 8),
          (j.shadowOffsetY = 2),
          (j.fillStyle = "#FFFFFF"),
          (j.strokeStyle = "#0055FF"),
          (j.lineWidth = 1.75),
          j.beginPath(),
          j.arc(J, Be, 14, 0, Math.PI * 2),
          j.fill(),
          (j.shadowColor = "transparent"),
          j.stroke(),
          (j.strokeStyle = "#0055FF"),
          (j.lineWidth = 1.6),
          (j.lineCap = "round"),
          (j.lineJoin = "round"),
          j.beginPath(),
          j.moveTo(J - 3, Be - 3.5),
          j.lineTo(J - 6.5, Be),
          j.lineTo(J - 3, Be + 3.5),
          j.moveTo(J + 3, Be - 3.5),
          j.lineTo(J + 6.5, Be),
          j.lineTo(J + 3, Be + 3.5),
          j.stroke(),
          (j.font = '600 9.5px "Inter", sans-serif'),
          (j.textBaseline = "middle"),
          J - Oe > 74 &&
            ((j.fillStyle = "rgba(17, 24, 39, 0.68)"),
            j.beginPath(),
            j.roundRect(Oe + 8, Re + 8, 56, 18, 4),
            j.fill(),
            (j.fillStyle = "#FFFFFF"),
            (j.textAlign = "center"),
            j.fillText("ORIGINAL", Oe + 36, Re + 17.5)),
          Oe + Fe - J > 66 &&
            ((j.fillStyle = "rgba(0, 85, 255, 0.9)"),
            j.beginPath(),
            j.roundRect(Oe + Fe - 58, Re + 8, 50, 18, 4),
            j.fill(),
            (j.fillStyle = "#FFFFFF"),
            (j.textAlign = "center"),
            j.fillText("VECTOR", Oe + Fe - 33, Re + 17.5)),
          j.restore());
      } else
        f === "overlay"
          ? (j.save(),
            j.beginPath(),
            j.rect(Oe, Re, Fe, He),
            j.clip(),
            m.lightOnTransparent &&
              ((j.fillStyle = `rgba(30, 36, 48, ${0.25 + C * 0.45})`),
              j.fillRect(Oe, Re, Fe, He)),
            (j.globalAlpha = C),
            j.drawImage(m.displayCanvas, Oe, Re, Fe, He),
            (j.globalAlpha = 1),
            Jt(Oe, Re, Fe, He),
            B(),
            j.restore(),
            (j.strokeStyle = "#CBD2DC"),
            (j.lineWidth = 1),
            j.strokeRect(Math.round(Oe) + 0.5, Math.round(Re) + 0.5, Fe, He))
          : (j.save(),
            j.beginPath(),
            j.rect(Oe, Re, Fe, He),
            j.clip(),
            Jt(Oe, Re, Fe, He),
            B(),
            j.restore(),
            (j.strokeStyle = "#CBD2DC"),
            (j.lineWidth = 1),
            j.strokeRect(Math.round(Oe) + 0.5, Math.round(Re) + 0.5, Fe, He));
      const pe = M.unit,
        Se = pe === "in" ? 2 : 1,
        Te = `${M.width.toFixed(Se)} ${pe}`,
        K = `${M.height.toFixed(Se)} ${pe}`;
      if (
        (j.save(),
        (j.strokeStyle = "#94A3B8"),
        (j.fillStyle = "#475569"),
        (j.lineWidth = 1),
        (j.font = '500 10.5px "JetBrains Mono", monospace'),
        (j.textAlign = "center"),
        (j.textBaseline = "middle"),
        Fe > 80)
      ) {
        const J = Re - 18;
        (j.beginPath(),
          j.moveTo(Oe, Re - 6),
          j.lineTo(Oe, J - 4),
          j.moveTo(Oe + Fe, Re - 6),
          j.lineTo(Oe + Fe, J - 4),
          j.moveTo(Oe, J),
          j.lineTo(Oe + Fe, J),
          j.moveTo(Oe + 4, J - 2.5),
          j.lineTo(Oe, J),
          j.lineTo(Oe + 4, J + 2.5),
          j.moveTo(Oe + Fe - 4, J - 2.5),
          j.lineTo(Oe + Fe, J),
          j.lineTo(Oe + Fe - 4, J + 2.5),
          j.stroke());
        const Be = j.measureText(Te).width + 10;
        ((j.fillStyle = "#F1F3F6"),
          j.fillRect(Oe + Fe / 2 - Be / 2, J - 7, Be, 14),
          (j.fillStyle = "#475569"),
          j.fillText(Te, Oe + Fe / 2, J));
      }
      if (He > 80 && Oe > 34) {
        const J = Oe - 18;
        (j.beginPath(),
          j.moveTo(Oe - 6, Re),
          j.lineTo(J - 4, Re),
          j.moveTo(Oe - 6, Re + He),
          j.lineTo(J - 4, Re + He),
          j.moveTo(J, Re),
          j.lineTo(J, Re + He),
          j.moveTo(J - 2.5, Re + 4),
          j.lineTo(J, Re),
          j.lineTo(J + 2.5, Re + 4),
          j.moveTo(J - 2.5, Re + He - 4),
          j.lineTo(J, Re + He),
          j.lineTo(J + 2.5, Re + He - 4),
          j.stroke());
        const Be = j.measureText(K).width + 10;
        ((j.fillStyle = "#F1F3F6"),
          j.fillRect(J - 7, Re + He / 2 - Be / 2, 14, Be),
          j.save(),
          j.translate(J, Re + He / 2),
          j.rotate(-Math.PI / 2),
          (j.fillStyle = "#475569"),
          j.fillText(K, 0, 0),
          j.restore());
      }
      const se = Oe,
        N = Re + He;
      ((j.strokeStyle = "#64748B"),
        (j.lineWidth = 1.25),
        j.beginPath(),
        j.arc(se, N, 3.5, 0, Math.PI * 2),
        j.stroke(),
        (j.font = '500 9.5px "JetBrains Mono", monospace'),
        (j.fillStyle = "#64748B"),
        (j.textAlign = "left"),
        j.fillText("(0,0)", se + 6, N + 12),
        j.restore(),
        j.restore());
    }, [S, v, V, te, f, z, C, m, xe, R, U, X, re, fe, M]);
    const Mt =
        Ee.current.type === "split" || $
          ? "cursor-ew-resize"
          : re
            ? fe
              ? "cursor-pointer"
              : "cursor-crosshair"
            : "cursor-grab active:cursor-grabbing",
      ye = Math.round(v.zoom * 100),
      ve = De.useMemo(() => {
        if (!re || !fe || !Y) return null;
        const ne = V > 0 ? M.width / V : 1,
          j = fe.lengthPx * ne,
          Me =
            fe.kind === "inner"
              ? "Interior"
              : fe.kind === "outer"
                ? "Exterior"
                : "Lineal";
        return {
          x: Y.x,
          y: Y.y,
          text: `${Me} · ${j.toFixed(1)} ${M.unit} · Clic para borrar`,
        };
      }, [re, fe, Y, V, M]);
    return L.jsxs("div", {
      ref: s,
      className: "relative w-full h-full overflow-hidden select-none",
      children: [
        L.jsx("canvas", {
          ref: y,
          style: { width: S.width, height: S.height },
          className: `block touch-none ${Mt}`,
          onPointerDown: ct,
          onPointerMove: Ve,
          onPointerUp: bt,
          onPointerCancel: bt,
          onPointerLeave: zt,
        }),
        we &&
          M.separateLayers &&
          L.jsxs("div", {
            className:
              "pointer-events-none absolute top-3 left-3 flex items-center gap-3 px-2.5 py-1.5 rounded-md bg-white/92 backdrop-blur-sm border border-[#E2E6EC] shadow-[0_1px_2px_rgba(15,23,42,0.05)] text-[11px] text-[#374151]",
            children: [
              L.jsxs("span", {
                className: "inline-flex items-center gap-1.5",
                children: [
                  L.jsx("span", {
                    className: "w-2 h-2 rounded-full bg-[#DC2626]",
                  }),
                  "Interior ",
                  L.jsx("span", {
                    className: "text-[#6B7280] font-mono-num",
                    children: "1.º",
                  }),
                ],
              }),
              L.jsxs("span", {
                className: "inline-flex items-center gap-1.5",
                children: [
                  L.jsx("span", {
                    className: "w-2 h-2 rounded-full bg-[#0055FF]",
                  }),
                  "Exterior ",
                  L.jsx("span", {
                    className: "text-[#6B7280] font-mono-num",
                    children: "2.º",
                  }),
                ],
              }),
            ],
          }),
        h &&
          L.jsx("div", {
            className:
              "pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/92 border border-[#E2E6EC] text-[11px] font-medium text-[#0055FF] shadow-xs",
            children: "Trazando…",
          }),
        re &&
          L.jsxs("div", {
            className:
              "absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[12px] font-medium text-[#991B1B] shadow-sm",
            children: [
              L.jsx(M1, { className: "w-3.5 h-3.5" }),
              L.jsx("span", {
                children: "Haz clic en un trazo para eliminarlo",
              }),
              L.jsx("button", {
                type: "button",
                onClick: () => {
                  (ae(!1), he(null));
                },
                className:
                  "ml-1 p-0.5 rounded-full hover:bg-[#FEE2E2] text-[#991B1B] cursor-pointer",
                "aria-label": "Salir del modo borrar",
                children: L.jsx(Nd, { className: "w-3.5 h-3.5" }),
              }),
            ],
          }),
        ve &&
          L.jsx("div", {
            style: {
              left: Math.min(S.width - 230, ve.x + 14),
              top: Math.max(12, ve.y - 34),
            },
            className:
              "pointer-events-none absolute z-20 px-2.5 py-1 rounded bg-[#111827]/92 text-white text-[11px] font-mono-num whitespace-nowrap shadow-md",
            children: ve.text,
          }),
        !h &&
          E.length === 0 &&
          L.jsxs("div", {
            className:
              "pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-md bg-[#FFFBEB] border border-[#FDE68A] text-[12px] text-[#92400E] shadow-xs text-center max-w-[90%]",
            children: [
              "No se detectaron trazos. Prueba el modo ",
              L.jsx("strong", { children: "Contorno" }),
              ", ajusta el ",
              L.jsx("strong", { children: "Umbral" }),
              " o activa ",
              L.jsx("strong", { children: "Invertir" }),
              ".",
            ],
          }),
        L.jsxs("div", {
          className:
            "absolute bottom-4 left-1/2 -translate-x-1/2 max-w-[calc(100%-24px)] flex items-center gap-1 px-1.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-[#DCE1E8] shadow-[0_4px_16px_rgba(15,23,42,0.08)] overflow-x-auto",
          children: [
            L.jsxs("div", {
              className:
                "flex items-center bg-[#F2F4F7] rounded-lg p-0.5 shrink-0",
              children: [
                L.jsxs("button", {
                  type: "button",
                  onClick: () => r("split"),
                  className: `h-7 px-2.5 rounded-md text-[11.5px] font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${f === "split" ? "bg-white text-[#111827] shadow-xs" : "text-[#4B5563] hover:text-[#111827]"}`,
                  title: "Comparar imagen original y vector lado a lado",
                  children: [
                    L.jsx(Av, { className: "w-3.5 h-3.5", strokeWidth: 1.75 }),
                    L.jsx("span", {
                      className: "hidden sm:inline",
                      children: "Dividido",
                    }),
                  ],
                }),
                L.jsxs("button", {
                  type: "button",
                  onClick: () => r("overlay"),
                  className: `h-7 px-2.5 rounded-md text-[11.5px] font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${f === "overlay" ? "bg-white text-[#111827] shadow-xs" : "text-[#4B5563] hover:text-[#111827]"}`,
                  title: "Superponer vectores sobre la imagen original",
                  children: [
                    L.jsx(jv, { className: "w-3.5 h-3.5", strokeWidth: 1.75 }),
                    L.jsx("span", {
                      className: "hidden sm:inline",
                      children: "Superpuesto",
                    }),
                  ],
                }),
                L.jsxs("button", {
                  type: "button",
                  onClick: () => r("vector"),
                  className: `h-7 px-2.5 rounded-md text-[11.5px] font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${f === "vector" ? "bg-white text-[#111827] shadow-xs" : "text-[#4B5563] hover:text-[#111827]"}`,
                  title: "Ver únicamente los vectores lineales de corte",
                  children: [
                    L.jsx(Uv, { className: "w-3.5 h-3.5", strokeWidth: 1.75 }),
                    L.jsx("span", {
                      className: "hidden sm:inline",
                      children: "Vector",
                    }),
                  ],
                }),
              ],
            }),
            f === "overlay" &&
              L.jsxs("div", {
                className: "hidden md:flex items-center gap-1.5 px-2 shrink-0",
                children: [
                  L.jsx("span", {
                    className: "text-[10.5px] text-[#6B7280]",
                    children: "Fondo",
                  }),
                  L.jsx("input", {
                    type: "range",
                    min: 0.05,
                    max: 0.85,
                    step: 0.05,
                    value: C,
                    onChange: (ne) => O(parseFloat(ne.target.value)),
                    style: { "--slider-pct": `${((C - 0.05) / 0.8) * 100}%` },
                    className: "cad-slider !w-16",
                    "aria-label": "Opacidad de la imagen original",
                  }),
                ],
              }),
            L.jsx("div", {
              className: "w-px h-5 bg-[#E2E6EC] mx-0.5 shrink-0",
            }),
            L.jsxs("div", {
              className: "flex items-center gap-0.5 shrink-0",
              children: [
                L.jsx("button", {
                  type: "button",
                  onClick: () => k((ne) => !ne),
                  className: `h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${R ? "bg-[#EEF3FF] text-[#0055FF]" : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827]"}`,
                  title: "Mostrar/ocultar nodos de anclaje",
                  "aria-label": "Mostrar nodos",
                  children: L.jsx(Cv, {
                    className: "w-4 h-4",
                    strokeWidth: 1.75,
                  }),
                }),
                L.jsx("button", {
                  type: "button",
                  onClick: () => Q((ne) => !ne),
                  className: `h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${U ? "bg-[#ECFDF5] text-[#059669]" : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827]"}`,
                  title: "Mostrar secuencia de corte y recorridos rápidos CNC",
                  "aria-label": "Mostrar recorrido de corte",
                  children: L.jsx(Yv, {
                    className: "w-3.5 h-3.5",
                    strokeWidth: 1.75,
                  }),
                }),
                L.jsx("button", {
                  type: "button",
                  onClick: () => Z((ne) => !ne),
                  className: `h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${X ? "bg-[#EEF3FF] text-[#0055FF]" : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827]"}`,
                  title: "Mostrar cuadrícula métrica sobre la pieza",
                  "aria-label": "Mostrar cuadrícula métrica",
                  children: L.jsx(Dv, {
                    className: "w-3.5 h-3.5",
                    strokeWidth: 1.75,
                  }),
                }),
                L.jsx("button", {
                  type: "button",
                  onClick: () => {
                    (ae((ne) => !ne), he(null));
                  },
                  className: `h-7 w-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${re ? "bg-[#FEF2F2] text-[#DC2626] ring-1 ring-[#FECACA]" : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827]"}`,
                  title: "Borrar trazos individuales no deseados",
                  "aria-label": "Borrar trazos",
                  children: L.jsx(M1, {
                    className: "w-3.5 h-3.5",
                    strokeWidth: 1.75,
                  }),
                }),
                c > 0 &&
                  L.jsxs("button", {
                    type: "button",
                    onClick: x,
                    className:
                      "h-7 px-2 rounded-md bg-[#F4F6F9] hover:bg-[#E5E7EB] text-[#1F2937] text-[11px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer",
                    title: "Deshacer último trazo eliminado (Ctrl+Z)",
                    children: [
                      L.jsx(Qv, { className: "w-3 h-3" }),
                      L.jsx("span", {
                        className: "font-mono-num",
                        children: c,
                      }),
                    ],
                  }),
              ],
            }),
            L.jsx("div", {
              className: "w-px h-5 bg-[#E2E6EC] mx-0.5 shrink-0",
            }),
            L.jsxs("div", {
              className: "flex items-center gap-0.5 shrink-0",
              children: [
                L.jsx("button", {
                  type: "button",
                  onClick: () => Ge(1 / 1.25, S.width / 2, S.height / 2),
                  className:
                    "h-7 w-7 rounded-md text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827] inline-flex items-center justify-center transition-colors cursor-pointer",
                  title: "Alejar zoom",
                  "aria-label": "Alejar zoom",
                  children: L.jsx(Hv, {
                    className: "w-3.5 h-3.5",
                    strokeWidth: 1.75,
                  }),
                }),
                L.jsxs("button", {
                  type: "button",
                  onClick: Ze,
                  className:
                    "h-7 min-w-[46px] px-1 rounded-md text-[11px] font-mono-num font-medium text-[#374151] hover:bg-[#F3F4F6] transition-colors cursor-pointer",
                  title: "Restablecer zoom al 100%",
                  children: [ye, "%"],
                }),
                L.jsx("button", {
                  type: "button",
                  onClick: () => Ge(1.25, S.width / 2, S.height / 2),
                  className:
                    "h-7 w-7 rounded-md text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827] inline-flex items-center justify-center transition-colors cursor-pointer",
                  title: "Acercar zoom",
                  "aria-label": "Acercar zoom",
                  children: L.jsx(Lv, {
                    className: "w-3.5 h-3.5",
                    strokeWidth: 1.75,
                  }),
                }),
                L.jsx("button", {
                  type: "button",
                  onClick: () => je(),
                  className:
                    "h-7 w-7 rounded-md text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827] inline-flex items-center justify-center transition-colors cursor-pointer",
                  title: "Ajustar pieza al lienzo",
                  "aria-label": "Ajustar pieza al lienzo",
                  children: L.jsx(kv, {
                    className: "w-3.5 h-3.5",
                    strokeWidth: 1.75,
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  ho = [
    {
      id: "centerline",
      label: "Central",
      hint: "Convierte líneas gruesas en un solo trazo central (1 pasada).",
    },
    {
      id: "outline",
      label: "Contorno",
      hint: "Traza el perímetro exterior y los orificios interiores.",
    },
    {
      id: "edges",
      label: "Bordes",
      hint: "Extrae líneas de fotografías o dibujos con sombreado.",
    },
  ],
  Gn = ({
    label: m,
    value: E,
    min: A,
    max: u,
    step: p = 1,
    displayValue: M,
    disabled: f,
    onChange: r,
    rightAction: c,
  }) => {
    const d = u > A ? ((E - A) / (u - A)) * 100 : 0;
    return L.jsxs("div", {
      className: "space-y-1",
      children: [
        L.jsxs("div", {
          className: "flex items-center justify-between gap-2",
          children: [
            L.jsx("label", {
              className: "text-[12.5px] font-medium text-[#374151] select-none",
              children: m,
            }),
            L.jsxs("div", {
              className: "flex items-center gap-1.5",
              children: [
                c,
                L.jsx("span", {
                  className:
                    "text-[11.5px] font-mono-num font-medium text-[#111827] min-w-[38px] text-right",
                  children: M,
                }),
              ],
            }),
          ],
        }),
        L.jsx("input", {
          type: "range",
          min: A,
          max: u,
          step: p,
          value: E,
          disabled: f,
          onChange: (x) => r(parseFloat(x.target.value)),
          style: { "--slider-pct": `${Math.max(0, Math.min(100, d))}%` },
          className: "cad-slider",
        }),
      ],
    });
  },
  vo = ({ label: m, description: E, checked: A, disabled: u, onChange: p }) =>
    L.jsxs("label", {
      className: `flex items-center justify-between gap-3 select-none ${u ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`,
      children: [
        L.jsxs("div", {
          className: "min-w-0",
          children: [
            L.jsx("div", {
              className:
                "text-[12.5px] font-medium text-[#374151] leading-tight",
              children: m,
            }),
            E &&
              L.jsx("div", {
                className: "text-[10.5px] text-[#6B7280] leading-tight mt-0.5",
                children: E,
              }),
          ],
        }),
        L.jsx("button", {
          type: "button",
          role: "switch",
          "aria-checked": A,
          disabled: u,
          onClick: () => p(!A),
          className: `relative inline-flex h-[19px] w-[34px] shrink-0 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed ${A ? "bg-[#0055FF]" : "bg-[#D1D5DB]"}`,
          children: L.jsx("span", {
            className: `pointer-events-none inline-block h-[15px] w-[15px] rounded-full bg-white shadow-xs transition-transform mt-[2px] ${A ? "translate-x-[17px]" : "translate-x-[2px]"}`,
          }),
        }),
      ],
    }),
  W1 = ({ label: m, value: E, unit: A, disabled: u, onCommit: p }) => {
    const M = String(Number(E.toFixed(A === "in" ? 2 : 1))),
      [f, r] = De.useState(M),
      [c, d] = De.useState(!1);
    return (
      De.useEffect(() => {
        c || r(M);
      }, [M, c]),
      L.jsxs("div", {
        className: "flex-1",
        children: [
          L.jsx("label", {
            className: "block text-[10.5px] text-[#6B7280] mb-1",
            children: m,
          }),
          L.jsx("input", {
            type: "number",
            min: 0.5,
            max: 1e4,
            step: A === "in" ? 0.1 : 1,
            disabled: u,
            value: c ? f : M,
            onFocus: () => {
              (d(!0), r(M));
            },
            onChange: (x) => {
              const h = x.target.value;
              r(h);
              const s = parseFloat(h);
              Number.isFinite(s) && s >= 0.5 && s <= 1e4 && p(s);
            },
            onBlur: () => {
              d(!1);
              const x = parseFloat(f);
              Number.isFinite(x) && x >= 0.5 && x <= 1e4 ? p(x) : r(M);
            },
            className:
              "cad-number w-full h-8 px-2.5 rounded-md border border-[#D5DAE2] bg-white focus:border-[#0055FF] focus:outline-none text-[12px] font-mono-num text-[#111827] disabled:bg-[#F9FAFB] disabled:opacity-55",
          }),
        ],
      })
    );
  };
function Bm(m, E) {
  return m <= 0
    ? `0 ${E}`
    : E === "mm" && m >= 1e4
      ? `${(m / 1e3).toFixed(2)} m`
      : E === "mm"
        ? `${Math.round(m).toLocaleString("es-ES")} mm`
        : `${m.toFixed(1)} in`;
}
const I1 = ({
  image: m,
  traceSettings: E,
  exportSettings: A,
  stats: u,
  processingMs: p,
  canExport: M,
  onUpdateTrace: f,
  onUpdateExport: r,
  onChangeUnit: c,
  onChangeWidth: d,
  onChangeHeight: x,
  onAutoThreshold: h,
  onResetDefaults: s,
  onExportSvg: y,
  onExportDxf: S,
  onCopySvg: _,
  onCloseMobile: v,
}) => {
  const [w, z] = De.useState(!1),
    [b, C] = De.useState(!1),
    O = !m,
    R = ho.find((U) => U.id === E.mode) ?? ho[0],
    k = async () => {
      (await _()) && (C(!0), setTimeout(() => C(!1), 1800));
    };
  return L.jsxs("aside", {
    className:
      "w-[314px] max-w-[88vw] h-full bg-white border-l border-[#E2E6EC] flex flex-col min-h-0 shrink-0",
    children: [
      v &&
        L.jsxs("div", {
          className:
            "lg:hidden flex items-center justify-between px-4 py-2.5 border-b border-[#E2E6EC]",
          children: [
            L.jsx("span", {
              className:
                "text-[12px] font-semibold uppercase tracking-[0.06em] text-[#374151]",
              children: "Parámetros de trazado",
            }),
            L.jsx("button", {
              type: "button",
              onClick: v,
              className:
                "p-1 rounded-md text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer",
              "aria-label": "Cerrar panel",
              children: L.jsx(Nd, { className: "w-4 h-4" }),
            }),
          ],
        }),
      L.jsxs("div", {
        className: "flex-1 overflow-y-auto cad-scroll px-4 py-4 space-y-5",
        children: [
          L.jsxs("section", {
            className: "space-y-2.5",
            children: [
              L.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  L.jsx("h2", {
                    className:
                      "text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#6B7280]",
                    children: "Modo de trazado",
                  }),
                  L.jsxs("button", {
                    type: "button",
                    disabled: O,
                    onClick: s,
                    className:
                      "inline-flex items-center gap-1 text-[11px] font-medium text-[#6B7280] hover:text-[#111827] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer",
                    title: "Restablecer valores por defecto",
                    children: [
                      L.jsx(Gv, { className: "w-3 h-3" }),
                      "Restablecer",
                    ],
                  }),
                ],
              }),
              L.jsx("div", {
                className:
                  "grid grid-cols-3 bg-[#F2F4F7] p-0.5 rounded-lg border border-[#E5E7EB]",
                children: ho.map((U) => {
                  const Q = E.mode === U.id;
                  return L.jsx(
                    "button",
                    {
                      type: "button",
                      disabled: O,
                      onClick: () => f({ mode: U.id }),
                      className: `h-8 rounded-md text-[12px] font-medium transition-all cursor-pointer disabled:cursor-not-allowed ${Q ? "bg-white text-[#0055FF] shadow-[0_1px_2px_rgba(15,23,42,0.08)]" : "text-[#4B5563] hover:text-[#111827]"}`,
                      children: U.label,
                    },
                    U.id,
                  );
                }),
              }),
              L.jsx("p", {
                className: "text-[11.5px] text-[#6B7280] leading-snug",
                children: R.hint,
              }),
              L.jsx("div", {
                className: "flex items-center gap-1.5 pt-0.5",
                children: Kv.map((U) =>
                  L.jsx(
                    "button",
                    {
                      type: "button",
                      disabled: O,
                      onClick: () => f(U.settings),
                      title: U.description,
                      className:
                        "flex-1 h-6.5 px-1.5 rounded border border-[#E2E6EC] bg-[#FAFBFD] hover:border-[#0055FF]/50 hover:bg-[#F0F5FF] hover:text-[#0044CC] disabled:opacity-45 disabled:cursor-not-allowed text-[10.5px] font-medium text-[#4B5563] transition-colors truncate cursor-pointer",
                      children: U.label,
                    },
                    U.id,
                  ),
                ),
              }),
            ],
          }),
          L.jsx("div", { className: "h-px bg-[#ECEFF4]" }),
          L.jsxs("section", {
            className: "space-y-3.5",
            children: [
              L.jsx("h2", {
                className:
                  "text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#6B7280]",
                children: "Detección e imagen",
              }),
              L.jsx(Gn, {
                label: E.mode === "edges" ? "Sensibilidad bordes" : "Umbral",
                // En bordes, más sensibilidad = umbral de gradiente más bajo.
                value: E.mode === "edges" ? 255 - E.threshold : E.threshold,
                min: 5,
                max: 250,
                step: 1,
                displayValue: `${E.mode === "edges" ? 255 - E.threshold : E.threshold}`,
                disabled: O,
                onChange: (U) =>
                  f({ threshold: E.mode === "edges" ? 255 - U : U }),
                rightAction: L.jsxs("button", {
                        type: "button",
                        disabled: O,
                        onClick: h,
                        className:
                          "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#EEF3FF] hover:bg-[#DCE7FF] text-[10px] font-semibold text-[#0055FF] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer",
                        title: "Calcular el valor óptimo automáticamente",
                        children: [
                          L.jsx(Zv, { className: "w-2.5 h-2.5" }),
                          "Auto",
                        ],
                      }),
              }),
              L.jsx(Gn, {
                label: "Reducción de ruido",
                value: E.noiseReduction,
                min: 0,
                max: 100,
                step: 1,
                displayValue: `${E.noiseReduction}%`,
                disabled: O,
                onChange: (U) => f({ noiseReduction: U }),
              }),
              E.mode !== "edges" &&
                m?.color &&
                L.jsx(vo, {
                  label: "Detectar por color",
                  description: "Incluye amarillos y tonos claros del logo",
                  checked: E.byColor,
                  disabled: O,
                  onChange: (U) =>
                    f(
                      U
                        ? { byColor: !0, threshold: 128, invert: !1 }
                        : {
                            byColor: !1,
                            threshold: m.otsuThreshold,
                            invert: m.suggestedInvert,
                          },
                    ),
                }),
              E.mode !== "edges" &&
                !(E.byColor && m?.color) &&
                L.jsx(vo, {
                  label: "Invertir colores",
                  description: "Para trazos claros sobre fondo oscuro",
                  checked: E.invert,
                  disabled: O,
                  onChange: (U) => f({ invert: U }),
                }),
              m?.lightOnTransparent &&
                L.jsx("div", {
                  className:
                    "px-2.5 py-1.5 rounded-md bg-[#EEF3FF] border border-[#D4E2FF] text-[11px] text-[#1E40AF] leading-snug",
                  children:
                    "PNG transparente con trazo claro detectado automáticamente.",
                }),
            ],
          }),
          L.jsx("div", { className: "h-px bg-[#ECEFF4]" }),
          L.jsxs("section", {
            className: "space-y-3.5",
            children: [
              L.jsx("h2", {
                className:
                  "text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#6B7280]",
                children: "Geometría de corte",
              }),
              L.jsx(Gn, {
                label: "Suavizado de curvas",
                value: E.smoothing,
                min: 0,
                max: 100,
                step: 1,
                displayValue: `${E.smoothing}%`,
                disabled: O,
                onChange: (U) => f({ smoothing: U }),
              }),
              L.jsx(Gn, {
                label: "Simplificación (nodos)",
                value: E.simplify,
                min: 0,
                max: 4.5,
                step: 0.1,
                displayValue: `${E.simplify.toFixed(1)} px`,
                disabled: O,
                onChange: (U) => f({ simplify: U }),
              }),
            ],
          }),
          L.jsx("div", { className: "h-px bg-[#ECEFF4]" }),
          L.jsxs("section", {
            className: "space-y-2.5",
            children: [
              L.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  L.jsx("h2", {
                    className:
                      "text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#6B7280]",
                    children: "Escala física CNC",
                  }),
                  L.jsx("div", {
                    className:
                      "inline-flex bg-[#F2F4F7] p-0.5 rounded-md border border-[#E5E7EB]",
                    children: ["mm", "in"].map((U) =>
                      L.jsx(
                        "button",
                        {
                          type: "button",
                          disabled: O,
                          onClick: () => c(U),
                          className: `px-2 py-0.5 rounded text-[10.5px] font-mono-num font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed ${A.unit === U ? "bg-white text-[#111827] shadow-2xs" : "text-[#6B7280] hover:text-[#111827]"}`,
                          children: U,
                        },
                        U,
                      ),
                    ),
                  }),
                ],
              }),
              L.jsxs("div", {
                className: "flex items-end gap-1.5",
                children: [
                  L.jsx(W1, {
                    label: `Ancho (${A.unit})`,
                    value: A.width,
                    unit: A.unit,
                    disabled: O,
                    onCommit: d,
                  }),
                  L.jsx("button", {
                    type: "button",
                    disabled: O,
                    onClick: () => r({ lockAspect: !A.lockAspect }),
                    className: `h-8 w-8 shrink-0 rounded-md border inline-flex items-center justify-center transition-colors cursor-pointer disabled:opacity-45 ${A.lockAspect ? "border-[#BFD4FF] bg-[#EEF3FF] text-[#0055FF]" : "border-[#D5DAE2] bg-white text-[#6B7280] hover:text-[#111827]"}`,
                    title: A.lockAspect
                      ? "Proporción bloqueada"
                      : "Proporción libre",
                    "aria-label": "Bloquear proporción",
                    children: A.lockAspect
                      ? L.jsx(Rv, { className: "w-3.5 h-3.5" })
                      : L.jsx(Bv, { className: "w-3.5 h-3.5" }),
                  }),
                  L.jsx(W1, {
                    label: `Alto (${A.unit})`,
                    value: A.height,
                    unit: A.unit,
                    disabled: O,
                    onCommit: x,
                  }),
                ],
              }),
            ],
          }),
          L.jsx("div", { className: "h-px bg-[#ECEFF4]" }),
          L.jsxs("section", {
            children: [
              L.jsxs("button", {
                type: "button",
                onClick: () => z((U) => !U),
                className:
                  "w-full flex items-center justify-between py-0.5 text-left group cursor-pointer",
                children: [
                  L.jsx("span", {
                    className:
                      "text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#6B7280] group-hover:text-[#111827] transition-colors",
                    children: "Opciones avanzadas CNC",
                  }),
                  w
                    ? L.jsx(wv, { className: "w-3.5 h-3.5 text-[#6B7280]" })
                    : L.jsx(zv, { className: "w-3.5 h-3.5 text-[#6B7280]" }),
                ],
              }),
              w &&
                L.jsxs("div", {
                  className: "mt-3.5 space-y-3.5",
                  children: [
                    L.jsx(Gn, {
                      label: "Longitud mínima",
                      value: E.minPathLength,
                      min: 0,
                      max: 60,
                      step: 1,
                      displayValue: `${E.minPathLength} px`,
                      disabled: O,
                      onChange: (U) => f({ minPathLength: U }),
                    }),
                    E.mode !== "outline" &&
                      L.jsx(Gn, {
                        label: "Poda de puntas",
                        value: E.spurLength,
                        min: 0,
                        max: 25,
                        step: 1,
                        displayValue: `${E.spurLength} px`,
                        disabled: O,
                        onChange: (U) => f({ spurLength: U }),
                      }),
                    E.mode !== "edges" &&
                      L.jsx(Gn, {
                        label: "Cerrar micro-huecos",
                        value: E.gapClose,
                        min: 0,
                        max: 3,
                        step: 1,
                        displayValue: `${E.gapClose} px`,
                        disabled: O,
                        onChange: (U) => f({ gapClose: U }),
                      }),
                    L.jsxs("div", {
                      className: "flex items-center justify-between gap-2",
                      children: [
                        L.jsx("span", {
                          className: "text-[12px] font-medium text-[#374151]",
                          children: "Tipo de trazo",
                        }),
                        L.jsx("div", {
                          className:
                            "inline-flex bg-[#F2F4F7] p-0.5 rounded-md border border-[#E5E7EB]",
                          children: [
                            { id: "bezier", label: "Curvas" },
                            { id: "polyline", label: "Polilínea" },
                          ].map((U) =>
                            L.jsx(
                              "button",
                              {
                                type: "button",
                                disabled: O,
                                onClick: () => r({ curveType: U.id }),
                                className: `px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer disabled:cursor-not-allowed ${A.curveType === U.id ? "bg-white text-[#111827] shadow-2xs" : "text-[#6B7280] hover:text-[#111827]"}`,
                                children: U.label,
                              },
                              U.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                    L.jsxs("div", {
                      className: "flex items-center justify-between gap-2",
                      children: [
                        L.jsx("span", {
                          className: "text-[12px] font-medium text-[#374151]",
                          children: "Grosor SVG",
                        }),
                        L.jsxs("select", {
                          disabled: O,
                          value: A.strokeWidthMm,
                          onChange: (U) =>
                            r({ strokeWidthMm: parseFloat(U.target.value) }),
                          className:
                            "h-7 px-2 rounded-md border border-[#D5DAE2] bg-white text-[11.5px] font-mono-num text-[#111827] focus:border-[#0055FF] focus:outline-none disabled:opacity-50",
                          children: [
                            L.jsx("option", {
                              value: 0.05,
                              children: "0.05 mm (láser)",
                            }),
                            L.jsx("option", {
                              value: 0.1,
                              children: "0.10 mm (fino)",
                            }),
                            L.jsx("option", {
                              value: 0.25,
                              children: "0.25 mm",
                            }),
                            L.jsx("option", {
                              value: 0.5,
                              children: "0.50 mm",
                            }),
                          ],
                        }),
                      ],
                    }),
                    L.jsxs("div", {
                      className: "flex items-center justify-between gap-2",
                      children: [
                        L.jsx("span", {
                          className: "text-[12px] font-medium text-[#374151]",
                          children: "Precisión análisis",
                        }),
                        L.jsxs("select", {
                          disabled: O,
                          value: E.maxResolution,
                          onChange: (U) =>
                            f({ maxResolution: parseInt(U.target.value, 10) }),
                          className:
                            "h-7 px-2 rounded-md border border-[#D5DAE2] bg-white text-[11.5px] font-mono-num text-[#111827] focus:border-[#0055FF] focus:outline-none disabled:opacity-50",
                          children: [
                            L.jsx("option", {
                              value: 800,
                              children: "Rápida (800 px)",
                            }),
                            L.jsx("option", {
                              value: 1400,
                              children: "Estándar (1400 px)",
                            }),
                            L.jsx("option", {
                              value: 2200,
                              children: "Alta (2200 px)",
                            }),
                          ],
                        }),
                      ],
                    }),
                    L.jsx(vo, {
                      label: "Optimizar orden de corte",
                      description: "Interiores primero y menor recorrido",
                      checked: A.optimizeOrder,
                      disabled: O,
                      onChange: (U) => r({ optimizeOrder: U }),
                    }),
                    L.jsx(vo, {
                      label: "Separar capas de corte",
                      description: "Interior, lineal y exterior",
                      checked: A.separateLayers,
                      disabled: O,
                      onChange: (U) => r({ separateLayers: U }),
                    }),
                  ],
                }),
            ],
          }),
        ],
      }),
      L.jsxs("div", {
        className:
          "shrink-0 border-t border-[#E2E6EC] bg-[#F9FAFC] px-4 py-3 space-y-2.5",
        children: [
          L.jsxs("div", {
            className: "grid grid-cols-3 gap-2",
            children: [
              L.jsxs("div", {
                className:
                  "px-2 py-1.5 rounded-md bg-white border border-[#E5E7EB]",
                children: [
                  L.jsx("div", {
                    className:
                      "text-[9.5px] font-semibold uppercase tracking-[0.05em] text-[#6B7280]",
                    children: "Trazos",
                  }),
                  L.jsx("div", {
                    className:
                      "text-[13.5px] font-semibold font-mono-num text-[#111827] leading-tight mt-0.5",
                    children: m ? u.pathCount.toLocaleString("es-ES") : "—",
                  }),
                ],
              }),
              L.jsxs("div", {
                className:
                  "px-2 py-1.5 rounded-md bg-white border border-[#E5E7EB]",
                children: [
                  L.jsx("div", {
                    className:
                      "text-[9.5px] font-semibold uppercase tracking-[0.05em] text-[#6B7280]",
                    children: "Nodos",
                  }),
                  L.jsx("div", {
                    className:
                      "text-[13.5px] font-semibold font-mono-num text-[#111827] leading-tight mt-0.5",
                    children: m ? u.nodeCount.toLocaleString("es-ES") : "—",
                  }),
                ],
              }),
              L.jsxs("div", {
                className:
                  "px-2 py-1.5 rounded-md bg-white border border-[#E5E7EB]",
                children: [
                  L.jsx("div", {
                    className:
                      "text-[9.5px] font-semibold uppercase tracking-[0.05em] text-[#6B7280]",
                    children: "Corte",
                  }),
                  L.jsx("div", {
                    className:
                      "text-[12.5px] font-semibold font-mono-num text-[#111827] leading-tight mt-0.5 truncate",
                    children: m ? Bm(u.cutLengthPhysical, A.unit) : "—",
                  }),
                ],
              }),
            ],
          }),
          m &&
            L.jsxs("div", {
              className:
                "flex items-center justify-between text-[10.5px] text-[#6B7280] font-mono-num px-0.5",
              children: [
                L.jsxs("span", {
                  children: [
                    u.closedCount,
                    " cerr. · ",
                    u.openCount,
                    " abiert.",
                  ],
                }),
                L.jsxs("span", { children: [p, " ms"] }),
              ],
            }),
          L.jsxs("div", {
            className: "flex items-center gap-1.5",
            children: [
              L.jsxs("button", {
                type: "button",
                disabled: !M,
                onClick: y,
                className:
                  "flex-1 h-9 rounded-md bg-[#0055FF] hover:bg-[#0044CC] active:bg-[#0039AD] disabled:opacity-45 disabled:cursor-not-allowed text-white text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 shadow-[0_1px_2px_rgba(0,85,255,0.2)] transition-colors cursor-pointer",
                children: [
                  L.jsx(Bu, { className: "w-3.5 h-3.5", strokeWidth: 1.9 }),
                  "SVG",
                ],
              }),
              L.jsxs("button", {
                type: "button",
                disabled: !M,
                onClick: S,
                className:
                  "flex-1 h-9 rounded-md border border-[#CBD2DC] bg-white hover:border-[#9CA3AF] hover:bg-[#F3F4F6] disabled:opacity-45 disabled:cursor-not-allowed text-[#111827] text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
                title: "Descargar DXF R12 (eje Y invertido para CNC/CAD)",
                children: [
                  L.jsx(Bu, {
                    className: "w-3.5 h-3.5 text-[#374151]",
                    strokeWidth: 1.75,
                  }),
                  "DXF",
                ],
              }),
              L.jsx("button", {
                type: "button",
                disabled: !M,
                onClick: k,
                className:
                  "h-9 w-9 shrink-0 rounded-md border border-[#CBD2DC] bg-white hover:border-[#9CA3AF] hover:bg-[#F3F4F6] disabled:opacity-45 disabled:cursor-not-allowed text-[#374151] inline-flex items-center justify-center transition-colors cursor-pointer",
                title: b ? "SVG copiado" : "Copiar código SVG al portapapeles",
                "aria-label": "Copiar código SVG",
                children: b
                  ? L.jsx(Ev, {
                      className: "w-3.5 h-3.5 text-[#059669]",
                      strokeWidth: 2.2,
                    })
                  : L.jsx(Tv, { className: "w-3.5 h-3.5", strokeWidth: 1.75 }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
};
/** Umbral, inversión y detección por color recomendados para una imagen y un modo. */
function detectionFor(image, mode) {
  if (mode === "edges")
    return {
      threshold: traceEngine.autoEdgeThreshold(prepareGray(image, 800, !1), 30),
      byColor: !1,
    };
  const byColor = !!image.color?.suggest;
  return {
    byColor,
    threshold: byColor ? 128 : image.otsuThreshold,
    invert: byColor ? !1 : image.suggestedInvert,
  };
}
function Rm() {
  const m = De.useRef(null),
    E = De.useRef(0),
    A = De.useRef(null),
    [u, p] = De.useState(null),
    [M, f] = De.useState(A1),
    [r, c] = De.useState(Vv),
    [d, x] = De.useState("split"),
    [h, s] = De.useState(null),
    [y, S] = De.useState([]),
    [_, v] = De.useState(!1),
    [w, z] = De.useState(!1),
    [b, C] = De.useState(null),
    [O, R] = De.useState(null),
    [k, U] = De.useState(!1),
    Q = De.useCallback((ye) => {
      R(ye);
    }, []);
  De.useEffect(() => {
    if (!O) return;
    const ye = window.setTimeout(() => R(null), 2600);
    return () => window.clearTimeout(ye);
  }, [O]);
  const X = De.useCallback((ye, ve, ne) => {
      const j = ye > 0 && ve > 0 ? ye / ve : 1;
      c((Me) => {
        const Ce = ne ?? (j >= 1 ? 150 : Math.round(150 * j * 10) / 10),
          Ye =
            Me.unit === "in"
              ? Number((Ce / 25.4).toFixed(2))
              : Number(Ce.toFixed(1)),
          Ie = Number((Ye / j).toFixed(Me.unit === "in" ? 2 : 1));
        return { ...Me, width: Math.max(0.5, Ye), height: Math.max(0.5, Ie) };
      });
    }, []),
    Z = De.useCallback(
      async (ye) => {
        (C(null), v(!0));
        try {
          const ve = await sm(ye);
          (p(ve),
            S([]),
            f((ne) => ({
              ...ne,
              ...detectionFor(ve, ne.mode),
            })),
            X(ve.originalWidth, ve.originalHeight),
            x("split"));
        } catch (ve) {
          const ne =
            ve instanceof Error
              ? ve.message
              : "No se pudo cargar el archivo seleccionado.";
          (C(ne), v(!1));
        }
      },
      [X],
    ),
    re = De.useCallback(
      (ye) => {
        (C(null), v(!0));
        const ve = ye.render(),
          ne = dm(ve, ye.filename, "PNG");
        (p(ne),
          S([]),
          f((j) => ({ ...j, byColor: !1, ...ye.recommendedSettings })),
          X(ne.originalWidth, ne.originalHeight, ye.recommendedWidthMm),
          x("split"));
      },
      [X],
    ),
    ae = De.useCallback(() => {
      m.current?.click();
    }, []),
    fe = (ye) => {
      const ve = ye.target.files?.[0];
      (ve && Z(ve), (ye.target.value = ""));
    },
    he = De.useCallback(() => {
      (p(null), s(null), S([]), C(null), v(!1));
    }, []);
  De.useEffect(() => {
    const ye = (ve) => {
      const ne = ve.clipboardData?.items;
      if (ne)
        for (let j = 0; j < ne.length; j++) {
          const Me = ne[j];
          if (Me.type.startsWith("image/")) {
            const Ce = Me.getAsFile();
            if (Ce) {
              ve.preventDefault();
              const Ye = Me.type.split("/")[1] || "png",
                Ie = new File([Ce], `captura-pegada.${Ye}`, { type: Me.type });
              Z(Ie);
              break;
            }
          }
        }
    };
    return (
      window.addEventListener("paste", ye),
      () => window.removeEventListener("paste", ye)
    );
  }, [Z]);
  const Y = (ye) => {
      (ye.preventDefault(),
        (E.current += 1),
        ye.dataTransfer.types.includes("Files") && z(!0));
    },
    W = (ye) => {
      ye.preventDefault();
    },
    $ = (ye) => {
      (ye.preventDefault(),
        (E.current = Math.max(0, E.current - 1)),
        E.current === 0 && z(!1));
    },
    le = (ye) => {
      (ye.preventDefault(), (E.current = 0), z(!1));
      const ve = ye.dataTransfer.files?.[0];
      ve && Z(ve);
    },
    byColor = M.byColor && M.mode !== "edges" && !!u?.color,
    Ee = De.useMemo(() => {
      if (!u) return null;
      try {
        return prepareGray(u, M.maxResolution, byColor);
      } catch {
        return null;
      }
    }, [u, M.maxResolution, byColor]);
  De.useEffect(() => {
    if (!Ee) {
      (s(null), v(!1));
      return;
    }
    (v(!0), A.current !== null && window.clearTimeout(A.current));
    let ye = !1;
    return (
      (A.current = window.setTimeout(() => {
        traceClient.run(Ee, M).then(
          (ve) => {
            ye || !ve || (s(ve), S([]), v(!1));
          },
          () => {
            ye || (s(null), v(!1), C("No se pudo trazar la imagen. Prueba con otra precisión o modo."));
          },
        );
      }, 45)),
      () => {
        ((ye = !0), A.current !== null && window.clearTimeout(A.current));
      }
    );
  }, [Ee, M]);
  const H = De.useMemo(() => {
      if (!h) return [];
      const ye = y.length > 0 ? new Set(y) : null,
        ve = ye ? h.paths.filter((ne) => !ye.has(ne.id)) : h.paths;
      return r.optimizeOrder ? traceEngine.orderPaths(ve, h.height) : ve;
    }, [h, y, r.optimizeOrder]),
    V = De.useMemo(
      () => traceEngine.stats(H, h?.width ?? 0, h?.height ?? 0, r),
      [H, h?.width, h?.height, r],
    ),
    te = De.useCallback((ye) => {
      f((ve) => {
        const ne = { ...ve, ...ye };
        // El umbral de brillo y el de bordes son escalas distintas: se recalcula al cambiar.
        if (u && ye.mode && (ye.mode === "edges") !== (ve.mode === "edges"))
          Object.assign(ne, detectionFor(u, ye.mode));
        return ne;
      });
    }, [u]),
    _e = De.useCallback((ye) => {
      c((ve) => ({ ...ve, ...ye }));
    }, []),
    xe = De.useCallback((ye) => {
      c((ve) => {
        if (ve.unit === ye) return ve;
        const ne = ye === "in" ? 1 / 25.4 : 25.4,
          j = ye === "in" ? 2 : 1;
        return {
          ...ve,
          unit: ye,
          width: Number((ve.width * ne).toFixed(j)),
          height: Number((ve.height * ne).toFixed(j)),
        };
      });
    }, []),
    we = De.useCallback(
      (ye) => {
        c((ve) => {
          if (!ve.lockAspect || !u) return { ...ve, width: ye };
          const ne = u.originalWidth / Math.max(1, u.originalHeight),
            j = ve.unit === "in" ? 2 : 1;
          return {
            ...ve,
            width: ye,
            height: Math.max(0.1, Number((ye / ne).toFixed(j))),
          };
        });
      },
      [u],
    ),
    je = De.useCallback(
      (ye) => {
        c((ve) => {
          if (!ve.lockAspect || !u) return { ...ve, height: ye };
          const ne = u.originalWidth / Math.max(1, u.originalHeight),
            j = ve.unit === "in" ? 2 : 1;
          return {
            ...ve,
            width: Math.max(0.1, Number((ye * ne).toFixed(j))),
            height: ye,
          };
        });
      },
      [u],
    ),
    Ge = De.useCallback(() => {
      if (!Ee && !u) return;
      f((ve) => ({
        ...ve,
        threshold:
          ve.mode === "edges"
            ? detectionFor(u, "edges").threshold
            : (Ee?.otsuThreshold ?? u.otsuThreshold),
      }));
    }, [Ee, u]),
    Ze = De.useCallback(() => {
      (f((ye) => ({
        ...A1,
        mode: ye.mode,
        ...(u ? detectionFor(u, ye.mode) : {}),
      })),
        S([]));
    }, [Ee, u]),
    _t = De.useCallback((ye) => {
      S((ve) => [...ve, ye]);
    }, []),
    ct = De.useCallback(() => {
      S((ye) => ye.slice(0, -1));
    }, []),
    Ve = !!(u && h && H.length > 0),
    bt = De.useCallback(() => {
      if (!u || !h || H.length === 0) return;
      const ye = traceEngine.toSvg(H, h.width, h.height, M, r),
        ve = `${Q1(u.name)}-cnc.svg`;
      (J1(ye, ve, "image/svg+xml;charset=utf-8"), Q(`Exportado ${ve}`));
    }, [u, h, H, M, r, Q]),
    zt = De.useCallback(() => {
      if (!u || !h || H.length === 0) return;
      const ye = traceEngine.toDxf(H, h.width, h.height, M, r),
        ve = `${Q1(u.name)}-cnc.dxf`;
      (J1(ye, ve, "application/dxf;charset=utf-8"), Q(`Exportado ${ve}`));
    }, [u, h, H, M, r, Q]),
    Mt = De.useCallback(async () => {
      if (!u || !h || H.length === 0) return !1;
      const ye = traceEngine.toSvg(H, h.width, h.height, M, r);
      try {
        return (
          await navigator.clipboard.writeText(ye),
          Q("Código SVG copiado al portapapeles"),
          !0
        );
      } catch {
        return !1;
      }
    }, [u, h, H, M, r, Q]);
  return L.jsxs("div", {
    className:
      "h-screen w-screen flex flex-col overflow-hidden bg-[#F1F3F6] text-[#111827]",
    onDragEnter: Y,
    onDragOver: W,
    onDragLeave: $,
    onDrop: le,
    children: [
      L.jsx("input", {
        ref: m,
        type: "file",
        accept:
          "image/*,.png,.jpg,.jpeg,.jfif,.webp,.bmp,.gif,.avif,.tif,.tiff,.svg,.ico",
        onChange: fe,
        className: "hidden",
      }),
      L.jsx(Mm, {
        image: u,
        isProcessing: _,
        canExport: Ve,
        onTriggerUpload: ae,
        onClearImage: he,
        onExportSvg: bt,
        onExportDxf: zt,
        onToggleMobileInspector: () => U((ye) => !ye),
      }),
      L.jsxs("main", {
        className: "flex-1 flex min-h-0 relative overflow-hidden",
        children: [
          L.jsxs("div", {
            className: "flex-1 min-w-0 h-full relative",
            children: [
              u
                ? L.jsx(Om, {
                    image: u,
                    paths: H,
                    traceWidth: h?.width ?? u.displayCanvas.width,
                    traceHeight: h?.height ?? u.displayCanvas.height,
                    traceSettings: M,
                    exportSettings: r,
                    viewMode: d,
                    onChangeViewMode: x,
                    deletedCount: y.length,
                    onDeletePath: _t,
                    onUndoDelete: ct,
                    isProcessing: _,
                  })
                : L.jsx(jm, {
                    isDragging: w,
                    errorMessage: b,
                    onTriggerUpload: ae,
                    onSelectSample: re,
                  }),
              u &&
                w &&
                L.jsx("div", {
                  className:
                    "absolute inset-0 z-30 bg-[#0055FF]/10 backdrop-blur-[2px] border-2 border-dashed border-[#0055FF] m-3 rounded-xl flex items-center justify-center pointer-events-none",
                  children: L.jsxs("div", {
                    className:
                      "px-6 py-4 rounded-xl bg-white shadow-lg border border-[#BFD4FF] flex items-center gap-3",
                    children: [
                      L.jsx(Ad, { className: "w-5 h-5 text-[#0055FF]" }),
                      L.jsx("span", {
                        className: "text-[14px] font-semibold text-[#111827]",
                        children: "Suelta la nueva imagen para vectorizarla",
                      }),
                    ],
                  }),
                }),
              u &&
                b &&
                L.jsxs("div", {
                  role: "alert",
                  className:
                    "absolute top-3 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[12.5px] text-[#991B1B] shadow-md flex items-center gap-3",
                  children: [
                    L.jsx("span", { children: b }),
                    L.jsx("button", {
                      type: "button",
                      onClick: () => C(null),
                      className:
                        "text-[11px] font-semibold underline cursor-pointer",
                      children: "Cerrar",
                    }),
                  ],
                }),
            ],
          }),
          L.jsx("div", {
            className: "hidden lg:flex h-full",
            children: L.jsx(I1, {
              image: u,
              traceSettings: M,
              exportSettings: r,
              stats: V,
              processingMs: h?.processingMs ?? 0,
              canExport: Ve,
              onUpdateTrace: te,
              onUpdateExport: _e,
              onChangeUnit: xe,
              onChangeWidth: we,
              onChangeHeight: je,
              onAutoThreshold: Ge,
              onResetDefaults: Ze,
              onExportSvg: bt,
              onExportDxf: zt,
              onCopySvg: Mt,
            }),
          }),
          k &&
            L.jsxs("div", {
              className: "lg:hidden fixed inset-0 z-40 flex justify-end",
              children: [
                L.jsx("div", {
                  className:
                    "fixed inset-0 bg-[#0F172A]/30 backdrop-blur-[1px]",
                  onClick: () => U(!1),
                }),
                L.jsx("div", {
                  className: "relative z-10 h-full shadow-2xl",
                  children: L.jsx(I1, {
                    image: u,
                    traceSettings: M,
                    exportSettings: r,
                    stats: V,
                    processingMs: h?.processingMs ?? 0,
                    canExport: Ve,
                    onUpdateTrace: te,
                    onUpdateExport: _e,
                    onChangeUnit: xe,
                    onChangeWidth: we,
                    onChangeHeight: je,
                    onAutoThreshold: Ge,
                    onResetDefaults: Ze,
                    onExportSvg: bt,
                    onExportDxf: zt,
                    onCopySvg: Mt,
                    onCloseMobile: () => U(!1),
                  }),
                }),
              ],
            }),
        ],
      }),
      O &&
        L.jsxs("div", {
          className:
            "fixed bottom-18 left-4 z-50 flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111827] text-white text-[12px] font-medium shadow-lg",
          children: [
            L.jsx(Mv, { className: "w-4 h-4 text-[#34D399] shrink-0" }),
            L.jsx("span", { children: O }),
          ],
        }),
    ],
  });
}
sv.createRoot(document.getElementById("root")).render(
  L.jsx(De.StrictMode, { children: L.jsx(Rm, {}) }),
);
