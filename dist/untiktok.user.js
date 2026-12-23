// ==UserScript==
// @name           Untiktok
// @namespace      https://github.com/FroZnito/Untiktok
// @version        1.0.1
// @description    Nettoie ton compte TikTok : reposts, favoris, likes, sons enregistrés, commentaires, publications, brouillons, abonnements, followers et messages, en automatique ou un par un — Untiktok by FroZn.
// @description:en Clean your TikTok account: reposts, favorites, likes, saved sounds, comments, posts, drafts, following, followers and messages, automatically or one by one — Untiktok by FroZn.
// @author         FroZn
// @copyright      2026, FroZn
// @license        MIT
// @homepageURL    https://github.com/FroZnito/Untiktok
// @supportURL     https://github.com/FroZnito/Untiktok/issues
// @icon           data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CjxkZWZzPjxwYXRoIGlkPSJtIiBkPSJNMTYgMjJoMzJNMjYgMjJ2LTZoMTJ2Nk00NCAyMmwtMi41IDI2aC0xOUwyMCAyMk0yOSAzMHYxMU0zNSAzMHYxMSIvPjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTYiLz48ZyBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjQuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KPHVzZSBocmVmPSIjbSIgeD0iLTEuNiIgeT0iLTEiIHN0cm9rZT0iIzI1ZjRlZSIvPjx1c2UgaHJlZj0iI20iIHg9IjEuNiIgeT0iMSIgc3Ryb2tlPSIjZmUyYzU1Ii8+PHVzZSBocmVmPSIjbSIgc3Ryb2tlPSIjZmZmIi8+PC9nPjwvc3ZnPg==
// @match          https://www.tiktok.com/*
// @exclude        https://www.tiktok.com/tiktokstudio*
// @exclude        https://www.tiktok.com/embed*
// @exclude        https://www.tiktok.com/player*
// @run-at         document-start
// @grant          none
// @inject-into    page
// @noframes
// @downloadURL    https://raw.githubusercontent.com/FroZnito/Untiktok/main/dist/untiktok.user.js
// @updateURL      https://raw.githubusercontent.com/FroZnito/Untiktok/main/dist/untiktok.user.js
// ==/UserScript==

// Untiktok by FroZn — https://github.com/FroZnito/Untiktok
// MIT License — Copyright (c) 2026 FroZn

"use strict";
(() => {
  // node_modules/preact/dist/preact.mjs
  var n;
  var t;
  var r;
  var i;
  var f;
  var u;
  var o;
  var e;
  var l;
  var c;
  var a;
  var s;
  var h = /* @__PURE__ */ Symbol.for("pv");
  var p = {};
  var y = [];
  var v = /^m(i|n|o|s|text|space)$/;
  var w = Array.isArray;
  var d = y.slice;
  var _ = Object.assign;
  function g(n3) {
    n3 && n3.parentNode && n3.remove();
  }
  function k(n3, t5, r4) {
    var i4, f5, u4, o5 = {}, e4 = arguments.length;
    for (u4 in t5) "key" == u4 ? i4 = t5[u4] : "ref" == u4 && "function" != typeof n3 ? f5 = t5[u4] : o5[u4] = t5[u4];
    return e4 > 2 && (o5.children = e4 > 3 ? d.call(arguments, 2) : r4), m(n3, o5, i4, f5, null);
  }
  function m(r4, i4, f5, u4, o5) {
    var e4 = { type: r4, props: i4, key: f5, ref: u4, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o5 || ++t, __i: -1, __u: 0 };
    return !o5 && n.vnode && n.vnode(e4), e4;
  }
  function $(n3) {
    return n3.children;
  }
  function x(n3, t5) {
    this.props = n3, this.context = t5, this.__g = 0;
  }
  function S(n3, t5) {
    if (null != t5) {
      for (var r4; t5 < n3.__k.length; t5++) if ((r4 = n3.__k[t5]) && r4.__e) return r4.__e;
      if ("function" != typeof n3.type || n3.props.__P) return null;
    }
    return n3.__ && S(n3.__, n3.__i + 1);
  }
  function C(t5) {
    (8 & t5.__g || (t5.__g |= 8, i.push(t5), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j);
  }
  function j() {
    try {
      for (var t5, r4, e4, l4, c4, a5, s4, p4 = 1; i.length; ) if (n.__k && n.__k(), i.length > p4 && i.sort(o), t5 = i.shift(), p4 = i.length, t5 && 8 & t5.__g && (c4 = t5.__P) && (l4 = (r4 = t5.__v).__e, a5 = [], s4 = [], (e4 = _({ constructor: h }, r4)).__v = r4.__v + 1, n.vnode && n.vnode(e4), N(c4, e4, r4, t5.__n, c4.namespaceURI, 32 & r4.__u ? [l4] : null, a5, l4 || S(r4), 32 & r4.__u, s4), e4.__v = r4.__v, e4.__.__k[e4.__i] = e4, B(a5, e4, s4), r4.__ = r4.__e = null, e4.__e != l4)) for (; (e4 = e4.__) && e4.__c && !e4.props.__P; ) e4.__e = null, e4.__k.some(function(n3) {
        return n3 && (e4.__e = n3.__e);
      });
    } finally {
      (u = i.length) && (f || queueMicrotask)(j);
    }
  }
  function L(n3, t5, r4, i4, f5, u4, o5, e4, l4, c4, a5) {
    var s4, h4, v4, d4, _5, g4, k4, b3 = i4.__k || y;
    for (w(t5) || (t5 = [t5]), l4 = H(r4, t5, b3, l4, g4 = t5.length), s4 = 0; s4 < g4; s4++) null != (v4 = r4.__k[s4]) && (h4 = ~v4.__i && b3[v4.__i] || p, v4.__i = s4, k4 = N(n3, v4, h4, f5, u4, o5, e4, l4, c4, a5), d4 = v4.__e, (h4.ref != v4.ref || 8 & h4.__u) && (h4.ref && E(h4.ref, null, v4, h4), v4.ref && a5.push(v4.ref, v4.__c || d4, v4)), _5 = _5 || d4, !(4 & v4.__u) || v4.__v && l4 && l4 == h4.__e && "function" == typeof v4.type ? "function" == typeof v4.type && void 0 !== k4 ? l4 = k4 : d4 && (l4 = d4.nextSibling) : l4 = I(v4, l4, n3, !h4.__v), h4.__ && (h4.__ = h4.__e = null), v4.__u &= -21);
    return r4.__e = _5, l4;
  }
  function H(n3, t5, r4, i4, f5) {
    var u4, o5, e4, l4, c4, a5, s4, p4, y5, v4 = r4.length, d4 = v4, _5 = 0, g4 = 0, k4 = n3.__k = Array(f5);
    for (u4 = 0; u4 < f5; u4++) null != (o5 = t5[u4]) && "boolean" != typeof o5 && "function" != typeof o5 ? ("object" != typeof o5 || o5.constructor === String ? o5 = k4[u4] = m(null, o5) : w(o5) ? o5 = k4[u4] = m($, { children: o5 }) : o5.constructor === h && o5.__b ? o5 = k4[u4] = m(o5.type, o5.props, o5.key, o5.ref, o5.__v) : k4[u4] = o5, l4 = u4 + _5, o5.__ = n3, o5.__b = n3.__b + 1, e4 = null, ~(c4 = o5.__i = A(o5, r4, l4, d4)) && (d4--, (e4 = r4[c4]) && (e4.__u |= 2)), e4 && e4.__v ? (o5.__u |= 16, c4 == l4 - 1 ? _5-- : c4 == l4 + 1 ? _5++ : c4 != l4 && (c4 > l4 ? _5-- : _5++, g4 = 1)) : (~c4 || (f5 > v4 ? _5-- : f5 < v4 && _5++), "function" != typeof o5.type && (o5.__u |= 4))) : k4[u4] = null;
    if (g4) {
      for (a5 = [], s4 = [], u4 = 0; u4 < f5; u4++) if ((o5 = k4[u4]) && 16 & o5.__u) {
        for (_5 = 0, p4 = a5.length; _5 < p4; ) a5[y5 = _5 + p4 >> 1] < o5.__i ? _5 = y5 + 1 : p4 = y5;
        a5[_5] = o5.__i, s4[u4] = _5 + 1;
      }
      for (_5 = a5.length; u4--; ) s4[u4] && (s4[u4] == _5 ? _5-- : k4[u4].__u |= 4);
    }
    if (d4) for (u4 = 0; u4 < v4; u4++) !(e4 = r4[u4]) || 2 & e4.__u || (e4.__e == i4 && (i4 = S(e4)), F(e4, e4));
    return i4;
  }
  function I(n3, t5, r4, i4) {
    var f5, u4, o5, e4, l4;
    if ("function" == typeof n3.type) {
      if (n3.props.__P) return t5;
      if (f5 = n3.__k) for (u4 = 0; u4 < f5.length; u4++) (o5 = f5[u4]) && (o5.__ = n3, t5 = I(o5, t5, r4, false));
      return t5;
    }
    for (t5 && !t5.parentNode && (t5 = S(n3)) && !t5.parentNode && (t5 = null), e4 = n3.__e, l4 = t5; l4 && 8 == l4.nodeType; ) l4 = l4.nextSibling;
    for (e4 != l4 && (!i4 && r4.moveBefore && e4.parentNode ? r4.moveBefore(e4, t5) : r4.insertBefore(e4, t5 || null)), t5 = e4; (t5 = t5 && t5.nextSibling) && 8 == t5.nodeType && !t5.data.startsWith("$s"); ) ;
    return t5;
  }
  function A(n3, t5, r4, i4) {
    var f5, u4 = n3.key, o5 = n3.type, e4 = t5[r4], l4 = e4 && !(2 & e4.__u);
    if (null === e4 && null == u4 || l4 && u4 == e4.key && o5 == e4.type) return r4;
    if (i4 > (l4 ? 1 : 0)) {
      for (f5 = r4 - 1; f5 >= 0; f5--) if ((e4 = t5[f5]) && !(2 & e4.__u) && u4 == e4.key && o5 == e4.type) return f5;
      for (f5 = r4 + 1; f5 < t5.length; f5++) if ((e4 = t5[f5]) && !(2 & e4.__u) && u4 == e4.key && o5 == e4.type) return f5;
    }
    return -1;
  }
  function O(n3, t5, r4) {
    null == r4 && (r4 = ""), "-" == t5[0] ? n3.setProperty(t5, r4) : n3[t5] = r4;
  }
  function P(n3, t5, r4, i4, f5) {
    var u4, o5;
    if ("style" == t5) if ("string" == typeof r4) n3.style.cssText = r4;
    else {
      if ("string" == typeof i4 && (n3.style.cssText = i4 = ""), i4) for (t5 in i4) r4 && t5 in r4 || O(n3.style, t5);
      if (r4) for (t5 in r4) i4 && r4[t5] === i4[t5] || O(n3.style, t5, r4[t5]);
    }
    else if ("o" == t5[0] && "n" == t5[1]) "function" != typeof r4 && (r4 = null), (n3.__e || (n3.__e = {}))[t5] = r4, r4 && "function" == typeof i4 || (o5 = a[t5] || (a[t5] = T(t5)), (n3.__a || (n3.__a = {}))[t5] = c, u4 = t5 != (t5 = t5.replace(l, "$1")), (t5 = t5.slice(2))[0] < "a" && (t5 = t5.toLowerCase()), r4 ? n3.addEventListener(t5, o5, u4) : n3.removeEventListener(t5, o5, u4));
    else {
      if ("http://www.w3.org/2000/svg" == f5) t5 = t5.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != t5 && "height" != t5 && "href" != t5 && "list" != t5 && "form" != t5 && "tabIndex" != t5 && "download" != t5 && "rowSpan" != t5 && "colSpan" != t5 && "role" != t5 && "popover" != t5 && t5 in n3) try {
        return void (n3[t5] = null == r4 ? "" : r4);
      } catch (n4) {
      }
      if ("function" == typeof r4) return;
      null == r4 || false === r4 && "-" != t5[4] ? n3.removeAttribute(t5) : n3.setAttribute(t5, "popover" == t5 && 1 == r4 ? "" : r4);
    }
  }
  function T(t5) {
    return function(r4) {
      var i4 = this.__e;
      if (i4) {
        if (i4 = i4[t5], null == r4[e]) r4[e] = c++;
        else if (r4[e] < this.__a[t5]) return;
        return i4(n.event ? n.event(r4) : r4);
      }
    };
  }
  function N(t5, r4, i4, f5, u4, o5, e4, l4, c4, a5) {
    var s4, p4, v4, w4, d4, k4, b3, m5, M, C4, j4, H2, I2, q2, A4, O4, P4, T3, N2 = r4.type;
    if (r4.constructor !== h) return null;
    128 & i4.__u && (c4 = 32 & i4.__u, s4 = i4.__c.__z) && (r4.__u |= c4, p4 = o5 = [], 8 == s4.nodeType ? l4 = V(s4, o5) : o5.push(s4), l4 = o5[0] || l4), (s4 = n.__b) && s4(r4);
    n: if ("function" == typeof N2) {
      v4 = e4.length;
      try {
        if (m5 = r4.props, M = (s4 = N2.prototype) && s4.render, C4 = (s4 = N2.contextType) && f5[s4.__c], j4 = s4 ? C4 ? C4.props.value : s4.__ : f5, (w4 = i4.__c) ? (r4.__c = w4, 2 & w4.__g && (w4.__g |= 1)) : (M ? r4.__c = w4 = new N2(m5, j4) : (r4.__c = w4 = new x(m5, j4), w4.constructor = N2, w4.render = G), C4 && C4.sub(w4), w4.state || (w4.state = {}), w4.__n = f5, w4.__g |= 8, w4.__h = [], w4.__k = []), M && (w4.__s || (w4.__s = w4.state), N2.getDerivedStateFromProps && (w4.__s == w4.state && (w4.__s = _({}, w4.__s)), _(w4.__s, N2.getDerivedStateFromProps(m5, w4.__s)))), d4 = w4.props, k4 = w4.state, w4.__v = r4, i4.__c) {
          if (m5 !== d4 && M && !N2.getDerivedStateFromProps && w4.componentWillReceiveProps && w4.componentWillReceiveProps(m5, j4), r4.__v == i4.__v && !(8 & w4.__g) || !(4 & w4.__g) && w4.shouldComponentUpdate && false === w4.shouldComponentUpdate(m5, w4.__s, j4)) {
            r4.__v != i4.__v && (w4.props = m5, w4.state = w4.__s, w4.__g &= -9), r4.__e = i4.__e, r4.__k = i4.__k, r4.__k.some(function(n3) {
              n3 && (n3.__ = r4);
            }), y.push.apply(w4.__h, w4.__k), w4.__k = [], w4.__h.length && e4.push(w4), l4 = S(i4);
            break n;
          }
          w4.componentWillUpdate && w4.componentWillUpdate(m5, w4.__s, j4), M && w4.componentDidUpdate && w4.__h.push(function() {
            w4.componentDidUpdate(d4, k4, b3);
          });
        } else M && !N2.getDerivedStateFromProps && w4.componentWillMount && w4.componentWillMount(), M && w4.componentDidMount && w4.__h.push(w4.componentDidMount);
        w4.context = j4, w4.props = m5, w4.__P = t5, w4.__g &= -5, H2 = n.__r, I2 = M ? 1 : 25;
        do {
          w4.__g &= -9, H2 && H2(r4), s4 = w4.render(w4.props, w4.state = w4.__s, w4.context);
        } while (8 & w4.__g && --I2);
        M && (y.push.apply(w4.__h, w4.__k), w4.__k = []), w4.state = w4.__s, w4.getChildContext && (f5 = _({}, f5, w4.getChildContext())), M && i4.__c && w4.getSnapshotBeforeUpdate && (b3 = w4.getSnapshotBeforeUpdate(d4, k4)), q2 = s4 && s4.type === $ && null == s4.key ? s4.props.children : s4, m5.__P && (s4 = l4, u4 = (t5 = m5.__P).namespaceURI, c4 = o5 = null, i4.props && i4.props.__P != t5 && (i4.__k.some(function(n3) {
          n3 && F(n3, n3);
        }), i4.__k = null), l4 = i4.__k && S(i4, 0)), l4 = L(t5, q2, r4, i4, f5, u4, o5, e4, l4, c4, a5), m5.__P && (r4.__e = null, l4 = s4), r4.__u &= -161, p4 && p4.some(g), w4.__h.length && e4.push(w4), 1 & w4.__g && (w4.__g &= -4);
      } catch (t6) {
        if (e4.length = v4, r4.__v = null, c4 || o5) if (t6 && t6.then) {
          if (r4.__u |= 128 | c4, o5) {
            for (~(P4 = o5.indexOf(l4 || void 0)) || (P4 = o5.length); (T3 = o5[P4 - 1]) && 8 == T3.nodeType; ) P4--;
            for (; P4 < o5.length; P4++) if (T3 = o5[P4]) if (o5[P4] = null, A4) {
              if (T3 == O4) break;
            } else {
              if (8 != T3.nodeType) break;
              T3.data.startsWith("$s") && (O4 = V(A4 = T3));
            }
          }
          if (!A4) {
            for (; l4 && 8 == l4.nodeType && l4.nextSibling; ) l4 = l4.nextSibling;
            A4 = l4;
          }
          (s4 = V(A4 = r4.__c.__z || (r4.__c.__z = A4))) ? (r4.__e = A4, l4 = s4) : r4.__e = l4, l4 = l4 && l4.nextSibling;
        } else o5 && o5.some(g);
        else r4.__e = i4.__e;
        r4.__k || (r4.__k = i4.__k || []), r4.__k.some(function(n3) {
          n3 && (n3.__ = r4);
        }), t6 && t6.then || z(r4), (s4 = i4.__c) && s4.__v != r4 && ((r4.__c = s4).__v = r4), n.__e(t6, r4, i4);
      }
    } else l4 = r4.__e = D(i4.__e, r4, i4, f5, u4, o5, e4, c4, a5, t5);
    return (s4 = n.diffed) && s4(r4), l4;
  }
  function V(n3, t5) {
    if (n3 && 8 == n3.nodeType && n3.data.startsWith("$s")) for (var r4 = 1; n3 = n3.nextSibling; ) {
      if (8 == n3.nodeType) {
        if (n3.data.startsWith("$s")) r4++;
        else if (n3.data.startsWith("/$s") && !--r4) return n3;
      }
      t5 && t5.push(n3);
    }
  }
  function z(n3) {
    n3 && (n3.__c && (n3.__c.__g |= 4), n3.__k && n3.__k.some(z));
  }
  function B(t5, r4, i4) {
    for (var f5 = 0; f5 < i4.length; ) E(i4[f5++], i4[f5++], i4[f5++]);
    n.__c && n.__c(r4, t5), t5.some(function(r5) {
      try {
        t5 = r5.__h, r5.__h = [], t5.some(function(n3) {
          n3.call(r5);
        });
      } catch (t6) {
        n.__e(t6, r5.__v);
      }
    });
  }
  function D(t5, r4, i4, f5, u4, o5, e4, l4, c4, a5) {
    var s4, h4, y5, w4, _5, k4, b3, m5, M = i4.props || p, $2 = r4.props, x4 = r4.type;
    if ("svg" == x4 ? u4 = "http://www.w3.org/2000/svg" : "math" == x4 ? u4 = "http://www.w3.org/1998/Math/MathML" : u4 || (u4 = "http://www.w3.org/1999/xhtml"), o5) {
      for (s4 = 0; s4 < o5.length; s4++) if ((_5 = o5[s4]) && (x4 ? _5.localName == x4 : 3 == _5.nodeType)) {
        t5 = _5, o5[s4] = null;
        break;
      }
    }
    if (!t5) {
      if (m5 = a5.ownerDocument || document, !x4) return m5.createTextNode($2);
      t5 = m5.createElementNS(u4, x4, $2.is ? $2 : a5), l4 && (n.__m && n.__m(r4, o5), l4 = false), o5 = null;
    }
    if (x4) {
      if (a5 = "template" == x4 && t5.content || t5, o5 = "textarea" == x4 && null != $2.defaultValue ? null : o5 && d.call(a5.childNodes), !l4 && o5) for (M = {}, s4 = 0; s4 < t5.attributes.length; s4++) M[(_5 = t5.attributes[s4]).name] = _5.value;
      for (s4 in M) _5 = M[s4], "dangerouslySetInnerHTML" == s4 ? y5 = _5 : "children" == s4 || s4 in $2 || "value" == s4 && "defaultValue" in $2 || "checked" == s4 && "defaultChecked" in $2 || P(t5, s4, null, _5, u4);
      for (s4 in $2) _5 = $2[s4], "children" == s4 ? w4 = _5 : "dangerouslySetInnerHTML" == s4 ? h4 = _5 : "value" == s4 ? k4 = _5 : "checked" == s4 ? b3 = _5 : l4 && "function" != typeof _5 || M[s4] === _5 || P(t5, s4, _5, M[s4], u4);
      h4 ? (l4 || y5 && (h4.__html == y5.__html || h4.__html == t5.innerHTML) || (t5.innerHTML = h4.__html), r4.__k = []) : (y5 && (t5.textContent = ""), ("foreignObject" == x4 || "http://www.w3.org/1998/Math/MathML" == u4 && v.test(x4)) && (u4 = "http://www.w3.org/1999/xhtml"), L(a5, w4, r4, i4, f5, u4, o5, e4, o5 ? o5[0] : i4.__k && S(i4, 0), l4, c4), o5 && o5.some(g)), l4 && "textarea" != x4 || (s4 = "value", "progress" == x4 && null == k4 ? t5.removeAttribute(s4) : null == k4 || k4 === t5[s4] && ("progress" != x4 || k4) || P(t5, s4, k4, M[s4], u4), s4 = "checked", null != b3 && b3 != t5[s4] && P(t5, s4, b3, M[s4], u4));
    } else M === $2 || l4 && t5.data == $2 || (t5.data = $2);
    return t5;
  }
  function E(t5, r4, i4, f5) {
    try {
      "function" == typeof t5 ? r4 ? r4.__x = t5(r4) || 1 : f5 && (f5 = f5.__c || f5.__e) && (r4 = f5.__x) && (f5.__x = null, "function" == typeof r4 ? r4() : t5(null)) : t5.current = r4;
    } catch (t6) {
      n.__e(t6, i4);
    }
  }
  function F(t5, r4, i4) {
    var f5, u4, o5, e4;
    if (n.unmount && n.unmount(t5), !(f5 = t5.ref) || f5.current && f5.current != t5.__e || E(f5, null, r4, t5), f5 = t5.__c) {
      if (f5.componentWillUnmount) try {
        f5.componentWillUnmount();
      } catch (t6) {
        n.__e(t6, r4);
      }
      f5.__P = f5.__n = null;
    }
    if (f5 = t5.__k) for (e4 = 0; e4 < f5.length; e4++) f5[e4] && F(f5[e4], r4, "function" != typeof t5.type || i4 && !t5.props.__P);
    i4 || ((f5 = t5.__c) && (f5 = f5.__z) && (u4 = V(f5, o5 = [])) && (f5 == t5.__e && o5.some(g), g(u4), g(f5)), g(t5.__e)), t5.__e = t5.__c = t5.__ = null;
  }
  function G(n3, t5, r4) {
    return this.constructor(n3, r4);
  }
  function J(t5, r4) {
    var i4, f5, u4, o5;
    n.__ && n.__(t5, r4), 9 == r4.nodeType && (r4 = r4.documentElement), f5 = (i4 = t5 && 32 & t5.__u) ? null : r4.__k, r4.__k = m($, { children: [t5] }), u4 = [], o5 = [], N(r4, r4.__k, f5 || p, p, r4.namespaceURI, f5 ? null : r4.firstChild ? d.call(r4.childNodes) : null, u4, f5 ? f5.__e : r4.firstChild, i4, o5), B(u4, r4.__k, o5), r4.__k.props.children = null;
  }
  n = { __e: function(n3, t5, r4, i4) {
    for (var f5, o5, e4; t5 = t5.__; ) if ((f5 = t5.__c) && (t5 = f5.__v) && !(1 & f5.__g)) {
      f5.__g |= 4;
      try {
        if ((e4 = (o5 = f5.constructor) && o5.getDerivedStateFromError) && f5.setState(o5.getDerivedStateFromError(n3)), f5.componentDidCatch && (f5.componentDidCatch(n3, i4 || {}), e4 = 1), e4 && 8 & f5.__g) return void (f5.__g |= 2);
      } catch (t6) {
        n3 = t6;
      }
    }
    throw u = 0, n3;
  } }, t = 0, r = function(n3) {
    return null != n3 && n3.constructor === h;
  }, x.prototype.setState = function(n3, t5) {
    var r4 = this.__s;
    r4 && r4 != this.state || (r4 = this.__s = _({}, this.state)), "function" == typeof n3 && (n3 = n3(_({}, r4), this.props)), n3 && (_(r4, n3), this.__v && (t5 && this.__k.push(t5), C(this)));
  }, x.prototype.forceUpdate = function(n3) {
    this.__v && (this.__g |= 4, n3 && this.__h.push(n3), C(this));
  }, x.prototype.render = $, i = [], u = 0, o = function(n3, t5) {
    return n3.__v.__b - t5.__v.__b;
  }, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

  // src/platform/storage.ts
  var PREFIX = "untiktok:";
  var store = null;
  var memory = /* @__PURE__ */ new Map();
  var unsaved = /* @__PURE__ */ new Map();
  function initStorage() {
    if (store) return;
    try {
      store = window.localStorage;
      store.getItem(`${PREFIX}probe`);
      return;
    } catch {
      store = null;
    }
    try {
      const frame = document.createElement("iframe");
      frame.style.display = "none";
      frame.setAttribute("aria-hidden", "true");
      (document.body ?? document.documentElement).appendChild(frame);
      store = frame.contentWindow?.localStorage ?? null;
    } catch {
      store = null;
    }
  }
  function load(key, fallback) {
    try {
      const raw = unsaved.get(key) ?? (store ? store.getItem(PREFIX + key) : memory.get(key) ?? null);
      if (raw == null) return fallback;
      const parsed = JSON.parse(raw);
      if (fallback && typeof fallback === "object" && !Array.isArray(fallback) && parsed && typeof parsed === "object") {
        return { ...fallback, ...parsed };
      }
      return parsed;
    } catch {
      return fallback;
    }
  }
  function save(key, value, forget = false) {
    let raw = "";
    try {
      raw = JSON.stringify(value);
      if (store) store.setItem(PREFIX + key, raw);
      else memory.set(key, raw);
      unsaved.delete(key);
      return true;
    } catch {
      if (raw && !forget) unsaved.set(key, raw);
      return false;
    }
  }
  function onStored(key, changed) {
    window.addEventListener?.("storage", (e4) => {
      if (e4.key !== PREFIX + key || e4.newValue === null) return;
      unsaved.delete(key);
      changed();
    });
  }
  var DB_NAME = "untiktok";
  var DB_STORE = "archive";
  var dbOpening = null;
  function db() {
    return dbOpening ??= new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 2);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(DB_STORE)) req.result.createObjectStore(DB_STORE, { keyPath: "id" });
        };
        req.onsuccess = () => {
          req.result.onversionchange = () => req.result.close();
          resolve(req.result);
        };
        req.onerror = () => resolve(null);
        req.onblocked = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }
  async function loadRecords() {
    const d4 = await db();
    if (!d4) return load(DB_STORE, []);
    try {
      return await new Promise((resolve, reject) => {
        const req = d4.transaction(DB_STORE, "readonly").objectStore(DB_STORE).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }
  async function changeRecords(put, drop) {
    const d4 = await db();
    let kept;
    if (!d4) {
      const all = new Map(load(DB_STORE, []).map((r4) => [r4.id, r4]));
      for (const r4 of put) all.set(r4.id, r4);
      for (const id of drop) all.delete(id);
      kept = save(DB_STORE, [...all.values()]);
    } else {
      kept = await new Promise((resolve) => {
        try {
          const tx = d4.transaction(DB_STORE, "readwrite");
          const store2 = tx.objectStore(DB_STORE);
          for (const r4 of put) store2.put(r4);
          for (const id of drop) store2.delete(id);
          tx.oncomplete = () => resolve(true);
          tx.onerror = tx.onabort = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }
    if (kept) tell({ kind: "archive", put, drop });
    return kept;
  }
  var channel;
  function tabs() {
    if (channel === void 0) {
      try {
        channel = new BroadcastChannel(DB_NAME);
      } catch {
        channel = null;
      }
    }
    return channel;
  }
  function tell(message) {
    try {
      tabs()?.postMessage(message);
    } catch {
    }
  }
  function onTold(heard) {
    tabs()?.addEventListener("message", (e4) => {
      const message = e4.data;
      if (message && typeof message === "object") heard(message);
    });
  }

  // src/platform/page.ts
  function luminance(color) {
    const m5 = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(color);
    if (!m5 || m5[4] !== void 0 && Number(m5[4]) === 0) return null;
    return (0.2126 * Number(m5[1]) + 0.7152 * Number(m5[2]) + 0.0722 * Number(m5[3])) / 255;
  }
  function tiktokPrefersLight() {
    const theme = document.documentElement.dataset.theme;
    if (theme === "dark") return false;
    if (theme === "light") return true;
    const lum = document.body ? luminance(getComputedStyle(document.body).backgroundColor) : null;
    if (lum !== null) return lum > 0.5;
    return !matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function watchTheme(cb) {
    let last = null;
    const check = () => {
      const light = tiktokPrefersLight();
      if (light !== last) {
        last = light;
        cb(light);
      }
    };
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    const timer = setInterval(check, 3e3);
    check();
    return () => {
      obs.disconnect();
      clearInterval(timer);
    };
  }
  function shieldEventsFrom(isOurs2) {
    const swallow = (e4) => {
      if (isOurs2(e4)) e4.stopImmediatePropagation();
    };
    const blockDrop = (e4) => {
      if (!isOurs2(e4)) return;
      e4.preventDefault();
      e4.stopImmediatePropagation();
    };
    for (const type of ["paste", "copy", "cut"]) window.addEventListener(type, swallow, true);
    for (const type of ["dragenter", "dragover", "drop"]) window.addEventListener(type, blockDrop, true);
  }
  function stopBubblingFrom(host) {
    for (const type of ["keydown", "keyup", "keypress", "beforeinput", "input", "contextmenu", "wheel", "focusin"]) {
      host.addEventListener(type, (e4) => e4.stopPropagation());
    }
  }
  function quietPage() {
    for (const media of document.querySelectorAll("video, audio")) if (!media.paused) media.pause();
  }

  // node_modules/preact/hooks/dist/hooks.mjs
  var t2;
  var r2;
  var u2;
  var o2 = Object.is;
  var i2 = 0;
  var f2 = [];
  var c2 = [];
  var e2 = n;
  var a2 = e2.__r;
  var v2 = e2.diffed;
  var l2 = e2.__c;
  var h2 = e2.unmount;
  function m2(n3) {
    var u4 = t2++;
    e2.__h && e2.__h(r2, u4, i2 || n3), i2 = 0;
    var o5 = r2.__H || (r2.__H = { __: [], __h: [] });
    return o5.__[u4] || (o5.__[u4] = {});
  }
  function s2(n3) {
    return i2 = 1, p2(D2, n3);
  }
  function p2(n3, t5, u4) {
    var i4, f5 = m2(2);
    return f5.t = n3, f5.__c || (f5.__ = [u4 ? u4(t5) : D2(void 0, t5), function(n4) {
      var t6 = (f5.__N || f5.__)[0], r4 = f5.t(t6, n4);
      o2(t6, r4) || (f5.__N = [r4, f5.__[1]], f5.__c.setState({}));
    }], f5.__c = r2, r2.__f || (r2.__f = true, r2.shouldComponentUpdate = (i4 = r2.shouldComponentUpdate, function(n4, t6, r4) {
      var u5 = this.__H;
      if (!u5) return true;
      var f6 = false, c4 = this.props != n4;
      if (u5.__.some(function(n5) {
        n5.__N && (f6 = true, o2(n5.__[0], n5.__N[0]) || (c4 = true));
      }), i4) {
        var e4 = i4.call(this, n4, t6, r4);
        return f6 ? e4 || c4 : e4;
      }
      return !f6 || c4;
    }))), f5.__;
  }
  function y2(n3, t5) {
    var u4 = m2(3);
    !e2.__s && C2(u4.__H, t5) && (u4.__P = true, u4.__ = n3, u4.u = t5, r2.__H.__h.push(u4));
  }
  function d2(n3, t5) {
    var u4 = m2(4);
    !e2.__s && C2(u4.__H, t5) && (u4.__P = false, u4.__ = n3, u4.u = t5, r2.__h.push(u4));
  }
  function _2(n3) {
    return i2 = 5, A2(function() {
      return { current: n3 };
    }, []);
  }
  function A2(n3, t5) {
    var r4 = m2(7);
    return C2(r4.__H, t5) && (r4.__ = n3(), r4.__H = t5), r4.__;
  }
  function x2(n3) {
    for (var t5, r4 = [], u4 = function() {
      try {
        z2(t5);
      } catch (u5) {
        n3 ? e2.__e(u5, { __: (t5 = t5.__P) && t5.__v }) : (t5.__c = function() {
          throw u5;
        }, r4.push(t5));
      }
    }; t5 = c2.shift(); ) u4();
    c2 = r4;
  }
  function O2() {
    var n3;
    do {
      for (x2(1); n3 = f2.shift(); ) {
        var t5 = n3.__H;
        if (n3.__P && t5) try {
          t5.__h.some(z2), t5.__h.some(B2), t5.__h = [];
        } catch (r4) {
          t5.__h = [], e2.__e(r4, n3.__v);
        }
      }
    } while (c2.length);
  }
  e2.__k = x2, e2.__r = function(n3) {
    a2 && a2(n3);
    var u4 = n3.__c, o5 = u4.__H;
    o5 && (r2 == u4 ? u4.__h = [] : (o5.__h.some(z2), o5.__h.some(B2)), o5.__h = [], o5.__.some(function(n4) {
      n4.__N && (n4.__ = n4.__N), n4.u = n4.__N = void 0;
    })), r2 = u4, t2 = 0;
  }, e2.diffed = function(n3) {
    v2 && v2(n3);
    var t5 = n3.__c;
    t5 && t5.__H && (t5.__H.__h.length && k2(f2.push(t5)), t5.__H.__.some(function(n4) {
      n4.u && (n4.__H = n4.u);
    })), r2 = null;
  }, e2.__c = function(n3, t5) {
    t5.some(function(n4) {
      try {
        n4.__h.some(z2), n4.__h = n4.__h.filter(function(n5) {
          return !n5.__ || B2(n5);
        });
      } catch (t6) {
        n4.__h = [function() {
          throw t6;
        }];
      }
    }), l2 && l2(n3, t5);
  }, e2.unmount = function(n3) {
    h2 && h2(n3);
    var t5, r4, u4 = n3.__c;
    u4 && u4.__H && (u4.__H.__.some(function(u5) {
      try {
        if (u5.__P && u5.__c) {
          if (void 0 === r4) {
            for (r4 = n3.__; r4 && (!r4.__c || !r4.__c.__P); ) r4 = r4.__;
            r4 = r4 && r4.__c;
          }
          u5.__P = r4, k2(c2.push(u5));
        } else z2(u5);
      } catch (n4) {
        t5 = n4;
      }
    }), u4.__H = void 0, t5 && e2.__e(t5, u4.__v));
  };
  var P2 = "function" == typeof requestAnimationFrame;
  function g2(n3) {
    var t5 = function() {
      clearTimeout(r4), P2 && cancelAnimationFrame(u4), setTimeout(n3);
    }, r4 = setTimeout(t5, 35), u4 = P2 && requestAnimationFrame(t5);
  }
  function k2(n3) {
    1 != n3 && u2 == e2.requestAnimationFrame || ((u2 = e2.requestAnimationFrame) || g2)(O2);
  }
  function z2(n3) {
    var t5 = n3.__c;
    "function" == typeof t5 && (n3.__c = void 0, t5());
  }
  function B2(n3) {
    n3.__c = n3.__();
  }
  function C2(n3, t5) {
    return !n3 || n3.length != t5.length || t5.some(function(t6, r4) {
      return !o2(t6, n3[r4]);
    });
  }
  function D2(n3, t5) {
    return "function" == typeof t5 ? t5(n3) : t5;
  }

  // src/core/util.ts
  var AbortedError = class extends Error {
    constructor() {
      super("Aborted");
      this.name = "AbortError";
    }
  };
  var isAbortError = (err) => err instanceof Error && (err.name === "AbortError" || err instanceof AbortedError);
  function throwIfAborted(signal) {
    if (signal?.aborted) throw new AbortedError();
  }
  function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) return reject(new AbortedError());
      if (ms <= 0) return resolve();
      const timer = setTimeout(() => {
        signal?.removeEventListener("abort", onAbort);
        resolve();
      }, ms);
      const onAbort = () => {
        clearTimeout(timer);
        reject(new AbortedError());
      };
      signal?.addEventListener("abort", onAbort, { once: true });
    });
  }
  function formatDuration(ms) {
    if (!Number.isFinite(ms) || ms < 0) return "—";
    const s4 = Math.round(ms / 1e3);
    const h4 = Math.floor(s4 / 3600);
    const m5 = Math.floor(s4 % 3600 / 60);
    const sec = s4 % 60;
    if (h4) return `${h4}h ${String(m5).padStart(2, "0")}m`;
    if (m5) return `${m5}m ${String(sec).padStart(2, "0")}s`;
    return `${sec}s`;
  }
  var counter = 0;
  var pad36 = (n3, width) => n3.toString(36).padStart(width, "0");
  var uid = (at = Date.now()) => `${pad36(at, 9)}-${pad36(counter++, 5)}-${Math.random().toString(36).slice(2, 8)}`;
  var escapeHtml = (s4) => s4.replace(/[&<>"']/g, (c4) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c4]);
  var csvCell = (v4) => {
    const s4 = String(v4 ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/([,;\t\r\n])([=+\-@])/g, "$1'$2");
    return `"${s4.replace(/"/g, '""')}"`;
  };
  function downloadFile(content, filename, type = "application/octet-stream") {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a5 = document.createElement("a");
    a5.href = url;
    a5.download = filename;
    a5.style.display = "none";
    document.body.appendChild(a5);
    a5.click();
    a5.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e4);
  }
  var timestampForFile = (d4 = /* @__PURE__ */ new Date()) => d4.toISOString().slice(0, 19).replace(/[:T]/g, "-");

  // node_modules/@preact/signals-core/dist/signals-core.module.js
  var i3 = /* @__PURE__ */ Symbol.for("preact-signals");
  function t3() {
    if (!(e3 > 1)) {
      var i4, t5 = false;
      !(function() {
        var i5 = c3;
        c3 = void 0;
        while (void 0 !== i5) {
          var t6 = i5.S;
          if (t6.v === i5.v) {
            for (var n4 = t6.t; void 0 !== n4; n4 = n4.x) if (n4.i === i5.i) n4.i = t6.i;
          }
          i5 = i5.o;
        }
      })();
      while (void 0 !== v3) {
        var n3 = v3;
        v3 = void 0;
        h3++;
        while (void 0 !== n3) {
          var r4 = n3.u;
          n3.u = void 0;
          n3.f &= -3;
          if (!(8 & n3.f) && w2(n3)) try {
            n3.c();
          } catch (n4) {
            if (!t5) {
              i4 = n4;
              t5 = true;
            }
          }
          n3 = r4;
        }
      }
      h3 = 0;
      e3--;
      if (t5) throw i4;
    } else e3--;
  }
  function n2(i4) {
    if (e3 > 0) return i4();
    u3 = ++s3;
    e3++;
    try {
      return i4();
    } finally {
      t3();
    }
  }
  var r3;
  var o3 = void 0;
  function f3(i4) {
    var t5 = o3, n3 = r3;
    o3 = void 0;
    r3 = void 0;
    try {
      return i4();
    } finally {
      o3 = t5;
      r3 = n3;
    }
  }
  var v3 = void 0;
  var e3 = 0;
  var h3 = 0;
  var s3 = 0;
  var u3 = 0;
  var c3 = void 0;
  var a3 = 0;
  function d3(i4) {
    if (void 0 !== o3) {
      var t5 = i4.n;
      if (void 0 === t5 || t5.t !== o3) {
        t5 = { i: 0, S: i4, p: o3.s, n: void 0, t: o3, e: void 0, x: void 0, r: t5 };
        if (void 0 !== o3.s) o3.s.n = t5;
        o3.s = t5;
        i4.n = t5;
        if (32 & o3.f) i4.S(t5);
        return t5;
      } else if (-1 === t5.i) {
        t5.i = 0;
        if (void 0 !== t5.n) {
          t5.n.p = t5.p;
          if (void 0 !== t5.p) t5.p.n = t5.n;
          t5.p = o3.s;
          t5.n = void 0;
          o3.s.n = t5;
          o3.s = t5;
        }
        return t5;
      }
    }
  }
  function l3(i4, t5) {
    this.v = i4;
    this.i = 0;
    this.n = void 0;
    this.t = void 0;
    this.l = 0;
    this.W = null == t5 ? void 0 : t5.watched;
    this.Z = null == t5 ? void 0 : t5.unwatched;
    this.name = null == t5 ? void 0 : t5.name;
  }
  l3.prototype.brand = i3;
  l3.prototype.h = function() {
    return true;
  };
  l3.prototype.S = function(i4) {
    var t5 = this, n3 = this.t;
    if (n3 !== i4 && void 0 === i4.e) {
      i4.x = n3;
      this.t = i4;
      if (void 0 !== n3) n3.e = i4;
      else f3(function() {
        var i5;
        null == (i5 = t5.W) || i5.call(t5);
      });
    }
  };
  l3.prototype.U = function(i4) {
    var t5 = this;
    if (void 0 !== this.t) {
      var n3 = i4.e, r4 = i4.x;
      if (void 0 !== n3) {
        n3.x = r4;
        i4.e = void 0;
      }
      if (void 0 !== r4) {
        r4.e = n3;
        i4.x = void 0;
      }
      if (i4 === this.t) {
        this.t = r4;
        if (void 0 === r4) f3(function() {
          var i5;
          null == (i5 = t5.Z) || i5.call(t5);
        });
      }
    }
  };
  l3.prototype.subscribe = function(i4) {
    var t5 = this;
    return x3(function() {
      var n3 = t5.value;
      f3(function() {
        return i4(n3);
      });
    }, { name: "sub" });
  };
  l3.prototype.valueOf = function() {
    return this.value;
  };
  l3.prototype.toString = function() {
    return this.value + "";
  };
  l3.prototype.toJSON = function() {
    return this.value;
  };
  l3.prototype.peek = function() {
    var i4 = this;
    return f3(function() {
      return i4.value;
    });
  };
  Object.defineProperty(l3.prototype, "value", { get: function() {
    var i4 = d3(this);
    if (void 0 !== i4) i4.i = this.i;
    return this.v;
  }, set: function(i4) {
    if (i4 !== this.v) {
      if (h3 > 100) throw new Error("Cycle detected");
      !(function(i5) {
        if (0 !== e3 && 0 === h3) {
          if (i5.l !== u3) {
            i5.l = u3;
            c3 = { S: i5, v: i5.v, i: i5.i, o: c3 };
          }
        }
      })(this);
      this.v = i4;
      this.i++;
      a3++;
      e3++;
      try {
        for (var n3 = this.t; void 0 !== n3; n3 = n3.x) n3.t.N();
      } finally {
        t3();
      }
    }
  } });
  function y3(i4, t5) {
    return new l3(i4, t5);
  }
  function w2(i4) {
    for (var t5 = i4.s; void 0 !== t5; t5 = t5.n) if (t5.S.i !== t5.i || !t5.S.h() || t5.S.i !== t5.i) return true;
    return false;
  }
  function b(i4) {
    for (var t5 = i4.s; void 0 !== t5; t5 = t5.n) {
      var n3 = t5.S.n;
      if (void 0 !== n3) t5.r = n3;
      t5.S.n = t5;
      t5.i = -1;
      if (void 0 === t5.n) {
        i4.s = t5;
        break;
      }
    }
  }
  function _3(i4) {
    var t5 = i4.s, n3 = void 0;
    while (void 0 !== t5) {
      var r4 = t5.p;
      if (-1 === t5.i) {
        t5.S.U(t5);
        if (void 0 !== r4) r4.n = t5.n;
        if (void 0 !== t5.n) t5.n.p = r4;
      } else n3 = t5;
      t5.S.n = t5.r;
      if (void 0 !== t5.r) t5.r = void 0;
      t5 = r4;
    }
    i4.s = n3;
  }
  function j2(i4, t5) {
    l3.call(this, void 0, t5);
    this.x = i4;
    this.s = void 0;
    this.g = a3 - 1;
    this.f = 4;
  }
  j2.prototype = new l3();
  j2.prototype.h = function() {
    this.f &= -3;
    if (1 & this.f) return false;
    if (32 == (36 & this.f)) return true;
    this.f &= -5;
    if (this.g === a3) return true;
    this.g = a3;
    this.f |= 1;
    if (this.i > 0 && !w2(this)) {
      this.f &= -2;
      return true;
    }
    var i4 = o3;
    try {
      b(this);
      o3 = this;
      var t5 = this.x();
      if (16 & this.f || this.v !== t5 || 0 === this.i) {
        this.v = t5;
        this.f &= -17;
        this.i++;
      }
    } catch (i5) {
      this.v = i5;
      this.f |= 16;
      this.i++;
    }
    o3 = i4;
    _3(this);
    this.f &= -2;
    return true;
  };
  j2.prototype.S = function(i4) {
    if (void 0 === this.t) {
      this.f |= 36;
      for (var t5 = this.s; void 0 !== t5; t5 = t5.n) t5.S.S(t5);
    }
    l3.prototype.S.call(this, i4);
  };
  j2.prototype.U = function(i4) {
    if (void 0 !== this.t) {
      l3.prototype.U.call(this, i4);
      if (void 0 === this.t) {
        this.f &= -33;
        for (var t5 = this.s; void 0 !== t5; t5 = t5.n) t5.S.U(t5);
      }
    }
  };
  j2.prototype.N = function() {
    if (!(2 & this.f)) {
      this.f |= 6;
      for (var i4 = this.t; void 0 !== i4; i4 = i4.x) i4.t.N();
    }
  };
  Object.defineProperty(j2.prototype, "value", { get: function() {
    if (1 & this.f) throw new Error("Cycle detected");
    var i4 = d3(this);
    this.h();
    if (void 0 !== i4) i4.i = this.i;
    if (16 & this.f) throw this.v;
    return this.v;
  } });
  function p3(i4, t5) {
    return new j2(i4, t5);
  }
  function O3(i4) {
    var n3 = i4.j;
    i4.j = void 0;
    if ("function" == typeof n3) {
      e3++;
      var r4 = o3;
      o3 = void 0;
      try {
        n3();
      } catch (t5) {
        i4.x = void 0;
        i4.f &= -2;
        i4.f |= 8;
        m3(i4);
        throw t5;
      } finally {
        o3 = r4;
        t3();
      }
    }
  }
  function m3(i4) {
    for (var t5 = i4.s; void 0 !== t5; t5 = t5.n) t5.S.U(t5);
    i4.s = void 0;
    O3(i4);
  }
  function g3(i4) {
    if (o3 !== this) throw new Error("Out-of-order effect");
    _3(this);
    o3 = i4;
    this.f &= -2;
    try {
      if (8 & this.f) m3(this);
    } finally {
      t3();
    }
  }
  function S2(i4, t5) {
    this.x = i4;
    this.j = void 0;
    this.s = void 0;
    this.u = void 0;
    this.f = 32;
    this.name = null == t5 ? void 0 : t5.name;
    if (r3) r3.push(this);
  }
  S2.prototype.c = function() {
    var i4 = this.S();
    try {
      if (8 & this.f) return;
      if (void 0 === this.x) return;
      var t5 = this.x();
      if ("function" == typeof t5) this.j = t5;
    } finally {
      i4();
    }
  };
  S2.prototype.S = function() {
    if (1 & this.f) throw new Error("Cycle detected");
    this.f |= 1;
    this.f &= -9;
    O3(this);
    b(this);
    e3++;
    var i4 = o3;
    o3 = this;
    return g3.bind(this, i4);
  };
  S2.prototype.N = function() {
    if (!(2 & this.f)) {
      this.f |= 2;
      this.u = v3;
      v3 = this;
    }
  };
  S2.prototype.d = function() {
    this.x = void 0;
    this.f |= 8;
    if (!(1 & this.f)) m3(this);
  };
  S2.prototype.dispose = function() {
    this.d();
  };
  function x3(i4, t5) {
    var n3 = new S2(i4, t5);
    try {
      n3.c();
    } catch (i5) {
      n3.d();
      throw i5;
    }
    var r4 = n3.d.bind(n3);
    r4[Symbol.dispose] = r4;
    return r4;
  }

  // node_modules/@preact/signals/dist/signals.module.js
  var m4;
  var y4;
  var _4;
  var b2 = "undefined" != typeof window && !!window.__PREACT_SIGNALS_DEVTOOLS__;
  var w3 = [];
  x3(function() {
    m4 = this.N;
  })();
  function k3(n3, i4) {
    n[n3] = i4.bind(null, n[n3] || function() {
    });
  }
  function A3(n3) {
    if (_4) {
      var i4 = _4;
      _4 = void 0;
      i4();
    }
    _4 = n3 && n3.S();
  }
  function q(n3) {
    var i4 = this, r4 = n3.data, t5 = useSignal(r4);
    t5.name = "ReactiveDom";
    t5.value = r4;
    var e4 = A2(function() {
      var n4 = i4, r5 = i4.__v;
      while (r5 = r5.__) if (r5.__c) {
        r5.__c.__$f |= 4;
        break;
      }
      var f5 = p3(function() {
        var n5 = t5.value.value;
        return 0 === n5 ? 0 : true === n5 ? "" : n5 || "";
      }), e5 = p3(function() {
        return !Array.isArray(f5.value) && !r(f5.value);
      }), u5 = x3(function() {
        this.N = C3;
        if (e5.value) {
          var i5 = f5.value;
          if (n4.__v && n4.__v.__e && 3 === n4.__v.__e.nodeType) n4.__v.__e.data = i5;
        }
      }), a6 = i4.__$u.d;
      i4.__$u.d = function() {
        u5();
        a6.call(this);
      };
      return [e5, f5];
    }, []), u4 = e4[0], a5 = e4[1];
    return u4.value ? a5.peek() : a5.value;
  }
  q.displayName = "ReactiveTextNode";
  Object.defineProperties(l3.prototype, { constructor: { configurable: true, value: k($, null).constructor }, type: { configurable: true, value: q }, props: { configurable: true, get: function() {
    var n3 = this;
    return { data: { get value() {
      return n3.value;
    } } };
  } }, __b: { configurable: true, value: 1 } });
  k3("__b", function(n3, i4) {
    A3();
    y4 = void 0;
    if ("string" == typeof i4.type) {
      var r4, t5 = i4.props;
      for (var o5 in t5) if ("children" !== o5) {
        var f5 = t5[o5];
        if (f5 instanceof l3) {
          if (!r4) i4.__np = r4 = {};
          r4[o5] = f5;
          t5[o5] = f5.peek();
        }
      }
    }
    n3(i4);
  });
  k3("__r", function(n3, r4) {
    n3(r4);
    if (r4.type !== $) {
      A3();
      var t5, o5 = r4.__c;
      if (o5) {
        o5.__$f &= -2;
        if (void 0 === (t5 = o5.__$u)) o5.__$u = t5 = (function(n4, i4) {
          var r5;
          x3(function() {
            r5 = this;
          }, { name: i4 });
          r5.c = n4;
          return r5;
        })(/* @__PURE__ */ (function(n4) {
          return function() {
            var i4;
            if (b2) null == (i4 = this.y) || i4.call(this);
            n4.__$f |= 1;
            n4.setState({});
          };
        })(o5), "function" == typeof r4.type ? r4.type.displayName || r4.type.name : "");
      }
      y4 = o5;
      A3(t5);
    }
  });
  k3("__e", function(n3, i4, r4, t5) {
    A3();
    y4 = void 0;
    n3(i4, r4, t5);
  });
  k3("diffed", function(n3, i4) {
    A3();
    y4 = void 0;
    var r4;
    if ("string" == typeof i4.type && (r4 = i4.__e)) {
      var t5 = i4.__np, o5 = i4.props, f5 = r4.U;
      if (f5) for (var e4 in f5) {
        var u4 = f5[e4];
        if (!(void 0 === u4 || t5 && e4 in t5)) {
          u4.d();
          f5[e4] = void 0;
        }
      }
      if (t5) {
        if (!f5) {
          f5 = {};
          r4.U = f5;
        }
        for (var a5 in t5) {
          var c4 = f5[a5], v4 = t5[a5];
          if (void 0 === c4) {
            c4 = S3(r4, a5, v4, o5);
            f5[a5] = c4;
          } else c4.o(v4, o5);
        }
      }
    }
    n3(i4);
  });
  function S3(n3, i4, r4, t5) {
    var o5 = i4 in n3 && void 0 === n3.ownerSVGElement, f5 = y3(r4);
    return { o: function(n4, i5) {
      f5.value = n4;
      t5 = i5;
    }, d: x3(function() {
      this.N = C3;
      var r5 = f5.value.value;
      if (t5[i4] !== r5) {
        t5[i4] = r5;
        if (o5) n3[i4] = r5;
        else if (null != r5 && (false !== r5 || "-" === i4[4])) n3.setAttribute(i4, r5);
        else n3.removeAttribute(i4);
      }
    }) };
  }
  k3("unmount", function(n3, i4) {
    if ("string" == typeof i4.type) {
      var r4 = i4.__e;
      if (r4) {
        var t5 = r4.U;
        if (t5) {
          r4.U = void 0;
          for (var o5 in t5) {
            var f5 = t5[o5];
            if (f5) f5.d();
          }
        }
      }
      var e4 = i4.__np;
      if (e4) {
        var u4 = i4.props;
        for (var a5 in e4) u4[a5] = e4[a5];
      }
      i4.__np = void 0;
    } else {
      var c4 = i4.__c;
      if (c4) {
        c4.__$f |= 8;
        var v4 = c4.__$u;
        if (v4) {
          c4.__$u = void 0;
          v4.d();
        }
        var s4 = c4.__$m;
        if (s4) {
          c4.__$m = void 0;
          var l4;
          while (l4 = s4.pop()) if (l4[Symbol.dispose]) l4[Symbol.dispose]();
        }
      }
    }
    n3(i4);
  });
  k3("__k", function(n3) {
    return f3(n3);
  });
  k3("__h", function(n3, i4, r4, t5) {
    if (t5 < 3) i4.__$f |= 2;
    n3(i4, r4, t5);
  });
  x.prototype.shouldComponentUpdate = function(n3, i4) {
    if (this.__R) return true;
    var r4 = this.__$u, t5 = r4 && void 0 !== r4.s;
    for (var o5 in i4) return true;
    if (this.__f || "boolean" == typeof this.u && true === this.u) {
      var f5 = 2 & this.__$f;
      if (!(t5 || f5 || 4 & this.__$f)) return true;
      if (1 & this.__$f) return true;
    } else {
      if (!(t5 || 4 & this.__$f)) return true;
      if (3 & this.__$f) return true;
    }
    for (var e4 in n3) if ("__source" !== e4 && n3[e4] !== this.props[e4]) return true;
    for (var u4 in this.props) if (!(u4 in n3)) return true;
    return false;
  };
  function useSignal(n3, i4) {
    return A2(function() {
      return y3(n3, i4);
    }, []);
  }
  var F2 = function(n3) {
    queueMicrotask(function() {
      queueMicrotask(n3);
    });
  };
  function j3() {
    n2(function() {
      var n3;
      while (n3 = w3.shift()) m4.call(n3);
    });
  }
  function C3() {
    if (1 === w3.push(this)) (n.requestAnimationFrame || F2)(j3);
  }

  // src/i18n/en.ts
  var en = {
    "app.tagline": "TikTok cleaner",
    "nav.clean": "Clean",
    "nav.archive": "Archive",
    "nav.logs": "Log",
    "nav.settings": "Settings",
    "nav.guide": "Guide",
    "account.detecting": "Looking for your account…",
    "account.detectingHint": "Untiktok is waiting for TikTok to finish loading. If it takes long, reload the page.",
    "account.loggedOut": "Not logged in",
    "account.loggedOutHint": "Log in to TikTok in this tab: Untiktok will find you by itself.",
    "account.unsupported": "TikTok not found",
    "account.unsupportedHint": "Untiktok cannot find what it needs in this page. Reload it; if that does not help, TikTok has probably changed its site: check for an update.",
    "account.switched": "Another account is logged in",
    "account.switchedHint": "You changed TikTok account in another tab. Reload this page to go on with that account.",
    "account.ok": "Connected",
    "account.as": "Connected as {name}",
    "captcha.title": "TikTok asks for a verification",
    "captcha.text": "Solve it in the page: everything then goes on by itself.",
    "status.running": "Running",
    "status.paused": "Paused",
    "status.stopping": "Stopping…",
    "action.preview": "Preview",
    "action.startManual": "Review one by one",
    "action.startAuto": "Do it all automatically",
    "action.pause": "Pause",
    "action.resume": "Resume",
    "action.stop": "Stop",
    "action.details": "See details",
    "action.back": "Back",
    "action.close": "Close",
    "action.cancel": "Cancel",
    "action.confirm": "Start",
    "action.all": "All",
    "action.none": "None",
    "action.refresh": "Count again",
    "action.reset": "Reset",
    "action.copy": "Copy",
    "action.export": "Export",
    "action.clear": "Clear",
    "action.showMore": "Show more",
    "action.seeResults": "See what was found",
    "action.reviewFailed": "Go through what failed ({n})",
    "action.newCleanup": "New cleanup",
    "action.reviewN": "Review one by one ({n})",
    "action.applyN": "Remove all ({n})",
    "action.keep": "Keep",
    "action.recall": "For everyone",
    "action.forMe": "For me",
    "action.retry": "Try again",
    "cat.reposts": "Reposts",
    "cat.repostsDesc": "Videos you reposted",
    "cat.favorites": "Favorites",
    "cat.favoritesDesc": "Videos saved to your favorites",
    "cat.likes": "Likes",
    "cat.likesDesc": "Videos you liked",
    "cat.sounds": "Saved sounds",
    "cat.soundsDesc": "Sounds saved to your favorites",
    "cat.comments": "Comments",
    "cat.commentsDesc": "Your comments and replies",
    "cat.posts": "Posts",
    "cat.postsDesc": "Your own videos and photos",
    "cat.drafts": "Drafts",
    "cat.draftsDesc": "TikTok Studio drafts (not the phone’s)",
    "cat.following": "Following",
    "cat.followingDesc": "Accounts you follow",
    "cat.followers": "Followers",
    "cat.followersDesc": "Accounts that follow you",
    "cat.messages": "Direct messages",
    "cat.messagesDesc": "The conversation open in TikTok",
    "count.reposts": "{n} video[s]",
    "count.favorites": "{n} video[s]",
    "count.likes": "{n} video[s]",
    "count.sounds": "{n} sound[s]",
    "count.comments": "{n} comment[s]",
    "count.posts": "{n} post[s]",
    "count.drafts": "{n} draft[s]",
    "count.following": "{n} account[s]",
    "count.followers": "{n} account[s]",
    "remove.reposts": "Remove repost",
    "remove.favorites": "Remove from favorites",
    "remove.likes": "Unlike",
    "remove.sounds": "Remove sound",
    "remove.comments": "Delete",
    "remove.posts": "Delete",
    "remove.drafts": "Delete",
    "remove.following": "Unfollow",
    "remove.followers": "Remove follower",
    "remove.messages": "Delete for me",
    "done.keep": "Kept",
    "done.recall": "Deleted for everyone",
    "done.reposts": "Repost removed",
    "done.favorites": "Removed from favorites",
    "done.likes": "Like removed",
    "done.sounds": "Sound removed",
    "done.comments": "Deleted",
    "done.posts": "Deleted",
    "done.drafts": "Deleted",
    "done.following": "Unfollowed",
    "done.followers": "Follower removed",
    "done.messages": "Deleted for me",
    "form.what": "What do you want to clean?",
    "form.irreversible": "Comments, posts, drafts and messages cannot be brought back once deleted.",
    "form.messages": "Direct messages",
    "form.how": "How?",
    "form.filters": "Filters",
    "form.pickCategory": "Choose at least one list to clean.",
    "form.lastPreview": "Latest preview",
    "form.counting": "Counting…",
    "form.countError": "Could not be read",
    "form.countNone": "Nothing here",
    "msg.mine": "My messages",
    "msg.all": "The whole conversation",
    "msg.recall": "Try to delete for everyone",
    "msg.recallDesc": "Your own messages only. TikTok has this internally but does not offer it on its site: it may refuse, above all for older messages.",
    "msg.orForMe": "If TikTok refuses, delete it at least for me",
    "msg.orForMeDesc": "Mind: once the message is deleted on your side, you can no longer try again for the other person.",
    "msg.open": "Open conversation",
    "msg.openShort": "Open a conversation",
    "msg.openNow": "Open in TikTok",
    "msg.noOpen": "No open conversation",
    "msg.noOpenHint": "Go to TikTok’s Messages and open a conversation: Untiktok only works on that one.",
    "msg.video": "Shared video",
    "msg.other": "Message without text (picture, sticker, call…)",
    "msg.sentByMe": "Sent by me",
    "msg.received": "Received",
    "followers.block": "If TikTok refuses, block then unblock",
    "followers.blockDesc": "The account no longer follows you, but you no longer follow it either: blocking ends it both ways.",
    "mode.manual": "Manual, one by one",
    "mode.manualDesc": "Items come one after the other, video or sound playing: you keep or remove.",
    "mode.auto": "Automatic",
    "mode.autoDesc": "Untiktok removes everything that matches by itself.",
    "filter.format": "Type of post",
    "filter.formatAll": "All",
    "filter.content": "Contains",
    "filter.contentHint": "A word of the description, the comment, the title or the author’s name. Several words separated by commas: one is enough.",
    "filter.contentPlaceholder": "e.g. #fyp, cooking…",
    "filter.keepAccounts": "Never touch",
    "filter.keepAccountsHint": "These accounts, their videos and your conversation with them are left alone.",
    "filter.onlyAccounts": "Only these accounts",
    "filter.onlyAccountsHint": "Empty: every account.",
    "filter.badAccounts": "Not a TikTok account name: {what}. Write the @name or the address of the profile.",
    "filter.badDay": "This date does not exist or is not complete. Write the day, the month and the year with four digits.",
    "filter.badNumber": "Not a number of items.",
    "filter.leftOut": "Left alone because of a filter: {what}",
    "filter.leftOutHint": "One of your filters means nothing for these lists, or the conversation is with an account never to be touched. Rather than emptying everything, Untiktok does not touch them. Remove the filter to include them.",
    "filter.dates": "Dates",
    "filter.unused": "Filter with no effect here: {what}",
    "filter.unusedHint": "It was set for other lists and means nothing for those you ticked: they will be cleaned without it.",
    "filter.drop": "Remove",
    "filter.notMutual": "Only when it is not mutual",
    "filter.notMutualDesc": "Those you follow who do not follow you, or the other way round.",
    "filter.skipVerified": "Leave verified accounts alone",
    "filter.skipVerifiedDesc": "Among following and followers.",
    "filter.after": "From",
    "filter.before": "Until",
    "filter.datesHint": "For videos, this is the day they were published: TikTok does not say when you reposted, liked or saved them.",
    "filter.keepNewest": "Keep the most recent",
    "filter.keepNewestHint": "Leaves this many items at the top of each list, and your pinned posts.",
    "kind.video": "Video",
    "kind.photo": "Photos",
    "kind.sound": "Sound",
    "kind.comment": "Comment",
    "kind.reply": "Reply",
    "kind.person": "Account",
    "kind.message": "Message",
    "kind.videos": "Videos",
    "kind.photos": "Photos",
    "relation.mutual": "You follow each other",
    "relation.iFollow": "Does not follow you",
    "relation.followsMe": "You do not follow back",
    "relation.none": "No link",
    "item.noText": "No description",
    "item.open": "Open on TikTok",
    "item.unavailable": "Deleted or private video",
    "item.unavailableShort": "Unavailable",
    "item.under": "Under a video by {name}",
    "item.unknownAuthor": "Unknown author",
    "item.videoTitle": "Video: {title}",
    "player.play": "Play",
    "player.pause": "Pause",
    "player.mute": "Mute",
    "player.unmute": "Unmute",
    "player.seek": "Position in the sound",
    "player.photo": "Photo {i} of {n}",
    "player.prevPhoto": "Previous photo",
    "player.nextPhoto": "Next photo",
    "player.loading": "Loading…",
    "player.error": "It could not be played.",
    "player.none": "Nothing left to play: deleted or private.",
    "run.reading": "Reading: {what}",
    "run.working": "Working…",
    "run.over.done": "Done.",
    "run.over.stopped": "Stopped.",
    "run.over.session": "Cut short.",
    "run.over.errors": "Cut short.",
    "run.over.incomplete": "Incomplete.",
    "run.unread": "{n} list(s) could not be read to the end",
    "run.unreadHint": "TikTok stopped answering on the way: there is probably more. Start again a little later.",
    "run.pauseUntil": "Short break: back in {s} s",
    "run.waiting": "break",
    "run.activity": "Latest actions",
    "run.noActivity": "Nothing yet.",
    "run.alreadyGone": "Already gone from TikTok: nothing to do.",
    "run.foundShort": "{n} found",
    "run.reviewShort": "{done} / {n} reviewed",
    "stat.lists": "Lists",
    "stat.scanned": "Read",
    "stat.found": "Found",
    "stat.removed": "Removed",
    "stat.recalled": "For everyone",
    "stat.forMeOnly": "For me only",
    "stat.failed": "Failed",
    "stat.eta": "Time left",
    "halt.session": "TikTok no longer knows your session",
    "halt.sessionHint": "You may have been logged out. Copy the Log if you need it (reloading erases it), reload the page, log in again, then start over.",
    "halt.errors": "The cleanup stopped on an error",
    "halt.errorsHint": "Details are in the Log: copy it first, reloading erases it. Then reload the page and start over: what is already removed will not be done again.",
    "review.position": "{i} of {n}",
    "review.stillReading": "Still reading",
    "review.doneCount": "{n} removed",
    "review.failedCount": "{n} failed",
    "review.searching": "Searching…",
    "review.searchingMore": "All decided so far: more is coming.",
    "review.nothing": "Nothing to review yet.",
    "review.nothingFound": "Nothing matches.",
    "review.allDecidedRunning": "All decided: the last actions are finishing.",
    "review.allDone": "Review finished.",
    "review.end": "End of the list. Go back, or to the next undecided one.",
    "review.prev": "Previous",
    "review.next": "Next",
    "review.nextUndecided": "Next undecided",
    "review.keepRest": "Keep all the rest",
    "review.applyRest": "Remove all the rest",
    "review.keys": "Shortcuts: K keep · D remove · ← → move.",
    "review.keysMessages": "Shortcuts: K keep · D remove (for me) · E delete for everyone · ← → move.",
    "review.queued": "Queued: {action}…",
    "review.notDone": "Not done: the cleanup stopped before ({action}).",
    "review.failed": "Failed: {error}.",
    "review.onlyForMe": "(TikTok refused to delete it for everyone)",
    "results.none": "Nothing matches.",
    "results.changed": "Your filters changed since this preview",
    "results.changedHint": "What they now leave alone is unticked. To see what they add, run a new preview.",
    "results.all": "All ({n})",
    "results.ticked": "{n} ticked",
    "results.more": "and {n} more",
    "results.look": "View",
    "results.open": "View: {name}",
    "results.tickThis": "To remove",
    "confirm.title": "Start the cleanup?",
    "confirm.allMatching": "all that match",
    "confirm.irreversible": "Cannot be brought back afterwards: {what}.",
    "confirm.recall": "Messages: Untiktok asks TikTok to delete them for everyone, with no guarantee.",
    "confirm.recallOrForMe": "Messages: Untiktok asks TikTok to delete them for everyone. Those TikTok refuses are deleted on your side only: the other person keeps them, and you will not be able to try again.",
    "confirm.leftOut": "Left alone because of a filter: {what}.",
    "confirm.unused": "Filter with no effect here: {what}. The lists will be cleaned without it.",
    "confirm.forMe": "Messages: they disappear on your side only, the other person still sees them.",
    "confirm.received": "The messages you received are deleted on your side only: the other person keeps them.",
    "confirm.block": "Followers: if TikTok refuses, the accounts will be blocked then unblocked, and you will no longer follow them.",
    "confirm.archive": "Keep a copy of the links and texts in the archive (on this computer only)",
    "confirm.typeToConfirm": "Type {word} to confirm",
    "confirm.word": "REMOVE",
    "archive.desc": "Links and texts of what was removed, kept in this browser only. Handy to find a video again. Videos and sounds are not copied.",
    "archive.disabled": "The archive is turned off in the settings.",
    "archive.full": "The archive could not be saved in this browser. Export it now, with no search or category chosen, so nothing is lost.",
    "archive.trimmed": "The archive went over {n} items: the oldest were dropped. Export it, with no search or category chosen, then clear it.",
    "archive.search": "Search the archive",
    "archive.count": "{n} item[s]",
    "archive.maybe": "Maybe removed",
    "archive.maybeHint": "TikTok gave no clear answer: check in your list.",
    "archive.blocked": "Still blocked",
    "archive.maybeBlocked": "Maybe blocked",
    "archive.blockedHint": "Untiktok could not confirm the unblocking: check the profile of this account.",
    "archive.onlyShown": "Exports only hold what is shown ({n} of {all}). “Clear” erases the whole archive.",
    "archive.empty": "The archive is empty.",
    "archive.clearSure": "Really erase everything?",
    "archive.fileTitle": "Untiktok archive",
    "logs.autoscroll": "Auto-scroll",
    "logs.empty": "Nothing in the log.",
    "logs.privacy": "The log holds neither your messages nor your comments, but it does hold your TikTok name, the names of the conversations you read or cleaned and that of an account left blocked, or that may have been.",
    "level.info": "Info",
    "level.success": "Success",
    "level.warn": "Warnings",
    "level.error": "Errors",
    "settings.account": "Account",
    "settings.accountDesc": "Untiktok uses the TikTok session open in this tab. Nothing leaves your browser: no server, no password.",
    "settings.reloadList": "Count the lists again",
    "settings.speed": "Speed",
    "settings.nextRun": "These settings apply to the next cleanup, not to the one running.",
    "settings.actionDelay": "Between two actions",
    "settings.pageDelay": "Between two list pages",
    "settings.speedDesc": "TikTok publishes no limit. Going slowly looks more like someone tidying up by hand.",
    "settings.speedWarning": "Very fast: TikTok may ask for verifications or block the action for a while.",
    "settings.adaptive": "Slow down by itself on errors",
    "settings.adaptiveDesc": "Spaces actions out when TikTok answers badly, then speeds up again.",
    "settings.maxAttempts": "Tries per item",
    "settings.cooldown": "Breaks",
    "settings.cooldownDesc": "A regular break during long cleanups.",
    "settings.cooldownEvery": "Break every N actions (0 = never)",
    "settings.cooldownMinutes": "Length of the break",
    "settings.cooldownOff": "Without breaks, long cleanups run in one go.",
    "settings.safety": "Safety",
    "settings.confirm": "Ask for confirmation",
    "settings.confirmDesc": "Before removing a selection. Automatic mode and large selections always ask you to type a word.",
    "settings.privacy": "Discreet mode",
    "settings.privacyDesc": "Blurs names, texts and pictures in the window (for screenshots).",
    "settings.archive": "Archive before removing",
    "settings.archiveDesc": "Keeps the link and the text in this browser (Archive tab).",
    "settings.players": "Playback",
    "settings.autoplay": "Autoplay",
    "settings.autoplayDesc": "Videos and sounds start as soon as they are shown.",
    "settings.muted": "Muted",
    "settings.mutedDesc": "Videos and sounds start silent.",
    "settings.volume": "Volume",
    "settings.end": "When it ends",
    "settings.notify": "Browser notification",
    "settings.notifyDesc": "When the tab is not in view. The browser first asks for your permission for tiktok.com.",
    "settings.notifyDenied": "The browser does not allow notifications for tiktok.com: you can change it in its site settings.",
    "settings.sound": "Short sound",
    "settings.general": "General",
    "settings.lang": "Language",
    "settings.theme": "Theme",
    "settings.fab": "Floating button",
    "settings.fabDesc": "The small black button on TikTok. Drag it wherever you like.",
    "settings.shortcutDesc": "Open or close the window",
    "settings.about": "About",
    "settings.madeBy": "by {author}",
    "settings.aboutDesc": "Little sibling of Undiscord Remake, Uninstagram and Unsnapchat. Open source, MIT license.",
    "settings.tos": "TikTok’s terms forbid automated tools. Untiktok does what you could do by hand, at about the same pace, but you use it at your own risk.",
    "settings.reset": "Default settings",
    "speed.safe": "Careful",
    "speed.balanced": "Balanced",
    "speed.fast": "Fast",
    "speed.custom": "Custom",
    "lang.auto": "Auto",
    "theme.auto": "Like TikTok",
    "theme.dark": "Dark",
    "theme.light": "Light",
    "error.timeout": "TikTok did not answer in time",
    "error.network": "No answer from TikTok (network)",
    "error.empty": "TikTok sent an empty answer",
    "error.noStatus": "TikTok’s answer was not understood",
    "error.verify": "TikTok’s verification was not passed",
    "error.tooOften": "TikTok finds this too fast",
    "error.session": "TikTok session expired",
    "error.invalid": "TikTok refuses this action on this item",
    "error.notRemoved": "TikTok said yes, but the item is still there",
    "error.noFollowerRemoval": "TikTok refuses to remove this follower (the “block then unblock” option may help)",
    "error.stillBlocked": "Follower removed, but the account stayed blocked: unblock it from its profile",
    "error.maybeBlocked": "TikTok gave no clear answer: this account may be blocked, now or a little later. Check its profile",
    "error.noConversation": "The conversation is no longer open in TikTok",
    "error.recallRefused": "TikTok refuses to delete it for everyone:",
    "error.accountChanged": "the account changed",
    "toast.notReady": "TikTok is not ready yet: wait for it to finish loading.",
    "toast.noCategory": "First choose what you want to clean.",
    "toast.noConversation": "First open a conversation in TikTok’s Messages.",
    "toast.allLeftOut": "Your filters leave out every list you chose: remove a filter or choose another list.",
    "toast.copied": "Copied.",
    "toast.copyFailed": "Could not copy.",
    "toast.resetDone": "Settings back to default.",
    "log.ready": "{brand} v{version} ready ({shortcut} to open).",
    "log.connected": "Connected to TikTok: {name}.",
    "log.unsupported": "TikTok’s site was not recognized in this page.",
    "log.captcha": "TikTok asks for a verification: waiting for you to solve it.",
    "log.captchaDone": "Verification passed.",
    "log.countFailed": "{what}: could not be counted ({error}).",
    "log.start.preview": "Preview: {n} list[s].",
    "log.start.auto": "Automatic cleanup: {n} list[s].",
    "log.start.manual": "Review one by one ({n}).",
    "log.start.selection": "Cleaning the selection: {n} item[s].",
    "log.scanning": "{what}: reading…",
    "log.scanFailed": "{what}: could not be read ({error}).",
    "log.foundIn": "{what}: {n} found.",
    "log.sourceDone": "{what}: done, {n} concerned.",
    "log.removeFailed": "{what}: one item failed ({error}).",
    "log.retrying": "{what}: {error}. Trying again in {s} s.",
    "log.tooManyErrors": "{n} failures in a row: cleanup paused. Look at the log, then resume or stop.",
    "log.recallsRefused": "TikTok refuses to delete {n} messages in a row for everyone, and the next ones are older still: paused. Resume to go on, or stop and delete them for you.",
    "log.forMeOnly": "{what}: TikTok refused to delete a message for everyone, it is deleted for you only.",
    "log.forMeOnlyTotal": "{n} message(s) deleted for you only: TikTok refused for the other person, who still sees them.",
    "log.takenBack": "{what}: {n} item(s) counted as removed are still there. TikTok said yes without doing it: they are now among the failures.",
    "log.unchecked": "The list could not be read again at the end: check on TikTok that the last items are really gone.",
    "log.stillBlocked": "@{name} no longer follows you, but stayed blocked: unblock this account from its profile.",
    "log.maybeBlocked": "TikTok gave no clear answer: @{name} may be blocked, now or a little later. Check their profile now, then again later.",
    "log.cooldown": "{n} actions: {min} min break.",
    "log.session": "TikTok no longer answers ({error}): stopping.",
    "log.accountChanged": "The TikTok account changed: cleanup stopped, lists cleared.",
    "log.crashed": "Unexpected error: {error}",
    "log.paused": "Paused.",
    "log.resumed": "Resumed.",
    "log.previewStopped": "Preview stopped: {found} found so far.",
    "log.donePreview": "Preview finished: {found} found.",
    "log.donePreviewIncomplete": "Incomplete preview: {found} found, but {u} list(s) could not be read entirely.",
    "log.stopped": "Stopped: {removed} removed, {kept} kept, {failed} failed.",
    "log.done": "Finished: {removed} removed, {kept} kept, {failed} failed.",
    "log.doneIncomplete": "Finished, but {u} list(s) could not be read entirely: run them again. {removed} removed, {kept} kept, {failed} failed.",
    "log.endedSession": "Interrupted: TikTok no longer knows your session. {removed} removed, {kept} kept, {failed} failed before it stopped.",
    "log.endedError": "Interrupted by an error. {removed} removed, {kept} kept, {failed} failed before it stopped.",
    "guide.intro": "Untiktok tidies up your TikTok account. Open or close the window with {shortcut} or the black button.",
    "guide.start.title": "Getting started",
    "guide.start.1": "Log in on www.tiktok.com. Untiktok finds your account by itself and counts what each list holds.",
    "guide.start.2": "Tick what you want to clean. You can choose several, and narrow it down with the filters.",
    "guide.start.3": "Begin with a Preview: it shows everything that would be removed, without changing anything. Untick what you want to keep.",
    "guide.start.4": "Keep the TikTok tab open during the cleanup. You can pause or stop at any time.",
    "guide.lists.title": "What each list does",
    "guide.lists.1": "Reposts, likes and favorites: the video leaves your list. Nothing changes for its author, except the counter.",
    "guide.lists.2": "Saved sounds: TikTok’s site has no button to remove them. Untiktok asks anyway, then reads your list again to check that the sound is really gone.",
    "guide.lists.3": "Comments: deleted for everyone, along with the replies they got.",
    "guide.lists.4": "Posts: your videos and photos are deleted for everyone.",
    "guide.lists.5": "Drafts: those of TikTok Studio, on the site. Drafts on your phone stay on your phone.",
    "guide.lists.6": "Following: you no longer follow the account. It is not told.",
    "guide.lists.7": "Followers: the account no longer follows you. It is not told, and can follow you again.",
    "guide.manual.title": "Manual mode",
    "guide.manual.1": "Items come one by one while the lists are still being read behind. Videos play in the window, and so do sounds, with a slider to move through them.",
    "guide.manual.2": "Keep (K) or remove (D), then on to the next one. Actions are sent one after the other, at the pace you set.",
    "guide.manual.3": "A deleted or private video can no longer be played, but it can be removed from your list.",
    "guide.manual.4": "You can keep or remove all the rest at once.",
    "guide.auto.title": "Automatic mode",
    "guide.auto.1": "Untiktok reads each chosen list and removes everything that matches the filters. The comments, messages, posts and drafts you add meanwhile are left alone.",
    "guide.auto.2": "It takes regular breaks and slows down by itself when TikTok answers badly. With several thousand items, expect several hours.",
    "guide.auto.3": "If TikTok asks for a verification (a puzzle), the window makes room for it: solve it, and it goes on.",
    "guide.auto.4": "With the archive on, the link and the text are copied in this browser before each removal.",
    "guide.messages.title": "Direct messages",
    "guide.messages.1": "Open the conversation in TikTok’s Messages: Untiktok only touches that one, and marks nothing as read.",
    "guide.messages.2": "TikTok’s own Delete button only erases a message on your side: the other person still sees it.",
    "guide.messages.3": "For everyone: TikTok has this internally. Untiktok asks for it on your messages, but TikTok may refuse, and the Log then says so.",
    "guide.messages.4": "You can choose to delete at least on your side when TikTok refuses, or to leave the message.",
    "guide.limits.title": "What is not possible",
    "guide.limits.1": "Drafts on your phone: TikTok does not have them, only the app does.",
    "guide.limits.2": "Watch history: the site does not give it. Clear it from the app (Activity center).",
    "guide.limits.3": "Collections of favorites: videos are removed, but the empty folders stay.",
    "guide.limits.4": "When you reposted, liked or saved: TikTok only gives the day the video was published.",
    "guide.safety.title": "Safety and privacy",
    "guide.safety.1": "Everything happens in your browser: no server, no password, no data sent anywhere but to TikTok.",
    "guide.safety.2": "Playing a video in Untiktok sends no view and no notification: it is only loaded from TikTok.",
    "guide.safety.3": "Deleted comments, posts, drafts and messages do not come back. When in doubt, use manual mode or the Preview.",
    "guide.safety.4": "If something does not work, copy the Log and send it on GitHub, after removing the names: a GitHub issue is public.",
    "guide.tosTitle": "Good to know"
  };

  // src/i18n/fr.ts
  var fr = {
    "app.tagline": "nettoyage de TikTok",
    "nav.clean": "Nettoyer",
    "nav.archive": "Archive",
    "nav.logs": "Journal",
    "nav.settings": "Réglages",
    "nav.guide": "Guide",
    "account.detecting": "Recherche du compte…",
    "account.detectingHint": "Untiktok attend que TikTok ait fini de charger. Si ça dure, recharge la page.",
    "account.loggedOut": "Non connecté",
    "account.loggedOutHint": "Connecte-toi à TikTok dans cet onglet : Untiktok te trouvera tout seul.",
    "account.unsupported": "TikTok introuvable",
    "account.unsupportedHint": "Untiktok ne retrouve pas ce dont il a besoin dans cette page. Recharge-la ; si ça continue, TikTok a sans doute changé son site : regarde s’il existe une mise à jour.",
    "account.switched": "Un autre compte est connecté",
    "account.switchedHint": "Tu as changé de compte TikTok dans un autre onglet. Recharge cette page pour continuer avec ce compte.",
    "account.ok": "Connecté",
    "account.as": "Connecté en tant que {name}",
    "captcha.title": "TikTok demande une vérification",
    "captcha.text": "Résous-la dans la page : tout reprend ensuite tout seul.",
    "status.running": "En cours",
    "status.paused": "En pause",
    "status.stopping": "Arrêt…",
    "action.preview": "Aperçu",
    "action.startManual": "Examiner un par un",
    "action.startAuto": "Tout faire automatiquement",
    "action.pause": "Pause",
    "action.resume": "Reprendre",
    "action.stop": "Arrêter",
    "action.details": "Voir le détail",
    "action.back": "Retour",
    "action.close": "Fermer",
    "action.cancel": "Annuler",
    "action.confirm": "Lancer",
    "action.all": "Tout",
    "action.none": "Aucun",
    "action.refresh": "Recompter",
    "action.reset": "Réinitialiser",
    "action.copy": "Copier",
    "action.export": "Exporter",
    "action.clear": "Vider",
    "action.showMore": "Afficher plus",
    "action.seeResults": "Voir ce qui a été trouvé",
    "action.reviewFailed": "Revoir les échecs ({n})",
    "action.newCleanup": "Nouveau nettoyage",
    "action.reviewN": "Examiner un par un ({n})",
    "action.applyN": "Tout retirer ({n})",
    "action.keep": "Garder",
    "action.recall": "Pour tout le monde",
    "action.forMe": "Pour moi",
    "action.retry": "Réessayer",
    "cat.reposts": "Reposts",
    "cat.repostsDesc": "Les vidéos que tu as repostées",
    "cat.favorites": "Favoris",
    "cat.favoritesDesc": "Les vidéos enregistrées dans tes favoris",
    "cat.likes": "J’aime",
    "cat.likesDesc": "Les vidéos que tu as aimées",
    "cat.sounds": "Sons enregistrés",
    "cat.soundsDesc": "Les sons enregistrés dans tes favoris",
    "cat.comments": "Commentaires",
    "cat.commentsDesc": "Tes commentaires et tes réponses",
    "cat.posts": "Publications",
    "cat.postsDesc": "Tes propres vidéos et photos",
    "cat.drafts": "Brouillons",
    "cat.draftsDesc": "Ceux de TikTok Studio (pas du téléphone)",
    "cat.following": "Abonnements",
    "cat.followingDesc": "Les comptes que tu suis",
    "cat.followers": "Followers",
    "cat.followersDesc": "Les comptes qui te suivent",
    "cat.messages": "Messages privés",
    "cat.messagesDesc": "La conversation ouverte dans TikTok",
    "count.reposts": "{n} vidéo[s]",
    "count.favorites": "{n} vidéo[s]",
    "count.likes": "{n} vidéo[s]",
    "count.sounds": "{n} son[s]",
    "count.comments": "{n} commentaire[s]",
    "count.posts": "{n} publication[s]",
    "count.drafts": "{n} brouillon[s]",
    "count.following": "{n} compte[s]",
    "count.followers": "{n} compte[s]",
    "remove.reposts": "Retirer le repost",
    "remove.favorites": "Retirer des favoris",
    "remove.likes": "Ne plus aimer",
    "remove.sounds": "Retirer le son",
    "remove.comments": "Supprimer",
    "remove.posts": "Supprimer",
    "remove.drafts": "Supprimer",
    "remove.following": "Ne plus suivre",
    "remove.followers": "Retirer ce follower",
    "remove.messages": "Supprimer pour moi",
    "done.keep": "Gardé",
    "done.recall": "Supprimé pour tout le monde",
    "done.reposts": "Repost retiré",
    "done.favorites": "Retiré des favoris",
    "done.likes": "J’aime retiré",
    "done.sounds": "Son retiré",
    "done.comments": "Supprimé",
    "done.posts": "Supprimé",
    "done.drafts": "Supprimé",
    "done.following": "Désabonné",
    "done.followers": "Follower retiré",
    "done.messages": "Supprimé pour moi",
    "form.what": "Que veux-tu nettoyer ?",
    "form.irreversible": "Commentaires, publications, brouillons et messages : une fois supprimés, ils ne peuvent pas être récupérés.",
    "form.messages": "Messages privés",
    "form.how": "Comment ?",
    "form.filters": "Filtres",
    "form.pickCategory": "Choisis au moins une liste à nettoyer.",
    "form.lastPreview": "Dernier aperçu",
    "form.counting": "Comptage…",
    "form.countError": "Lecture impossible",
    "form.countNone": "Rien ici",
    "msg.mine": "Mes messages",
    "msg.all": "Toute la conversation",
    "msg.recall": "Essayer de supprimer pour tout le monde",
    "msg.recallDesc": "Seulement tes propres messages. TikTok a cette fonction en interne mais ne la propose pas sur son site : il peut refuser, surtout pour les messages anciens.",
    "msg.orForMe": "Si TikTok refuse, supprimer au moins pour moi",
    "msg.orForMeDesc": "Attention : une fois le message supprimé de ton côté, tu ne pourras plus réessayer pour l’autre personne.",
    "msg.open": "Conversation ouverte",
    "msg.openShort": "Ouvre une conversation",
    "msg.openNow": "Ouverte dans TikTok",
    "msg.noOpen": "Aucune conversation ouverte",
    "msg.noOpenHint": "Va dans les Messages de TikTok et ouvre une conversation : Untiktok ne travaille que sur celle-là.",
    "msg.video": "Vidéo partagée",
    "msg.other": "Message sans texte (image, sticker, appel…)",
    "msg.sentByMe": "Envoyé par moi",
    "msg.received": "Reçu",
    "followers.block": "Si TikTok refuse, bloquer puis débloquer",
    "followers.blockDesc": "Le compte ne te suit plus, mais toi non plus : bloquer coupe l’abonnement dans les deux sens.",
    "mode.manual": "Manuel, un par un",
    "mode.manualDesc": "Chaque élément défile, vidéo ou son en lecture : tu gardes ou tu retires.",
    "mode.auto": "Automatique",
    "mode.autoDesc": "Untiktok retire tout seul tout ce qui correspond.",
    "filter.format": "Type de publication",
    "filter.formatAll": "Tout",
    "filter.content": "Contient",
    "filter.contentHint": "Un mot de la description, du commentaire, du titre ou du nom de l’auteur. Plusieurs mots séparés par des virgules : un seul suffit.",
    "filter.contentPlaceholder": "ex. : #fyp, cuisine…",
    "filter.keepAccounts": "Ne jamais toucher à",
    "filter.keepAccountsHint": "Ces comptes, leurs vidéos et ta conversation avec eux sont laissés tranquilles.",
    "filter.onlyAccounts": "Seulement ces comptes",
    "filter.onlyAccountsHint": "Vide : tous les comptes.",
    "filter.badAccounts": "Ce n’est pas un nom de compte TikTok : {what}. Écris le @nom ou l’adresse du profil.",
    "filter.badDay": "Cette date n’existe pas ou n’est pas complète. Écris le jour, le mois et l’année en quatre chiffres.",
    "filter.badNumber": "Ce n’est pas un nombre d’éléments.",
    "filter.leftOut": "Laissé de côté à cause d’un filtre : {what}",
    "filter.leftOutHint": "Un de tes filtres ne veut rien dire pour ces listes, ou la conversation est avec un compte à ne jamais toucher. Plutôt que de tout vider, Untiktok n’y touche pas. Retire le filtre pour les inclure.",
    "filter.dates": "Dates",
    "filter.unused": "Filtre sans effet ici : {what}",
    "filter.unusedHint": "Il a été réglé pour d’autres listes et ne veut rien dire pour celles que tu as cochées : elles seront nettoyées sans en tenir compte.",
    "filter.drop": "Enlever",
    "filter.notMutual": "Seulement si ce n’est pas réciproque",
    "filter.notMutualDesc": "Ceux que tu suis et qui ne te suivent pas, ou l’inverse.",
    "filter.skipVerified": "Laisser les comptes vérifiés",
    "filter.skipVerifiedDesc": "Parmi les abonnements et les followers.",
    "filter.after": "À partir du",
    "filter.before": "Jusqu’au",
    "filter.datesHint": "Pour les vidéos, c’est la date de publication : TikTok ne dit pas quand tu as reposté, aimé ou enregistré.",
    "filter.keepNewest": "Garder les plus récents",
    "filter.keepNewestHint": "Laisse ce nombre d’éléments en haut de chaque liste, et tes publications épinglées.",
    "kind.video": "Vidéo",
    "kind.photo": "Photos",
    "kind.sound": "Son",
    "kind.comment": "Commentaire",
    "kind.reply": "Réponse",
    "kind.person": "Compte",
    "kind.message": "Message",
    "kind.videos": "Vidéos",
    "kind.photos": "Photos",
    "relation.mutual": "Vous vous suivez",
    "relation.iFollow": "Ne te suit pas",
    "relation.followsMe": "Tu ne le suis pas",
    "relation.none": "Aucun lien",
    "item.noText": "Sans description",
    "item.open": "Ouvrir sur TikTok",
    "item.unavailable": "Vidéo supprimée ou privée",
    "item.unavailableShort": "Indisponible",
    "item.under": "Sous une vidéo de {name}",
    "item.unknownAuthor": "Auteur inconnu",
    "item.videoTitle": "Vidéo : {title}",
    "player.play": "Lire",
    "player.pause": "Pause",
    "player.mute": "Couper le son",
    "player.unmute": "Remettre le son",
    "player.seek": "Position dans le son",
    "player.photo": "Photo {i} sur {n}",
    "player.prevPhoto": "Photo précédente",
    "player.nextPhoto": "Photo suivante",
    "player.loading": "Chargement…",
    "player.error": "La lecture n’a pas pu se lancer.",
    "player.none": "Plus rien à lire : supprimée ou privée.",
    "run.reading": "Lecture : {what}",
    "run.working": "En cours…",
    "run.over.done": "Terminé.",
    "run.over.stopped": "Arrêté.",
    "run.over.session": "Interrompu.",
    "run.over.errors": "Interrompu.",
    "run.over.incomplete": "Incomplet.",
    "run.unread": "{n} liste(s) n’ont pas pu être lues en entier",
    "run.unreadHint": "TikTok a cessé de répondre en cours de route : il en reste sans doute. Relance un peu plus tard.",
    "run.pauseUntil": "Petite pause : reprise dans {s} s",
    "run.waiting": "pause",
    "run.activity": "Dernières actions",
    "run.noActivity": "Rien pour l’instant.",
    "run.alreadyGone": "Déjà disparu de TikTok : rien à faire.",
    "run.foundShort": "{n} trouvé[s]",
    "run.reviewShort": "{done} / {n} examiné[s]",
    "stat.lists": "Listes",
    "stat.scanned": "Lus",
    "stat.found": "Trouvés",
    "stat.removed": "Retirés",
    "stat.recalled": "Pour tous",
    "stat.forMeOnly": "Pour moi seulement",
    "stat.failed": "Échecs",
    "stat.eta": "Reste environ",
    "halt.session": "TikTok ne reconnaît plus ta session",
    "halt.sessionHint": "Tu as peut-être été déconnecté. Copie le Journal si tu en as besoin (il s’efface au rechargement), recharge la page, reconnecte-toi, puis relance.",
    "halt.errors": "Le nettoyage s’est arrêté sur une erreur",
    "halt.errorsHint": "Le détail est dans le Journal : copie-le d’abord, il s’efface au rechargement. Puis recharge la page et relance : ce qui est déjà retiré ne sera pas refait.",
    "review.position": "{i} sur {n}",
    "review.stillReading": "Lecture en cours",
    "review.doneCount": "{n} retiré[s]",
    "review.failedCount": "{n} échec[s]",
    "review.searching": "Recherche…",
    "review.searchingMore": "Tout est décidé jusqu’ici : la suite arrive.",
    "review.nothing": "Rien à examiner pour l’instant.",
    "review.nothingFound": "Rien ne correspond.",
    "review.allDecidedRunning": "Tout est décidé : les dernières actions se terminent.",
    "review.allDone": "Examen terminé.",
    "review.end": "Fin de la liste. Reviens en arrière ou va au prochain non décidé.",
    "review.prev": "Précédent",
    "review.next": "Suivant",
    "review.nextUndecided": "Prochain non décidé",
    "review.keepRest": "Garder tout le reste",
    "review.applyRest": "Retirer tout le reste",
    "review.keys": "Raccourcis : K garder · D retirer · ← → naviguer.",
    "review.keysMessages": "Raccourcis : K garder · D retirer (pour moi) · E supprimer pour tout le monde · ← → naviguer.",
    "review.queued": "En file : {action}…",
    "review.notDone": "Pas fait : le nettoyage s’est arrêté avant ({action}).",
    "review.failed": "Échec : {error}.",
    "review.onlyForMe": "(TikTok a refusé de le supprimer pour tout le monde)",
    "results.none": "Rien ne correspond.",
    "results.changed": "Tes filtres ont changé depuis cet aperçu",
    "results.changedHint": "Ce qu’ils laissent maintenant de côté est décoché. Pour voir ce qu’ils ajoutent, relance un aperçu.",
    "results.all": "Tout ({n})",
    "results.ticked": "{n} coché[s]",
    "results.more": "et {n} de plus",
    "results.look": "Voir",
    "results.open": "Voir : {name}",
    "results.tickThis": "À retirer",
    "confirm.title": "Lancer le nettoyage ?",
    "confirm.allMatching": "tout ce qui correspond",
    "confirm.irreversible": "Impossible à récupérer ensuite : {what}.",
    "confirm.recall": "Messages : Untiktok demande à TikTok de les supprimer pour tout le monde, sans garantie.",
    "confirm.recallOrForMe": "Messages : Untiktok demande à TikTok de les supprimer pour tout le monde. Ceux que TikTok refuse sont supprimés de ton côté seulement : l’autre personne les garde, et tu ne pourras plus réessayer.",
    "confirm.leftOut": "Laissé de côté à cause d’un filtre : {what}.",
    "confirm.unused": "Filtre sans effet ici : {what}. Les listes seront nettoyées sans en tenir compte.",
    "confirm.forMe": "Messages : ils disparaissent de ton côté seulement, l’autre personne les voit toujours.",
    "confirm.received": "Les messages que tu as reçus sont supprimés de ton côté seulement : l’autre personne les garde.",
    "confirm.block": "Followers : si TikTok refuse, les comptes seront bloqués puis débloqués, et tu ne les suivras plus.",
    "confirm.archive": "Garder une copie des liens et des textes dans l’archive (sur cet ordinateur seulement)",
    "confirm.typeToConfirm": "Tape {word} pour confirmer",
    "confirm.word": "RETIRER",
    "archive.desc": "Liens et textes de ce qui a été retiré, gardés dans ce navigateur seulement. Pratique pour retrouver une vidéo. Les vidéos et les sons ne sont pas copiés.",
    "archive.disabled": "L’archive est désactivée dans les réglages.",
    "archive.full": "L’archive n’a pas pu être enregistrée dans ce navigateur. Exporte-la maintenant, sans recherche ni catégorie choisie, pour ne rien perdre.",
    "archive.trimmed": "L’archive a dépassé {n} éléments : les plus anciens ont été retirés. Exporte-la, sans recherche ni catégorie choisie, puis vide-la.",
    "archive.search": "Chercher dans l’archive",
    "archive.count": "{n} élément[s]",
    "archive.maybe": "Peut-être retiré",
    "archive.maybeHint": "TikTok n’a pas répondu clairement : vérifie dans ta liste.",
    "archive.blocked": "Resté bloqué",
    "archive.maybeBlocked": "Peut-être bloqué",
    "archive.blockedHint": "Untiktok n’a pas pu confirmer le déblocage : vérifie le profil de ce compte.",
    "archive.onlyShown": "L’export contient seulement ce qui est affiché ({n} sur {all}). « Vider » efface toute l’archive.",
    "archive.empty": "L’archive est vide.",
    "archive.clearSure": "Vraiment tout effacer ?",
    "archive.fileTitle": "Archive Untiktok",
    "logs.autoscroll": "Défilement auto",
    "logs.empty": "Rien dans le journal.",
    "logs.privacy": "Le journal ne contient ni tes messages ni tes commentaires, mais il contient ton nom TikTok, le nom des conversations lues ou nettoyées et celui d’un compte resté bloqué, ou qui a pu le rester.",
    "level.info": "Infos",
    "level.success": "Réussites",
    "level.warn": "Avertissements",
    "level.error": "Erreurs",
    "settings.account": "Compte",
    "settings.accountDesc": "Untiktok utilise ta session TikTok ouverte dans cet onglet. Rien ne quitte ton navigateur : pas de serveur, pas de mot de passe.",
    "settings.reloadList": "Recompter les listes",
    "settings.speed": "Vitesse",
    "settings.nextRun": "Ces réglages s’appliquent au prochain nettoyage, pas à celui en cours.",
    "settings.actionDelay": "Entre deux actions",
    "settings.pageDelay": "Entre deux pages de liste",
    "settings.speedDesc": "TikTok ne publie aucune limite. Aller doucement ressemble plus à quelqu’un qui fait le ménage à la main.",
    "settings.speedWarning": "Très rapide : TikTok pourrait demander des vérifications ou bloquer l’action un moment.",
    "settings.adaptive": "Ralentir tout seul en cas d’erreur",
    "settings.adaptiveDesc": "Espace les actions quand TikTok répond mal, puis réaccélère.",
    "settings.maxAttempts": "Essais par élément",
    "settings.cooldown": "Pauses",
    "settings.cooldownDesc": "Une pause régulière pendant les longs nettoyages.",
    "settings.cooldownEvery": "Pause toutes les N actions (0 = jamais)",
    "settings.cooldownMinutes": "Durée de la pause",
    "settings.cooldownOff": "Sans pause, les longs nettoyages vont d’une traite.",
    "settings.safety": "Sécurité",
    "settings.confirm": "Demander confirmation",
    "settings.confirmDesc": "Avant de retirer une sélection. Le mode automatique et les grosses sélections demandent toujours de taper un mot.",
    "settings.privacy": "Mode discret",
    "settings.privacyDesc": "Floute les noms, les textes et les images dans la fenêtre (pour les captures d’écran).",
    "settings.archive": "Archiver avant de retirer",
    "settings.archiveDesc": "Garde le lien et le texte dans ce navigateur (onglet Archive).",
    "settings.players": "Lecture",
    "settings.autoplay": "Lecture automatique",
    "settings.autoplayDesc": "Les vidéos et les sons démarrent dès qu’ils s’affichent.",
    "settings.muted": "Sans le son",
    "settings.mutedDesc": "Les vidéos et les sons démarrent en silence.",
    "settings.volume": "Volume",
    "settings.end": "À la fin",
    "settings.notify": "Notification du navigateur",
    "settings.notifyDesc": "Quand l’onglet n’est pas affiché. Le navigateur demande d’abord ton accord pour tiktok.com.",
    "settings.notifyDenied": "Le navigateur n’autorise pas les notifications pour tiktok.com : tu peux le changer dans ses réglages du site.",
    "settings.sound": "Petit son",
    "settings.general": "Général",
    "settings.lang": "Langue",
    "settings.theme": "Thème",
    "settings.fab": "Bouton flottant",
    "settings.fabDesc": "Le petit bouton noir sur TikTok. Il se déplace à la souris.",
    "settings.shortcutDesc": "Ouvrir ou fermer la fenêtre",
    "settings.about": "À propos",
    "settings.madeBy": "par {author}",
    "settings.aboutDesc": "Petit frère d’Undiscord Remake, d’Uninstagram et d’Unsnapchat. Code ouvert, licence MIT.",
    "settings.tos": "Les conditions de TikTok interdisent les outils automatiques. Untiktok fait ce que tu pourrais faire à la main, au même rythme ou presque, mais tu l’utilises sous ta responsabilité.",
    "settings.reset": "Réglages par défaut",
    "speed.safe": "Prudent",
    "speed.balanced": "Équilibré",
    "speed.fast": "Rapide",
    "speed.custom": "Perso",
    "lang.auto": "Auto",
    "theme.auto": "Comme TikTok",
    "theme.dark": "Sombre",
    "theme.light": "Clair",
    "error.timeout": "TikTok n’a pas répondu à temps",
    "error.network": "Pas de réponse de TikTok (réseau)",
    "error.empty": "TikTok a renvoyé une réponse vide",
    "error.noStatus": "Réponse de TikTok incomprise",
    "error.verify": "La vérification de TikTok n’a pas été passée",
    "error.tooOften": "TikTok trouve que ça va trop vite",
    "error.session": "Session TikTok expirée",
    "error.invalid": "TikTok refuse cette action sur cet élément",
    "error.notRemoved": "TikTok a dit oui, mais l’élément est toujours là",
    "error.noFollowerRemoval": "TikTok refuse de retirer ce follower (l’option « bloquer puis débloquer » peut aider)",
    "error.stillBlocked": "Follower retiré, mais le compte est resté bloqué : débloque-le depuis son profil",
    "error.maybeBlocked": "TikTok n’a pas répondu clairement : ce compte est peut-être bloqué, ou le sera un peu plus tard. Vérifie son profil",
    "error.noConversation": "La conversation n’est plus ouverte dans TikTok",
    "error.recallRefused": "TikTok refuse de le supprimer pour tout le monde :",
    "error.accountChanged": "le compte a changé",
    "toast.notReady": "TikTok n’est pas encore prêt : attends la fin du chargement.",
    "toast.noCategory": "Choisis d’abord ce que tu veux nettoyer.",
    "toast.noConversation": "Ouvre d’abord une conversation dans les Messages de TikTok.",
    "toast.allLeftOut": "Tes filtres laissent de côté toutes les listes choisies : retire un filtre ou choisis une autre liste.",
    "toast.copied": "Copié.",
    "toast.copyFailed": "Impossible de copier.",
    "toast.resetDone": "Réglages remis par défaut.",
    "log.ready": "{brand} v{version} prêt ({shortcut} pour ouvrir).",
    "log.connected": "Connecté à TikTok : {name}.",
    "log.unsupported": "Le site de TikTok n’est pas reconnu dans cette page.",
    "log.captcha": "TikTok demande une vérification : en attente que tu la résolves.",
    "log.captchaDone": "Vérification passée.",
    "log.countFailed": "{what} : comptage impossible ({error}).",
    "log.start.preview": "Aperçu : {n} liste[s].",
    "log.start.auto": "Nettoyage automatique : {n} liste[s].",
    "log.start.manual": "Examen un par un ({n}).",
    "log.start.selection": "Nettoyage de la sélection : {n} élément[s].",
    "log.scanning": "{what} : lecture…",
    "log.scanFailed": "{what} : lecture impossible ({error}).",
    "log.foundIn": "{what} : {n} trouvé[s].",
    "log.sourceDone": "{what} : terminé, {n} concerné[s].",
    "log.removeFailed": "{what} : échec sur un élément ({error}).",
    "log.retrying": "{what} : {error}. Nouvel essai dans {s} s.",
    "log.tooManyErrors": "{n} échecs d’affilée : nettoyage mis en pause. Regarde le journal, puis reprends ou arrête.",
    "log.recallsRefused": "TikTok refuse de supprimer {n} messages d’affilée pour tout le monde, et les suivants sont encore plus anciens : en pause. Reprends pour continuer, ou arrête et supprime-les pour toi.",
    "log.forMeOnly": "{what} : TikTok a refusé de supprimer un message pour tout le monde, il est supprimé pour toi seulement.",
    "log.forMeOnlyTotal": "{n} message(s) supprimé(s) pour toi seulement : TikTok a refusé pour l’autre personne, qui les voit toujours.",
    "log.takenBack": "{what} : {n} élément(s) comptés comme retirés sont toujours là. TikTok a dit oui sans le faire : ils passent dans les échecs.",
    "log.unchecked": "La liste n’a pas pu être relue à la fin : regarde sur TikTok si les derniers éléments sont bien partis.",
    "log.stillBlocked": "@{name} ne te suit plus, mais est resté bloqué : débloque ce compte depuis son profil.",
    "log.maybeBlocked": "TikTok n’a pas répondu clairement : @{name} est peut-être bloqué, ou le sera un peu plus tard. Vérifie son profil maintenant, puis plus tard.",
    "log.cooldown": "{n} actions : pause de {min} min.",
    "log.session": "TikTok ne répond plus ({error}) : arrêt.",
    "log.accountChanged": "Le compte TikTok a changé : nettoyage arrêté, listes effacées.",
    "log.crashed": "Erreur inattendue : {error}",
    "log.paused": "En pause.",
    "log.resumed": "Reprise.",
    "log.previewStopped": "Aperçu arrêté : {found} trouvé(s) jusque-là.",
    "log.donePreview": "Aperçu terminé : {found} trouvé(s).",
    "log.donePreviewIncomplete": "Aperçu incomplet : {found} trouvé(s), mais {u} liste(s) n’ont pas pu être lues en entier.",
    "log.stopped": "Arrêté : {removed} retiré(s), {kept} gardé(s), {failed} échec(s).",
    "log.done": "Terminé : {removed} retiré(s), {kept} gardé(s), {failed} échec(s).",
    "log.doneIncomplete": "Terminé, mais {u} liste(s) n’ont pas pu être lues en entier : relance-les. {removed} retiré(s), {kept} gardé(s), {failed} échec(s).",
    "log.endedSession": "Interrompu : TikTok ne reconnaît plus ta session. {removed} retiré(s), {kept} gardé(s), {failed} échec(s) avant l’arrêt.",
    "log.endedError": "Interrompu par une erreur. {removed} retiré(s), {kept} gardé(s), {failed} échec(s) avant l’arrêt.",
    "guide.intro": "Untiktok fait le ménage dans ton compte TikTok. Ouvre ou ferme la fenêtre avec {shortcut} ou le bouton noir.",
    "guide.start.title": "Pour commencer",
    "guide.start.1": "Connecte-toi sur www.tiktok.com. Untiktok trouve ton compte tout seul et compte ce que contient chaque liste.",
    "guide.start.2": "Coche ce que tu veux nettoyer. Tu peux en choisir plusieurs, et affiner avec les filtres.",
    "guide.start.3": "Commence par un Aperçu : il montre tout ce qui serait retiré, sans rien changer. Décoche ce que tu veux garder.",
    "guide.start.4": "Garde l’onglet TikTok ouvert pendant le nettoyage. Tu peux mettre en pause ou arrêter à tout moment.",
    "guide.lists.title": "Ce que fait chaque liste",
    "guide.lists.1": "Reposts, J’aime et favoris : la vidéo est retirée de ta liste. Rien ne change pour son auteur, à part le compteur.",
    "guide.lists.2": "Sons enregistrés : le site de TikTok n’a pas de bouton pour les retirer. Untiktok le demande quand même, puis relit ta liste pour vérifier que le son est vraiment parti.",
    "guide.lists.3": "Commentaires : supprimés pour tout le monde, avec les réponses qu’ils ont reçues.",
    "guide.lists.4": "Publications : tes vidéos et photos sont supprimées pour tout le monde.",
    "guide.lists.5": "Brouillons : ceux de TikTok Studio, sur le site. Les brouillons du téléphone restent dans le téléphone.",
    "guide.lists.6": "Abonnements : tu ne suis plus le compte. Il n’est pas prévenu.",
    "guide.lists.7": "Followers : le compte ne te suit plus. Il n’est pas prévenu, et peut te suivre à nouveau.",
    "guide.manual.title": "Le mode manuel",
    "guide.manual.1": "Les éléments défilent un par un pendant que la lecture des listes continue derrière. Les vidéos se jouent dans la fenêtre, les sons aussi, avec un curseur pour avancer.",
    "guide.manual.2": "Garder (K) ou retirer (D), puis on passe au suivant. Les actions partent les unes après les autres, au rythme réglé.",
    "guide.manual.3": "Une vidéo supprimée ou privée ne peut plus être lue, mais elle peut être retirée de ta liste.",
    "guide.manual.4": "Tu peux garder ou retirer tout le reste d’un coup.",
    "guide.auto.title": "Le mode automatique",
    "guide.auto.1": "Untiktok lit chaque liste choisie et retire tout ce qui correspond aux filtres. Les commentaires, messages, publications et brouillons que tu ajoutes pendant ce temps ne sont pas touchés.",
    "guide.auto.2": "Il fait des pauses régulières et ralentit tout seul si TikTok répond mal. Sur plusieurs milliers d’éléments, compte plusieurs heures.",
    "guide.auto.3": "Si TikTok demande une vérification (puzzle), la fenêtre lui laisse la place : résous-la, et ça continue.",
    "guide.auto.4": "Avec l’archive activée, le lien et le texte sont copiés dans ce navigateur avant chaque retrait.",
    "guide.messages.title": "Les messages privés",
    "guide.messages.1": "Ouvre la conversation dans les Messages de TikTok : Untiktok ne touche qu’à celle-là, et ne marque rien comme lu.",
    "guide.messages.2": "Le bouton Supprimer de TikTok n’efface un message que de ton côté : l’autre personne le voit toujours.",
    "guide.messages.3": "Pour tout le monde : TikTok a cette fonction en interne. Untiktok la demande pour tes messages, mais TikTok peut refuser : le Journal le dit alors.",
    "guide.messages.4": "Tu peux choisir de supprimer au moins de ton côté quand TikTok refuse, ou de laisser le message.",
    "guide.limits.title": "Ce qui n’est pas possible",
    "guide.limits.1": "Les brouillons du téléphone : ils ne sont pas chez TikTok, seulement dans l’application.",
    "guide.limits.2": "L’historique de vidéos vues : le site ne le donne pas. Vide-le depuis l’application (Centre d’activité).",
    "guide.limits.3": "Les collections de favoris : les vidéos sont retirées, mais les dossiers vides restent.",
    "guide.limits.4": "Les dates de repost, de J’aime ou d’enregistrement : TikTok ne donne que la date de publication de la vidéo.",
    "guide.safety.title": "Sécurité et vie privée",
    "guide.safety.1": "Tout se passe dans ton navigateur : aucun serveur, aucun mot de passe, aucune donnée envoyée ailleurs qu’à TikTok.",
    "guide.safety.2": "Lire une vidéo dans Untiktok n’envoie ni vue ni notification : elle est seulement chargée depuis TikTok.",
    "guide.safety.3": "Commentaires, publications, brouillons et messages supprimés ne reviennent pas. En cas de doute, utilise le mode manuel ou l’Aperçu.",
    "guide.safety.4": "Si quelque chose ne marche pas, copie le Journal et envoie-le sur GitHub, après avoir retiré les noms : une issue GitHub est publique.",
    "guide.tosTitle": "À savoir"
  };

  // src/i18n/index.ts
  var dictionaries = { fr, en };
  var ONE = { fr: /^[01]$/, en: /^1$/ };
  var currentLang = y3("fr");
  function t4(key, params) {
    const dict = dictionaries[currentLang.value];
    let text2 = dict[key] ?? fr[key] ?? key;
    if (params) {
      text2 = text2.replace(/\[(\w+)\]/g, (_5, ending) => ONE[currentLang.value].test(String(params.n)) ? "" : ending);
      text2 = text2.replace(/\{(\w+)\}/g, (m5, k4) => params[k4] !== void 0 ? String(params[k4]) : m5);
    }
    return text2;
  }
  var fmt = (n3) => n3.toLocaleString(currentLang.value);
  function detectLang() {
    const lang = document.documentElement.lang || navigator.language || "en";
    return lang.toLowerCase().startsWith("fr") ? "fr" : "en";
  }

  // src/core/filters.ts
  var BAD_DAY = "?";
  var BAD_NUMBER = -1;
  var defaultFilter = () => ({
    format: "all",
    content: "",
    keepAccounts: "",
    onlyAccounts: "",
    afterDate: null,
    beforeDate: null,
    keepNewest: null,
    notMutual: false,
    skipVerified: false,
    whose: "mine"
  });
  var defaultOptions = () => ({ recall: true });
  var VIDEO_LISTS = ["reposts", "favorites", "likes", "posts", "drafts"];
  var PEOPLE_LISTS = ["following", "followers"];
  var IRREVERSIBLE = ["comments", "posts", "drafts", "messages"];
  function applies(field, category) {
    switch (field) {
      case "format":
        return VIDEO_LISTS.includes(category);
      // Messages: the conversation with one of them, and what they say in a group.
      case "keepAccounts":
        return !["posts", "drafts"].includes(category);
      case "onlyAccounts":
        return !OWN.includes(category);
      // Sounds and people have no date in TikTok's lists.
      case "dates":
        return !PEOPLE_LISTS.includes(category) && category !== "sounds";
      case "people":
        return PEOPLE_LISTS.includes(category);
      case "content":
      case "keepNewest":
        return true;
    }
  }
  var OWN = ["posts", "drafts", "messages"];
  function filterInUse(f5, chosen) {
    const none = defaultFilter();
    const on = (field) => chosen.some((c4) => applies(field, c4));
    return {
      ...f5,
      format: on("format") ? f5.format : none.format,
      keepAccounts: on("keepAccounts") ? f5.keepAccounts : none.keepAccounts,
      onlyAccounts: on("onlyAccounts") ? f5.onlyAccounts : none.onlyAccounts,
      ...on("dates") ? {} : { afterDate: none.afterDate, beforeDate: none.beforeDate },
      ...on("people") ? {} : { notMutual: none.notMutual, skipVerified: none.skipVerified },
      whose: chosen.includes("messages") ? f5.whose : none.whose
    };
  }
  function leftOut(filter, chosen, conversation) {
    const f5 = filterInUse(filter, chosen);
    const other = conversation?.username;
    const kept = entries(f5.keepAccounts).length > 0 && (other === null || !!other && parseAccounts(f5.keepAccounts).includes(other.toLowerCase()));
    return chosen.filter((c4) => c4 === "messages" && kept || f5.format !== "all" && !applies("format", c4) || !!(f5.afterDate || f5.beforeDate) && !applies("dates", c4) || entries(f5.onlyAccounts).length > 0 && !applies("onlyAccounts", c4));
  }
  function unused(f5, chosen) {
    const set = [
      ["format", f5.format !== "all"],
      ["dates", f5.afterDate || f5.beforeDate],
      ["onlyAccounts", entries(f5.onlyAccounts).length]
    ];
    return chosen.length ? set.filter(([field, on]) => on && !chosen.some((c4) => applies(field, c4))).map(([field]) => field) : [];
  }
  var normalize = (s4) => s4.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function dayStart(date) {
    const [, y5, m5, d4] = /^(\d{4,6})-(\d{2})-(\d{2})$/.exec(date) ?? [];
    return Number(y5) >= 1e3 ? new Date(Number(y5), Number(m5) - 1, Number(d4)).getTime() : NaN;
  }
  var isBadDay = (date) => date !== null && Number.isNaN(dayStart(date));
  function dayEnd(date) {
    const next2 = new Date(dayStart(date));
    next2.setDate(next2.getDate() + 1);
    return next2.getTime();
  }
  var entries = (list) => list.split(/[\s,;]+/).filter(Boolean);
  var PROFILE = /^(?:https?:\/\/)?(?:[\w-]+\.)*tiktok\.com\/@([\w.]*\w)(?:[/?#][^@]*)?$/i;
  var NAME = /^(?:@([\w.]*\w)(?:[/?#][^@]*)?|(?!(?:[\w-]+\.)*tiktok\.com$)([\w.]*\w))$/i;
  function accountIn(entry) {
    const m5 = PROFILE.exec(entry) ?? NAME.exec(entry);
    return (m5?.[1] ?? m5?.[2])?.toLowerCase() ?? null;
  }
  var parseAccounts = (list) => [...new Set(entries(list).flatMap((e4) => accountIn(e4) ?? []))];
  var badAccounts = (list) => [...new Set(entries(list).filter((e4) => accountIn(e4) === null))];
  function misread(filter, chosen) {
    const f5 = filterInUse(filter, chosen);
    return {
      accounts: badAccounts(`${f5.keepAccounts} ${f5.onlyAccounts}`),
      day: isBadDay(f5.afterDate) || isBadDay(f5.beforeDate),
      number: f5.keepNewest === BAD_NUMBER
    };
  }
  var words = (content) => content.split(",").map((w4) => normalize(w4.trim())).filter(Boolean);
  function makeMatcher(filter, chosen, conversation) {
    const f5 = filterInUse(filter, chosen);
    const bad = misread(filter, chosen);
    if (bad.accounts.length || bad.day || bad.number) return () => false;
    const out = new Set(leftOut(filter, chosen, conversation));
    const needles = words(f5.content);
    const keep = new Set(parseAccounts(f5.keepAccounts));
    const only = new Set(parseAccounts(f5.onlyAccounts));
    const from = f5.afterDate ? dayStart(f5.afterDate) : null;
    const to = f5.beforeDate ? dayEnd(f5.beforeDate) : null;
    return (item) => {
      const on = (field) => applies(field, item.category);
      if (out.has(item.category)) return false;
      if (item.category === "messages" && f5.whose === "mine" && !item.mine) return false;
      if (f5.format !== "all" && item.kind !== f5.format) return false;
      if (needles.length) {
        const author = OWN.includes(item.category) ? null : item.author;
        const text2 = normalize([item.title, item.text, author?.name, author?.username].filter(Boolean).join("\n"));
        if (!needles.some((n3) => text2.includes(n3))) return false;
      }
      if (keep.size || only.size) {
        const who = item.author?.username?.toLowerCase() ?? null;
        if (who && keep.has(who)) return false;
        if (!who && keep.size && on("keepAccounts") && !(item.category === "messages" && item.mine)) return false;
        if (only.size && on("onlyAccounts") && !(who && only.has(who))) return false;
      }
      if (from !== null || to !== null) {
        if (!(item.createdAt > 0)) return false;
        if (from !== null && item.createdAt < from || to !== null && item.createdAt >= to) return false;
      }
      if (f5.keepNewest && (item.pinned || item.rank < f5.keepNewest)) return false;
      if (on("people")) {
        if (f5.notMutual && (item.relation === "mutual" || item.relation === null)) return false;
        if (f5.skipVerified && item.author?.verified) return false;
      }
      return true;
    };
  }
  var proposedAction = (item, o5) => item.category === "messages" && item.mine && o5.recall ? "recall" : "remove";
  function makeDecider(f5, o5, chosen, conversation) {
    const matches = makeMatcher(f5, chosen, conversation);
    return (item) => matches(item) ? proposedAction(item, o5) : null;
  }
  var possibleActions = (item) => item.category === "messages" && item.mine ? ["recall", "remove"] : ["remove"];

  // src/core/archive.ts
  function toRecord(item, action, at, owner, conversation) {
    return {
      id: uid(at),
      owner,
      key: item.key,
      action,
      category: item.category,
      kind: item.kind,
      title: item.title,
      text: item.text,
      author: item.author?.name ?? "",
      username: item.author?.username ?? "",
      link: item.link ?? "",
      ...conversation ? { conversation } : {},
      createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : "",
      at: new Date(at).toISOString()
    };
  }
  function archiveToJson(records, credit) {
    return JSON.stringify({
      exportedWith: credit ? `${credit.text} (${credit.url})` : void 0,
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      count: records.length,
      items: records.map(({ id, ...r4 }) => r4)
    }, null, 2);
  }
  var resultOf = (r4) => r4.blocked === "yes" ? "removed, still blocked" : r4.blocked ? "maybe, maybe blocked" : r4.uncertain ? "maybe" : "removed";
  function archiveToCsv(records, separator = ",") {
    const header = ["category", "kind", "action", "title", "text", "author", "username", "link", "conversation", "dated", "removed_at", "result"];
    const rows2 = records.map((r4) => [
      r4.category,
      r4.kind,
      r4.action,
      r4.title,
      r4.text,
      r4.author,
      r4.username,
      r4.link,
      r4.conversation ?? "",
      r4.createdAt,
      r4.at,
      resultOf(r4)
    ].map(csvCell).join(separator));
    return `\uFEFF${header.join(separator)}
${rows2.join("\n")}`;
  }
  function archiveToHtml(records, labels, credit) {
    const groups = /* @__PURE__ */ new Map();
    for (const r4 of records) {
      const group = groups.get(r4.category);
      if (group) group.push(r4);
      else groups.set(r4.category, [r4]);
    }
    const sections = [...groups].map(([category, list]) => {
      const items = [...list].reverse().map((r4) => {
        const who = r4.author || r4.username ? `<b>${escapeHtml(r4.author || r4.username)}</b>${r4.username ? `<span class="u">@${escapeHtml(r4.username)}</span>` : ""}` : "";
        const when = r4.createdAt ? `<time>${escapeHtml(new Date(r4.createdAt).toLocaleString())}</time>` : "";
        const link = r4.link.startsWith("https://www.tiktok.com/") ? `<a href="${escapeHtml(r4.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.open)}</a>` : "";
        const title = r4.title ? `<p class="t">${escapeHtml(r4.title)}</p>` : "";
        const conv = r4.conversation ? `<span class="u">${escapeHtml(r4.conversation)}</span>` : "";
        const text2 = r4.text ? `<p>${escapeHtml(r4.text).replace(/\n/g, "<br>")}</p>` : "";
        const state = r4.blocked === "yes" ? labels.blocked : r4.blocked ? labels.maybeBlocked : r4.uncertain ? labels.maybe : "";
        const maybe = state ? `<span class="u">${escapeHtml(state)}</span>` : "";
        return `<div class="it">${who}${conv}${when}${maybe}${link}${title}${text2}</div>`;
      }).join("\n");
      return `<section><h2>${escapeHtml(labels.categories[category] ?? category)} <small>${list.length}</small></h2>${items}</section>`;
    }).join("\n");
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(labels.title)}</title><style>
body{margin:0;background:#121212;color:#f5f5f5;font:15px/1.45 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif}
main{max-width:860px;margin:0 auto;padding:24px 16px}h1{font-size:22px}
h2{font-size:16px;margin:28px 0 8px;border-bottom:1px solid #2a2a2a;padding-bottom:6px}
small,time,.u{color:#a8a8a8;font-weight:400;font-size:12.5px}.it{padding:8px 12px;border-radius:8px}.it:hover{background:#1c1c1c}
b,time,.u{margin-right:8px}p{margin:2px 0;white-space:pre-wrap;word-wrap:break-word}.t{color:#c9c9c9;font-size:13.5px}
a{color:#25f4ee}footer{margin-top:40px;padding-top:14px;border-top:1px solid #2a2a2a;color:#a8a8a8;font-size:13px}
</style></head><body><main><h1>${escapeHtml(labels.title)}</h1><p>${records.length} · ${escapeHtml((/* @__PURE__ */ new Date()).toLocaleString())}</p>
${sections}${credit ? `<footer>Export : <a href="${escapeHtml(credit.url)}" target="_blank" rel="noopener">${escapeHtml(credit.text)}</a></footer>` : ""}</main></body></html>`;
  }

  // src/core/engine.ts
  var CleanError = class extends Error {
    constructor(kind, message, status) {
      super(message);
      this.kind = kind;
      this.status = status;
      this.name = "CleanError";
    }
    kind;
    status;
    /** TikTok may have carried it out all the same (it said yes to an earlier try, or nothing clear). */
    unsure = false;
  };
  var addedSince = (mark, id, date) => date > mark.at && !mark.ids.has(id);
  var defaultPacing = () => ({
    actionDelay: 1500,
    pageDelay: 600,
    maxAttempts: 3,
    adaptive: true,
    cooldownEvery: 200,
    cooldownMs: 12e4,
    actionTimeout: 3e4
  });
  var MAX_FAILURES_IN_A_ROW = 6;
  var READ_AHEAD = 90;
  var UNSURE = /^(TIMEOUT|NETWORK|EMPTY|NO_STATUS|NOT_REMOVED|MAYBE_BLOCKED|HTTP (2|5)\d\d)$/;
  var nameOf = (source2) => ({ category: source2.category, name: source2.name ?? "" });
  var named = (item) => ({ category: item.category });
  function backoffMs(attempt) {
    return Math.min(5e3 * 3 ** Math.max(0, attempt - 1), 12e4);
  }
  function toCleanError(err) {
    if (err instanceof CleanError) return err;
    const message = err instanceof Error ? err.message : String(err);
    return new CleanError("fatal", message);
  }
  var CleanEngine = class {
    constructor(api, pacing2, hooks, deps = {}) {
      this.api = api;
      this.pacing = pacing2;
      this.hooks = hooks;
      this.sleep = deps.sleep ?? sleep;
      this.now = deps.now ?? Date.now;
      this.random = deps.random ?? Math.random;
      this.delay = pacing2.actionDelay;
      this.stats = this.freshStats("auto");
    }
    api;
    pacing;
    hooks;
    status = "idle";
    stats;
    abort = new AbortController();
    /** Manual mode: ends the reading only (stop() ends it too). */
    reading = new AbortController();
    resumeWaiters = [];
    lastActionAt = 0;
    delay;
    successStreak = 0;
    failuresInARow = 0;
    sinceCooldown = 0;
    durations = [];
    halt = null;
    haltError;
    // manual review
    queue = [];
    /** Where each list (its source) stood when the run began, or why it is not known. */
    marks = /* @__PURE__ */ new Map();
    wakeWorker = null;
    wakeReader = null;
    waitingReview = 0;
    scanning = false;
    decided = /* @__PURE__ */ new Set();
    /** Decided, but it failed: the user may choose again while the review lasts. */
    refused = /* @__PURE__ */ new Set();
    sleep;
    now;
    random;
    freshStats(mode) {
      return {
        mode,
        phase: "scanning",
        sourcesDone: 0,
        sourcesTotal: 0,
        reading: false,
        current: null,
        scanned: 0,
        matched: 0,
        processed: 0,
        removed: 0,
        recalled: 0,
        forMeOnly: 0,
        gone: 0,
        failed: 0,
        kept: 0,
        unread: 0,
        startedAt: this.now(),
        etaMs: null,
        waitUntil: null,
        actionDelay: this.pacing.actionDelay
      };
    }
    get signal() {
      return this.abort.signal;
    }
    setStatus(s4) {
      this.status = s4;
      this.hooks.status?.(s4);
    }
    emit(patch = {}) {
      this.stats = { ...this.stats, ...patch, actionDelay: Math.round(this.delay) };
      this.hooks.stats(this.stats);
    }
    // ---- controls ----
    pause() {
      if (this.status !== "running") return;
      this.setStatus("paused");
      this.hooks.log("info", "log.paused");
    }
    resume() {
      if (this.status !== "paused") return;
      this.setStatus("running");
      this.hooks.log("info", "log.resumed");
      const waiters = this.resumeWaiters;
      this.resumeWaiters = [];
      waiters.forEach((w4) => w4());
    }
    /** The account is gone (logged out, another one logged in): stop as for an expired session. */
    endSession(reason) {
      if (this.status === "idle" || this.status === "done" || this.status === "stopping") return;
      this.haltSession(new CleanError("session", reason, "UNAUTHORIZED"));
    }
    stop() {
      if (this.status === "idle" || this.status === "done" || this.status === "stopping") return;
      this.halt ??= "stopped";
      this.setStatus("stopping");
      this.abort.abort();
      this.reading.abort();
      const waiters = this.resumeWaiters;
      this.resumeWaiters = [];
      waiters.forEach((w4) => w4());
      this.wakeWorker?.();
      this.wakeReader?.();
    }
    /** Manual review: what the user chose for an item shown by `match`. */
    decide(item, decision) {
      if (this.stats.mode !== "manual" || this.decided.has(item.key)) return;
      this.decided.add(item.key);
      if (this.refused.delete(item.key)) this.emit({ failed: this.stats.failed - 1, processed: this.stats.processed - 1 });
      else this.waitingReview = Math.max(0, this.waitingReview - 1);
      if (decision === "keep") {
        this.emit({ kept: this.stats.kept + 1, processed: this.stats.processed + 1 });
        this.hooks.result?.(item, "keep", "kept");
      } else {
        this.queue.push({ item, decision });
      }
      this.wakeWorker?.();
      this.wakeReader?.();
    }
    /** Waits while paused; throws once stopped. */
    async gate() {
      while (this.status === "paused") {
        await new Promise((resolve) => this.resumeWaiters.push(resolve));
      }
      if (this.abort.signal.aborted) throw new AbortedError();
    }
    async wait(ms) {
      if (ms <= 0) return;
      this.emit({ waitUntil: this.now() + ms });
      try {
        await this.sleep(ms, this.abort.signal);
      } finally {
        this.emit({ waitUntil: null });
      }
    }
    // ---- run ----
    async run(plan) {
      if (this.status !== "idle") throw new Error("Engine already used");
      this.stats = this.freshStats(plan.mode);
      this.setStatus("running");
      try {
        if (plan.mode === "selection") await this.runSelection(plan.items ?? []);
        else if (plan.mode === "manual") await this.runManual(plan);
        else await this.runScan(plan);
      } catch (err) {
        if (!isAbortError(err)) {
          this.halt ??= "errors";
          this.haltError = err instanceof Error ? err.message : String(err);
          this.hooks.log("error", "log.crashed", { error: this.haltError });
        }
      }
      await this.recheck(true);
      this.emit({ phase: "done", etaMs: null, waitUntil: null, current: null, reading: false });
      this.setStatus("done");
      return { stats: this.stats, halt: this.halt, error: this.haltError };
    }
    async runSelection(items) {
      this.emit({ matched: items.length, phase: "acting", sourcesTotal: new Set(items.map((i4) => i4.item.source)).size });
      for (const { item, action } of items) {
        await this.gate();
        await this.perform(item, action, items.length);
      }
    }
    /**
     * A list may only be reached hours after the start: notes how recent each one is now, so that what
     * the user writes meanwhile is left alone. The first one is read right away.
     */
    async markLists(sources) {
      for (const source2 of sources.slice(1)) {
        await this.gate();
        try {
          const mark = await this.api.mark?.(source2, this.abort.signal);
          if (mark) this.marks.set(source2.id, mark);
        } catch (err) {
          if (isAbortError(err)) throw err;
          this.marks.set(source2.id, toCleanError(err));
        }
      }
    }
    async readList(source2, onPage, between, signal) {
      const mark = this.marks.get(source2.id);
      if (mark instanceof CleanError) throw mark;
      await this.api.scan(source2, onPage, between, signal, mark);
    }
    /** Preview and auto: one list after the other, acting page by page in auto. */
    async runScan(plan) {
      this.emit({ sourcesTotal: plan.sources.length, reading: true });
      if (plan.mode === "auto") await this.markLists(plan.sources);
      for (const source2 of plan.sources) {
        await this.gate();
        this.emit({ current: source2, phase: "scanning" });
        this.hooks.log("info", "log.scanning", nameOf(source2));
        const before = this.stats.matched;
        let whole = true;
        try {
          await this.readList(source2, async (page) => {
            if (plan.mode === "preview") this.emit({ scanned: this.stats.scanned + page.length });
            for (const item of page) {
              if (plan.mode === "auto") this.emit({ scanned: this.stats.scanned + 1 });
              const action = plan.decide(item);
              if (!action) continue;
              this.emit({ matched: this.stats.matched + 1 });
              if (plan.mode === "preview") {
                this.hooks.match?.(item, action);
              } else {
                await this.gate();
                this.emit({ phase: "acting" });
                await this.perform(item, action, null);
              }
            }
            if (plan.mode === "auto") this.emit({ phase: "scanning" });
          }, () => this.between(), this.abort.signal);
        } catch (err) {
          if (isAbortError(err)) throw err;
          if (!this.scanFailed(source2, err)) return;
          whole = false;
        }
        const found = this.stats.matched - before;
        if (whole) this.hooks.log(found ? "success" : "info", plan.mode === "preview" ? "log.foundIn" : "log.sourceDone", { ...nameOf(source2), n: found });
        this.emit({ sourcesDone: this.stats.sourcesDone + 1 });
      }
    }
    /** A list could not be read to its end. False when the whole run has to stop. */
    scanFailed(source2, err) {
      const e4 = toCleanError(err);
      if (e4.kind === "session") {
        this.haltSession(e4);
        return false;
      }
      this.hooks.log("error", "log.scanFailed", { ...nameOf(source2), error: e4.message });
      this.emit({ unread: this.stats.unread + 1 });
      return true;
    }
    /**
     * Manual: reading goes on in the background while the user reviews what was already found, never
     * more than READ_AHEAD items ahead. With `plan.items`, those are shown for review as they are,
     * without reading anything.
     */
    async runManual(plan) {
      this.scanning = !plan.items;
      this.emit({ sourcesTotal: plan.sources.length, phase: plan.items ? "reviewing" : "scanning", reading: this.scanning });
      const show = (item, action) => {
        this.waitingReview++;
        this.emit({ matched: this.stats.matched + 1 });
        this.hooks.match?.(item, action);
      };
      for (const { item, action } of plan.items ?? []) show(item, action);
      const worker = this.reviewWorker();
      if (plan.items) return worker;
      const reading = this.reading.signal;
      let failure;
      try {
        await this.markLists(plan.sources);
        for (const source2 of plan.sources) {
          await this.gate();
          if (reading.aborted) break;
          this.emit({ current: source2 });
          this.hooks.log("info", "log.scanning", nameOf(source2));
          try {
            await this.readList(source2, (page) => {
              this.emit({ scanned: this.stats.scanned + page.length });
              for (const item of page) {
                const action = plan.decide(item);
                if (action) show(item, action);
              }
            }, async () => {
              await this.roomToRead(reading);
              if (!reading.aborted) await this.between();
            }, reading);
          } catch (err) {
            if (isAbortError(err) && reading.aborted && !this.abort.signal.aborted) break;
            if (isAbortError(err)) throw err;
            if (!this.scanFailed(source2, err)) break;
          }
          if (reading.aborted) break;
          this.emit({ sourcesDone: this.stats.sourcesDone + 1 });
        }
      } catch (err) {
        failure = err;
      } finally {
        this.scanning = false;
        this.emit({ current: null, phase: "reviewing", reading: false });
        this.wakeWorker?.();
      }
      if (failure !== void 0) {
        await worker.catch(() => void 0);
        throw failure;
      }
      await worker;
    }
    /** Manual review: waits until the user has caught up with the reading. */
    async roomToRead(reading) {
      while (this.waitingReview >= READ_AHEAD && !reading.aborted) {
        await new Promise((resolve) => this.wakeReader = resolve);
        this.wakeReader = null;
      }
    }
    /**
     * Manual review: no more reading (every item found was decided, the rest is to be kept). What was
     * decided is still carried out.
     */
    stopReading() {
      if (this.stats.mode !== "manual" || !this.scanning) return;
      this.reading.abort();
      this.emit({ reading: false });
      this.wakeReader?.();
    }
    /** Runs the decisions of the review one after the other, paced like any action. */
    async reviewWorker() {
      while (!this.abort.signal.aborted) {
        const next2 = this.queue.shift();
        if (next2) {
          try {
            await this.gate();
            this.emit({ phase: "acting" });
            await this.perform(next2.item, next2.decision, null);
          } catch (err) {
            if (isAbortError(err)) return;
            throw err;
          }
          this.emit({ phase: this.scanning ? "scanning" : "reviewing" });
          continue;
        }
        if (!this.scanning && this.waitingReview === 0) {
          await this.recheck(true);
          if (!this.queue.length) return;
          continue;
        }
        await new Promise((resolve) => this.wakeWorker = resolve);
        this.wakeWorker = null;
      }
    }
    /** Between two pages of a list. */
    async between() {
      await this.gate();
      await this.wait(this.jitter(this.pacing.pageDelay));
      await this.gate();
    }
    jitter(ms) {
      return Math.round(ms * (0.75 + this.random() * 0.5));
    }
    haltSession(e4) {
      this.halt = "session";
      this.haltError = e4.message;
      this.hooks.log("error", "log.session", { error: e4.message });
      this.stop();
    }
    noteDuration(ms, remaining) {
      this.durations.push(ms);
      if (this.durations.length > 20) this.durations.shift();
      const avg = this.durations.reduce((a5, b3) => a5 + b3, 0) / this.durations.length;
      this.emit({ etaMs: remaining !== null ? Math.round(avg * remaining) : null });
    }
    /** One item: wait for its turn, act, retry when TikTok says so. */
    async perform(item, action, total2) {
      const tries = { failure: null, uncertain: false };
      try {
        await this.tryUntilDone(item, action, total2, tries);
      } catch (err) {
        if (tries.failure) this.report(item, action, tries.failure, tries.uncertain);
        throw err;
      }
    }
    async tryUntilDone(item, action, total2, tries) {
      for (let attempt = 1; ; attempt++) {
        await this.gate();
        const since = this.now() - this.lastActionAt;
        const gap = this.jitter(this.delay);
        if (this.lastActionAt && since < gap) await this.wait(gap - since);
        await this.gate();
        const started = this.now();
        this.lastActionAt = started;
        if (attempt === 1) this.hooks.before?.(item, action);
        let done;
        try {
          done = await this.withTimeout(this.api.act(item, action));
        } catch (err) {
          const e4 = toCleanError(err);
          tries.failure = e4;
          if (isAbortError(err) && this.abort.signal.aborted) throw err;
          if (e4.kind === "gone") {
            tries.failure = null;
            this.onSuccess(item, action, tries.uncertain || e4.unsure ? "done" : "gone");
            return;
          }
          if (e4.unsure || UNSURE.test(e4.status ?? "")) tries.uncertain = true;
          if (e4.kind === "session") {
            this.haltSession(e4);
            throw new AbortedError();
          }
          if (e4.kind === "retry" && attempt < this.pacing.maxAttempts) {
            this.slowDown();
            const wait = backoffMs(attempt);
            this.hooks.log("warn", "log.retrying", { ...named(item), error: e4.message, s: Math.round(wait / 1e3) });
            await this.wait(wait);
            continue;
          }
          tries.failure = null;
          this.onFailure(item, action, e4, tries.uncertain);
          return;
        }
        tries.failure = null;
        if (action === "recall" && done !== "recall") {
          this.emit({ forMeOnly: this.stats.forMeOnly + 1 });
          this.hooks.log("warn", "log.forMeOnly", named(item));
        }
        this.onSuccess(item, done, "done");
        this.noteDuration(this.now() - started + this.delay, total2 !== null ? total2 - this.stats.processed : null);
        await this.recheck(false);
        return this.maybeCooldown();
      }
    }
    /** What was said to be removed, and is still there, was not: the totals say so, and it can be tried again. */
    async recheck(all) {
      const { back = [], unread = false } = await this.api.recheck?.(all) ?? {};
      if (unread && all) this.hooks.log("warn", "log.unchecked");
      if (!back.length) return;
      this.emit({ removed: this.stats.removed - back.length, failed: this.stats.failed + back.length });
      for (const category of new Set(back.map((i4) => i4.category))) {
        const some = back.filter((i4) => i4.category === category);
        this.hooks.log("error", "log.takenBack", { ...named(some[0]), n: some.length });
      }
      for (const item of back) {
        if (this.decided.delete(item.key)) this.refused.add(item.key);
        this.hooks.takenBack?.(item, "NOT_REMOVED");
      }
    }
    /** Time spent on a verification the user has to solve does not count. */
    withTimeout(p4) {
      const ms = this.pacing.actionTimeout;
      if (!ms) return p4;
      let timer;
      const timeout = new Promise((_5, reject) => {
        const arm = () => {
          timer = setTimeout(() => this.api.blocked?.() ? arm() : reject(new CleanError("retry", "timeout", "TIMEOUT")), ms);
        };
        arm();
      });
      return Promise.race([p4, timeout]).finally(() => clearTimeout(timer));
    }
    onSuccess(item, action, outcome) {
      this.failuresInARow = 0;
      this.sinceCooldown++;
      const patch = { processed: this.stats.processed + 1 };
      if (outcome === "gone") patch.gone = this.stats.gone + 1;
      else if (action === "recall") patch.recalled = this.stats.recalled + 1;
      else patch.removed = this.stats.removed + 1;
      this.emit(patch);
      this.hooks.result?.(item, action, outcome);
      if (this.pacing.adaptive && ++this.successStreak >= 20 && this.delay > this.pacing.actionDelay) {
        this.successStreak = 0;
        this.delay = Math.max(this.pacing.actionDelay, this.delay / 1.25);
      }
    }
    report(item, action, e4, uncertain) {
      if (this.decided.delete(item.key)) this.refused.add(item.key);
      this.emit({ processed: this.stats.processed + 1, failed: this.stats.failed + 1 });
      this.hooks.result?.(item, action, "failed", e4.message, uncertain);
    }
    onFailure(item, action, e4, uncertain) {
      this.successStreak = 0;
      this.hooks.log("error", "log.removeFailed", { ...named(item), error: e4.message });
      this.report(item, action, e4, uncertain);
      if (++this.failuresInARow < MAX_FAILURES_IN_A_ROW) return;
      this.failuresInARow = 0;
      this.hooks.log("error", e4.status === "RECALL_REFUSED" ? "log.recallsRefused" : "log.tooManyErrors", { n: MAX_FAILURES_IN_A_ROW });
      this.pause();
    }
    slowDown() {
      this.successStreak = 0;
      if (this.pacing.adaptive) this.delay = Math.min(this.pacing.actionDelay * 4, this.delay * 1.5);
    }
    async maybeCooldown() {
      const every = this.pacing.cooldownEvery;
      if (!every || this.sinceCooldown < every) return;
      this.sinceCooldown = 0;
      const phase = this.stats.phase;
      this.hooks.log("info", "log.cooldown", { n: every, min: Math.round(this.pacing.cooldownMs / 6e4) });
      this.emit({ phase: "waiting" });
      await this.wait(this.pacing.cooldownMs);
      this.emit({ phase });
    }
  };

  // src/core/types.ts
  var CATEGORIES = [
    "reposts",
    "favorites",
    "likes",
    "sounds",
    "comments",
    "posts",
    "drafts",
    "following",
    "followers",
    "messages"
  ];

  // src/platform/notify.ts
  function playChime() {
    try {
      const Ctx = window.AudioContext ?? window.webkitAudioContext;
      const ctx = new Ctx();
      const notes = [660, 880, 1320];
      notes.forEach((freq, i4) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const t5 = ctx.currentTime + i4 * 0.12;
        gain.gain.setValueAtTime(1e-4, t5);
        gain.gain.exponentialRampToValueAtTime(0.18, t5 + 0.02);
        gain.gain.exponentialRampToValueAtTime(1e-4, t5 + 0.35);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t5);
        osc.stop(t5 + 0.4);
      });
      setTimeout(() => ctx.close(), 1200);
    } catch {
    }
  }
  async function requestNotificationPermission() {
    if (!("Notification" in window)) return false;
    if (Notification.permission === "granted") return true;
    if (Notification.permission === "denied") return false;
    return await Notification.requestPermission() === "granted";
  }
  function desktopNotify(title, body) {
    try {
      if ("Notification" in window && Notification.permission === "granted" && document.hidden) {
        new Notification(title, { body, silent: true });
      }
    } catch {
    }
  }

  // src/platform/client.ts
  var CHUNKS = "__LOADABLE_LOADED_CHUNKS__";
  function requestWebpack(root, got) {
    const chunks = root[CHUNKS] ??= [];
    chunks.push([[`untiktok-${Math.random().toString(36).slice(2)}`], {}, got]);
  }
  function moduleFinder(...needles) {
    const seen = /* @__PURE__ */ new Set();
    const found = /* @__PURE__ */ new Set();
    return (req) => {
      for (const id of Object.keys(req.m)) {
        if (seen.has(id)) continue;
        seen.add(id);
        const source2 = Function.prototype.toString.call(req.m[id]);
        if (needles.some((n3) => source2.includes(n3))) found.add(id);
      }
      return [...found].flatMap((id) => {
        try {
          return Object.values(req(id) ?? {});
        } catch {
          return [];
        }
      });
    };
  }
  function httpFinder() {
    const find = moduleFinder('"fetch@tiktok/webapp-common"');
    return (req) => {
      const isHttp = (v4) => !!v4 && typeof v4.get === "function" && typeof v4.post === "function";
      return find(req).find(isHttp) ?? null;
    };
  }
  var SESSION = /* @__PURE__ */ new Set([8, 10102, 20003]);
  var RETRY = /* @__PURE__ */ new Set([-1, 1e4, 10101, 10111, 10113, 10114, 2150, 2210]);
  var TOO_OFTEN = /* @__PURE__ */ new Set([2150, 2210]);
  var GONE = /* @__PURE__ */ new Set([2054, 10202, 10203, 10204, 10241, 204003]);
  function statusOf(reply) {
    const code = reply.statusCode ?? reply.status_code ?? reply.StatusCode;
    return typeof code === "number" ? code : typeof code === "string" && code !== "" ? Number(code) : null;
  }
  function checkReply(raw) {
    if (!raw || typeof raw !== "object") throw new CleanError("retry", "EMPTY", "EMPTY");
    const reply = raw;
    const status = statusOf(reply);
    if (status === 0) return reply;
    if (status === null) throw new CleanError("fatal", "NO_STATUS", "NO_STATUS");
    const text2 = [reply.statusMsg, reply.status_msg, reply.StatusMsg].find((m5) => typeof m5 === "string" && m5);
    const message = `${text2 ? `${text2.slice(0, 120)} ` : ""}(${status})`;
    if (SESSION.has(status)) throw new CleanError("session", "SESSION", "SESSION");
    if (TOO_OFTEN.has(status)) throw new CleanError("retry", "TOO_OFTEN", "TOO_OFTEN");
    if (status === 1e4 || status === -1) throw new CleanError("retry", "VERIFY", "VERIFY");
    if (RETRY.has(status)) throw new CleanError("retry", message, String(status));
    if (GONE.has(status)) throw new CleanError("gone", message, String(status));
    if (status === 5) throw new CleanError("denied", "INVALID", "INVALID");
    throw new CleanError("denied", message, String(status));
  }
  function fromFailure(err) {
    if (err instanceof CleanError) return err;
    const status = typeof err?.status === "number" ? err.status : null;
    if (status === 401) return new CleanError("session", "SESSION", "SESSION");
    if (status === 429) return new CleanError("retry", "TOO_OFTEN", "TOO_OFTEN");
    if (status !== null) return new CleanError(status === 403 || status === 404 ? "denied" : "retry", `HTTP ${status}`, `HTTP ${status}`);
    return new CleanError("retry", "NETWORK", "NETWORK");
  }
  var TIMEOUT = 25e3;
  var Client = class {
    constructor(http, blocked, timeout = TIMEOUT) {
      this.http = http;
      this.blocked = blocked;
      this.timeout = timeout;
    }
    http;
    blocked;
    timeout;
    /** The account of the page, as TikTok's client knows it. */
    get user() {
      return this.http.appContext?.user ?? null;
    }
    get csrfToken() {
      return this.http.csrfToken ?? "";
    }
    async get(url, query, signal) {
      return this.call(() => this.http.get(url, { query, baseUrlType: 2, signal }), signal);
    }
    /** `json`: sent as the body. `patience`: how many times longer than usual to wait for the answer. */
    async post(url, query, json, patience = 1) {
      const headers = { "tt-csrf-token": this.csrfToken };
      if (json !== void 0) headers["Content-Type"] = "application/json";
      return this.call(() => this.http.post(url, {
        query,
        baseUrlType: 2,
        headers,
        ...json !== void 0 ? { body: JSON.stringify(json) } : {}
      }), void 0, patience);
    }
    /**
     * A request, given up after a while. TikTok's client waits as long as a verification is on screen,
     * then sends the request again by itself: that time does not count.
     */
    async call(send, signal, patience = 1) {
      if (signal?.aborted) throw new AbortedError();
      const timer = new AbortController();
      const giveUp = (async () => {
        do
          await sleep(this.timeout * patience, timer.signal);
        while (this.blocked());
        throw new CleanError("retry", "TIMEOUT", "TIMEOUT");
      })();
      const stopped = new Promise((_5, reject) => signal?.addEventListener("abort", () => reject(new AbortedError()), { once: true, signal: timer.signal }));
      giveUp.catch(() => void 0);
      stopped.catch(() => void 0);
      try {
        return checkReply(await Promise.race([send(), giveUp, stopped]));
      } catch (err) {
        if (signal?.aborted) throw new AbortedError();
        throw fromFailure(err);
      } finally {
        timer.abort();
      }
    }
  };

  // src/platform/parse.ts
  var text = (v4) => typeof v4 === "string" ? v4 : typeof v4 === "number" ? String(v4) : "";
  var number = (v4) => {
    const n3 = typeof v4 === "string" && v4 !== "" ? Number(v4) : v4;
    return typeof n3 === "number" && Number.isFinite(n3) ? n3 : null;
  };
  var toMs = (v4) => {
    const n3 = number(v4) ?? 0;
    return n3 > 0 ? n3 < 1e12 ? n3 * 1e3 : n3 : 0;
  };
  function safeUrl(v4) {
    const s4 = text(v4);
    return /^(https:\/\/|blob:)/i.test(s4) ? s4 : null;
  }
  var firstUrl = (...vs) => {
    for (const v4 of vs) {
      const url = Array.isArray(v4) ? firstUrl(...v4) : safeUrl(v4);
      if (url) return url;
    }
    return null;
  };
  var SITE = "https://www.tiktok.com";
  var videoLink = (username, id, photo = false) => `${SITE}/@${encodeURIComponent(username ?? "")}/${photo ? "photo" : "video"}/${id}`;
  var profileLink = (username) => `${SITE}/@${encodeURIComponent(username)}`;
  function soundLink(title, id) {
    const slug = title.normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").toLowerCase();
    return `${SITE}/music/${slug || "sound"}-${id}`;
  }
  function parsePerson(u4) {
    if (!u4 || typeof u4 !== "object") return null;
    const username = text(u4.uniqueId ?? u4.unique_id) || null;
    const id = text(u4.id ?? u4.uid);
    const name = text(u4.nickname) || username || "";
    if (!id && !name) return null;
    return { id, name, username, avatar: firstUrl(u4.avatarThumb, u4.avatar_thumb?.url_list, u4.avatarMedium), verified: !!u4.verified };
  }
  var imageUrl = (img) => firstUrl(img?.imageURL?.urlList, img?.imageUrl?.urlList);
  function parseSound(m5) {
    const url = safeUrl(m5?.playUrl);
    return m5 && url ? { url, title: text(m5.title), author: text(m5.authorName), cover: firstUrl(m5.coverThumb, m5.coverMedium, m5.coverLarge) } : null;
  }
  function parseMedia(v4) {
    const images = (Array.isArray(v4.imagePost?.images) ? v4.imagePost.images : []).map(imageUrl).filter((u4) => u4 !== null);
    if (images.length) return { video: null, images, sound: parseSound(v4.music), duration: number(v4.music?.duration) };
    const video = v4.video;
    const url = firstUrl(video?.playAddr, video?.bitrateInfo?.[0]?.PlayAddr?.UrlList);
    if (!url) return null;
    const sound = parseSound(v4.music);
    return {
      video: { url, width: number(video.width) || null, height: number(video.height) || null },
      images: [],
      sound,
      duration: number(video.duration) || null
    };
  }
  var base = (category, id) => ({
    key: `${category}:${id}`,
    source: category,
    category,
    id,
    kind: "video",
    title: "",
    text: "",
    createdAt: 0,
    author: null,
    link: null,
    cover: null,
    media: null,
    videoId: null,
    rank: 0,
    relation: null,
    mine: true,
    unavailable: false,
    ref: {}
  });
  function parseVideo(category, v4) {
    const id = text(v4?.id);
    if (!id) return null;
    const author = parsePerson(typeof v4.author === "object" ? v4.author : { uniqueId: v4.author });
    const photo = !!v4.imagePost;
    const media = parseMedia(v4);
    return {
      ...base(category, id),
      kind: photo ? "photo" : "video",
      text: text(v4.desc) || text(v4.imagePost?.title),
      createdAt: toMs(v4.createTime),
      author,
      link: videoLink(author?.username ?? null, id, photo),
      cover: firstUrl(v4.video?.cover, v4.video?.originCover, v4.video?.dynamicCover) ?? imageUrl(v4.imagePost?.cover ?? {}) ?? media?.images[0] ?? null,
      media,
      videoId: id,
      unavailable: !media,
      ...v4.isPinnedItem ? { pinned: true } : {},
      ref: { authorSecUid: text(v4.author?.secUid) }
    };
  }
  function parseSoundItem(entry) {
    const m5 = entry?.music;
    const id = text(m5?.id);
    if (!m5 || !id) return null;
    const sound = parseSound(m5);
    const title = text(m5.title);
    const author = parsePerson(entry.author) ?? (text(m5.authorName) ? { id: "", name: text(m5.authorName), username: null, avatar: null, verified: false } : null);
    return {
      ...base("sounds", id),
      kind: "sound",
      title,
      author,
      link: soundLink(title, id),
      cover: firstUrl(m5.coverMedium, m5.coverLarge, m5.coverThumb),
      media: sound ? { video: null, images: [], sound, duration: number(m5.duration) } : null,
      unavailable: !sound
    };
  }
  function parseComment(c4, people2) {
    const id = text(c4?.Cid);
    if (!id) return null;
    const videoId = text(c4.GroupId);
    const video = c4.Item ?? {};
    const uid2 = text(video.author?.uid);
    const author = people2.get(uid2) ?? parsePerson(video.author);
    const gone = !!(video.status?.is_delete || video.status?.is_private) || !video.author;
    return {
      ...base("comments", id),
      kind: Number(c4.Level) === 2 ? "reply" : "comment",
      title: text(video.desc),
      text: text(c4.Text),
      createdAt: toMs(c4.CreateTimestamp),
      author,
      link: videoId ? videoLink(author?.username ?? null, videoId, Number(video.aweme_type) === 150) : null,
      cover: firstUrl(video.video?.cover?.url_list),
      videoId: videoId && !gone ? videoId : null,
      unavailable: gone
    };
  }
  var RELATIONS = { 0: "none", 1: "iFollow", 2: "mutual", 6: "followsMe" };
  function parsePersonItem(category, entry) {
    const u4 = entry?.user;
    const person = parsePerson(u4);
    if (!u4 || !person?.id) return null;
    return {
      ...base(category, person.id),
      kind: "person",
      text: text(u4.signature),
      author: person,
      link: person.username ? profileLink(person.username) : null,
      relation: RELATIONS[number(u4.relation) ?? -1] ?? null,
      ref: { secUid: text(u4.secUid) }
    };
  }
  function parseDraft(d4) {
    const id = text(d4?.draft_id);
    if (!id) return null;
    const photo = Number(d4.draft_type) === 2;
    const url = safeUrl(d4.play_url);
    const cover = safeUrl(d4.cover_url);
    return {
      ...base("drafts", id),
      kind: photo ? "photo" : "video",
      title: text(d4.title),
      text: text(d4.caption),
      createdAt: toMs(d4.update_time),
      cover,
      media: url && !photo ? { video: { url, width: null, height: null }, images: [], sound: null, duration: number(d4.duration) || null } : photo && cover ? { video: null, images: [cover], sound: null, duration: null } : null,
      unavailable: !url && !cover
    };
  }

  // src/platform/lists.ts
  var array = (v4) => Array.isArray(v4) ? v4 : [];
  var present = (xs) => xs.filter((x4) => x4 !== null);
  var more = (v4) => v4 === true || v4 === 1 || v4 === "1";
  var total = (v4) => typeof v4 === "number" && v4 >= 0 ? v4 : null;
  function rows(reply, key, hasMore) {
    const list = reply[key];
    if (Array.isArray(list)) return list;
    if (more(hasMore)) throw new CleanError("retry", "EMPTY", "EMPTY");
    return [];
  }
  var nextOf = (hasMore, cursor) => more(hasMore) && (typeof cursor === "string" || typeof cursor === "number") && String(cursor) !== "" ? String(cursor) : null;
  var stillThere = (d4) => !(Number(d4.expire_time) > 0) || Number(d4.expire_time) > Date.now();
  var placed = (items, cursor, next2) => items.map((i4) => ({ ...i4, ref: { ...i4.ref, cursor, until: next2 ?? "" } }));
  var videoList = (category, url, remove, positions = false) => ({
    positions,
    async read(ctx, cursor, signal) {
      const r4 = await ctx.client.get(url, { secUid: ctx.me.secUid, count: 30, cursor, coverFormat: 2 }, signal);
      const next2 = nextOf(r4.hasMore, r4.cursor);
      return { items: placed(present(rows(r4, "itemList", r4.hasMore).map((v4) => parseVideo(category, v4))), cursor, next2), next: next2, total: total(r4.total) };
    },
    remove
  });
  var REFUSALS = 3;
  var PROOFS = 3;
  var CHECK_EVERY = 10;
  var LOOKS = [800, 2e3, 4e3, 8e3];
  var pause = (ctx, ms) => (ctx.sleep ?? sleep)(ms);
  async function listed(list, ctx, items) {
    const shown = /* @__PURE__ */ new Set();
    const pages = new Map(items.map((i4) => [`${i4.ref.cursor}-${i4.ref.until}`, i4.ref]));
    for (const { cursor: start2, until } of pages.values()) {
      for (let cursor = start2 ?? "0"; ; ) {
        const page = await list.read(ctx, cursor);
        for (const i4 of page.items) shown.add(i4.id);
        if (items.every((i4) => shown.has(i4.id))) return items;
        if (page.next === null || page.next === cursor || until && Number(page.next) <= Number(until)) break;
        cursor = page.next;
      }
    }
    return items.filter((i4) => shown.has(i4.id));
  }
  var isListed = async (list, ctx, item) => (await listed(list, ctx, [item])).length > 0;
  async function staying(list, ctx, items) {
    let left = items;
    for (const wait of LOOKS) {
      await pause(ctx, wait);
      left = await listed(list, ctx, left);
      if (!left.length) break;
    }
    return left;
  }
  async function stays(category, ctx, item) {
    const { doubts } = trialOf(ctx, category);
    doubts.add(item.id);
    try {
      const left = await staying(LISTS[category], ctx, [item]);
      doubts.delete(item.id);
      return left.length > 0;
    } catch (err) {
      const e4 = toCleanError(err);
      e4.unsure = true;
      throw e4;
    }
  }
  function trialOf(ctx, category) {
    const trial = ctx.trials.get(category) ?? { proofs: 0, unchecked: [], accepted: /* @__PURE__ */ new Map(), doubts: /* @__PURE__ */ new Set(), refused: 0, held: /* @__PURE__ */ new Map() };
    ctx.trials.set(category, trial);
    return trial;
  }
  function notListed(trial, item) {
    const accepted = trial.accepted.delete(item.id);
    if (accepted) trial.refused = 0;
    if (!trial.doubts.delete(item.id) && !accepted) throw new CleanError("gone", "GONE", "GONE");
  }
  var unanswered = (e4) => /^(TIMEOUT|NETWORK|EMPTY|NO_STATUS|HTTP [235]\d\d)$/.test(e4.status ?? "");
  var unheard = (err) => err instanceof CleanError && err.kind === "retry" && /^(EMPTY|HTTP 4\d\d)$/.test(err.status ?? "");
  async function sendTwice(ctx, send) {
    try {
      return void await send();
    } catch (err) {
      if (!unheard(err)) throw err;
    }
    await pause(ctx, 2e3);
    try {
      await send();
    } catch (err) {
      const e4 = unheard(err) ? new CleanError("denied", "INVALID", "INVALID") : toCleanError(err);
      e4.unsure = true;
      throw e4;
    }
  }
  async function ask(trial, item, send) {
    try {
      await send();
    } catch (err) {
      if (err instanceof CleanError && (err.unsure || unanswered(err))) trial.doubts.add(item.id);
      throw err;
    }
  }
  async function removeWith(category, ctx, item, forms) {
    const trial = trialOf(ctx, category);
    try {
      const look2 = trial.works === void 0 || trial.proofs < PROOFS || trial.doubts.has(item.id);
      if (look2) return await removeAndLook(category, ctx, trial, item, forms);
      await ask(trial, item, forms[trial.works]);
      trial.unchecked.push(item);
    } catch (err) {
      if (err instanceof CleanError && (trial.accepted.has(item.id) || trial.doubts.has(item.id))) err.unsure = true;
      throw err;
    }
  }
  async function removeAndLook(category, ctx, trial, item, forms) {
    const list = LISTS[category];
    if (!await isListed(list, ctx, item)) return notListed(trial, item);
    const order = trial.works !== void 0 ? [trial.works] : forms.map((_5, i4) => i4).sort((a5, b3) => Number(b3 === trial.likely) - Number(a5 === trial.likely));
    const { forms: accepted } = trial.accepted.get(item.id) ?? { forms: /* @__PURE__ */ new Set() };
    let refusal = null;
    let said = false;
    for (const form2 of order) {
      try {
        await ask(trial, item, trial.works === void 0 ? () => sendTwice(ctx, forms[form2]) : forms[form2]);
      } catch (err) {
        if (!(err instanceof CleanError) || err.kind !== "denied") throw err;
        refusal = err;
        continue;
      }
      said = true;
      accepted.add(form2);
      trial.accepted.set(item.id, { item, forms: accepted });
      if ((await staying(list, ctx, [item])).length) continue;
      const doubt = trial.doubts.delete(item.id);
      trial.accepted.delete(item.id);
      trial.refused = 0;
      if (accepted.size > 1 || doubt) trial.likely = form2;
      else if (trial.works === form2) trial.proofs++;
      else Object.assign(trial, { works: form2, proofs: 1 });
      return;
    }
    if (said) return distrust(trial, new CleanError("denied", "NOT_REMOVED", "NOT_REMOVED"));
    if (trial.doubts.has(item.id)) {
      if (!await stays(category, ctx, item)) return;
      refusal.unsure = false;
    }
    if (trial.works === void 0) trial.refused++;
    throw refusal;
  }
  function distrust(trial, why) {
    Object.assign(trial, { likely: trial.works ?? trial.likely, works: void 0, proofs: 0 });
    trial.refused++;
    throw why;
  }
  async function recheck(category, ctx, all) {
    const trial = trialOf(ctx, category);
    const items = trial.unchecked;
    if (!items.length || !all && items.length < CHECK_EVERY) return [];
    try {
      const left = await staying(LISTS[category], ctx, items);
      trial.unchecked = [];
      if (left.length) {
        const forms = new Set(trial.works === void 0 ? [] : [trial.works]);
        for (const item of left) trial.accepted.set(item.id, { item, forms });
        Object.assign(trial, { likely: trial.works, works: void 0, proofs: 0 });
      }
      return left;
    } catch (err) {
      if (all) trial.unchecked = [];
      throw err;
    }
  }
  async function leftSince(category, ctx, trial) {
    for (const { item } of [...trial.accepted.values()].slice(-REFUSALS)) {
      if (await isListed(LISTS[category], ctx, item)) continue;
      trial.accepted.delete(item.id);
      return true;
    }
    return false;
  }
  var setBlocked = (ctx, item, type, patience) => ctx.client.post("/api/user/block/", { sec_user_id: item.ref.secUid, block_type: type, source: 3 }, void 0, patience);
  async function unblock(ctx, item, held) {
    const trial = trialOf(ctx, "followers");
    trial.held.set(item.id, held);
    for (let attempt = 1; ; attempt++) {
      try {
        await setBlocked(ctx, item, 0);
        break;
      } catch {
        if (attempt >= 3) throw new CleanError("fatal", held, held);
        await pause(ctx, 3e3 * attempt);
      }
    }
    trial.held.delete(item.id);
  }
  async function blockAndUnblock(ctx, item) {
    const trial = trialOf(ctx, "followers");
    let doubt = null;
    try {
      await setBlocked(ctx, item, 1, 3);
    } catch (err) {
      doubt = toCleanError(err);
      if (!unanswered(doubt)) throw doubt;
      await pause(ctx, 3e3);
    }
    ctx.blocks.add(item.id);
    trial.accepted.delete(item.id);
    await unblock(ctx, item, doubt ? "MAYBE_BLOCKED" : "STILL_BLOCKED");
    if (!doubt) return;
    if (doubt.status === "TIMEOUT") {
      trial.held.set(item.id, "MAYBE_BLOCKED");
      throw new CleanError("fatal", "MAYBE_BLOCKED", "MAYBE_BLOCKED");
    }
    if (!await stays("followers", ctx, item)) return;
    ctx.blocks.delete(item.id);
    throw doubt;
  }
  var people = (category, scene, remove) => ({
    async read(ctx, cursor, signal) {
      const r4 = await ctx.client.get("/api/user/list/", { scene, maxCursor: 0, minCursor: cursor, count: 30, secUid: ctx.me.secUid }, signal);
      const next2 = nextOf(r4.hasMore, r4.minCursor);
      return { items: placed(present(rows(r4, "userList", r4.hasMore).map((u4) => parsePersonItem(category, u4))), cursor, next2), next: next2, total: total(r4.total) };
    },
    remove
  });
  async function peopleById(client, ids, signal) {
    const wanted = [...new Set(ids.filter((id) => /^\d+$/.test(id)))];
    const found = /* @__PURE__ */ new Map();
    if (!wanted.length) return found;
    const r4 = await client.get("/api/im/multi_user/", { aid: 1988, uids: wanted.join(",") }, signal);
    for (const [id, u4] of Object.entries(r4.userMap ?? {})) {
      const p4 = parsePerson({ ...u4, id });
      if (p4) found.set(id, p4);
    }
    return found;
  }
  var LISTS = {
    // site
    reposts: videoList("reposts", "/api/repost/item_list/", (ctx, i4) => ctx.client.post("/tiktok/v1/upvote/delete", { item_id: i4.id }).then(() => void 0), true),
    // site (2: take out of the favourites)
    favorites: videoList("favorites", "/api/user/collect/item_list/", (ctx, i4) => ctx.client.post("/api/item/collect/", { aid: 1988, itemId: i4.id, action: 2, secUid: i4.ref.authorSecUid }).then(() => void 0)),
    // site (0: unlike)
    likes: videoList("likes", "/api/favorite/item_list/", (ctx, i4) => ctx.client.post("/api/commit/item/digg/", { aweme_id: i4.id, channel_id: 0, type: 0 }).then(() => void 0)),
    sounds: {
      async read(ctx, cursor, signal) {
        const r4 = await ctx.client.get("/api/user/collect/music_list/", { secUid: ctx.me.secUid, count: 30, cursor, coverFormat: 2 }, signal);
        const next2 = nextOf(r4.hasMore, r4.cursor);
        return { items: placed(present(rows(r4, "musicList", r4.hasMore).map(parseSoundItem)), cursor, next2), next: next2, total: total(r4.total) };
      },
      // No button on the web: same shape as the favourite videos.
      remove: (ctx, i4) => removeWith("sounds", ctx, i4, [2, 0].map((action) => () => ctx.client.post("/api/music/collect/", { aid: 1988, musicId: i4.id, action })))
    },
    comments: {
      positions: true,
      async read(ctx, cursor, signal) {
        const r4 = await ctx.client.get("/tiktok/comment/history/list/v1/", { offset: cursor, count: 20 }, signal);
        const list = rows(r4, "comment_list", r4.has_more);
        const who = await peopleById(ctx.client, list.map((c4) => String(c4.Item?.author?.uid ?? "")), signal).catch((err) => {
          if (signal?.aborted) throw err;
          return /* @__PURE__ */ new Map();
        });
        return { items: present(list.map((c4) => parseComment(c4, who))), next: nextOf(r4.has_more, r4.offset), total: null };
      },
      // site
      remove: (ctx, i4) => ctx.client.post("/api/comment/delete/", { cid: i4.id }).then(() => void 0)
    },
    // site
    posts: videoList("posts", "/api/post/item_list/", (ctx, i4) => ctx.client.post("/api/aweme/delete/", { aweme_id: i4.id, target: i4.id, tt_csrf_token: ctx.client.csrfToken }).then(() => void 0)),
    drafts: {
      // Not known for sure: harmless if they turn out to be dates.
      positions: true,
      async read(ctx, cursor, signal) {
        const r4 = await ctx.client.get("/tiktok/creator/draft/list/v1/", { cursor, count: 20 }, signal);
        return {
          items: present(array(r4.drafts).filter(stillThere).map(parseDraft)),
          next: nextOf(r4.has_more, r4.cursor),
          total: total(r4.total_count)
        };
      },
      // site (TikTok Studio)
      remove: (ctx, i4) => ctx.client.post("/tiktok/creator/draft/delete/v1/", { draft_id: i4.id }, { draft_id: i4.id }).then(() => void 0)
    },
    // site (type 0: unfollow)
    following: people("following", 21, (ctx, i4) => ctx.client.post("/api/commit/follow/user/", {
      type: 0,
      action_type: 0,
      user_id: i4.id,
      sec_user_id: i4.ref.secUid,
      from: 18,
      channel_id: 0,
      from_pre: 0,
      fromWeb: 1
    }).then(() => void 0)),
    // No button on the web either.
    followers: people("followers", 67, async (ctx, i4) => {
      const trial = trialOf(ctx, "followers");
      const held = trial.held.get(i4.id);
      if (held) {
        await unblock(ctx, i4, held);
        i4 = { ...i4, ref: { ...i4.ref, cursor: "0" } };
        if (!await stays("followers", ctx, i4)) return;
      }
      if (ctx.blockFollowers && trial.refused >= REFUSALS && await leftSince("followers", ctx, trial)) trial.refused = 0;
      if (!ctx.blockFollowers || trial.refused < REFUSALS) {
        try {
          return await removeWith("followers", ctx, i4, [
            () => ctx.client.post("/api/commit/remove/", { user_id: i4.id, sec_user_id: i4.ref.secUid })
          ]);
        } catch (err) {
          if (!(err instanceof CleanError) || err.kind !== "denied" || trial.accepted.has(i4.id)) throw err;
          if (!ctx.blockFollowers) throw trial.works === void 0 && !err.unsure ? new CleanError("denied", "NO_FOLLOWER_REMOVAL", "NO_FOLLOWER_REMOVAL") : err;
        }
      }
      if (trial.doubts.has(i4.id)) {
        if (!await stays("followers", ctx, i4)) return;
      } else if (!await isListed(LISTS.followers, ctx, i4)) {
        return notListed(trial, i4);
      }
      await blockAndUnblock(ctx, i4);
    })
  };

  // src/platform/messages.ts
  function messageFinder() {
    const find = moduleFinder('"coreInstance"', "instanceCount");
    let registry = null;
    return (req) => {
      if (!registry) {
        for (const value of find(req)) {
          const instance = typeof value === "function" ? value.Instance : void 0;
          if (instance?.services instanceof Map) registry = instance;
        }
      }
      for (const services of registry?.services.values() ?? []) {
        const get = (name) => services.get(name);
        const core = get("coreInstance");
        const conversations = get("conversationManager");
        const messages = get("messageManager");
        const api = get("coreApi");
        const extension = get("extensionApi");
        if (core && conversations && messages && api && extension) return { core, conversations, messages, api, extension };
      }
      return null;
    };
  }
  function readContent(type, content) {
    let c4 = {};
    try {
      c4 = JSON.parse(content ?? "") ?? {};
    } catch {
    }
    if (type === 7) return { text: typeof c4.text === "string" ? c4.text : "", videoId: null };
    const id = String(c4.itemId ?? "");
    return { text: typeof c4.content_name === "string" ? c4.content_name : "", videoId: /^\d{8,25}$/.test(id) ? id : null };
  }
  var NOTICE = 1;
  function toMessageItem(m5, source2, people2, me) {
    if (!m5.serverId || m5.serverId === "0" || m5.isRecalled || m5.visible === false || m5.type === NOTICE) return null;
    const { text: text2, videoId } = readContent(m5.type, m5.content);
    const mine = !!m5.isFromMe;
    return {
      key: `${source2}:${m5.serverId}`,
      source: source2,
      category: "messages",
      id: m5.serverId,
      kind: "message",
      title: "",
      text: text2,
      createdAt: m5.createdAt ? new Date(m5.createdAt).getTime() || 0 : 0,
      author: mine ? me : people2.get(m5.sender ?? "") ?? null,
      link: null,
      cover: null,
      media: null,
      videoId,
      rank: 0,
      relation: null,
      mine,
      unavailable: false,
      ref: { conversationId: m5.conversationId, type: String(m5.type ?? "") }
    };
  }
  var SESSION2 = [1, 100, 200005, 1007];
  var PASSING = [-1, 6, 16, 500];
  var NETWORK = 1008;
  var TOO_MANY = 429;
  function messageError(err) {
    if (err instanceof CleanError) return err;
    const e4 = err ?? {};
    const answer = e4.args?.resp?.status_code;
    const is = (codes) => codes.includes(answer ?? NaN) || codes.includes(e4.type ?? NaN);
    if (is([NETWORK])) return new CleanError("retry", "NETWORK", "NETWORK");
    if (is([TOO_MANY])) return new CleanError("retry", "TOO_OFTEN", "TOO_OFTEN");
    if (is(SESSION2)) return new CleanError("session", "SESSION", "SESSION");
    const code = answer ?? e4.type;
    const text2 = `${(e4.args?.resp?.error_desc || (typeof e4.message === "string" ? e4.message : "") || "error").slice(0, 120)}${code !== void 0 ? ` (${code})` : ""}`;
    const error = new CleanError(is(PASSING) ? "retry" : answer ? "denied" : "fatal", text2, String(code ?? ""));
    error.unsure = is(PASSING);
    return error;
  }
  var acceptedAnyway = (err) => err?.args?.resp?.status_code === 0;
  var chatShown = () => location.pathname.startsWith("/messages") || !!document.querySelector('[data-e2e="dm-new-message-list"]');
  var Messages = class {
    constructor(services, whoIs, me) {
      this.services = services;
      this.whoIs = whoIs;
      this.me = me;
    }
    services;
    whoIs;
    me;
    /** TikTok has loaded its messages (the user opened them). */
    get ready() {
      return !!this.services();
    }
    conversation(id) {
      return id ? this.services()?.conversations.getConversationArray().find((c4) => c4.id === id) ?? null : null;
    }
    open() {
      return this.conversation(this.services()?.conversations.activeConversationId);
    }
    /** The conversation open in TikTok right now. */
    openId() {
      return this.open()?.id ?? null;
    }
    /** …with the name of the group or of the other person. */
    async openSource() {
      const c4 = this.open();
      if (!c4) return null;
      const id = `messages:${c4.id}`;
      if (c4.isGroupChat) return { id, category: "messages", name: c4.coreInfo?.name || null };
      const other = c4.toParticipantUserId ?? "";
      const p4 = (await this.whoIs([other]).catch(() => null))?.get(other);
      return { id, category: "messages", name: p4 ? p4.name || p4.username : null, username: p4?.username ?? null };
    }
    find(source2) {
      const services = this.services();
      const conv = this.conversation(source2.id.slice("messages:".length));
      if (!services || !conv) throw new CleanError("denied", "NO_CONVERSATION", "NO_CONVERSATION");
      return { services, conv };
    }
    async older({ services, conv }) {
      try {
        return (await services.core.getMessagesByConversation({ conversation: conv, limit: 20 })).messages ?? [];
      } catch (err) {
        throw messageError(err);
      }
    }
    /** Where a conversation stands: the date of its latest message. */
    async mark(source2) {
      const found = this.find(source2);
      const { conv } = found;
      const shown = [...conv.getMessageList()];
      if (!shown.length && conv.hasMoreMessages !== false) shown.push(...await this.older(found));
      const ids = new Set(shown.flatMap((m5) => m5.serverId ?? []));
      if (!shown.length && conv.hasMoreMessages === false) return { at: -1, ids };
      return { at: shown.reduce((latest, m5) => Math.max(latest, Number(m5.createdAt ?? 0)), 0) || Date.now(), ids };
    }
    async scan(source2, onPage, between, signal, since = null) {
      const found = this.find(source2);
      const { conv } = found;
      const seen = /* @__PURE__ */ new Set();
      let rank = 0;
      let mark = since;
      const give = async (raw) => {
        const fresh = raw.filter((m5) => m5.serverId && !seen.has(m5.serverId) && seen.add(m5.serverId)).filter((m5) => !mark || !addedSince(mark, m5.serverId, Number(m5.createdAt ?? 0)));
        fresh.sort((a5, b3) => Number(b3.createdAt ?? 0) - Number(a5.createdAt ?? 0));
        const latest = Number(fresh[0]?.createdAt ?? 0);
        if (latest) mark ??= { at: latest, ids: /* @__PURE__ */ new Set() };
        const people2 = await this.whoIs(fresh.filter((m5) => !m5.isFromMe).map((m5) => m5.sender ?? ""), signal).catch(() => /* @__PURE__ */ new Map());
        if (signal.aborted) throw new AbortedError();
        await onPage(fresh.flatMap((m5) => {
          const item = toMessageItem(m5, source2.id, people2, this.me());
          return item ? [{ ...item, rank: rank++ }] : [];
        }));
        return fresh.length;
      };
      await give([...conv.getMessageList()]);
      for (let empty = 0; empty < 3; ) {
        let older = [];
        const more2 = conv.hasMoreMessages !== false;
        if (more2) {
          await between();
          if (signal.aborted) throw new AbortedError();
          older = await this.older(found);
        }
        if (await give([...conv.getMessageList(), ...older])) empty = 0;
        else if (!more2) return;
        else empty++;
      }
    }
    refOf(item) {
      const services = this.services();
      const conv = this.conversation(item.ref.conversationId);
      const long = conv?.lastMessageIndex?.constructor;
      if (!services || !conv || !long?.fromString) throw new CleanError("denied", "NO_CONVERSATION", "NO_CONVERSATION");
      return {
        services,
        ref: {
          conversationId: conv.id,
          conversationShortId: long.fromString(String(conv.shortId)),
          conversationType: conv.type,
          serverId: long.fromString(item.id),
          inboxType: conv.inboxType
        }
      };
    }
    /**
     * recall: asks TikTok to remove the message for everyone, and says so when it refuses. remove:
     * what TikTok's own "Delete for you" does.
     */
    async act(item, action, orForMe) {
      const { services, ref } = this.refOf(item);
      if (action === "recall") {
        try {
          await services.api.RecallMessage(ref).catch((err) => {
            if (!acceptedAnyway(err)) throw err;
          });
          try {
            services.messages.markRecalled(item.ref.conversationId, item.id);
          } catch {
          }
          return "recall";
        } catch (err) {
          const e4 = messageError(err);
          if (e4.kind !== "denied" || !orForMe) throw e4.kind === "denied" ? new CleanError("denied", `RECALL_REFUSED ${e4.message}`, "RECALL_REFUSED") : e4;
        }
      }
      try {
        await services.extension.DeleteMessage(ref);
      } catch (err) {
        if (!acceptedAnyway(err)) throw messageError(err);
      }
      try {
        services.messages.delete(item.ref.conversationId, item.id);
      } catch {
      }
      return "remove";
    }
  };

  // src/platform/tiktok.ts
  function accountInPage(doc) {
    try {
      const data = JSON.parse(doc.getElementById("__UNIVERSAL_DATA_FOR_REHYDRATION__")?.textContent ?? "null");
      return data?.__DEFAULT_SCOPE__?.["webapp.app-context"]?.user ?? null;
    } catch {
      return null;
    }
  }
  function toAccount(u4) {
    if (!u4?.uid || !u4.secUid) return null;
    return {
      id: String(u4.uid),
      secUid: u4.secUid,
      username: u4.uniqueId ?? "",
      displayName: u4.nickName || u4.uniqueId || "",
      avatarUrl: u4.avatarUri?.map(safeUrl).find((x4) => x4) ?? null
    };
  }
  function captchaShown(doc = document) {
    for (const el of doc.querySelectorAll('[class*="captcha" i], [id*="captcha" i]')) {
      const box = el.getBoundingClientRect();
      if (box.width > 80 && box.height > 80 && getComputedStyle(el).visibility !== "hidden") return true;
    }
    return false;
  }
  var PAGE_RETRIES = [2e3, 6e3, 2e4];
  var QUIET_PASSES = 2;
  var LINGER = 5 * 6e4;
  var positionOf = (cursor) => /^\d{1,9}$/.test(cursor) ? Number(cursor) : null;
  var newestFirst = (items) => items.every((x4, k4) => k4 === 0 || x4.createdAt <= items[k4 - 1].createdAt);
  function pinnedAtTop(items) {
    const pinned = new Set(items.filter((i4) => i4.pinned).map((i4) => i4.id));
    for (let k4 = 0; k4 < items.length - 1; k4++) {
      if (pinned.has(items[k4].id)) continue;
      if (!items.slice(k4 + 1).some((i4) => i4.createdAt > items[k4].createdAt)) break;
      pinned.add(items[k4].id);
    }
    return pinned;
  }
  function markOf(category, { items, next: next2 }, pinned) {
    const ids = new Set(items.map((i4) => i4.id));
    if (!items.length && next2 === null) return { at: -1, ids };
    const now = Date.now();
    const dates = items.map((i4) => i4.createdAt).filter((at) => category !== "posts" || at <= now);
    const latest = Math.max(0, ...dates);
    const told = latest > 0 && category !== "drafts" && newestFirst(items.filter((i4) => !pinned?.has(i4.id)));
    return { at: told ? latest : Math.max(now, latest), ids };
  }
  var TikTokBridge = class {
    constructor(http, me, deps = {}) {
      this.me = me;
      this.sleep = deps.sleep ?? sleep;
      this.isBlocked = deps.blocked ?? (() => false);
      this.client = new Client(http, this.isBlocked, deps.requestTimeout);
      this.messages = new Messages(deps.messageServices ?? (() => null), (ids, signal) => this.whoIs(ids, signal), () => ({
        id: me.id,
        name: me.displayName,
        username: me.username,
        avatar: me.avatarUrl,
        verified: false
      }));
    }
    me;
    options = { recallOrForMe: false, blockFollowers: false };
    /** Followers (their id) a block was sent for: my own follow may have ended with theirs. */
    blocks = /* @__PURE__ */ new Set();
    messages;
    client;
    sleep;
    isBlocked;
    trials = /* @__PURE__ */ new Map();
    /** A removal is on its way, checks included. Each request has its own limit: the whole has none. */
    removing = false;
    /** Removals sent to each list, whatever came out of them. */
    sent = /* @__PURE__ */ new Map();
    /** What was removed, and when: TikTok may go on showing it for a while. */
    removed = /* @__PURE__ */ new Map();
    people = /* @__PURE__ */ new Map();
    account() {
      return this.me;
    }
    /** The account TikTok's client uses right now: null once logged out. */
    liveUser() {
      return this.client.user;
    }
    blocked() {
      return this.removing || this.isBlocked();
    }
    get context() {
      return {
        client: this.client,
        me: this.me,
        trials: this.trials,
        blockFollowers: this.options.blockFollowers,
        blocks: this.blocks,
        sleep: this.sleep
      };
    }
    /** Removed a moment ago, and still in TikTok's answers. */
    lingers(item) {
      return Date.now() - (this.removed.get(item.key) ?? -Infinity) < LINGER;
    }
    async whoIs(ids, signal) {
      const missing = ids.filter((id) => id && !this.people.has(id));
      if (missing.length) for (const [id, p4] of await peopleById(this.client, missing, signal)) this.people.set(id, p4);
      return this.people;
    }
    /** How many items a list holds, from its first page. */
    async count(category, signal) {
      const page = await LISTS[category].read(this.context, "0", signal);
      if (page.total !== null && (page.total > 0 || !page.items.length)) return { n: page.total, more: false };
      return { n: page.items.length, more: page.next !== null };
    }
    // ---- reading ----
    /** Only for what nobody can put back: what the user writes or posts during a run must not go with the rest. */
    async mark(source2, signal) {
      if (source2.category === "messages") return this.messages.mark(source2);
      if (!IRREVERSIBLE.includes(source2.category)) return null;
      const page = await this.readPage(source2.category, "0", signal);
      return markOf(source2.category, page, source2.category === "posts" ? pinnedAtTop(page.items) : null);
    }
    async scan(source2, onPage, between, signal, since = null) {
      if (source2.category === "messages") return this.messages.scan(source2, onPage, between, signal, since);
      const category = source2.category;
      const list = LISTS[category];
      const seen = /* @__PURE__ */ new Set();
      const sent = () => this.sent.get(category) ?? 0;
      let mark = since ?? (IRREVERSIBLE.includes(category) ? void 0 : null);
      for (let quiet = 0; quiet < QUIET_PASSES; ) {
        const sentAtStart = sent();
        const seenAtStart = seen.size;
        const listed2 = /* @__PURE__ */ new Set();
        let lingering = false;
        let cursor = "0";
        for (; ; ) {
          const sentBefore = sent();
          const page = await this.readPage(category, cursor, signal);
          const pinned = category === "posts" && cursor === "0" ? pinnedAtTop(page.items) : null;
          if (mark === void 0) mark = markOf(category, page, pinned);
          const fresh = [];
          let place = (list.positions ? positionOf(cursor) : null) ?? Infinity;
          for (const item of page.items) {
            if (this.lingers(item)) {
              lingering = true;
              continue;
            }
            const rank = Math.min(listed2.size, place++);
            const isPinned = item.pinned || pinned?.has(item.id);
            if (!isPinned) listed2.add(item.id);
            if (seen.has(item.id)) continue;
            seen.add(item.id);
            if (mark && addedSince(mark, item.id, item.createdAt)) continue;
            fresh.push({ ...item, rank, ...isPinned ? { pinned: true } : {} });
          }
          await onPage(fresh);
          if (page.next === null || page.next === cursor) break;
          await between();
          throwIfAborted(signal);
          const next2 = list.positions ? positionOf(page.next) : null;
          cursor = next2 === null ? page.next : String(Math.max(0, next2 - (sent() - sentBefore)));
        }
        if (!list.positions || sent() === sentAtStart && !lingering) return;
        quiet = seen.size > seenAtStart ? 0 : quiet + 1;
        await between();
        throwIfAborted(signal);
      }
    }
    async readPage(category, cursor, signal) {
      for (let attempt = 0; ; attempt++) {
        try {
          return await LISTS[category].read(this.context, cursor, signal);
        } catch (err) {
          if (!(err instanceof CleanError) || err.kind !== "retry" || attempt >= PAGE_RETRIES.length) throw err;
          await this.sleep(PAGE_RETRIES[attempt], signal);
        }
      }
    }
    // ---- removing ----
    async act(item, action) {
      this.sent.set(item.category, (this.sent.get(item.category) ?? 0) + 1);
      if (item.category === "messages") return this.messages.act(item, action, this.options.recallOrForMe);
      this.removing = true;
      try {
        await LISTS[item.category].remove(this.context, item);
      } finally {
        this.removing = false;
      }
      this.removed.set(item.key, Date.now());
      return "remove";
    }
    async recheck(all) {
      const back = [];
      let unread = false;
      for (const category of this.trials.keys()) {
        try {
          back.push(...await recheck(category, this.context, all));
        } catch {
          unread = true;
        }
      }
      for (const item of back) this.removed.delete(item.key);
      return { back, unread };
    }
    // ---- playing ----
    /** Fresh addresses to play an item: asked for when there are none yet, or when they expired. */
    async media(item, signal) {
      if (item.category === "sounds") {
        const r5 = await this.client.get("/api/music/detail/", { musicId: item.id, language: "en" }, signal);
        const info = r5.musicInfo;
        return info ? parseSoundItem(info)?.media ?? null : null;
      }
      if (!item.videoId) return null;
      const r4 = await this.client.get("/api/item/detail/", { itemId: item.videoId }, signal);
      const struct = r4.itemInfo?.itemStruct;
      return struct ? parseMedia(struct) : null;
    }
  };
  async function connect(signal, problem, deps = {}) {
    const root = deps.root ?? window;
    const doc = deps.doc ?? document;
    const sleep2 = deps.sleep ?? sleep;
    const every = deps.every ?? 700;
    let req = null;
    requestWebpack(root, (r4) => req = r4);
    const findHttp = httpFinder();
    const findMessages = messageFinder();
    let http = null;
    for (let waited = 0; !signal.aborted; waited += every) {
      if (req) http ??= findHttp(req);
      const me = toAccount(http?.appContext?.user ?? accountInPage(doc));
      if (http?.appContext && me) {
        return new TikTokBridge(http, me, { ...deps, messageServices: deps.messageServices ?? (() => req ? findMessages(req) : null) });
      }
      if (http?.appContext && !me) problem("loggedOut");
      else if (waited >= (deps.giveUpAfter ?? 3e4)) problem("unsupported");
      try {
        await sleep2(every, signal);
      } catch (err) {
        if (err instanceof AbortedError) return null;
        throw err;
      }
    }
    return null;
  }

  // src/ui/constants.ts
  var VERSION = true ? "1.0.1" : "dev";
  var APP_NAME = "Untiktok";
  var AUTHOR = "FroZn";
  var BRAND = `${APP_NAME} by ${AUTHOR}`;
  var REPO_URL = "https://github.com/FroZnito/Untiktok";
  var SHORTCUT_LABEL = "Alt + Shift + U";
  var isShortcut = (e4) => e4.altKey && e4.shiftKey && !e4.ctrlKey && !e4.metaKey && e4.code === "KeyU";

  // src/ui/state.ts
  var SPEED_PRESETS = {
    safe: { actionDelay: 3e3, pageDelay: 1200 },
    balanced: { actionDelay: 1500, pageDelay: 600 },
    fast: { actionDelay: 800, pageDelay: 350 }
  };
  var defaultSettings = {
    lang: "auto",
    theme: "auto",
    fab: true,
    // On the right, above TikTok's own buttons: like, share, next video, volume.
    fabX: 1,
    fabY: 0.22,
    speed: "balanced",
    actionDelay: SPEED_PRESETS.balanced.actionDelay,
    pageDelay: SPEED_PRESETS.balanced.pageDelay,
    adaptive: true,
    maxAttempts: 3,
    cooldownEvery: 200,
    cooldownMinutes: 2,
    confirm: true,
    privacy: false,
    archive: true,
    // Off until asked for: turning it on asks the browser's permission.
    notify: false,
    sound: true,
    autoplay: true,
    volume: 0.5,
    muted: false
  };
  var settings = y3(defaultSettings);
  var updateSettings = (patch) => settings.value = { ...settings.value, ...patch };
  var resetSettings = () => settings.value = { ...defaultSettings };
  var MIN_W = 440;
  var MIN_H = 380;
  function defaultRect() {
    if (window.innerWidth < 320 || window.innerHeight < 240) return { x: 40, y: 40, w: 900, h: 680 };
    const w4 = Math.min(900, window.innerWidth - 32);
    const h4 = Math.min(680, window.innerHeight - 48);
    return { x: Math.max(16, window.innerWidth - w4 - 24), y: 24, w: w4, h: h4 };
  }
  function clampRect(r4) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw < 320 || vh < 240) return r4;
    const w4 = Math.max(Math.min(MIN_W, vw - 16), Math.min(r4.w, vw - 16));
    const h4 = Math.max(Math.min(MIN_H, vh - 16), Math.min(r4.h, vh - 16));
    return {
      w: w4,
      h: h4,
      x: Math.min(Math.max(8, r4.x), Math.max(8, vw - w4 - 8)),
      y: Math.min(Math.max(8, r4.y), Math.max(8, vh - h4 - 8))
    };
  }
  var ui = {
    open: y3(false),
    tab: y3("clean"),
    view: y3("form"),
    rect: y3({ x: 0, y: 0, w: 900, h: 680 }),
    filtersOpen: y3(false),
    pageLight: y3(false),
    /** TikTok shows a verification: our window makes room for it. */
    captcha: y3(false),
    /** Preview list: the item shown large, by key. */
    viewing: y3(null)
  };
  var isLight = p3(() => {
    const theme = settings.value.theme;
    return theme === "auto" ? ui.pageLight.value : theme === "light";
  });
  var saveRect = () => save("rect", ui.rect.peek());
  var tiktok = {
    state: y3("detecting"),
    me: y3(null),
    /** How much each list holds. */
    counts: y3({}),
    /** The conversation open in TikTok right now, if any. */
    conversation: y3(null)
  };
  var defaultFormOptions = () => ({ ...defaultOptions(), recallOrForMe: false, blockFollowers: false });
  var form = {
    categories: y3([]),
    options: y3(defaultFormOptions()),
    filter: y3(defaultFilter()),
    mode: y3("manual")
  };
  function toggleCategory(c4) {
    const on = new Set(form.categories.value);
    if (!on.delete(c4)) on.add(c4);
    form.categories.value = CATEGORIES.filter((x4) => on.has(x4));
  }
  var updateOptions = (patch) => form.options.value = { ...form.options.value, ...patch };
  var updateFilter = (patch) => form.filter.value = { ...form.filter.value, ...patch };
  var fieldShown = (field, categories) => categories.some((c4) => applies(field, c4));
  function activeFilterCount(f5, categories) {
    const on = (field, used) => !!used && fieldShown(field, categories);
    return [
      on("content", f5.content.trim()),
      on("format", f5.format !== "all"),
      on("keepAccounts", f5.keepAccounts.trim()),
      on("onlyAccounts", f5.onlyAccounts.trim()),
      on("dates", f5.afterDate || f5.beforeDate),
      on("keepNewest", f5.keepNewest),
      on("people", f5.notMutual),
      on("people", f5.skipVerified)
    ].filter(Boolean).length;
  }
  var listsLeftOut = () => leftOut(form.filter.value, form.categories.value, tiktok.conversation.value);
  var filtersUnused = () => unused(form.filter.value, form.categories.value);
  function dropUnused() {
    const none = defaultFilter();
    const drop = filtersUnused();
    updateFilter({
      ...drop.includes("format") ? { format: none.format } : {},
      ...drop.includes("dates") ? { afterDate: none.afterDate, beforeDate: none.beforeDate } : {},
      ...drop.includes("onlyAccounts") ? { onlyAccounts: none.onlyAccounts } : {}
    });
  }
  var clearFilters = () => form.filter.value = { ...defaultFilter(), whose: form.filter.value.whose };
  var LiveList = class {
    constructor(max = Infinity) {
      this.max = max;
    }
    max;
    items = [];
    version = y3(0);
    push(...xs) {
      this.items.push(...xs);
      if (this.items.length > this.max) this.items.splice(0, this.items.length - this.max);
      this.version.value++;
    }
    set(xs) {
      this.items = xs;
      this.version.value++;
    }
    clear() {
      this.set([]);
    }
    touch() {
      this.version.value++;
    }
  };
  var LiveMap = class {
    map = /* @__PURE__ */ new Map();
    version = y3(0);
    get size() {
      return this.map.size;
    }
    has(key) {
      return this.map.has(key);
    }
    get(key) {
      return this.map.get(key);
    }
    set(key, value) {
      this.map.set(key, value);
      this.version.value++;
    }
    delete(key) {
      if (this.map.delete(key)) this.version.value++;
    }
    clear() {
      this.map.clear();
      this.version.value++;
    }
  };
  var run = {
    status: y3("idle"),
    mode: y3(null),
    stats: y3(null),
    /** What happened to each item, latest last. */
    results: new LiveList(400),
    /** Preview: everything found. */
    found: new LiveList(),
    preview: y3(null),
    /** Preview: keys left unticked. */
    unticked: new LiveMap(),
    /** Manual review: items shown one by one, and where the user is. */
    review: new LiveList(),
    reviewAt: y3(0),
    /** Manual review: decisions already taken, by key. */
    decisions: new LiveMap(),
    /** Manual review: item keys whose action is done / failed, and what was really done. */
    outcomes: new LiveMap(),
    /** What could not be removed: it can be gone through again. */
    failed: new LiveList(),
    halt: y3(null),
    /** What the run works on (a conversation stays the one open when it started). */
    sources: y3([])
  };
  var isActive = p3(() => ["running", "paused", "stopping"].includes(run.status.value));
  var logs = new LiveList(600);
  var toasts = y3([]);
  var ARCHIVE_MAX = 1e5;
  var archive = new LiveList();
  var archiveProblem = y3(null);
  var droppedEarly = /* @__PURE__ */ new Set();
  function mergeArchive(put, drop = []) {
    for (const id of drop) droppedEarly?.add(id);
    const items = archive.items;
    if (put.length + drop.length > 20) {
      const all = new Map(items.map((r4) => [r4.id, r4]));
      for (const r4 of put) all.set(r4.id, r4);
      for (const id of drop) all.delete(id);
      return archive.set([...all.values()].sort((a5, b3) => a5.id < b3.id ? -1 : a5.id > b3.id ? 1 : 0));
    }
    const placeOf = (id) => {
      let lo = 0;
      let hi = items.length;
      while (lo < hi) {
        const mid = lo + hi >> 1;
        if (items[mid].id < id) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    };
    for (const r4 of put) {
      const at = placeOf(r4.id);
      items.splice(at, items[at]?.id === r4.id ? 1 : 0, r4);
    }
    for (const id of drop) {
      const at = placeOf(id);
      if (items[at]?.id === id) items.splice(at, 1);
    }
    archive.touch();
  }
  function changeArchive(put, drop = []) {
    mergeArchive(put, drop);
    const tooMany = archive.items.length - ARCHIVE_MAX;
    if (tooMany > 0) {
      const oldest = archive.items.slice(0, tooMany).map((r4) => r4.id);
      archive.set(archive.items.slice(tooMany));
      drop = [...drop, ...oldest];
      archiveProblem.value = "trimmed";
    }
    void changeRecords(put, drop).then((ok) => {
      if (!ok) archiveProblem.value = "full";
    });
  }
  function myArchive() {
    archive.version.value;
    const me = tiktok.me.value?.id;
    return me ? archive.items.filter((r4) => r4.owner === me) : [];
  }
  function clearMyArchive() {
    const me = tiktok.me.peek()?.id;
    if (!me) return;
    archiveProblem.value = null;
    changeArchive([], archive.items.filter((r4) => r4.owner === me).map((r4) => r4.id));
  }
  var confirmDialog = y3(null);
  function initState() {
    settings.value = load("settings", defaultSettings);
    ui.rect.value = clampRect(load("rect", defaultRect()));
    const chosen = load("categories", []);
    form.categories.value = CATEGORIES.filter((c4) => chosen.includes(c4));
    form.options.value = load("options", defaultFormOptions());
    form.filter.value = load("filter", defaultFilter());
    form.mode.value = load("mode", "manual");
    void loadRecords().then((stored) => {
      const here = new Set(archive.items.map((r4) => r4.id));
      mergeArchive(stored.filter((r4) => !droppedEarly?.has(r4.id) && !here.has(r4.id)));
      droppedEarly = null;
    });
    applyLang();
    onStored("settings", () => settings.value = load("settings", defaultSettings));
    onTold((message) => {
      if (message.kind === "archive") mergeArchive(message.put, message.drop);
    });
    settings.subscribe((s4) => {
      save("settings", s4);
      applyLang();
    });
    form.categories.subscribe((v4) => save("categories", v4));
    form.options.subscribe((v4) => save("options", v4));
    form.filter.subscribe((v4) => save("filter", v4));
    form.mode.subscribe((v4) => save("mode", v4));
  }
  function applyLang() {
    const l4 = settings.peek().lang;
    currentLang.value = l4 === "auto" ? detectLang() : l4;
  }

  // src/ui/format.ts
  var CATEGORY_ICON = {
    reposts: "repost",
    favorites: "bookmark",
    likes: "heart",
    sounds: "music",
    comments: "message",
    posts: "film",
    drafts: "draft",
    following: "userMinus",
    followers: "users",
    messages: "send"
  };
  var KIND_ICON = {
    video: "film",
    photo: "image",
    sound: "music",
    comment: "message",
    reply: "message",
    person: "user",
    message: "send"
  };
  var filterLabel = (field) => t4(field === "dates" ? "filter.dates" : field === "format" ? "filter.format" : "filter.onlyAccounts");
  var categoryLabel = (c4) => t4(`cat.${c4}`);
  var kindLabel = (k4) => t4(`kind.${k4}`);
  var sourceLabel = (category, name) => name ? `${categoryLabel(category)} · ${name}` : categoryLabel(category);
  var ACTION_ICON = { remove: "trash", recall: "users", keep: "check" };
  var actionLabel = (a5, category) => a5 === "keep" ? t4("action.keep") : a5 === "recall" ? t4("action.recall") : t4(`remove.${category}`);
  var doneLabel = (a5, category) => a5 === "keep" ? t4("done.keep") : a5 === "recall" ? t4("done.recall") : t4(`done.${category}`);
  var initials = (name) => name.replace(/^@/, "").split(/[\s._]+/).filter(Boolean).slice(0, 2).map((w4) => [...w4][0]?.toUpperCase() ?? "").join("") || "?";
  var truncate = (s4, n3) => s4.length > n3 ? `${s4.slice(0, n3 - 1)}…` : s4;
  function headline(item) {
    if (item.kind === "person") return item.author?.name || item.author?.username || "?";
    if (item.kind === "sound") return item.title || t4("kind.sound");
    if (item.category === "messages") return item.text || t4(item.videoId ? "msg.video" : "msg.other");
    return item.text || item.title || t4("item.noText");
  }
  var handle = (item) => item.author?.username ? `@${item.author.username}` : item.author?.name ?? "";
  var formatDate = (ms) => ms ? new Date(ms).toLocaleString(currentLang.value, { dateStyle: "short", timeStyle: "short" }) : "";
  function clock(seconds) {
    if (seconds === null || seconds === void 0 || !Number.isFinite(seconds)) return "0:00";
    const s4 = Math.max(0, Math.floor(seconds));
    const h4 = Math.floor(s4 / 3600);
    const m5 = Math.floor(s4 % 3600 / 60);
    return `${h4 ? `${h4}:${String(m5).padStart(2, "0")}` : m5}:${String(s4 % 60).padStart(2, "0")}`;
  }
  var KNOWN_ERRORS = {
    TIMEOUT: "error.timeout",
    timeout: "error.timeout",
    NETWORK: "error.network",
    EMPTY: "error.empty",
    VERIFY: "error.verify",
    TOO_OFTEN: "error.tooOften",
    SESSION: "error.session",
    INVALID: "error.invalid",
    NOT_REMOVED: "error.notRemoved",
    NO_FOLLOWER_REMOVAL: "error.noFollowerRemoval",
    STILL_BLOCKED: "error.stillBlocked",
    MAYBE_BLOCKED: "error.maybeBlocked",
    NO_CONVERSATION: "error.noConversation",
    NO_STATUS: "error.noStatus",
    "account changed": "error.accountChanged"
  };
  var badAccountsText = (names) => t4("filter.badAccounts", { what: settings.value.privacy ? "…" : names.join(", ") });
  function errorText(error) {
    if (!error) return "";
    const key = KNOWN_ERRORS[error];
    if (key) return t4(key);
    if (error.startsWith("RECALL_REFUSED")) return `${t4("error.recallRefused")}${truncate(error.slice(14), 120)}`;
    return truncate(error, 160);
  }
  function logText(e4) {
    const p4 = e4.params;
    if (!p4) return t4(e4.key);
    return t4(e4.key, {
      ...p4,
      ...p4.category !== void 0 ? { what: sourceLabel(p4.category, String(p4.name ?? "")) } : {},
      ...p4.error !== void 0 ? { error: errorText(String(p4.error)) } : {}
    });
  }

  // src/ui/media.ts
  var MAX_KEPT = 300;
  var AT_ONCE = 2;
  var MAX_WAITING = 6;
  var asked = /* @__PURE__ */ new Map();
  var refreshed = /* @__PURE__ */ new Set();
  var mediaVersion = y3(0);
  var running = 0;
  var waiting = [];
  var source = async () => null;
  function setMediaSource(get) {
    source = get;
  }
  var playable = (item) => !!(item.media || item.videoId);
  function next() {
    while (running < AT_ONCE && waiting.length) waiting.shift().run();
  }
  function ask2(item, first) {
    const loading = { status: "loading" };
    asked.set(item.key, loading);
    const settle = (state) => {
      if (asked.get(item.key) !== loading) return;
      asked.set(item.key, state);
      mediaVersion.value++;
    };
    const run2 = () => {
      running++;
      source(item).then((media) => settle(media ? { status: "ready", media } : { status: "none" }), (err) => settle({
        // Deleted or private: trying again would change nothing.
        status: err instanceof CleanError && (err.kind === "gone" || err.kind === "denied") ? "none" : "error"
      })).finally(() => {
        running--;
        next();
      });
    };
    if (first) waiting.unshift({ key: item.key, run: run2 });
    else waiting.push({ key: item.key, run: run2 });
    for (const dropped of waiting.splice(MAX_WAITING)) asked.delete(dropped.key);
    next();
    for (const key of asked.keys()) {
      if (asked.size <= MAX_KEPT) break;
      if (asked.get(key).status !== "loading") asked.delete(key);
    }
    return loading;
  }
  function mediaOf(item, first = false) {
    const had = asked.get(item.key);
    if (had) {
      const at = first && had.status === "loading" ? waiting.findIndex((w4) => w4.key === item.key) : -1;
      if (at > 0) waiting.unshift(...waiting.splice(at, 1));
      return had;
    }
    if (item.media) return { status: "ready", media: item.media };
    return item.videoId ? ask2(item, first) : { status: "none" };
  }
  function prefetch(items) {
    for (const item of items) if (!item.media && item.videoId && !asked.has(item.key)) ask2(item, false);
  }
  function mediaFailed(item) {
    if (asked.get(item.key)?.status === "loading") return;
    if (refreshed.has(item.key) || !(item.videoId || item.category === "sounds")) asked.set(item.key, { status: "error" });
    else {
      refreshed.add(item.key);
      ask2(item, true);
    }
    mediaVersion.value++;
  }
  function retryMedia(item) {
    refreshed.add(item.key);
    if (item.videoId || item.category === "sounds") ask2(item, true);
    else asked.delete(item.key);
    mediaVersion.value++;
  }
  function forgetMedia() {
    waiting = [];
    asked.clear();
    refreshed.clear();
    mediaVersion.value++;
  }
  var mediaBusy = () => running > 0;

  // src/ui/controller.ts
  var logId = 0;
  function log(level, key, params) {
    logs.push({ id: ++logId, at: Date.now(), level, key, params });
  }
  var toastId = 0;
  function toast(kind, text2, ms = 4500) {
    const id = ++toastId;
    toasts.value = [...toasts.value.slice(-3), { id, kind, text: text2 }];
    setTimeout(() => dismissToast(id), ms);
  }
  var dismissToast = (id) => toasts.value = toasts.value.filter((x4) => x4.id !== id);
  var bridge = null;
  setMediaSource(async (item) => bridge ? bridge.media(item) : null);
  function useBridge(b3) {
    bridge = b3;
    tiktok.me.value = b3.account();
    tiktok.state.value = "ok";
  }
  async function initTikTok(signal = new AbortController().signal) {
    tiktok.state.value = "detecting";
    archiveProblem.subscribe((p4) => {
      if (!p4) return;
      const key = p4 === "full" ? "archive.full" : "archive.trimmed";
      log("error", key, { n: ARCHIVE_MAX });
      toast("error", t4(key, { n: ARCHIVE_MAX }), 12e3);
    });
    watchCaptcha();
    const link = async () => {
      const b3 = await connect(signal, (why) => {
        if (tiktok.state.peek() !== why) {
          tiktok.state.value = why;
          if (why === "unsupported") log("error", "log.unsupported");
        }
      }, { blocked: captchaShown });
      if (!b3) return;
      useBridge(b3);
      tell({ kind: "account", id: b3.account().id });
      log("success", "log.connected", { name: tiktok.me.peek()?.username || "?" });
      if (ui.open.peek()) void loadCounts();
    };
    onTold((message) => {
      if (message.kind !== "account" || !bridge || message.id === bridge.account().id) return;
      accountChanged();
      tiktok.state.value = "switched";
    });
    await link();
    ui.open.subscribe((open) => {
      if (open && !Object.keys(tiktok.counts.peek()).length) void loadCounts();
    });
    setInterval(() => void look(link), 1500);
  }
  var looking = false;
  async function look(link) {
    if (looking || !bridge) return;
    looking = true;
    try {
      const now = toAccount(bridge.liveUser());
      if (now?.id !== tiktok.me.peek()?.id) {
        accountChanged();
        await link();
      }
      await followConversation();
    } catch {
    } finally {
      looking = false;
    }
  }
  async function followConversation() {
    const open = chatShown() ? bridge?.messages.openId() ?? null : null;
    const shown = tiktok.conversation.peek();
    if ((open ? `messages:${open}` : null) !== (shown?.id ?? null)) {
      tiktok.conversation.value = open ? await bridge.messages.openSource() : null;
    }
  }
  var captchaTimer = null;
  function watchCaptcha() {
    captchaTimer ??= setInterval(() => {
      const shown = (isActive.peek() || countingFor !== null || mediaBusy()) && captchaShown();
      if (shown === ui.captcha.peek()) return;
      ui.captcha.value = shown;
      log(shown ? "warn" : "info", shown ? "log.captcha" : "log.captchaDone");
    }, 800);
  }
  function accountChanged() {
    confirmDialog.peek()?.resolve(false);
    engine?.endSession("account changed");
    bridge = null;
    forgetMedia();
    tiktok.me.value = null;
    tiktok.counts.value = {};
    tiktok.conversation.value = null;
    tiktok.state.value = "detecting";
    forgetPreview();
    run.results.clear();
    run.failed.clear();
    ui.viewing.value = null;
    clearReview();
    if (!engine) ui.view.value = "form";
    log("warn", "log.accountChanged");
  }
  var countingFor = null;
  async function loadCounts(categories = CATEGORIES) {
    if (!bridge || countingFor === bridge) return;
    const from = bridge;
    countingFor = from;
    const set = (c4, v4) => tiktok.counts.value = { ...tiktok.counts.peek(), [c4]: v4 };
    try {
      const lists = categories.filter((c4) => c4 !== "messages");
      for (const c4 of lists) if (typeof tiktok.counts.peek()[c4] !== "object") set(c4, "loading");
      for (const c4 of lists) {
        try {
          const n3 = await from.count(c4);
          if (bridge !== from) return;
          set(c4, n3);
        } catch (err) {
          if (bridge !== from) return;
          set(c4, "error");
          log("warn", "log.countFailed", { category: c4, error: err instanceof Error ? err.message : String(err) });
        }
        await sleep(200);
      }
    } finally {
      if (countingFor === from) countingFor = null;
    }
  }
  function chosenSources() {
    const conversation = tiktok.conversation.value;
    const out = listsLeftOut();
    return form.categories.value.filter((c4) => !out.includes(c4)).flatMap((c4) => c4 !== "messages" ? [{ id: c4, category: c4, name: null }] : conversation ? [conversation] : []);
  }
  var engine = null;
  function pacing() {
    const s4 = settings.peek();
    return {
      ...defaultPacing(),
      actionDelay: s4.actionDelay,
      pageDelay: s4.pageDelay,
      adaptive: s4.adaptive,
      maxAttempts: s4.maxAttempts,
      cooldownEvery: s4.cooldownEvery,
      cooldownMs: s4.cooldownMinutes * 6e4
    };
  }
  var TYPE_TO_CONFIRM_ABOVE = 25;
  function askConfirm(d4) {
    if (!settings.peek().confirm && !d4.word) return Promise.resolve(true);
    return new Promise((resolve) => {
      confirmDialog.value = {
        ...d4,
        resolve: (ok) => {
          confirmDialog.value = null;
          resolve(ok);
        }
      };
    });
  }
  function clearReview() {
    run.review.clear();
    run.reviewAt.value = 0;
    run.decisions.clear();
    run.outcomes.clear();
    restRule = null;
  }
  var leftRanks = /* @__PURE__ */ new Map();
  function noteLeft({ source: source2, key, rank, pinned }) {
    if (pinned) return;
    if (!leftRanks.has(source2)) leftRanks.set(source2, /* @__PURE__ */ new Map());
    leftRanks.get(source2).set(key, rank);
  }
  function forgetPreview() {
    leftRanks.clear();
    run.found.clear();
    run.unticked.clear();
    run.preview.value = null;
  }
  function resetRun(plan) {
    run.mode.value = plan.mode;
    run.stats.value = null;
    run.results.clear();
    run.failed.clear();
    run.halt.value = null;
    ui.viewing.value = null;
    clearReview();
    copies.clear();
    if (!plan.items) forgetPreview();
    forgetMedia();
  }
  var archivedNow = /* @__PURE__ */ new Map();
  var stillBlocked = /* @__PURE__ */ new Map();
  var copies = /* @__PURE__ */ new Map();
  function archiveBefore(item, action, owner) {
    if (!settings.peek().archive) return;
    const conversation = run.sources.peek().find((s4) => s4.id === item.source)?.name ?? void 0;
    const record = { ...toRecord(item, action, Date.now(), owner, conversation), uncertain: true };
    archivedNow.set(item.key, record);
    changeArchive([record]);
  }
  function settleArchive(item, decision, result, owner, blocked) {
    const now = archivedNow.get(item.key);
    archivedNow.delete(item.key);
    const earlier = archive.items.filter((r4) => r4.key === item.key && r4.owner === owner && r4.id !== now?.id && (r4.uncertain || r4.id === stillBlocked.get(r4.key)));
    const kept = result === "not" ? void 0 : result === "gone" ? earlier.at(-1) : now ?? earlier.at(-1);
    const known = result === "not" ? [now] : [...earlier, now];
    const put = [];
    if (kept && result === "unsure") {
      if (blocked) put.push({ ...kept, blocked });
    } else if (kept) {
      const { uncertain, blocked: before, ...certain } = kept;
      const still = blocked ?? (result === "gone" ? before : void 0);
      put.push({ ...certain, ...result === "removed" && decision !== "keep" ? { action: decision } : {}, ...still ? { blocked: still } : {} });
    }
    const drop = known.flatMap((r4) => r4 && r4 !== kept ? r4.id : []);
    if (put.length || drop.length) changeArchive(put, drop);
    return kept?.id;
  }
  function warnBlocked(item, key) {
    const name = item.author?.username || item.author?.name || "?";
    log("error", key, { name });
    toast("error", t4(key, { name }), 15e3);
  }
  function onResult(item, decision, outcome, error, uncertain, from) {
    const blocked = error === "STILL_BLOCKED" ? "yes" : error === "MAYBE_BLOCKED" ? "maybe" : void 0;
    if (blocked) warnBlocked(item, blocked === "yes" ? "log.stillBlocked" : "log.maybeBlocked");
    if (outcome !== "kept") {
      const result = outcome === "done" || blocked === "yes" ? "removed" : outcome === "gone" ? "gone" : uncertain ? "unsure" : "not";
      const copy = settleArchive(item, decision, result, from.account().id, blocked);
      if (copy && blocked === "yes") stillBlocked.set(item.key, copy);
      else stillBlocked.delete(item.key);
      if (copy && result === "removed") copies.set(item.key, copy);
    }
    if (bridge !== from) return;
    run.results.push({ item, decision, outcome, error, at: Date.now() });
    if (run.mode.peek() === "manual") run.outcomes.set(item.key, { outcome, decision, error });
    if (outcome === "failed" && decision !== "keep") run.failed.push({ item, action: decision });
    if (outcome === "kept" && run.found.items.length) run.unticked.set(item.key, true);
    if ((outcome === "done" || outcome === "gone") && decision !== "keep") {
      lowerCount(item.category);
      const at = run.found.items.findIndex((f5) => f5.item.key === item.key);
      if (at >= 0) {
        const [{ item: left }] = run.found.items.splice(at, 1);
        noteLeft(left);
        run.found.touch();
      }
    }
    const mayHaveLeft = outcome === "failed" && (uncertain || blocked === "yes");
    const unfollowed = item.category === "followers" && from.blocks.has(item.id);
    if (!mayHaveLeft && !unfollowed) return;
    for (const { item: i4 } of run.found.items) {
      if (mayHaveLeft && i4.key === item.key || unfollowed && i4.category === "following" && i4.id === item.id) noteLeft(i4);
    }
  }
  function onTakenBack(item, error, from) {
    const copy = archive.items.find((r4) => r4.id === copies.get(item.key));
    if (copy) changeArchive([{ ...copy, uncertain: true }]);
    if (bridge !== from) return;
    run.results.push({ item, decision: "remove", outcome: "failed", error, at: Date.now() });
    if (run.mode.peek() === "manual") run.outcomes.set(item.key, { outcome: "failed", decision: "remove", error });
    run.failed.push({ item, action: "remove" });
    if (!leftRanks.get(item.source)?.delete(item.key)) return;
    const found = run.found.items;
    let at = found.findIndex((f5) => f5.item.source === item.source && f5.item.rank > item.rank);
    if (at < 0) at = found.reduce((end, f5, k4) => f5.item.source === item.source ? k4 + 1 : end, 0) || found.length;
    found.splice(at, 0, { item, action: "remove" });
    run.found.touch();
  }
  function lowerCount(category) {
    const c4 = tiktok.counts.peek()[category];
    if (typeof c4 === "object" && !c4.more && c4.n > 0) tiktok.counts.value = { ...tiktok.counts.peek(), [category]: { ...c4, n: c4.n - 1 } };
  }
  async function execute(plan) {
    if (!bridge || engine) return null;
    const from = bridge;
    resetRun(plan);
    if (!plan.items) run.sources.value = plan.sources;
    if (plan.mode === "preview") run.preview.value = { filter: form.filter.peek(), categories: form.categories.peek(), unread: 0, changed: false };
    bridge.options = { ...form.options.peek() };
    bridge.blocks.clear();
    const touched = new Set((plan.items ?? []).map((i4) => i4.item.category).concat(plan.sources.map((s4) => s4.category)));
    const e4 = new CleanEngine(bridge, pacing(), {
      log,
      stats: (s4) => run.stats.value = s4,
      status: (s4) => run.status.value = s4,
      match: (item, action) => {
        if (bridge !== from) return;
        if (plan.mode !== "manual") return run.found.push({ item, action });
        run.review.push({ item, action });
        if (restRule) decideFound(item, restRule === "keep" ? "keep" : action);
      },
      before: (item, action) => archiveBefore(item, action, from.account().id),
      result: (item, decision, outcome, error, uncertain) => onResult(item, decision, outcome, error, uncertain, from),
      takenBack: (item, error) => onTakenBack(item, error, from)
    });
    engine = e4;
    ui.view.value = plan.mode === "manual" ? "review" : "run";
    log("info", `log.start.${plan.mode}`, { n: plan.items?.length ?? plan.sources.length });
    let summary = null;
    try {
      summary = await e4.run(plan);
    } finally {
      engine = null;
      run.status.value = "idle";
    }
    finish(plan.mode, summary);
    if (from.blocks.size) touched.add("following");
    if (plan.mode !== "preview" && tiktok.state.peek() === "ok") void loadCounts([...touched]);
    return summary;
  }
  function finish(mode, summary) {
    const s4 = summary.stats;
    run.halt.value = summary.halt;
    const params = { removed: s4.removed + s4.recalled, failed: s4.failed, found: s4.matched, kept: s4.kept, u: s4.unread };
    const cut = summary.halt === "session" || summary.halt === "errors";
    const key = mode === "preview" ? summary.halt === "stopped" ? "log.previewStopped" : s4.unread ? "log.donePreviewIncomplete" : "log.donePreview" : summary.halt === "stopped" ? "log.stopped" : summary.halt === "session" ? "log.endedSession" : summary.halt === "errors" ? "log.endedError" : s4.unread ? "log.doneIncomplete" : "log.done";
    const tone = cut ? "error" : s4.failed || s4.unread || s4.forMeOnly ? "warn" : summary.halt === "stopped" ? "info" : "success";
    log(tone, key, params);
    if (s4.forMeOnly) {
      log("warn", "log.forMeOnlyTotal", { n: s4.forMeOnly });
      toast("warn", t4("log.forMeOnlyTotal", { n: s4.forMeOnly }), 9e3);
    }
    if (mode === "preview") {
      const made = run.preview.peek();
      if (made) run.preview.value = { ...made, unread: s4.unread };
      if (!cut) ui.view.value = "results";
      toast(cut ? "error" : s4.unread ? "warn" : "info", t4(key, params));
    } else {
      toast(tone, t4(key, params));
      if (settings.peek().sound) playChime();
      if (settings.peek().notify) desktopNotify(APP_NAME, t4(key, params));
    }
  }
  var planFor = (mode, sources) => ({ mode, sources, decide: makeDecider(form.filter.peek(), form.options.peek(), form.categories.peek(), conversationIn(sources)) });
  var conversationIn = (sources) => sources.find((s4) => s4.category === "messages");
  var messagesFate = (actions) => !actions.includes("recall") ? "forMe" : actions.includes("remove") ? "both" : "recall";
  var messagesFateByForm = () => messagesFate(form.options.peek().recall ? form.filter.peek().whose === "all" ? ["recall", "remove"] : ["recall"] : ["remove"]);
  var messagesFateOf = (items) => messagesFate(items.filter((f5) => f5.item.category === "messages").map((f5) => f5.action));
  function filtersUnderstood(categories) {
    const bad = misread(form.filter.peek(), categories);
    const why = bad.accounts.length ? badAccountsText(bad.accounts) : bad.day ? t4("filter.badDay") : bad.number ? t4("filter.badNumber") : null;
    if (why) toast("warn", why, 8e3);
    return !why;
  }
  async function start(mode) {
    if (tiktok.state.peek() !== "ok" || !bridge) return toast("warn", t4("toast.notReady"));
    if (!form.categories.peek().length) return toast("warn", t4("toast.noCategory"));
    const sources = chosenSources();
    const filter = form.filter.peek();
    if (!filtersUnderstood(form.categories.peek())) return;
    if (!sources.length) return toast("warn", t4(form.categories.peek().length === listsLeftOut().length ? "toast.allLeftOut" : "toast.noConversation"));
    const from = bridge;
    if (mode === "auto") {
      const counts = tiktok.counts.peek();
      const ok = await askConfirm({
        mode,
        word: true,
        leftOut: listsLeftOut(),
        unused: filtersUnused(),
        messages: messagesFateByForm(),
        lists: sources.map((source2) => {
          const c4 = counts[source2.category];
          const filtered = activeFilterCount(filter, [source2.category]) > 0;
          return { source: source2, count: !filtered && typeof c4 === "object" && !c4.more ? c4.n : null };
        })
      });
      if (!ok) return;
    }
    if (engine || bridge !== from) return;
    await execute(planFor(mode, sources));
  }
  function upTo(n3, sorted) {
    let lo = 0;
    for (let hi = sorted.length; lo < hi; ) {
      const mid = lo + hi >> 1;
      if (sorted[mid] <= n3) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  function openPreview() {
    const made = run.preview.peek();
    const filter = form.filter.peek();
    if (made && JSON.stringify(filterInUse(filter, made.categories)) !== JSON.stringify(filterInUse(made.filter, made.categories))) {
      if (!filtersUnderstood(made.categories)) return;
      const matches = makeMatcher(filter, made.categories, conversationIn(run.sources.peek()));
      const gone = new Map([...leftRanks].map(([source2, ranks]) => [source2, [...ranks.values()].sort((a5, b3) => a5 - b3)]));
      const now = ({ item }) => ({ ...item, rank: item.rank - upTo(item.rank, gone.get(item.source) ?? []) });
      tickAll(false, run.found.items.filter((f5) => !matches(now(f5))).map((f5) => f5.item.key));
      run.preview.value = { ...made, filter, changed: true };
    }
    ui.view.value = "results";
  }
  var asOptionsSay = (items) => items.map((f5) => ({ ...f5, action: proposedAction(f5.item, form.options.peek()) }));
  var tickedItems = () => asOptionsSay(run.found.items.filter((f5) => !run.unticked.has(f5.item.key)));
  var sourcesOf = (items) => {
    const ids = new Set(items.map((f5) => f5.item.source));
    return run.sources.peek().filter((s4) => ids.has(s4.id));
  };
  async function runSelection() {
    const items = tickedItems();
    if (!items.length || !bridge) return;
    const from = bridge;
    const sources = sourcesOf(items);
    const ok = await askConfirm({
      mode: "selection",
      word: items.length > TYPE_TO_CONFIRM_ABOVE,
      messages: messagesFateOf(items),
      lists: sources.map((source2) => ({ source: source2, count: items.filter((f5) => f5.item.source === source2.id).length }))
    });
    if (!ok || engine || bridge !== from) return;
    await execute({ mode: "selection", sources, decide: () => null, items });
  }
  async function reviewSelection() {
    const items = tickedItems();
    if (!items.length || !bridge || engine) return;
    await execute({ mode: "manual", sources: sourcesOf(items), decide: () => null, items });
  }
  async function reviewFailed() {
    const items = asOptionsSay(run.failed.items);
    if (!items.length || !bridge || engine) return;
    const from = bridge;
    await execute({ mode: "manual", sources: sourcesOf(items), decide: () => null, items });
    if (bridge === from) run.failed.push(...items.filter((f5) => !run.outcomes.has(f5.item.key)));
  }
  function pause2() {
    engine?.pause();
  }
  function resume() {
    engine?.resume();
  }
  function stop() {
    engine?.stop();
  }
  function currentReview() {
    run.review.version.value;
    return run.review.items[run.reviewAt.value] ?? null;
  }
  function decide(decision) {
    const cur = currentReview();
    if (!cur || !engine || !canDecide()) return;
    const { key } = cur.item;
    if (run.decisions.has(key) && run.outcomes.get(key)?.outcome !== "failed") return;
    if (decision !== "keep" && !possibleActions(cur.item).includes(decision)) return;
    run.outcomes.delete(key);
    run.failed.set(run.failed.items.filter((f5) => f5.item.key !== key));
    run.decisions.set(key, decision);
    engine.decide(cur.item, decision);
    goTo(run.reviewAt.peek() + 1);
  }
  function canDecide() {
    const status = run.status.peek();
    return !!engine && (status === "running" || status === "paused");
  }
  var restRule = null;
  function decideFound(item, decision) {
    if (!engine || run.decisions.has(item.key)) return;
    run.decisions.set(item.key, decision);
    engine.decide(item, decision);
    run.reviewAt.value = run.review.items.length;
  }
  var stillReading = () => isActive.peek() && !!run.stats.peek()?.reading;
  async function decideRest(how) {
    if (!canDecide()) return;
    if (how === "proposed") {
      const during = engine;
      const pending = run.review.items.filter((f5) => !run.decisions.has(f5.item.key));
      const reading = stillReading();
      const ok = await askConfirm({
        mode: "manual",
        word: reading || pending.length > TYPE_TO_CONFIRM_ABOVE,
        messages: reading ? messagesFateByForm() : messagesFateOf(pending),
        lists: run.sources.peek().map((source2) => ({ source: source2, count: reading ? null : pending.filter((f5) => f5.item.source === source2.id).length })).filter((l4) => l4.count !== 0)
      });
      if (!ok || engine !== during || !canDecide()) return;
    }
    restRule = how;
    applyRest(how);
    if (how === "keep") engine?.stopReading();
  }
  function applyRest(how) {
    const e4 = engine;
    if (!e4) return;
    n2(() => {
      for (const f5 of run.review.items) {
        if (run.decisions.has(f5.item.key)) continue;
        const decision = how === "keep" ? "keep" : f5.action;
        run.decisions.set(f5.item.key, decision);
        e4.decide(f5.item, decision);
      }
      run.reviewAt.value = run.review.items.length;
    });
  }
  function goTo(index) {
    const max = run.review.items.length;
    run.reviewAt.value = Math.max(0, Math.min(max, index));
  }
  function nextUndecided() {
    const d4 = run.decisions;
    const items = run.review.items;
    for (let i4 = run.reviewAt.peek(); i4 < items.length; i4++) if (!d4.has(items[i4].item.key)) return i4;
    for (let i4 = 0; i4 < items.length; i4++) if (!d4.has(items[i4].item.key)) return i4;
    return items.length;
  }
  function toggleTick(key) {
    if (run.unticked.has(key)) run.unticked.delete(key);
    else run.unticked.set(key, true);
  }
  function tickAll(on, keys) {
    const all = keys ?? run.found.items.map((f5) => f5.item.key);
    n2(() => {
      for (const k4 of all) {
        if (on) run.unticked.delete(k4);
        else run.unticked.set(k4, true);
      }
    });
  }
  async function copyText(text2) {
    try {
      await navigator.clipboard.writeText(text2);
      toast("success", t4("toast.copied"));
    } catch {
      toast("error", t4("toast.copyFailed"));
    }
  }

  // node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
  var f4 = /* @__PURE__ */ Symbol.for("pv");
  var o4 = 0;
  function a4(t5, e4, n3, u4, a5, i4) {
    e4 || (e4 = {});
    var c4, l4, p4 = e4;
    if ("ref" in p4 && "function" != typeof t5) for (l4 in p4 = {}, e4) "ref" == l4 ? c4 = e4[l4] : p4[l4] = e4[l4];
    var s4 = { type: t5, props: p4, key: n3, ref: c4, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f4, __v: --o4, __i: -1, __u: 0 };
    return (a5 || i4) && (s4.__source = a5, s4.__self = i4), n.vnode && n.vnode(s4), s4;
  }

  // src/ui/components/Icon.tsx
  var CIRCLE = "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z";
  var PATHS = {
    trash: ["M3 6h18", "M8 6V4h8v2", "M19 6l-1 14H6L5 6", "M10 11v6", "M14 11v6"],
    message: ["M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"],
    users: ["M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1", "M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0", "M22 20v-1a4 4 0 0 0-3-3.9", "M16 3.1a4 4 0 0 1 0 7.8"],
    list: ["M9 6h12", "M9 12h12", "M9 18h12", "M4 6h.01", "M4 12h.01", "M4 18h.01"],
    archive: ["M3 4h18v4H3z", "M5 8v12h14V8", "M10 12h4"],
    log: ["M14 3H6v18h12V7z", "M14 3v4h4", "M9 13h6", "M9 17h6", "M9 9h1"],
    sliders: ["M4 21v-7", "M4 10V3", "M12 21v-9", "M12 8V3", "M20 21v-5", "M20 12V3", "M1 14h6", "M9 8h6", "M17 16h6"],
    x: ["M18 6L6 18", "M6 6l12 12"],
    play: ["M7 4l13 8-13 8z"],
    pause: ["M7 4h3v16H7z", "M14 4h3v16h-3z"],
    stop: ["M6 6h12v12H6z"],
    eye: ["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z", "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"],
    filter: ["M3 5h18l-7 8v6l-4 2v-8z"],
    chevronDown: ["M6 9l6 6 6-6"],
    chevronLeft: ["M15 18l-6-6 6-6"],
    check: ["M5 12l5 5 9-10"],
    search: ["M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z", "M21 21l-5-5"],
    refresh: ["M21 12a9 9 0 1 1-2.6-6.4", "M21 3v6h-6"],
    download: ["M12 3v12", "M7 10l5 5 5-5", "M5 21h14"],
    copy: ["M9 9h11v11H9z", "M5 15H4V4h11v1"],
    clock: [CIRCLE, "M12 7v5l3 2"],
    alert: ["M12 3l10 18H2z", "M12 10v4", "M12 17h.01"],
    info: [CIRCLE, "M12 11v5", "M12 8h.01"],
    checkCircle: [CIRCLE, "M8 12l3 3 5-6"],
    xCircle: [CIRCLE, "M9 9l6 6", "M15 9l-6 6"],
    shield: ["M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", "M9 12l2 2 4-4"],
    zap: ["M13 2L4 14h7l-1 8 9-12h-7z"],
    key: ["M8 20a4 4 0 1 1 0-8 4 4 0 0 1 0 8z", "M11 13l9-9", "M16 8l3 3", "M18 6l2 2"],
    external: ["M14 4h6v6", "M20 4l-9 9", "M18 14v6H4V6h6"],
    user: ["M20 21a8 8 0 0 0-16 0", "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0"],
    bookmark: ["M6 3h12v18l-6-4-6 4z"],
    heart: ["M12 20s-7.5-4.6-9.3-9.2C1.5 7.6 3.6 4.5 6.9 4.5c2 0 3.4 1.1 5.1 3 1.7-1.9 3.1-3 5.1-3 3.3 0 5.4 3.1 4.2 6.3C19.5 15.4 12 20 12 20z"],
    send: ["M21 3L10 14", "M21 3l-7 18-4-7-7-4z"],
    userMinus: ["M16 21a6 6 0 0 0-12 0", "M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0", "M16 11h6"],
    image: ["M4 4h16v16H4z", "M4 16l5-5 4 4 3-3 4 4", "M15.5 8.5h.01"],
    film: ["M4 3h16v18H4z", "M8 3v18", "M16 3v18", "M4 8h4", "M4 16h4", "M16 8h4", "M16 16h4"],
    arrowRight: ["M5 12h14", "M13 6l6 6-6 6"],
    help: [CIRCLE, "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7v.5", "M12 17h.01"],
    repost: ["M17 2l4 4-4 4", "M3 11V9a3 3 0 0 1 3-3h15", "M7 22l-4-4 4-4", "M21 13v2a3 3 0 0 1-3 3H3"],
    music: ["M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0", "M9 18V5l12-2v13", "M21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0"],
    draft: ["M12 21H5V3h9l4 4v3", "M14 3v4h4", "M21 13.5l-6 6-3 .5.5-3 6-6z"],
    volume: ["M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z", "M15.5 9a4 4 0 0 1 0 6", "M18 6.5a8 8 0 0 1 0 11"],
    volumeOff: ["M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z", "M16 9.5l5 5", "M21 9.5l-5 5"],
    brand: ["M4 7h16", "M9 7V4h6v3", "M18 7l-1.2 13H7.2L6 7", "M10 11v5", "M14 11v5"]
  };
  function Icon({ name, size, class: cls }) {
    return /* @__PURE__ */ a4(
      "svg",
      {
        class: `icon${size ? ` ${size}` : ""}${cls ? ` ${cls}` : ""}`,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
        children: PATHS[name].map((d4) => /* @__PURE__ */ a4("path", { d: d4 }))
      }
    );
  }

  // src/ui/components/primitives.tsx
  function useLongWait(until, longerThan = 4e3) {
    const [, tick] = s2(0);
    const seen = _2({ until: null, long: false });
    const left = until ? until - Date.now() : 0;
    if (seen.current.until !== until) seen.current = { until, long: left > longerThan };
    const long = seen.current.long && left > 0;
    y2(() => {
      if (!long) return;
      const timer = setInterval(() => tick((n3) => n3 + 1), 1e3);
      return () => clearInterval(timer);
    }, [until, long]);
    return long ? Math.ceil(left / 1e3) : null;
  }
  function Button({ variant, small, icon, children, class: cls, ...rest }) {
    const classes = ["btn", variant, small && "sm", !children && icon && "icon-only", cls].filter(Boolean).join(" ");
    return /* @__PURE__ */ a4("button", { type: "button", class: classes, ...rest, children: [
      icon && /* @__PURE__ */ a4(Icon, { name: icon, size: small ? "sm" : void 0 }),
      children
    ] });
  }
  function Segmented(props) {
    return /* @__PURE__ */ a4("div", { class: `seg${props.full ? " full" : ""}`, role: "radiogroup", "aria-label": props.label, children: props.options.map((o5) => /* @__PURE__ */ a4(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": o5.value === props.value,
        class: o5.value === props.value ? "on" : "",
        title: o5.title,
        onClick: () => props.onChange(o5.value),
        children: [
          o5.icon && /* @__PURE__ */ a4(Icon, { name: o5.icon, size: "sm" }),
          o5.label
        ]
      }
    )) });
  }
  function Chip(props) {
    return /* @__PURE__ */ a4(
      "button",
      {
        type: "button",
        class: `chip${props.on ? " on" : ""}${props.negative ? " neg" : ""}`,
        "aria-pressed": props.on,
        onClick: props.onClick,
        children: [
          props.on ? /* @__PURE__ */ a4(Icon, { name: props.negative ? "x" : "check", size: "sm" }) : props.icon && /* @__PURE__ */ a4(Icon, { name: props.icon, size: "sm" }),
          props.children
        ]
      }
    );
  }
  function Switch(props) {
    return /* @__PURE__ */ a4("label", { class: `switch${props.checked ? " on" : ""}`, children: [
      /* @__PURE__ */ a4("input", { type: "checkbox", checked: props.checked, onChange: (e4) => props.onChange(e4.currentTarget.checked) }),
      /* @__PURE__ */ a4("span", { class: "track" }),
      /* @__PURE__ */ a4("span", { class: "text", children: [
        /* @__PURE__ */ a4("b", { children: props.label }),
        props.desc && /* @__PURE__ */ a4("span", { class: "hint", children: props.desc })
      ] })
    ] });
  }
  function Field(props) {
    return /* @__PURE__ */ a4("div", { class: "field", children: [
      /* @__PURE__ */ a4("label", { children: props.label }),
      props.children,
      props.error ? /* @__PURE__ */ a4("span", { class: "hint error", children: props.error }) : props.hint && /* @__PURE__ */ a4("span", { class: "hint", children: props.hint })
    ] });
  }
  function Section(props) {
    const collapsible = props.onToggle !== void 0;
    const open = props.open ?? true;
    return /* @__PURE__ */ a4("section", { class: "section", children: [
      /* @__PURE__ */ a4("div", { class: "section-head", children: [
        collapsible ? /* @__PURE__ */ a4("button", { type: "button", class: `toggle${open ? "" : " closed"}`, onClick: props.onToggle, "aria-expanded": open, children: [
          /* @__PURE__ */ a4(Icon, { name: "chevronDown", size: "sm" }),
          /* @__PURE__ */ a4("h3", { children: props.title })
        ] }) : /* @__PURE__ */ a4("h3", { children: props.title }),
        /* @__PURE__ */ a4("div", { class: "spacer" }),
        props.aside
      ] }),
      open && props.children
    ] });
  }
  function Avatar(props) {
    const [failed, setFailed] = s2({ url: props.url, times: 0 });
    const times = failed.url === props.url ? failed.times : 0;
    const cls = `avatar priv${props.square ? " square" : ""}${props.size ? ` ${props.size}` : ""}`;
    return /* @__PURE__ */ a4("span", { class: cls, "aria-hidden": "true", children: props.url && times < 2 ? /* @__PURE__ */ a4(
      "img",
      {
        src: props.url,
        alt: "",
        loading: "lazy",
        referrerpolicy: "no-referrer",
        crossorigin: times === 0 ? "anonymous" : void 0,
        onError: () => setFailed({ url: props.url, times: times + 1 })
      },
      `${times}:${props.url}`
    ) : props.icon ? /* @__PURE__ */ a4(Icon, { name: props.icon, size: "sm" }) : initials(props.name) });
  }
  function Progress(props) {
    const indeterminate = props.value === null;
    const cls = ["progress", props.tone, indeterminate && "indeterminate", props.paused && "paused", props.small && "sm"].filter(Boolean).join(" ");
    return /* @__PURE__ */ a4("div", { class: cls, role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": props.value ?? void 0, children: /* @__PURE__ */ a4("i", { style: { width: `${Math.max(0, Math.min(100, props.value ?? 0))}%` } }) });
  }
  function Stat(props) {
    return /* @__PURE__ */ a4("div", { class: `stat${props.tone ? ` ${props.tone}` : ""}`, children: [
      /* @__PURE__ */ a4("span", { children: props.label }),
      /* @__PURE__ */ a4("b", { children: props.value })
    ] });
  }
  function Banner(props) {
    return /* @__PURE__ */ a4("div", { class: `banner ${props.tone}`, role: props.tone === "info" ? "status" : "alert", children: [
      /* @__PURE__ */ a4(Icon, { name: props.icon ?? (props.tone === "info" ? "info" : "alert") }),
      /* @__PURE__ */ a4("div", { children: [
        props.title && /* @__PURE__ */ a4("b", { children: props.title }),
        props.children && /* @__PURE__ */ a4("div", { class: "hint", children: props.children })
      ] }),
      props.actions && /* @__PURE__ */ a4("div", { class: "row", children: props.actions })
    ] });
  }
  function Empty(props) {
    return /* @__PURE__ */ a4("div", { class: "empty", children: [
      /* @__PURE__ */ a4(Icon, { name: props.icon }),
      /* @__PURE__ */ a4("div", { children: props.children })
    ] });
  }
  function RangeField(props) {
    return /* @__PURE__ */ a4(Field, { label: props.label, children: /* @__PURE__ */ a4("div", { class: "range", children: [
      /* @__PURE__ */ a4(
        "input",
        {
          type: "range",
          min: props.min,
          max: props.max,
          step: props.step,
          value: props.value,
          onInput: (e4) => props.onChange(Number(e4.currentTarget.value)),
          "aria-label": props.label
        }
      ),
      /* @__PURE__ */ a4("output", { children: [
        props.value,
        props.unit ?? " ms"
      ] })
    ] }) });
  }

  // src/ui/pages/ArchivePage.tsx
  var PAGE = 300;
  function exportArchive(records, format) {
    const credit = { text: BRAND, url: REPO_URL };
    const name = `untiktok-archive-${timestampForFile()}`;
    if (format === "json") downloadFile(archiveToJson(records, credit), `${name}.json`, "application/json");
    else if (format === "csv") downloadFile(archiveToCsv(records, currentLang.value === "fr" ? ";" : ","), `${name}.csv`, "text/csv;charset=utf-8");
    else {
      const categories = Object.fromEntries(CATEGORIES.map((c4) => [c4, categoryLabel(c4)]));
      const html = archiveToHtml(records, { title: t4("archive.fileTitle"), categories, open: t4("item.open"), maybe: t4("archive.maybe"), blocked: t4("archive.blocked"), maybeBlocked: t4("archive.maybeBlocked") }, credit);
      downloadFile(html, `${name}.html`, "text/html;charset=utf-8");
    }
  }
  function ArchivePage() {
    const version = archive.version.value;
    const [query, setQuery] = s2("");
    const [only, setOnly] = s2(null);
    const [limit, setLimit] = s2(PAGE);
    const [sure, setSure] = s2(false);
    const all = myArchive();
    const problem = archiveProblem.value;
    const filtered = A2(() => {
      const q2 = normalize(query.trim());
      const list = all.filter((r4) => (!only || r4.category === only) && (!q2 || normalize([r4.title, r4.text, r4.author, r4.username, r4.conversation].join("\n")).includes(q2)));
      return [...list].reverse();
    }, [version, all, query, only]);
    const present2 = CATEGORIES.map((c4) => [c4, all.filter((r4) => r4.category === c4).length]).filter(([, n3]) => n3 > 0);
    const records = () => [...filtered].reverse();
    return /* @__PURE__ */ a4($, { children: [
      !settings.value.archive && /* @__PURE__ */ a4(Banner, { tone: "warn", title: t4("archive.disabled") }),
      problem && /* @__PURE__ */ a4(Banner, { tone: "danger", title: t4(problem === "full" ? "archive.full" : "archive.trimmed", { n: fmt(ARCHIVE_MAX) }) }),
      /* @__PURE__ */ a4("p", { class: "hint", style: { margin: 0 }, children: t4("archive.desc") }),
      /* @__PURE__ */ a4("div", { class: "row wrap", children: [
        /* @__PURE__ */ a4("input", { class: "input grow", style: { minWidth: "180px" }, value: query, placeholder: t4("archive.search"), onInput: (e4) => setQuery(e4.currentTarget.value) }),
        /* @__PURE__ */ a4("span", { class: "pill", children: t4("archive.count", { n: fmt(filtered.length) }) })
      ] }),
      /* @__PURE__ */ a4("div", { class: "row wrap", children: [
        present2.length > 1 && present2.map(([c4, n3]) => /* @__PURE__ */ a4(Chip, { on: only === c4, icon: CATEGORY_ICON[c4], onClick: () => setOnly(only === c4 ? null : c4), children: [
          categoryLabel(c4),
          " · ",
          fmt(n3)
        ] }, c4)),
        /* @__PURE__ */ a4("div", { class: "spacer" }),
        /* @__PURE__ */ a4(Button, { small: true, icon: "download", disabled: !filtered.length, onClick: () => exportArchive(records(), "html"), children: "HTML" }),
        /* @__PURE__ */ a4(Button, { small: true, icon: "download", disabled: !filtered.length, onClick: () => exportArchive(records(), "json"), children: "JSON" }),
        /* @__PURE__ */ a4(Button, { small: true, icon: "download", disabled: !filtered.length, onClick: () => exportArchive(records(), "csv"), children: "CSV" }),
        sure ? /* @__PURE__ */ a4(Button, { small: true, variant: "danger", icon: "trash", onClick: () => {
          clearMyArchive();
          setSure(false);
        }, children: t4("archive.clearSure") }) : /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", icon: "trash", disabled: !all.length, onClick: () => setSure(true), children: t4("action.clear") })
      ] }),
      filtered.length < all.length && /* @__PURE__ */ a4("p", { class: "hint", style: { margin: 0 }, children: t4("archive.onlyShown", { n: fmt(filtered.length), all: fmt(all.length) }) }),
      /* @__PURE__ */ a4("div", { class: "card flat", children: filtered.length === 0 ? /* @__PURE__ */ a4(Empty, { icon: "archive", children: t4("archive.empty") }) : /* @__PURE__ */ a4("div", { class: "scroll", style: { maxHeight: "480px" }, children: [
        filtered.slice(0, limit).map((r4) => /* @__PURE__ */ a4("div", { class: "feed-item", children: [
          /* @__PURE__ */ a4(Icon, { name: CATEGORY_ICON[r4.category] ?? "trash", class: "muted" }),
          /* @__PURE__ */ a4("div", { class: "body", children: [
            /* @__PURE__ */ a4("div", { class: "where", children: [
              (r4.username || r4.author) && /* @__PURE__ */ a4("span", { class: "priv ellipsis", children: r4.username ? `@${r4.username}` : r4.author }),
              r4.conversation && /* @__PURE__ */ a4("span", { class: "priv ellipsis", children: r4.conversation }),
              r4.createdAt && /* @__PURE__ */ a4("span", { class: "nowrap", children: formatDate(Date.parse(r4.createdAt)) })
            ] }),
            /* @__PURE__ */ a4("div", { class: "text priv", children: r4.text || r4.title || /* @__PURE__ */ a4("i", { class: "muted", children: kindLabel(r4.kind) }) })
          ] }),
          r4.link.startsWith("https://www.tiktok.com/") && /* @__PURE__ */ a4("a", { class: "btn sm ghost icon-only", href: r4.link, target: "_blank", rel: "noopener noreferrer", title: t4("item.open"), "aria-label": t4("item.open"), children: /* @__PURE__ */ a4(Icon, { name: "external", size: "sm" }) }),
          r4.blocked ? /* @__PURE__ */ a4("span", { class: "pill tiny warn", title: t4("archive.blockedHint"), children: t4(r4.blocked === "yes" ? "archive.blocked" : "archive.maybeBlocked") }) : r4.uncertain ? /* @__PURE__ */ a4("span", { class: "pill tiny warn", title: t4("archive.maybeHint"), children: t4("archive.maybe") }) : /* @__PURE__ */ a4("span", { class: "pill tiny", title: formatDate(Date.parse(r4.at)), children: doneLabel(r4.action, r4.category) })
        ] }, r4.id)),
        filtered.length > limit && /* @__PURE__ */ a4("div", { class: "list-foot", children: /* @__PURE__ */ a4(Button, { small: true, onClick: () => setLimit(limit + PAGE), children: t4("action.showMore") }) })
      ] }) })
    ] });
  }

  // src/ui/pages/FormView.tsx
  function FormView() {
    const mode = form.mode.value;
    const categories = form.categories.value;
    const o5 = form.options.value;
    return /* @__PURE__ */ a4("div", { class: "stack", children: [
      /* @__PURE__ */ a4(NotReady, {}),
      /* @__PURE__ */ a4(LastPreview, {}),
      /* @__PURE__ */ a4(
        Section,
        {
          title: t4("form.what"),
          aside: /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", icon: "refresh", disabled: tiktok.state.value !== "ok", onClick: () => void loadCounts(), title: t4("action.refresh"), "aria-label": t4("action.refresh") }),
          children: [
            /* @__PURE__ */ a4("div", { class: "cats", children: CATEGORIES.map((c4) => /* @__PURE__ */ a4(CategoryCard, { category: c4, on: categories.includes(c4) }, c4)) }),
            categories.some((c4) => IRREVERSIBLE.includes(c4)) && /* @__PURE__ */ a4("p", { class: "hint", children: t4("form.irreversible") })
          ]
        }
      ),
      categories.includes("messages") && /* @__PURE__ */ a4(Section, { title: t4("form.messages"), children: [
        /* @__PURE__ */ a4(OpenConversation, {}),
        /* @__PURE__ */ a4(
          Segmented,
          {
            value: form.filter.value.whose,
            onChange: (whose) => updateFilter({ whose }),
            label: t4("form.messages"),
            options: [{ value: "mine", label: t4("msg.mine") }, { value: "all", label: t4("msg.all") }]
          }
        ),
        /* @__PURE__ */ a4(Switch, { checked: o5.recall, onChange: (recall) => updateOptions({ recall }), label: t4("msg.recall"), desc: t4("msg.recallDesc") }),
        o5.recall && /* @__PURE__ */ a4(Switch, { checked: o5.recallOrForMe, onChange: (recallOrForMe) => updateOptions({ recallOrForMe }), label: t4("msg.orForMe"), desc: t4("msg.orForMeDesc") })
      ] }),
      categories.includes("followers") && /* @__PURE__ */ a4(Section, { title: categoryLabel("followers"), children: /* @__PURE__ */ a4(Switch, { checked: o5.blockFollowers, onChange: (blockFollowers) => updateOptions({ blockFollowers }), label: t4("followers.block"), desc: t4("followers.blockDesc") }) }),
      /* @__PURE__ */ a4(Section, { title: t4("form.how"), children: /* @__PURE__ */ a4("div", { class: "mode-cards", children: [
        /* @__PURE__ */ a4("button", { type: "button", class: `mode-card${mode === "manual" ? " on" : ""}`, onClick: () => form.mode.value = "manual", "aria-pressed": mode === "manual", children: [
          /* @__PURE__ */ a4(Icon, { name: "eye" }),
          /* @__PURE__ */ a4("div", { children: [
            /* @__PURE__ */ a4("b", { children: t4("mode.manual") }),
            /* @__PURE__ */ a4("span", { children: t4("mode.manualDesc") })
          ] })
        ] }),
        /* @__PURE__ */ a4("button", { type: "button", class: `mode-card${mode === "auto" ? " on" : ""}`, onClick: () => form.mode.value = "auto", "aria-pressed": mode === "auto", children: [
          /* @__PURE__ */ a4(Icon, { name: "zap" }),
          /* @__PURE__ */ a4("div", { children: [
            /* @__PURE__ */ a4("b", { children: t4("mode.auto") }),
            /* @__PURE__ */ a4("span", { children: t4("mode.autoDesc") })
          ] })
        ] })
      ] }) }),
      categories.length > 0 && /* @__PURE__ */ a4(Filters, {}),
      /* @__PURE__ */ a4(LeftOut, {}),
      /* @__PURE__ */ a4(Unused, {})
    ] });
  }
  function LastPreview() {
    run.found.version.value;
    const n3 = run.found.items.length;
    if (!n3 || isActive.value) return null;
    return /* @__PURE__ */ a4("div", { class: "current open-conv", children: [
      /* @__PURE__ */ a4(Icon, { name: "list", class: "muted" }),
      /* @__PURE__ */ a4("div", { class: "meta", children: [
        /* @__PURE__ */ a4("span", { children: t4("form.lastPreview") }),
        /* @__PURE__ */ a4("b", { children: t4("run.foundShort", { n: fmt(n3) }) })
      ] }),
      /* @__PURE__ */ a4(Button, { small: true, onClick: openPreview, children: t4("action.seeResults") })
    ] });
  }
  function NotReady() {
    const state = tiktok.state.value;
    if (state === "ok") return null;
    if (state === "loggedOut") return /* @__PURE__ */ a4(Banner, { tone: "warn", icon: "user", title: t4("account.loggedOut"), children: t4("account.loggedOutHint") });
    if (state === "switched") return /* @__PURE__ */ a4(Banner, { tone: "danger", icon: "user", title: t4("account.switched"), children: t4("account.switchedHint") });
    if (state === "unsupported") return /* @__PURE__ */ a4(Banner, { tone: "danger", icon: "alert", title: t4("account.unsupported"), children: t4("account.unsupportedHint") });
    return /* @__PURE__ */ a4(Banner, { tone: "info", icon: "refresh", title: t4("account.detecting"), children: t4("account.detectingHint") });
  }
  function CategoryCard({ category, on }) {
    return /* @__PURE__ */ a4("button", { type: "button", class: `cat${on ? " on" : ""}`, onClick: () => toggleCategory(category), "aria-pressed": on, title: t4(`cat.${category}Desc`), children: [
      /* @__PURE__ */ a4("span", { class: "cat-icon", children: /* @__PURE__ */ a4(Icon, { name: CATEGORY_ICON[category] }) }),
      /* @__PURE__ */ a4("span", { class: "cat-text", children: [
        /* @__PURE__ */ a4("b", { children: categoryLabel(category) }),
        /* @__PURE__ */ a4("span", { children: /* @__PURE__ */ a4(CategoryCount, { category }) })
      ] }),
      /* @__PURE__ */ a4("span", { class: `tick${on ? " on" : ""}`, children: /* @__PURE__ */ a4(Icon, { name: "check", size: "sm" }) })
    ] });
  }
  function CategoryCount({ category }) {
    if (category === "messages") {
      const open = tiktok.conversation.value;
      return open ? /* @__PURE__ */ a4("span", { class: "priv", children: open.name ?? t4("msg.open") }) : t4("msg.openShort");
    }
    const c4 = tiktok.counts.value[category];
    if (c4 === "loading") return /* @__PURE__ */ a4("span", { class: "shimmer", "aria-label": t4("form.counting") });
    if (c4 === "error") return t4("form.countError");
    if (!c4) return t4(`cat.${category}Desc`);
    if (c4.n === 0) return t4("form.countNone");
    return t4(`count.${category}`, { n: `${fmt(c4.n)}${c4.more ? "+" : ""}` });
  }
  function OpenConversation() {
    const open = tiktok.conversation.value;
    return open ? /* @__PURE__ */ a4("div", { class: "current open-conv", children: [
      /* @__PURE__ */ a4(Icon, { name: "send", class: "muted" }),
      /* @__PURE__ */ a4("div", { class: "meta", children: [
        /* @__PURE__ */ a4("span", { children: t4("msg.openNow") }),
        /* @__PURE__ */ a4("b", { class: "priv", children: open.name ?? t4("msg.open") })
      ] })
    ] }) : /* @__PURE__ */ a4(Banner, { tone: "info", icon: "message", title: t4("msg.noOpen"), children: t4("msg.noOpenHint") });
  }
  function LeftOut() {
    const out = listsLeftOut();
    if (!out.length) return null;
    return /* @__PURE__ */ a4(Banner, { tone: "warn", title: t4("filter.leftOut", { what: out.map(categoryLabel).join(", ") }), children: t4("filter.leftOutHint") });
  }
  function Unused() {
    const fields = filtersUnused();
    if (!fields.length) return null;
    return /* @__PURE__ */ a4(Banner, { tone: "warn", title: t4("filter.unused", { what: fields.map(filterLabel).join(", ") }), actions: /* @__PURE__ */ a4(Button, { small: true, onClick: dropUnused, children: t4("filter.drop") }), children: t4("filter.unusedHint") });
  }
  function accountsHint(typed, empty) {
    const bad = badAccounts(typed);
    if (bad.length) return { error: badAccountsText(bad) };
    const names = parseAccounts(typed);
    return { hint: names.length ? /* @__PURE__ */ a4("span", { class: "priv", children: names.map((a5) => `@${a5}`).join(", ") }) : t4(empty) };
  }
  function ReadField(props) {
    const input = _2(null);
    const [typing, setTyping] = s2(false);
    const read = (e4) => props.onRead(e4.currentTarget.value, e4.currentTarget.validity.badInput);
    d2(() => {
      if (props.shown === "" && input.current?.validity.badInput) input.current.value = "";
    }, [props.shown]);
    return /* @__PURE__ */ a4(Field, { label: props.label, hint: props.hint, error: props.bad && !typing ? props.error : null, children: /* @__PURE__ */ a4(
      "input",
      {
        ref: input,
        type: props.type,
        class: "input",
        ...props.type === "date" ? { max: "9999-12-31" } : { min: 0 },
        value: props.shown ?? void 0,
        onInput: read,
        onFocus: () => setTyping(true),
        onBlur: (e4) => {
          read(e4);
          setTyping(false);
        }
      }
    ) });
  }
  function DayField({ label, day, onChange }) {
    return /* @__PURE__ */ a4(
      ReadField,
      {
        type: "date",
        label,
        error: t4("filter.badDay"),
        shown: day === BAD_DAY ? null : day ?? "",
        bad: isBadDay(day),
        onRead: (value, unreadable) => onChange(unreadable ? BAD_DAY : value || null)
      }
    );
  }
  function Filters() {
    const f5 = form.filter.value;
    const categories = form.categories.value;
    const open = ui.filtersOpen.value;
    const n3 = activeFilterCount(f5, categories);
    const shown = (field) => fieldShown(field, categories);
    return /* @__PURE__ */ a4(
      Section,
      {
        title: /* @__PURE__ */ a4($, { children: [
          t4("form.filters"),
          n3 > 0 && /* @__PURE__ */ a4("span", { class: "pill accent", style: { marginLeft: "8px" }, children: n3 })
        ] }),
        open,
        onToggle: () => ui.filtersOpen.value = !open,
        aside: n3 > 0 && /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", onClick: clearFilters, children: t4("action.reset") }),
        children: [
          shown("format") && /* @__PURE__ */ a4(Field, { label: t4("filter.format"), children: /* @__PURE__ */ a4(
            Segmented,
            {
              value: f5.format,
              onChange: (format) => updateFilter({ format }),
              label: t4("filter.format"),
              options: [
                { value: "all", label: t4("filter.formatAll") },
                { value: "video", label: t4("kind.videos"), icon: "film" },
                { value: "photo", label: t4("kind.photos"), icon: "image" }
              ]
            }
          ) }),
          /* @__PURE__ */ a4(Field, { label: t4("filter.content"), hint: t4("filter.contentHint"), children: /* @__PURE__ */ a4("input", { class: "input", value: f5.content, onInput: (e4) => updateFilter({ content: e4.currentTarget.value }), placeholder: t4("filter.contentPlaceholder") }) }),
          shown("keepAccounts") && /* @__PURE__ */ a4("div", { class: shown("onlyAccounts") ? "grid-2" : void 0, children: [
            /* @__PURE__ */ a4(Field, { label: t4("filter.keepAccounts"), ...accountsHint(f5.keepAccounts, "filter.keepAccountsHint"), children: /* @__PURE__ */ a4("input", { class: "input priv", value: f5.keepAccounts, onInput: (e4) => updateFilter({ keepAccounts: e4.currentTarget.value }), placeholder: "@…, @…" }) }),
            shown("onlyAccounts") && /* @__PURE__ */ a4(Field, { label: t4("filter.onlyAccounts"), ...accountsHint(f5.onlyAccounts, "filter.onlyAccountsHint"), children: /* @__PURE__ */ a4("input", { class: "input priv", value: f5.onlyAccounts, onInput: (e4) => updateFilter({ onlyAccounts: e4.currentTarget.value }), placeholder: "@…, @…" }) })
          ] }),
          shown("people") && /* @__PURE__ */ a4($, { children: [
            /* @__PURE__ */ a4(Switch, { checked: f5.notMutual, onChange: (notMutual) => updateFilter({ notMutual }), label: t4("filter.notMutual"), desc: t4("filter.notMutualDesc") }),
            /* @__PURE__ */ a4(Switch, { checked: f5.skipVerified, onChange: (skipVerified) => updateFilter({ skipVerified }), label: t4("filter.skipVerified"), desc: t4("filter.skipVerifiedDesc") })
          ] }),
          shown("dates") && /* @__PURE__ */ a4("div", { children: [
            /* @__PURE__ */ a4("div", { class: "grid-2", children: [
              /* @__PURE__ */ a4(DayField, { label: t4("filter.after"), day: f5.afterDate, onChange: (afterDate) => updateFilter({ afterDate }) }),
              /* @__PURE__ */ a4(DayField, { label: t4("filter.before"), day: f5.beforeDate, onChange: (beforeDate) => updateFilter({ beforeDate }) })
            ] }),
            /* @__PURE__ */ a4("p", { class: "hint", children: t4("filter.datesHint") })
          ] }),
          /* @__PURE__ */ a4(
            ReadField,
            {
              type: "number",
              label: t4("filter.keepNewest"),
              hint: t4("filter.keepNewestHint"),
              error: t4("filter.badNumber"),
              shown: f5.keepNewest === BAD_NUMBER ? null : String(f5.keepNewest ?? ""),
              bad: f5.keepNewest === BAD_NUMBER,
              onRead: (value, unreadable) => {
                const n4 = Math.floor(Number(value));
                updateFilter({ keepNewest: unreadable || n4 < 0 ? BAD_NUMBER : n4 || null });
              }
            }
          )
        ]
      }
    );
  }

  // src/ui/components/Player.tsx
  var playing = null;
  function takeOver(el) {
    if (playing && playing !== el) playing.pause();
    playing = el;
    quietPage();
  }
  function unload(el) {
    if (!el) return;
    el.pause();
    el.removeAttribute("src");
    el.load();
    if (playing === el) playing = null;
  }
  async function autoStart(el, forced) {
    try {
      await el.play();
    } catch (err) {
      if (err?.name !== "NotAllowedError" || !(el instanceof HTMLVideoElement)) return;
      forced.current = true;
      el.muted = true;
      await el.play().catch(() => void 0);
    }
  }
  function VideoPlayer({ item, video }) {
    const ref = _2(null);
    const forced = _2(false);
    y2(() => {
      const el = ref.current;
      const { volume, muted, autoplay } = settings.peek();
      el.volume = volume;
      el.muted = muted;
      if (autoplay) void autoStart(el, forced);
      return () => unload(el);
    }, []);
    const ratio = video.width && video.height ? `${video.width} / ${video.height}` : "9 / 16";
    return /* @__PURE__ */ a4("div", { class: "media priv", style: { aspectRatio: ratio }, children: /* @__PURE__ */ a4(
      "video",
      {
        ref,
        src: video.url,
        poster: item.cover ?? void 0,
        controls: true,
        loop: true,
        playsInline: true,
        preload: "auto",
        onPlay: (e4) => takeOver(e4.currentTarget),
        onVolumeChange: (e4) => {
          const { volume, muted } = e4.currentTarget;
          if (forced.current && muted) return;
          forced.current = false;
          const s4 = settings.peek();
          if (s4.volume !== volume || s4.muted !== muted) updateSettings({ volume, muted });
        },
        onError: () => mediaFailed(item)
      }
    ) });
  }
  function SoundPlayer({ item, sound, duration, autoplay = false, bare = false }) {
    const ref = _2(null);
    const forced = _2(false);
    const [on, setOn] = s2(false);
    const [at, setAt] = s2(0);
    const [length, setLength] = s2(duration ?? 0);
    const { volume, muted } = settings.value;
    y2(() => {
      const el = ref.current;
      if (autoplay && settings.peek().autoplay) void autoStart(el, forced);
      return () => unload(el);
    }, []);
    y2(() => {
      ref.current.volume = volume;
      ref.current.muted = muted;
    }, [volume, muted]);
    const toggle = () => {
      const el = ref.current;
      if (el.paused) void el.play().catch(() => void 0);
      else el.pause();
    };
    const seek = (to) => {
      setAt(to);
      ref.current.currentTime = to;
    };
    return /* @__PURE__ */ a4("div", { class: `sound${bare ? " bare" : ""}`, onClick: (e4) => e4.stopPropagation(), children: [
      /* @__PURE__ */ a4(
        "audio",
        {
          ref,
          src: sound.url,
          preload: autoplay ? "auto" : "none",
          loop: false,
          onPlay: (e4) => {
            takeOver(e4.currentTarget);
            setOn(true);
          },
          onPause: () => setOn(false),
          onEnded: () => setOn(false),
          onTimeUpdate: (e4) => setAt(e4.currentTarget.currentTime),
          onLoadedMetadata: (e4) => Number.isFinite(e4.currentTarget.duration) && setLength(e4.currentTarget.duration),
          onError: () => mediaFailed(item)
        }
      ),
      !bare && /* @__PURE__ */ a4("div", { class: "sound-head", children: [
        /* @__PURE__ */ a4("span", { class: `disc priv${on ? " on" : ""}`, children: sound.cover ? /* @__PURE__ */ a4("img", { src: sound.cover, alt: "" }) : /* @__PURE__ */ a4(Icon, { name: "music", size: "sm" }) }),
        /* @__PURE__ */ a4("div", { class: "grow", children: [
          /* @__PURE__ */ a4("b", { class: "priv ellipsis", children: sound.title || t4("kind.sound") }),
          /* @__PURE__ */ a4("span", { class: "priv ellipsis", children: sound.author })
        ] })
      ] }),
      /* @__PURE__ */ a4("div", { class: "sound-bar", children: [
        /* @__PURE__ */ a4("button", { type: "button", class: "play", onClick: toggle, "aria-label": t4(on ? "player.pause" : "player.play"), title: t4(on ? "player.pause" : "player.play"), children: /* @__PURE__ */ a4(Icon, { name: on ? "pause" : "play", size: "sm" }) }),
        /* @__PURE__ */ a4("span", { class: "time", children: clock(at) }),
        /* @__PURE__ */ a4(
          "input",
          {
            type: "range",
            class: "seek",
            min: 0,
            max: Math.max(length, 0.1),
            step: 0.1,
            value: Math.min(at, length),
            style: { "--at": `${length ? Math.min(100, at / length * 100) : 0}%` },
            "aria-label": t4("player.seek"),
            "aria-valuetext": `${clock(at)} / ${clock(length)}`,
            onInput: (e4) => seek(Number(e4.currentTarget.value))
          }
        ),
        /* @__PURE__ */ a4("span", { class: "time", children: clock(length) }),
        !bare && /* @__PURE__ */ a4("button", { type: "button", class: "play quiet", onClick: () => updateSettings({ muted: !muted }), "aria-pressed": muted, "aria-label": t4(muted ? "player.unmute" : "player.mute"), title: t4(muted ? "player.unmute" : "player.mute"), children: /* @__PURE__ */ a4(Icon, { name: muted ? "volumeOff" : "volume", size: "sm" }) })
      ] })
    ] });
  }
  function Photos({ images }) {
    const [at, setAt] = s2(0);
    const n3 = images.length;
    const go = (by) => setAt((at + by + n3) % n3);
    y2(() => {
      if (n3 > 1) new Image().src = images[(at + 1) % n3];
    }, [at]);
    return /* @__PURE__ */ a4("div", { class: "media photos priv", children: [
      /* @__PURE__ */ a4("img", { src: images[at], alt: t4("player.photo", { i: at + 1, n: n3 }), draggable: false }),
      n3 > 1 && /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4("button", { type: "button", class: "turn left", onClick: () => go(-1), "aria-label": t4("player.prevPhoto"), children: /* @__PURE__ */ a4(Icon, { name: "chevronLeft" }) }),
        /* @__PURE__ */ a4("button", { type: "button", class: "turn right", onClick: () => go(1), "aria-label": t4("player.nextPhoto"), children: /* @__PURE__ */ a4(Icon, { name: "chevronLeft" }) }),
        /* @__PURE__ */ a4("span", { class: "pager", children: [
          at + 1,
          " / ",
          n3
        ] })
      ] })
    ] });
  }
  function MediaPreview({ item }) {
    mediaVersion.value;
    const m5 = mediaOf(item, true);
    if (m5.status === "loading") {
      return /* @__PURE__ */ a4("div", { class: "media-wrap", children: /* @__PURE__ */ a4("div", { class: "media loading", "aria-busy": "true", children: [
        /* @__PURE__ */ a4("span", { class: "spinner" }),
        /* @__PURE__ */ a4("span", { class: "muted", children: t4("player.loading") })
      ] }) });
    }
    if (m5.status !== "ready") {
      return /* @__PURE__ */ a4("div", { class: "media-wrap", children: /* @__PURE__ */ a4("div", { class: "media failed", children: [
        item.cover ? /* @__PURE__ */ a4("img", { class: "ghost-cover priv", src: item.cover, alt: "" }) : /* @__PURE__ */ a4(Icon, { name: KIND_ICON[item.kind] }),
        /* @__PURE__ */ a4("span", { class: "muted", children: t4(m5.status === "error" ? "player.error" : "player.none") }),
        m5.status === "error" && /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", icon: "refresh", onClick: () => retryMedia(item), children: t4("action.retry") })
      ] }) });
    }
    const { video, images, sound, duration } = m5.media;
    return /* @__PURE__ */ a4("div", { class: "media-wrap", children: [
      video && /* @__PURE__ */ a4(VideoPlayer, { item, video }, video.url),
      images.length > 0 && /* @__PURE__ */ a4(Photos, { images }, images[0]),
      !video && sound && /* @__PURE__ */ a4(SoundPlayer, { item, sound, duration, autoplay: true }, sound.url)
    ] });
  }

  // src/ui/components/ItemDetails.tsx
  function ItemHead({ item }) {
    const p4 = item.author;
    const me = tiktok.me.value;
    const mine = item.category === "messages" ? item.mine : item.category === "posts" || item.category === "drafts";
    const who = item.category === "comments" ? t4("item.under", { name: p4?.name || p4?.username || "?" }) : p4?.name || p4?.username || (mine ? me?.displayName ?? "" : t4("item.unknownAuthor"));
    return /* @__PURE__ */ a4("div", { class: "review-head", children: [
      /* @__PURE__ */ a4(Avatar, { url: p4?.avatar ?? (mine ? me?.avatarUrl : null), name: p4?.name || me?.displayName || "?" }),
      /* @__PURE__ */ a4("div", { class: "meta", children: [
        /* @__PURE__ */ a4("b", { class: "priv", children: [
          who,
          p4?.verified && /* @__PURE__ */ a4(Icon, { name: "checkCircle", size: "sm", class: "verified" })
        ] }),
        /* @__PURE__ */ a4("span", { children: [
          p4?.username && /* @__PURE__ */ a4("span", { class: "priv", children: [
            "@",
            p4.username
          ] }),
          p4?.username && item.createdAt ? " · " : "",
          formatDate(item.createdAt)
        ] })
      ] }),
      /* @__PURE__ */ a4("span", { class: "pill", children: [
        /* @__PURE__ */ a4(Icon, { name: KIND_ICON[item.kind], size: "sm" }),
        kindLabel(item.kind)
      ] })
    ] });
  }
  function ItemText({ item }) {
    mediaVersion.value;
    const m5 = playable(item) ? mediaOf(item) : null;
    const duration = m5?.status === "ready" ? m5.media.duration : null;
    const main = item.kind === "person" ? item.text : item.kind === "sound" && duration !== null ? "" : headline(item);
    return /* @__PURE__ */ a4($, { children: [
      item.kind === "comment" || item.kind === "reply" || item.category === "messages" ? /* @__PURE__ */ a4("div", { class: "bubble priv mine", children: main }) : main && /* @__PURE__ */ a4("p", { class: "caption priv", children: main }),
      (item.kind === "comment" || item.kind === "reply") && item.title && /* @__PURE__ */ a4("p", { class: "hint priv", children: t4("item.videoTitle", { title: item.title }) }),
      /* @__PURE__ */ a4("div", { class: "chips", children: [
        item.relation && /* @__PURE__ */ a4("span", { class: `pill${item.relation === "mutual" ? " success" : ""}`, children: t4(`relation.${item.relation}`) }),
        item.category === "messages" && /* @__PURE__ */ a4("span", { class: "pill", children: t4(item.mine ? "msg.sentByMe" : "msg.received") }),
        duration !== null && item.kind !== "sound" && /* @__PURE__ */ a4("span", { class: "pill", children: [
          /* @__PURE__ */ a4(Icon, { name: "clock", size: "sm" }),
          clock(duration)
        ] }),
        item.unavailable && /* @__PURE__ */ a4("span", { class: "pill warn", children: t4("item.unavailable") })
      ] }),
      item.link && /* @__PURE__ */ a4("a", { class: "link small", href: item.link, target: "_blank", rel: "noopener noreferrer", children: [
        /* @__PURE__ */ a4(Icon, { name: "external", size: "sm" }),
        " ",
        t4("item.open")
      ] })
    ] });
  }
  function ItemCard({ item, children }) {
    const media = playable(item);
    const side = /* @__PURE__ */ a4("div", { class: "review-side", children: [
      /* @__PURE__ */ a4(ItemText, { item }),
      children
    ] });
    return /* @__PURE__ */ a4($, { children: [
      /* @__PURE__ */ a4(ItemHead, { item }),
      /* @__PURE__ */ a4("div", { class: `review-body${item.kind === "sound" ? " column" : ""}`, children: [
        media && /* @__PURE__ */ a4(MediaPreview, { item }),
        !media && item.cover && /* @__PURE__ */ a4("div", { class: "media-wrap", children: /* @__PURE__ */ a4("div", { class: "media priv", children: /* @__PURE__ */ a4("img", { src: item.cover, alt: "" }) }) }),
        side
      ] })
    ] });
  }

  // src/ui/components/Thumb.tsx
  function Thumb({ item }) {
    const [failed, setFailed] = s2(false);
    if (item.kind === "person" || item.category === "messages" && item.author) {
      return /* @__PURE__ */ a4(Avatar, { url: item.author?.avatar, name: item.author?.name || "?" });
    }
    return /* @__PURE__ */ a4("span", { class: `thumb priv${item.kind === "sound" ? " square" : ""}`, "aria-hidden": "true", children: item.cover && !failed ? /* @__PURE__ */ a4("img", { src: item.cover, alt: "", loading: "lazy", onError: () => setFailed(true) }) : /* @__PURE__ */ a4(Icon, { name: KIND_ICON[item.kind], size: "sm" }) });
  }

  // src/ui/pages/RunView.tsx
  function RunView() {
    const stats = run.stats.value;
    const mode = run.mode.value;
    const active = isActive.value;
    run.results.version.value;
    const pct = percentDone(stats);
    const recent = run.results.items.slice(-60).reverse();
    const waitS = useLongWait(stats?.waitUntil);
    return /* @__PURE__ */ a4("div", { class: "stack", children: [
      /* @__PURE__ */ a4("div", { class: "card hero", children: [
        /* @__PURE__ */ a4("div", { class: "hero-top", children: [
          /* @__PURE__ */ a4("div", { class: "hero-pct", children: pct !== null ? `${Math.floor(pct)}%` : stats ? fmt(mode === "preview" ? stats.matched : stats.processed) : "…" }),
          /* @__PURE__ */ a4("div", { class: "hero-sub", children: [
            stats?.current ? /* @__PURE__ */ a4("span", { class: "priv", children: t4("run.reading", { what: sourceLabel(stats.current.category, stats.current.name) }) }) : t4(active ? "run.working" : `run.over.${run.halt.value ?? (stats?.unread ? "incomplete" : "done")}`),
            waitS !== null && /* @__PURE__ */ a4("div", { children: t4("run.pauseUntil", { s: waitS }) })
          ] })
        ] }),
        (active || pct !== null) && /* @__PURE__ */ a4(Progress, { value: pct, tone: mode === "preview" ? void 0 : "danger", paused: run.status.value === "paused" }),
        stats && /* @__PURE__ */ a4("div", { class: "stats", children: [
          mode !== "selection" && /* @__PURE__ */ a4(Stat, { label: t4("stat.lists"), value: `${fmt(stats.sourcesDone)} / ${fmt(stats.sourcesTotal)}` }),
          mode !== "selection" && /* @__PURE__ */ a4(Stat, { label: t4("stat.scanned"), value: fmt(stats.scanned) }),
          /* @__PURE__ */ a4(Stat, { label: t4("stat.found"), value: fmt(stats.matched) }),
          mode !== "preview" && /* @__PURE__ */ a4(Stat, { label: t4("stat.removed"), value: fmt(stats.removed), tone: "success" }),
          stats.forMeOnly > 0 && /* @__PURE__ */ a4(Stat, { label: t4("stat.forMeOnly"), value: fmt(stats.forMeOnly), tone: "danger" }),
          stats.recalled > 0 && /* @__PURE__ */ a4(Stat, { label: t4("stat.recalled"), value: fmt(stats.recalled), tone: "success" }),
          stats.failed > 0 && /* @__PURE__ */ a4(Stat, { label: t4("stat.failed"), value: fmt(stats.failed), tone: "danger" }),
          stats.etaMs !== null && active && /* @__PURE__ */ a4(Stat, { label: t4("stat.eta"), value: `~${formatDuration(stats.etaMs)}` })
        ] })
      ] }),
      /* @__PURE__ */ a4(Halted, {}),
      /* @__PURE__ */ a4(Unread, { n: stats?.unread }),
      /* @__PURE__ */ a4(AfterRun, {}),
      mode !== "preview" && /* @__PURE__ */ a4(Section, { title: t4("run.activity"), children: recent.length === 0 ? /* @__PURE__ */ a4(Empty, { icon: "clock", children: t4("run.noActivity") }) : /* @__PURE__ */ a4("div", { class: "card flat", children: recent.map((r4) => /* @__PURE__ */ a4(ResultRow, { r: r4 }, `${r4.item.key}:${r4.at}`)) }) }),
      !active && /* @__PURE__ */ a4(Button, { variant: "ghost", icon: "chevronLeft", onClick: () => ui.view.value = "form", children: t4("action.newCleanup") })
    ] });
  }
  function AfterRun() {
    run.found.version.value;
    run.failed.version.value;
    const failed = run.failed.items.length;
    const found = run.found.items.length;
    if (isActive.value || !failed && !found) return null;
    return /* @__PURE__ */ a4("div", { class: "row wrap", children: [
      found > 0 && /* @__PURE__ */ a4(Button, { icon: "list", onClick: openPreview, children: [
        t4("action.seeResults"),
        " (",
        fmt(found),
        ")"
      ] }),
      failed > 0 && /* @__PURE__ */ a4(Button, { icon: "refresh", disabled: tiktok.state.value !== "ok", onClick: () => void reviewFailed(), children: t4("action.reviewFailed", { n: fmt(failed) }) })
    ] });
  }
  function Halted() {
    const halt = run.halt.value;
    if (!halt || halt === "stopped" || isActive.value) return null;
    return /* @__PURE__ */ a4(Banner, { tone: "danger", icon: "alert", title: t4(`halt.${halt}`), children: t4(`halt.${halt}Hint`) });
  }
  var Unread = ({ n: n3 }) => n3 ? /* @__PURE__ */ a4(Banner, { tone: "warn", icon: "alert", title: t4("run.unread", { n: fmt(n3) }), children: t4("run.unreadHint") }) : null;
  function ResultRow({ r: r4 }) {
    const failed = r4.outcome === "failed";
    const { item } = r4;
    return /* @__PURE__ */ a4("div", { class: "feed-item", children: [
      /* @__PURE__ */ a4(Thumb, { item }),
      /* @__PURE__ */ a4("div", { class: "body", children: [
        /* @__PURE__ */ a4("div", { class: `text priv${failed ? "" : " strike"}`, children: headline(item) }),
        /* @__PURE__ */ a4("div", { class: "where", children: [
          /* @__PURE__ */ a4("span", { children: categoryLabel(item.category) }),
          handle(item) && /* @__PURE__ */ a4("span", { class: "priv ellipsis", children: handle(item) })
        ] }),
        failed && /* @__PURE__ */ a4("div", { class: "hint error", children: errorText(r4.error) }),
        r4.outcome === "gone" && /* @__PURE__ */ a4("div", { class: "hint", children: t4("run.alreadyGone") })
      ] }),
      /* @__PURE__ */ a4("span", { class: `pill tiny ${failed ? "danger" : "success"}`, children: [
        /* @__PURE__ */ a4(Icon, { name: failed ? "xCircle" : ACTION_ICON[r4.decision], size: "sm" }),
        failed ? actionLabel(r4.decision, item.category) : doneLabel(r4.decision, item.category)
      ] })
    ] });
  }

  // src/ui/pages/ResultsView.tsx
  var STEP = 60;
  function ResultsView() {
    run.found.version.value;
    run.unticked.version.value;
    const { unticked } = run;
    const [only, setOnly] = s2("all");
    const all = run.found.items;
    const lists = /* @__PURE__ */ new Map();
    for (const f5 of all) {
      const list = lists.get(f5.item.category);
      if (list) list.push(f5);
      else lists.set(f5.item.category, [f5]);
    }
    const shown = [...lists].filter(([c4]) => only === "all" || !lists.has(only) || c4 === only);
    const count = all.reduce((n3, f5) => n3 + (unticked.has(f5.item.key) ? 0 : 1), 0);
    const made = run.preview.value;
    if (!all.length) {
      return /* @__PURE__ */ a4("div", { class: "stack", children: [
        /* @__PURE__ */ a4(Unread, { n: made?.unread }),
        /* @__PURE__ */ a4(Empty, { icon: "checkCircle", children: t4("results.none") }),
        /* @__PURE__ */ a4(Button, { variant: "ghost", icon: "chevronLeft", onClick: () => ui.view.value = "form", children: t4("action.back") })
      ] });
    }
    const keys = shown.flatMap(([, list]) => list.map((f5) => f5.item.key));
    return /* @__PURE__ */ a4("div", { class: "stack", children: [
      /* @__PURE__ */ a4(Unread, { n: made?.unread }),
      made?.changed && /* @__PURE__ */ a4(Banner, { tone: "info", icon: "info", title: t4("results.changed"), children: t4("results.changedHint") }),
      /* @__PURE__ */ a4("div", { class: "row wrap", children: [
        lists.size > 1 && /* @__PURE__ */ a4(
          Segmented,
          {
            value: lists.has(only) ? only : "all",
            onChange: setOnly,
            label: t4("form.what"),
            options: [
              { value: "all", label: t4("results.all", { n: fmt(all.length) }) },
              ...[...lists].map(([c4, list]) => ({ value: c4, label: fmt(list.length), icon: CATEGORY_ICON[c4], title: categoryLabel(c4) }))
            ]
          }
        ),
        /* @__PURE__ */ a4("div", { class: "spacer" }),
        /* @__PURE__ */ a4("div", { class: "row", style: { gap: "4px" }, children: [
          /* @__PURE__ */ a4("span", { class: "hint", children: t4("results.ticked", { n: fmt(count) }) }),
          /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", onClick: () => tickAll(true, keys), children: t4("action.all") }),
          /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", onClick: () => tickAll(false, keys), children: t4("action.none") })
        ] })
      ] }),
      shown.map(([c4, list]) => /* @__PURE__ */ a4(ResultList, { category: c4, list }, c4)),
      /* @__PURE__ */ a4(Viewer, {})
    ] });
  }
  function ResultList({ category, list }) {
    const [limit, setLimit] = s2(STEP);
    const grid = VIDEO_LISTS.includes(category);
    return /* @__PURE__ */ a4("section", { class: "section", children: [
      /* @__PURE__ */ a4("div", { class: "section-head", children: [
        /* @__PURE__ */ a4(Icon, { name: CATEGORY_ICON[category], size: "sm", class: "muted" }),
        /* @__PURE__ */ a4("h3", { children: [
          categoryLabel(category),
          " · ",
          fmt(list.length)
        ] })
      ] }),
      grid ? /* @__PURE__ */ a4("div", { class: "tiles", children: list.slice(0, limit).map((f5) => /* @__PURE__ */ a4(Tile, { item: f5.item }, f5.item.key)) }) : /* @__PURE__ */ a4("div", { class: "card flat", children: list.slice(0, limit).map((f5) => /* @__PURE__ */ a4(Row, { item: f5.item }, f5.item.key)) }),
      list.length > limit && /* @__PURE__ */ a4("div", { class: "row", children: [
        /* @__PURE__ */ a4("span", { class: "hint", children: t4("results.more", { n: fmt(list.length - limit) }) }),
        /* @__PURE__ */ a4(Button, { small: true, onClick: () => setLimit(limit + STEP * 2), children: t4("action.showMore") })
      ] })
    ] });
  }
  var ticked = (item) => {
    run.unticked.version.value;
    return !run.unticked.has(item.key);
  };
  var Tick = ({ item }) => /* @__PURE__ */ a4(
    "input",
    {
      type: "checkbox",
      class: "check",
      checked: ticked(item),
      "aria-label": headline(item),
      onClick: (e4) => e4.stopPropagation(),
      onChange: () => toggleTick(item.key)
    }
  );
  var view = (item) => ui.viewing.value = item.key;
  function Tile({ item }) {
    const [over, setOver] = s2(false);
    const [noCover, setNoCover] = s2(false);
    const timer = _2(null);
    const leave = () => {
      if (timer.current) clearTimeout(timer.current);
      setOver(false);
    };
    y2(() => () => void (timer.current && clearTimeout(timer.current)), []);
    const video = item.media?.video;
    return /* @__PURE__ */ a4("div", { class: `tile${ticked(item) ? "" : " off"}`, onPointerEnter: () => timer.current = setTimeout(() => setOver(true), 250), onPointerLeave: leave, children: [
      /* @__PURE__ */ a4("button", { type: "button", class: "tile-open priv", onClick: () => view(item), "aria-label": t4("results.open", { name: headline(item) }), children: [
        item.cover && !noCover ? /* @__PURE__ */ a4("img", { src: item.cover, alt: "", loading: "lazy", onError: () => setNoCover(true) }) : /* @__PURE__ */ a4(Icon, { name: item.kind === "photo" ? "image" : "film" }),
        over && video && /* @__PURE__ */ a4("video", { src: video.url, muted: true, autoPlay: true, loop: true, playsInline: true }),
        /* @__PURE__ */ a4("span", { class: "tile-foot", children: [
          /* @__PURE__ */ a4("b", { children: handle(item) }),
          /* @__PURE__ */ a4("span", { children: headline(item) })
        ] }),
        /* @__PURE__ */ a4("span", { class: "tile-tag", children: item.kind === "photo" ? /* @__PURE__ */ a4(Icon, { name: "image", size: "sm" }) : item.unavailable ? t4("item.unavailableShort") : clock(item.media?.duration) })
      ] }),
      /* @__PURE__ */ a4(Tick, { item })
    ] });
  }
  function Row({ item }) {
    mediaVersion.value;
    const sound = item.kind === "sound" ? mediaOf(item) : null;
    const player = sound?.status === "ready" && sound.media.sound;
    return /* @__PURE__ */ a4("div", { class: `msg-row${ticked(item) ? "" : " off"}`, onClick: () => toggleTick(item.key), children: [
      /* @__PURE__ */ a4(Tick, { item }),
      /* @__PURE__ */ a4(Thumb, { item }),
      /* @__PURE__ */ a4("div", { class: "body", children: [
        /* @__PURE__ */ a4("div", { class: "text priv", children: headline(item) }),
        /* @__PURE__ */ a4("div", { class: "top", children: [
          /* @__PURE__ */ a4("span", { class: "priv ellipsis", children: item.kind === "comment" || item.kind === "reply" ? t4("item.under", { name: handle(item) || "?" }) : handle(item) }),
          item.createdAt > 0 && /* @__PURE__ */ a4("span", { class: "nowrap", children: formatDate(item.createdAt) }),
          item.relation && /* @__PURE__ */ a4("span", { class: "nowrap", children: t4(`relation.${item.relation}`) })
        ] }),
        player && /* @__PURE__ */ a4(SoundPlayer, { item, sound: player, duration: sound.media.duration, bare: true }, player.url)
      ] }),
      (playable(item) || item.link) && item.kind !== "sound" && /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", icon: playable(item) ? "play" : "eye", title: t4("results.look"), "aria-label": t4("results.look"), onClick: (e4) => {
        e4.stopPropagation();
        view(item);
      } })
    ] });
  }
  function Viewer() {
    const key = ui.viewing.value;
    const ref = _2(null);
    const items = run.found.items;
    const at = key ? items.findIndex((f5) => f5.item.key === key) : -1;
    const item = items[at]?.item;
    y2(() => ref.current?.focus(), [item?.key]);
    y2(() => () => void (ui.viewing.value = null), []);
    if (!item) return null;
    const close = () => ui.viewing.value = null;
    const go = (by) => {
      const next2 = items[at + by];
      if (next2) view(next2.item);
    };
    return /* @__PURE__ */ a4("div", { class: "overlay", onClick: (e4) => e4.target === e4.currentTarget && close(), children: /* @__PURE__ */ a4(
      "div",
      {
        ref,
        class: "dialog viewer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": headline(item),
        tabIndex: -1,
        onKeyDown: (e4) => {
          const el = e4.target;
          const inPlayer = /^(VIDEO|AUDIO)$/.test(el.tagName) || el.type === "range";
          if (e4.key === "Escape") close();
          else if (e4.key === "ArrowRight" && !inPlayer) go(1);
          else if (e4.key === "ArrowLeft" && !inPlayer) go(-1);
          else return;
          e4.preventDefault();
        },
        children: [
          /* @__PURE__ */ a4("div", { class: "scroll viewer-body", children: /* @__PURE__ */ a4(ItemCard, { item, children: /* @__PURE__ */ a4("label", { class: "row", style: { cursor: "pointer" }, children: [
            /* @__PURE__ */ a4(Tick, { item }),
            t4("results.tickThis")
          ] }) }, item.key) }),
          /* @__PURE__ */ a4("div", { class: "row", children: [
            /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", icon: "chevronLeft", disabled: at <= 0, onClick: () => go(-1), children: t4("review.prev") }),
            /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", disabled: at >= items.length - 1, onClick: () => go(1), children: [
              t4("review.next"),
              /* @__PURE__ */ a4(Icon, { name: "arrowRight", size: "sm" })
            ] }),
            /* @__PURE__ */ a4("span", { class: "hint", children: [
              fmt(at + 1),
              " / ",
              fmt(items.length)
            ] }),
            /* @__PURE__ */ a4("div", { class: "spacer" }),
            /* @__PURE__ */ a4(Button, { small: true, onClick: close, children: t4("action.close") })
          ] })
        ]
      }
    ) });
  }

  // src/ui/pages/ReviewView.tsx
  var isOurs = (e4) => e4.composedPath().some((n3) => n3 instanceof HTMLElement && n3.id === "untiktok");
  var lastClickOurs = true;
  function ReviewView() {
    run.review.version.value;
    const at = run.reviewAt.value;
    const items = run.review.items;
    run.decisions.version.value;
    run.outcomes.version.value;
    const { decisions, outcomes } = run;
    const stats = run.stats.value;
    const active = isActive.value;
    const scanning = active && !!stats?.reading;
    const cur = items[at] ?? null;
    y2(() => prefetch(items.slice(at + 1, at + 4).map((f5) => f5.item)), [at, items.length]);
    useReviewKeys();
    const reviewedAll = items.length > 0 && items.every((f5) => decisions.has(f5.item.key));
    const done = stats ? stats.removed + stats.recalled : 0;
    return /* @__PURE__ */ a4("div", { class: "stack", children: [
      /* @__PURE__ */ a4("div", { class: "row wrap", children: [
        /* @__PURE__ */ a4("span", { class: "pill accent", children: t4("review.position", { i: fmt(Math.min(at + 1, items.length)), n: `${fmt(items.length)}${scanning ? "+" : ""}` }) }),
        cur && /* @__PURE__ */ a4("span", { class: "pill", children: categoryLabel(cur.item.category) }),
        scanning && /* @__PURE__ */ a4("span", { class: "pill", children: [
          /* @__PURE__ */ a4("span", { class: "spinner tiny" }),
          t4("review.stillReading")
        ] }),
        done > 0 && /* @__PURE__ */ a4("span", { class: "pill success", children: t4("review.doneCount", { n: fmt(done) }) }),
        stats && stats.failed > 0 && /* @__PURE__ */ a4("span", { class: "pill danger", children: t4("review.failedCount", { n: fmt(stats.failed) }) })
      ] }),
      /* @__PURE__ */ a4(Halted, {}),
      /* @__PURE__ */ a4(Unread, { n: stats?.unread }),
      /* @__PURE__ */ a4(AfterRun, {}),
      cur ? /* @__PURE__ */ a4(ReviewCard, { f: cur, decision: decisions.get(cur.item.key), result: outcomes.get(cur.item.key), active }, cur.item.key) : items.length === 0 ? /* @__PURE__ */ a4(Empty, { icon: scanning ? "search" : "checkCircle", children: scanning ? t4("review.searching") : active ? t4("review.nothing") : t4("review.nothingFound") }) : /* @__PURE__ */ a4(Empty, { icon: "checkCircle", children: reviewedAll ? t4(scanning ? "review.searchingMore" : active ? "review.allDecidedRunning" : "review.allDone") : t4("review.end") }),
      /* @__PURE__ */ a4("div", { class: "row wrap", children: [
        /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", icon: "chevronLeft", disabled: at <= 0, onClick: () => goTo(at - 1), children: t4("review.prev") }),
        /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", disabled: at >= items.length, onClick: () => goTo(at + 1), children: [
          t4("review.next"),
          /* @__PURE__ */ a4(Icon, { name: "arrowRight", size: "sm" })
        ] }),
        /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", disabled: reviewedAll || !items.length, onClick: () => goTo(nextUndecided()), children: t4("review.nextUndecided") }),
        /* @__PURE__ */ a4("div", { class: "spacer" }),
        canDecide() && items.length > 0 && (!reviewedAll || scanning) && /* @__PURE__ */ a4($, { children: [
          /* @__PURE__ */ a4(Button, { small: true, onClick: () => void decideRest("keep"), children: t4("review.keepRest") }),
          /* @__PURE__ */ a4(Button, { small: true, variant: "danger", onClick: () => void decideRest("proposed"), children: t4("review.applyRest") })
        ] })
      ] }),
      /* @__PURE__ */ a4("p", { class: "hint", children: t4(cur && possibleActions(cur.item).includes("recall") ? "review.keysMessages" : "review.keys") }),
      !active && /* @__PURE__ */ a4(Button, { variant: "ghost", icon: "chevronLeft", onClick: () => ui.view.value = "form", children: t4("action.newCleanup") })
    ] });
  }
  function useReviewKeys() {
    y2(() => {
      const onKey = (e4) => {
        if (!ui.open.peek() || ui.captcha.peek() || confirmDialog.peek() || e4.ctrlKey || e4.metaKey || e4.altKey) return;
        const el = e4.composedPath()[0];
        const slider = el instanceof HTMLInputElement && el.type === "range";
        if (el && !slider && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return;
        if (!isOurs(e4)) {
          const focused = document.activeElement;
          if (!lastClickOurs || focused && focused !== document.body && focused !== document.documentElement) return;
        }
        const k4 = e4.key.toLowerCase();
        if ((k4 === "arrowright" || k4 === "arrowleft") && el && (slider || /^(AUDIO|VIDEO)$/.test(el.tagName))) return;
        const decision = k4 === "k" ? "keep" : k4 === "d" || k4 === "delete" ? "remove" : k4 === "e" ? "recall" : null;
        if (k4 === "arrowright") goTo(run.reviewAt.peek() + 1);
        else if (k4 === "arrowleft") goTo(run.reviewAt.peek() - 1);
        else if (decision) {
          if (!e4.repeat) decide(decision);
        } else return;
        e4.preventDefault();
        e4.stopImmediatePropagation();
      };
      lastClickOurs = true;
      const onPointer = (e4) => lastClickOurs = isOurs(e4);
      window.addEventListener("pointerdown", onPointer, true);
      window.addEventListener("keydown", onKey, true);
      return () => {
        window.removeEventListener("pointerdown", onPointer, true);
        window.removeEventListener("keydown", onKey, true);
      };
    }, []);
  }
  var KEY = { keep: "K", remove: "D", recall: "E" };
  function ReviewCard({ f: f5, decision, result, active }) {
    const { item } = f5;
    const c4 = item.category;
    const open = active && canDecide();
    let state = "";
    if (decision !== void 0) {
      if (result?.outcome === "failed") state = t4("review.failed", { error: errorText(result.error) });
      else if (result?.outcome === "gone") state = t4("run.alreadyGone");
      else if (result) state = doneLabel(result.decision, c4) + (decision === "recall" && result.decision === "remove" ? ` ${t4("review.onlyForMe")}` : "");
      else if (decision === "keep") state = doneLabel("keep", c4);
      else state = t4(active ? "review.queued" : "review.notDone", { action: actionLabel(decision, c4) });
    }
    const failed = result?.outcome === "failed";
    const choose = decision === void 0 || failed && open;
    return /* @__PURE__ */ a4("div", { class: `card review${choose ? "" : " decided"}`, children: /* @__PURE__ */ a4(ItemCard, { item, children: [
      decision !== void 0 && /* @__PURE__ */ a4(Banner, { tone: failed ? "danger" : "info", icon: failed ? "xCircle" : ACTION_ICON[result?.decision ?? decision], children: state }),
      choose && /* @__PURE__ */ a4("div", { class: "review-actions", children: [
        /* @__PURE__ */ a4(Button, { icon: "check", disabled: !open, onClick: () => decide("keep"), children: [
          t4("action.keep"),
          " ",
          /* @__PURE__ */ a4("kbd", { children: KEY.keep })
        ] }),
        possibleActions(item).map((a5) => /* @__PURE__ */ a4(Button, { variant: "danger", icon: ACTION_ICON[a5], disabled: !open, onClick: () => decide(a5), children: [
          c4 === "messages" && a5 === "remove" ? t4("action.forMe") : actionLabel(a5, c4),
          " ",
          /* @__PURE__ */ a4("kbd", { children: KEY[a5] })
        ] }, a5))
      ] })
    ] }) });
  }

  // src/ui/pages/CleanPage.tsx
  function CleanPage() {
    const view2 = ui.view.value;
    if (view2 === "run") return /* @__PURE__ */ a4(RunView, {});
    if (view2 === "review") return /* @__PURE__ */ a4(ReviewView, {});
    if (view2 === "results") return /* @__PURE__ */ a4(ResultsView, {});
    return /* @__PURE__ */ a4(FormView, {});
  }
  function percentDone(stats = run.stats.value) {
    if (!stats) return null;
    const over = stats.phase === "done";
    const halted = over && (run.halt.value !== null || stats.unread > 0);
    const dealtWith = stats.matched ? stats.processed / stats.matched * 100 : halted ? null : 100;
    if (stats.mode === "selection") return dealtWith;
    if (stats.mode === "manual" && (over || !stats.reading)) return dealtWith;
    if (over && !halted) return 100;
    const counts = tiktok.counts.value;
    let total2 = 0;
    for (const source2 of run.sources.value) {
      const c4 = counts[source2.category];
      if (typeof c4 !== "object" || c4.more) return null;
      total2 += c4.n;
    }
    const whole = total2 + stats.removed + stats.recalled + stats.gone;
    return whole > 0 ? Math.min(99, stats.scanned / whole * 100) : null;
  }
  function StatusPill() {
    const status = run.status.value;
    if (status === "idle" || status === "done") return null;
    const tone = status === "paused" ? "warn" : status === "stopping" ? "danger" : "accent";
    return /* @__PURE__ */ a4("span", { class: `pill ${tone}`, children: [
      /* @__PURE__ */ a4("span", { class: `dot${status === "running" ? " pulse" : ""}` }),
      t4(`status.${status}`)
    ] });
  }

  // src/ui/pages/GuidePage.tsx
  var SECTIONS = [
    { key: "start", icon: "play", points: 4 },
    { key: "lists", icon: "list", points: 7 },
    { key: "manual", icon: "eye", points: 4 },
    { key: "auto", icon: "zap", points: 4 },
    { key: "messages", icon: "send", points: 4 },
    { key: "limits", icon: "info", points: 4 },
    { key: "safety", icon: "shield", points: 4 }
  ];
  function GuidePage() {
    return /* @__PURE__ */ a4($, { children: [
      /* @__PURE__ */ a4("p", { class: "hint", style: { margin: 0 }, children: t4("guide.intro", { shortcut: SHORTCUT_LABEL }) }),
      SECTIONS.map((s4) => /* @__PURE__ */ a4(Section, { title: /* @__PURE__ */ a4($, { children: [
        /* @__PURE__ */ a4(Icon, { name: s4.icon, size: "sm" }),
        " ",
        t4(`guide.${s4.key}.title`)
      ] }), children: /* @__PURE__ */ a4("ul", { class: "guide", children: Array.from({ length: s4.points }, (_5, i4) => /* @__PURE__ */ a4("li", { children: t4(`guide.${s4.key}.${i4 + 1}`) })) }) })),
      /* @__PURE__ */ a4(Banner, { tone: "warn", icon: "alert", title: t4("guide.tosTitle"), children: t4("settings.tos") })
    ] });
  }

  // src/ui/pages/LogsPage.tsx
  var LEVELS = ["info", "success", "warn", "error"];
  var SHOWN = 1200;
  var lineText = (e4) => `${new Date(e4.at).toLocaleTimeString()} [${e4.level}] ${logText(e4)}`;
  function LogsPage() {
    logs.version.value;
    const [hidden, setHidden] = s2(/* @__PURE__ */ new Set());
    const [auto, setAuto] = s2(true);
    const boxRef = _2(null);
    const entries2 = logs.items.filter((e4) => !hidden.has(e4.level));
    const shown = entries2.slice(-SHOWN);
    y2(() => {
      if (auto && boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
    });
    const toggle = (l4) => {
      const next2 = new Set(hidden);
      if (!next2.delete(l4)) next2.add(l4);
      setHidden(next2);
    };
    const all = () => logs.items.map(lineText).join("\n");
    return /* @__PURE__ */ a4($, { children: [
      /* @__PURE__ */ a4("div", { class: "row wrap", children: [
        /* @__PURE__ */ a4("div", { class: "chips", children: LEVELS.map((l4) => /* @__PURE__ */ a4(Chip, { on: !hidden.has(l4), onClick: () => toggle(l4), children: t4(`level.${l4}`) })) }),
        /* @__PURE__ */ a4("div", { class: "spacer" }),
        /* @__PURE__ */ a4("label", { class: "row small", style: { cursor: "pointer" }, children: [
          /* @__PURE__ */ a4("input", { type: "checkbox", class: "check", checked: auto, onChange: (e4) => setAuto(e4.currentTarget.checked) }),
          t4("logs.autoscroll")
        ] })
      ] }),
      /* @__PURE__ */ a4("div", { class: "row", children: [
        /* @__PURE__ */ a4(Button, { small: true, icon: "copy", onClick: () => copyText(all()), children: t4("action.copy") }),
        /* @__PURE__ */ a4(Button, { small: true, icon: "download", onClick: () => downloadFile(all(), `untiktok-log-${timestampForFile()}.txt`, "text/plain"), children: t4("action.export") }),
        /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", icon: "trash", onClick: () => logs.clear(), children: t4("action.clear") })
      ] }),
      /* @__PURE__ */ a4("p", { class: "hint", children: t4("logs.privacy") }),
      /* @__PURE__ */ a4("div", { class: "card flat", children: shown.length === 0 ? /* @__PURE__ */ a4(Empty, { icon: "log", children: t4("logs.empty") }) : /* @__PURE__ */ a4("div", { class: "scroll log", style: { maxHeight: "460px" }, ref: boxRef, children: shown.map((e4) => /* @__PURE__ */ a4("div", { class: `log-row ${e4.level}`, children: [
        /* @__PURE__ */ a4("span", { class: "lvl" }),
        /* @__PURE__ */ a4("time", { children: new Date(e4.at).toLocaleTimeString() }),
        /* @__PURE__ */ a4("span", { class: e4.params?.name ? "priv" : void 0, children: logText(e4) })
      ] }, e4.id)) }) })
    ] });
  }

  // src/ui/pages/SettingsPage.tsx
  function speedValues() {
    const s4 = settings.value;
    return s4.speed === "custom" ? { actionDelay: s4.actionDelay, pageDelay: s4.pageDelay } : SPEED_PRESETS[s4.speed];
  }
  function SettingsPage() {
    const s4 = settings.value;
    const set = updateSettings;
    const speed = speedValues();
    const choose = (v4) => set(v4 === "custom" ? { speed: v4, ...speed } : { speed: v4, ...SPEED_PRESETS[v4] });
    return /* @__PURE__ */ a4($, { children: [
      /* @__PURE__ */ a4(Section, { title: t4("settings.account"), children: /* @__PURE__ */ a4(AccountCard, {}) }),
      /* @__PURE__ */ a4(Section, { title: t4("settings.speed"), children: [
        isActive.value && /* @__PURE__ */ a4("p", { class: "hint", children: t4("settings.nextRun") }),
        /* @__PURE__ */ a4("div", { class: "card stack", children: [
          /* @__PURE__ */ a4(
            Segmented,
            {
              full: true,
              value: s4.speed,
              onChange: choose,
              options: [
                { value: "safe", label: t4("speed.safe"), icon: "shield" },
                { value: "balanced", label: t4("speed.balanced") },
                { value: "fast", label: t4("speed.fast"), icon: "zap" },
                { value: "custom", label: t4("speed.custom"), icon: "sliders" }
              ]
            }
          ),
          /* @__PURE__ */ a4("div", { class: "grid-2", children: [
            /* @__PURE__ */ a4(
              RangeField,
              {
                label: t4("settings.actionDelay"),
                value: speed.actionDelay,
                min: 300,
                max: 15e3,
                step: 100,
                onChange: (v4) => set({ speed: "custom", actionDelay: v4, pageDelay: speed.pageDelay })
              }
            ),
            /* @__PURE__ */ a4(
              RangeField,
              {
                label: t4("settings.pageDelay"),
                value: speed.pageDelay,
                min: 100,
                max: 5e3,
                step: 50,
                onChange: (v4) => set({ speed: "custom", pageDelay: v4, actionDelay: speed.actionDelay })
              }
            )
          ] }),
          /* @__PURE__ */ a4("span", { class: "hint", children: t4("settings.speedDesc") }),
          speed.actionDelay < 700 && /* @__PURE__ */ a4(Banner, { tone: "warn", title: t4("settings.speedWarning") }),
          /* @__PURE__ */ a4(Switch, { checked: s4.adaptive, onChange: (v4) => set({ adaptive: v4 }), label: t4("settings.adaptive"), desc: t4("settings.adaptiveDesc") }),
          /* @__PURE__ */ a4(RangeField, { label: t4("settings.maxAttempts"), value: s4.maxAttempts, min: 1, max: 8, step: 1, unit: "", onChange: (v4) => set({ maxAttempts: v4 }) })
        ] })
      ] }),
      /* @__PURE__ */ a4(Section, { title: t4("settings.cooldown"), children: /* @__PURE__ */ a4("div", { class: "card stack", children: [
        /* @__PURE__ */ a4("p", { class: "hint", style: { margin: 0 }, children: t4("settings.cooldownDesc") }),
        /* @__PURE__ */ a4("div", { class: "grid-2", children: [
          /* @__PURE__ */ a4(RangeField, { label: t4("settings.cooldownEvery"), value: s4.cooldownEvery, min: 0, max: 1e3, step: 10, unit: "", onChange: (v4) => set({ cooldownEvery: v4 }) }),
          /* @__PURE__ */ a4(RangeField, { label: t4("settings.cooldownMinutes"), value: s4.cooldownMinutes, min: 1, max: 60, step: 1, unit: " min", onChange: (v4) => set({ cooldownMinutes: v4 }) })
        ] }),
        s4.cooldownEvery === 0 && /* @__PURE__ */ a4(Banner, { tone: "warn", title: t4("settings.cooldownOff") })
      ] }) }),
      /* @__PURE__ */ a4(Section, { title: t4("settings.safety"), children: /* @__PURE__ */ a4("div", { class: "card stack tight", children: [
        /* @__PURE__ */ a4(Switch, { checked: s4.confirm, onChange: (v4) => set({ confirm: v4 }), label: t4("settings.confirm"), desc: t4("settings.confirmDesc") }),
        /* @__PURE__ */ a4(Switch, { checked: s4.privacy, onChange: (v4) => set({ privacy: v4 }), label: t4("settings.privacy"), desc: t4("settings.privacyDesc") }),
        /* @__PURE__ */ a4(Switch, { checked: s4.archive, onChange: (v4) => set({ archive: v4 }), label: t4("settings.archive"), desc: t4("settings.archiveDesc") })
      ] }) }),
      /* @__PURE__ */ a4(Section, { title: t4("settings.players"), children: /* @__PURE__ */ a4("div", { class: "card stack tight", children: [
        /* @__PURE__ */ a4(Switch, { checked: s4.autoplay, onChange: (v4) => set({ autoplay: v4 }), label: t4("settings.autoplay"), desc: t4("settings.autoplayDesc") }),
        /* @__PURE__ */ a4(Switch, { checked: s4.muted, onChange: (v4) => set({ muted: v4 }), label: t4("settings.muted"), desc: t4("settings.mutedDesc") }),
        /* @__PURE__ */ a4(RangeField, { label: t4("settings.volume"), value: Math.round(s4.volume * 100), min: 0, max: 100, step: 5, unit: " %", onChange: (v4) => set({ volume: v4 / 100 }) })
      ] }) }),
      /* @__PURE__ */ a4(Section, { title: t4("settings.end"), children: /* @__PURE__ */ a4("div", { class: "card stack tight", children: [
        /* @__PURE__ */ a4(
          Switch,
          {
            checked: s4.notify,
            onChange: async (v4) => {
              set({ notify: v4 });
              if (v4 && !await requestNotificationPermission()) {
                set({ notify: false });
                toast("warn", t4("settings.notifyDenied"));
              }
            },
            label: t4("settings.notify"),
            desc: t4("settings.notifyDesc")
          }
        ),
        /* @__PURE__ */ a4(Switch, { checked: s4.sound, onChange: (v4) => set({ sound: v4 }), label: t4("settings.sound") })
      ] }) }),
      /* @__PURE__ */ a4(Section, { title: t4("settings.general"), children: /* @__PURE__ */ a4("div", { class: "card stack", children: [
        /* @__PURE__ */ a4("div", { class: "grid-2", children: [
          /* @__PURE__ */ a4(Field, { label: t4("settings.lang"), children: /* @__PURE__ */ a4(
            Segmented,
            {
              value: s4.lang,
              onChange: (v4) => set({ lang: v4 }),
              options: [
                { value: "auto", label: t4("lang.auto") },
                { value: "fr", label: "Français" },
                { value: "en", label: "English" }
              ]
            }
          ) }),
          /* @__PURE__ */ a4(Field, { label: t4("settings.theme"), children: /* @__PURE__ */ a4(
            Segmented,
            {
              value: s4.theme,
              onChange: (v4) => set({ theme: v4 }),
              options: [
                { value: "auto", label: t4("theme.auto") },
                { value: "dark", label: t4("theme.dark") },
                { value: "light", label: t4("theme.light") }
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ a4(Switch, { checked: s4.fab, onChange: (v4) => set({ fab: v4 }), label: t4("settings.fab"), desc: t4("settings.fabDesc") }),
        /* @__PURE__ */ a4("div", { class: "row", children: [
          /* @__PURE__ */ a4("span", { class: "grow", children: t4("settings.shortcutDesc") }),
          /* @__PURE__ */ a4("kbd", { children: SHORTCUT_LABEL })
        ] })
      ] }) }),
      /* @__PURE__ */ a4(Section, { title: t4("settings.about"), children: /* @__PURE__ */ a4("div", { class: "card stack tight", children: [
        /* @__PURE__ */ a4("div", { class: "row", children: [
          /* @__PURE__ */ a4("div", { class: "logo", children: /* @__PURE__ */ a4(Icon, { name: "brand", size: "sm" }) }),
          /* @__PURE__ */ a4("div", { class: "grow", children: [
            /* @__PURE__ */ a4("b", { children: APP_NAME }),
            " ",
            /* @__PURE__ */ a4("span", { class: "muted small", children: [
              "v",
              VERSION
            ] }),
            /* @__PURE__ */ a4("div", { class: "small", children: t4("settings.madeBy", { author: AUTHOR }) }),
            /* @__PURE__ */ a4("div", { class: "hint", children: t4("settings.aboutDesc") })
          ] })
        ] }),
        /* @__PURE__ */ a4(Banner, { tone: "warn", icon: "shield", children: t4("settings.tos") }),
        /* @__PURE__ */ a4("div", { class: "row end", children: [
          /* @__PURE__ */ a4("a", { class: "btn sm ghost", href: REPO_URL, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ a4(Icon, { name: "external", size: "sm" }),
            "GitHub"
          ] }),
          /* @__PURE__ */ a4(
            Button,
            {
              small: true,
              variant: "ghost",
              icon: "refresh",
              onClick: () => {
                resetSettings();
                toast("success", t4("toast.resetDone"));
              },
              children: t4("settings.reset")
            }
          )
        ] })
      ] }) })
    ] });
  }
  function AccountCard() {
    const me = tiktok.me.value;
    const state = tiktok.state.value;
    return /* @__PURE__ */ a4("div", { class: "card stack", children: [
      /* @__PURE__ */ a4("div", { class: "row", children: [
        /* @__PURE__ */ a4(Avatar, { url: me?.avatarUrl, name: me?.displayName || me?.username || "?", size: "lg", icon: me ? void 0 : "user" }),
        /* @__PURE__ */ a4("div", { class: "grow", children: [
          /* @__PURE__ */ a4("b", { class: "priv", children: me ? me.displayName || me.username : t4(`account.${state}`) }),
          me?.username && /* @__PURE__ */ a4("div", { class: "small priv", children: [
            "@",
            me.username
          ] }),
          /* @__PURE__ */ a4("div", { class: "hint", children: state === "ok" ? /* @__PURE__ */ a4("span", { class: "pill success", children: [
            /* @__PURE__ */ a4(Icon, { name: "check", size: "sm" }),
            t4("account.ok")
          ] }) : /* @__PURE__ */ a4("span", { class: `pill${state === "detecting" ? "" : " warn"}`, children: t4(`account.${state}`) }) })
        ] }),
        /* @__PURE__ */ a4(Button, { small: true, icon: "refresh", disabled: state !== "ok", onClick: () => void loadCounts(), children: t4("settings.reloadList") })
      ] }),
      /* @__PURE__ */ a4("p", { class: "hint", style: { margin: 0 }, children: [
        /* @__PURE__ */ a4(Icon, { name: "shield", size: "sm", class: "muted" }),
        " ",
        t4("settings.accountDesc")
      ] })
    ] });
  }

  // src/ui/App.tsx
  function App() {
    const s4 = settings.value;
    const rect = ui.rect.value;
    const classes = ["root", rect.w < 660 && "compact", rect.w < 560 && "narrow", s4.privacy && "privacy"].filter(Boolean).join(" ");
    const captcha = ui.captcha.value;
    return /* @__PURE__ */ a4("div", { class: classes, "data-theme": isLight.value ? "light" : "dark", children: [
      captcha ? /* @__PURE__ */ a4(CaptchaCard, {}) : ui.open.value && /* @__PURE__ */ a4(Window, {}),
      !captcha && /* @__PURE__ */ a4(Fab, {}),
      /* @__PURE__ */ a4(Toasts, {})
    ] });
  }
  function CaptchaCard() {
    return /* @__PURE__ */ a4("div", { class: "captcha-card", role: "status", children: [
      /* @__PURE__ */ a4("div", { class: "logo", children: /* @__PURE__ */ a4(Icon, { name: "brand", size: "sm" }) }),
      /* @__PURE__ */ a4("div", { class: "grow", children: [
        /* @__PURE__ */ a4("b", { children: t4("captcha.title") }),
        /* @__PURE__ */ a4("span", { children: t4("captcha.text") })
      ] }),
      isActive.value && /* @__PURE__ */ a4(Button, { small: true, icon: "stop", onClick: stop, disabled: run.status.value === "stopping", children: t4("action.stop") })
    ] });
  }
  var toggleWindow = () => ui.open.value = !ui.open.value;
  var NAV = [
    { tab: "clean", icon: "trash", label: "nav.clean" },
    { tab: "archive", icon: "archive", label: "nav.archive" },
    { tab: "logs", icon: "log", label: "nav.logs" },
    { tab: "settings", icon: "sliders", label: "nav.settings" },
    { tab: "guide", icon: "help", label: "nav.guide" }
  ];
  function startPointerDrag(e4, onMove, onEnd = saveRect) {
    const el = e4.currentTarget;
    const x0 = e4.clientX;
    const y0 = e4.clientY;
    el.setPointerCapture(e4.pointerId);
    const move = (ev) => onMove(ev.clientX - x0, ev.clientY - y0);
    const end = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", end);
      el.removeEventListener("pointercancel", end);
      onEnd();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  function Window() {
    const rect = ui.rect.value;
    const tab = ui.tab.value;
    d2(() => {
      const onResize = () => ui.rect.value = clampRect(ui.rect.value);
      onResize();
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }, []);
    const onHeaderDown = (e4) => {
      if (e4.button !== 0 || e4.target.closest("button")) return;
      const startRect = ui.rect.value;
      startPointerDrag(e4, (dx, dy) => ui.rect.value = clampRect({ ...startRect, x: startRect.x + dx, y: startRect.y + dy }));
    };
    const onResizeDown = (e4) => {
      if (e4.button !== 0) return;
      const startRect = ui.rect.value;
      startPointerDrag(e4, (dx, dy) => ui.rect.value = clampRect({ ...startRect, w: startRect.w + dx, h: startRect.h + dy }));
    };
    return /* @__PURE__ */ a4(
      "div",
      {
        class: "win",
        style: { left: `${rect.x}px`, top: `${rect.y}px`, width: `${rect.w}px`, height: `${rect.h}px` },
        role: "dialog",
        "aria-label": BRAND,
        onScroll: (e4) => {
          const el = e4.currentTarget;
          if (el.scrollTop || el.scrollLeft) el.scrollTo(0, 0);
        },
        children: [
          /* @__PURE__ */ a4("header", { class: "win-header", onPointerDown: onHeaderDown, children: [
            /* @__PURE__ */ a4("div", { class: "logo", children: /* @__PURE__ */ a4(Icon, { name: "brand", size: "sm" }) }),
            /* @__PURE__ */ a4("div", { class: "win-title", children: [
              /* @__PURE__ */ a4("b", { children: APP_NAME }),
              /* @__PURE__ */ a4("span", { children: [
                "by ",
                AUTHOR,
                " · ",
                t4("app.tagline")
              ] })
            ] }),
            /* @__PURE__ */ a4(StatusPill, {}),
            /* @__PURE__ */ a4("div", { class: "spacer" }),
            /* @__PURE__ */ a4("kbd", { title: t4("settings.shortcutDesc"), class: "muted", style: { fontSize: "11px" }, children: SHORTCUT_LABEL }),
            /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", icon: "x", title: t4("action.close"), "aria-label": t4("action.close"), onClick: () => ui.open.value = false })
          ] }),
          /* @__PURE__ */ a4("div", { class: "win-body", children: [
            /* @__PURE__ */ a4("nav", { class: "nav", "aria-label": APP_NAME, children: [
              NAV.map((n3) => /* @__PURE__ */ a4("button", { type: "button", class: `nav-item${tab === n3.tab ? " active" : ""}`, onClick: () => ui.tab.value = n3.tab, title: t4(n3.label), "aria-current": tab === n3.tab ? "page" : void 0, children: [
                /* @__PURE__ */ a4(Icon, { name: n3.icon }),
                /* @__PURE__ */ a4("span", { class: "nav-label", children: t4(n3.label) }),
                /* @__PURE__ */ a4(NavCount, { tab: n3.tab })
              ] })),
              /* @__PURE__ */ a4(AccountChip, {})
            ] }),
            /* @__PURE__ */ a4("main", { class: "content scroll", children: [
              tab === "clean" && /* @__PURE__ */ a4(CleanPage, {}),
              tab === "archive" && /* @__PURE__ */ a4(ArchivePage, {}),
              tab === "logs" && /* @__PURE__ */ a4(LogsPage, {}),
              tab === "settings" && /* @__PURE__ */ a4(SettingsPage, {}),
              tab === "guide" && /* @__PURE__ */ a4(GuidePage, {})
            ] }, tab)
          ] }),
          /* @__PURE__ */ a4(Footer, {}),
          /* @__PURE__ */ a4("div", { class: "resize", onPointerDown: onResizeDown, "aria-hidden": "true" }),
          /* @__PURE__ */ a4(ConfirmDialog, {})
        ]
      }
    );
  }
  function NavCount({ tab }) {
    if (tab === "archive") {
      const n3 = myArchive().length;
      return n3 ? /* @__PURE__ */ a4("span", { class: "count", children: n3 > 999 ? `${Math.floor(n3 / 1e3)}k` : n3 }) : null;
    }
    if (tab === "logs") {
      logs.version.value;
      const errors = logs.items.filter((e4) => e4.level === "error").length;
      return errors ? /* @__PURE__ */ a4("span", { class: "count", style: { background: "var(--danger-soft)", color: "var(--danger-text)" }, children: errors }) : null;
    }
    return null;
  }
  function AccountChip() {
    const me = tiktok.me.value;
    const state = tiktok.state.value;
    const color = state === "ok" ? "var(--success)" : state === "loggedOut" || state === "switched" ? "var(--danger)" : "var(--warn)";
    const name = me ? me.displayName || me.username : "TikTok";
    return /* @__PURE__ */ a4("div", { class: "account", onClick: () => ui.tab.value = "settings", title: me ? t4("account.as", { name }) : t4(`account.${state}`), children: [
      /* @__PURE__ */ a4(Avatar, { url: me?.avatarUrl, name: name || "?", size: "sm", icon: me ? void 0 : "user" }),
      /* @__PURE__ */ a4("div", { class: "who", children: [
        /* @__PURE__ */ a4("b", { class: "priv", children: name }),
        /* @__PURE__ */ a4("span", { children: [
          /* @__PURE__ */ a4("span", { class: "dot", style: { display: "inline-block", color, marginRight: "5px", width: "7px", height: "7px" } }),
          state === "ok" ? me?.username ? /* @__PURE__ */ a4("span", { class: "priv", children: [
            "@",
            me.username
          ] }) : "TikTok" : t4(`account.${state}`)
        ] })
      ] })
    ] });
  }
  function Footer() {
    const active = isActive.value;
    const tab = ui.tab.value;
    const view2 = ui.view.value;
    let content = null;
    if (active) content = /* @__PURE__ */ a4(RunBar, {});
    else if (tab === "clean" && view2 === "form") content = /* @__PURE__ */ a4(FormActions, {});
    else if (tab === "clean" && view2 === "results") content = /* @__PURE__ */ a4(ResultsActions, {});
    if (!content) return null;
    return /* @__PURE__ */ a4("footer", { class: "win-footer", children: content });
  }
  function RunBar() {
    const status = run.status.value;
    const stats = run.stats.value;
    const mode = run.mode.value;
    run.decisions.version.value;
    const pct = percentDone(stats);
    const waitS = useLongWait(stats?.waitUntil);
    return /* @__PURE__ */ a4("div", { class: "runbar", children: [
      /* @__PURE__ */ a4(Progress, { value: pct, tone: mode === "preview" ? void 0 : "danger", paused: status === "paused" }),
      /* @__PURE__ */ a4("span", { class: "txt", children: [
        stats && (mode === "preview" ? t4("run.foundShort", { n: fmt(stats.matched) }) : mode === "manual" ? t4("run.reviewShort", { done: fmt(run.decisions.size), n: fmt(stats.matched) }) : `${fmt(stats.processed)}${stats.mode === "selection" ? ` / ${fmt(stats.matched)}` : ""}`),
        waitS !== null ? ` · ${t4("run.waiting")} ${waitS} s` : stats?.etaMs ? ` · ~${formatDuration(stats.etaMs)}` : ""
      ] }),
      status === "paused" ? /* @__PURE__ */ a4(Button, { small: true, variant: "primary", icon: "play", onClick: resume, children: t4("action.resume") }) : /* @__PURE__ */ a4(Button, { small: true, icon: "pause", onClick: pause2, disabled: status !== "running", children: t4("action.pause") }),
      /* @__PURE__ */ a4(Button, { small: true, variant: "danger", icon: "stop", onClick: stop, disabled: status === "stopping", children: t4("action.stop") }),
      (ui.tab.value !== "clean" || ui.view.value === "form") && /* @__PURE__ */ a4(Button, { small: true, variant: "ghost", title: t4("action.details"), icon: "chevronLeft", onClick: () => {
        ui.tab.value = "clean";
        ui.view.value = mode === "manual" ? "review" : "run";
      } })
    ] });
  }
  function FormActions() {
    const ready = tiktok.state.value === "ok";
    const mode = form.mode.value;
    const chosen = form.categories.value;
    const sources = chosenSources();
    const missing = chosen.length > 0 && !sources.length;
    const why = listsLeftOut().length === chosen.length ? "toast.allLeftOut" : "toast.noConversation";
    const disabled = !ready || !sources.length;
    return /* @__PURE__ */ a4($, { children: [
      /* @__PURE__ */ a4(Icon, { name: disabled ? "info" : "checkCircle", class: "muted" }),
      /* @__PURE__ */ a4("span", { class: "summary grow", children: !chosen.length ? t4("form.pickCategory") : missing ? t4(why) : sources.map((s4, i4) => /* @__PURE__ */ a4($, { children: [
        i4 > 0 && ", ",
        categoryLabel(s4.category),
        s4.name && /* @__PURE__ */ a4($, { children: [
          " (",
          /* @__PURE__ */ a4("span", { class: "priv", children: s4.name }),
          ")"
        ] })
      ] })) }),
      /* @__PURE__ */ a4(Button, { icon: "eye", disabled, onClick: () => void start("preview"), children: t4("action.preview") }),
      /* @__PURE__ */ a4(Button, { variant: mode === "auto" ? "danger" : "primary", icon: mode === "auto" ? "zap" : "play", disabled, onClick: () => void start(mode), children: t4(mode === "auto" ? "action.startAuto" : "action.startManual") })
    ] });
  }
  function ResultsActions() {
    run.found.version.value;
    run.unticked.version.value;
    const n3 = run.found.items.reduce((sum, f5) => sum + (run.unticked.has(f5.item.key) ? 0 : 1), 0);
    const ready = tiktok.state.value === "ok";
    return /* @__PURE__ */ a4($, { children: [
      /* @__PURE__ */ a4(Button, { variant: "ghost", icon: "chevronLeft", onClick: () => ui.view.value = "form", children: t4("action.back") }),
      /* @__PURE__ */ a4("div", { class: "spacer" }),
      /* @__PURE__ */ a4(Button, { icon: "eye", disabled: !n3 || !ready, onClick: () => void reviewSelection(), children: t4("action.reviewN", { n: fmt(n3) }) }),
      /* @__PURE__ */ a4(Button, { variant: "danger", icon: "zap", disabled: !n3 || !ready, onClick: () => void runSelection(), children: t4("action.applyN", { n: fmt(n3) }) })
    ] });
  }
  function ConfirmDialog() {
    const d4 = confirmDialog.value;
    const [typed, setTyped] = s2("");
    const cancelRef = _2(null);
    const wordRef = _2(null);
    y2(() => {
      setTyped("");
      if (d4) (wordRef.current ?? cancelRef.current)?.focus();
    }, [!!d4]);
    if (!d4) return null;
    const word = t4("confirm.word");
    const canConfirm = !d4.word || typed.trim().toUpperCase() === word;
    const has = (c4) => d4.lists.some((l4) => l4.source.category === c4);
    const o5 = form.options.value;
    const lost = d4.lists.filter((l4) => IRREVERSIBLE.includes(l4.source.category)).map((l4) => categoryLabel(l4.source.category));
    return /* @__PURE__ */ a4("div", { class: "overlay", onClick: (e4) => e4.target === e4.currentTarget && d4.resolve(false), onKeyDown: (e4) => e4.key === "Escape" && d4.resolve(false), children: /* @__PURE__ */ a4("div", { class: "dialog scroll", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "untiktok-confirm-title", children: [
      /* @__PURE__ */ a4("h2", { id: "untiktok-confirm-title", children: [
        /* @__PURE__ */ a4("span", { class: "danger-icon", children: /* @__PURE__ */ a4(Icon, { name: "trash" }) }),
        t4("confirm.title")
      ] }),
      /* @__PURE__ */ a4("ul", { class: "confirm-list", children: d4.lists.map((l4) => /* @__PURE__ */ a4("li", { children: [
        /* @__PURE__ */ a4(Icon, { name: CATEGORY_ICON[l4.source.category], size: "sm", class: "muted" }),
        /* @__PURE__ */ a4("span", { class: "grow ellipsis", children: [
          categoryLabel(l4.source.category),
          l4.source.name && /* @__PURE__ */ a4($, { children: [
            " · ",
            /* @__PURE__ */ a4("span", { class: "priv", children: l4.source.name })
          ] })
        ] }),
        /* @__PURE__ */ a4("b", { children: l4.count !== null ? fmt(l4.count) : t4("confirm.allMatching") })
      ] }, l4.source.id)) }),
      !!d4.leftOut?.length && /* @__PURE__ */ a4("p", { children: t4("confirm.leftOut", { what: d4.leftOut.map(categoryLabel).join(", ") }) }),
      !!d4.unused?.length && /* @__PURE__ */ a4("p", { children: t4("confirm.unused", { what: d4.unused.map(filterLabel).join(", ") }) }),
      lost.length > 0 && /* @__PURE__ */ a4("p", { children: t4("confirm.irreversible", { what: lost.join(", ") }) }),
      has("messages") && /* @__PURE__ */ a4("p", { children: t4(d4.messages === "forMe" ? "confirm.forMe" : o5.recallOrForMe ? "confirm.recallOrForMe" : "confirm.recall") }),
      has("messages") && d4.messages === "both" && /* @__PURE__ */ a4("p", { children: t4("confirm.received") }),
      has("followers") && o5.blockFollowers && /* @__PURE__ */ a4("p", { children: t4("confirm.block") }),
      /* @__PURE__ */ a4("label", { class: "row small", style: { cursor: "pointer" }, children: [
        /* @__PURE__ */ a4("input", { type: "checkbox", class: "check", checked: settings.value.archive, onChange: (e4) => updateSettings({ archive: e4.currentTarget.checked }) }),
        t4("confirm.archive")
      ] }),
      d4.word && /* @__PURE__ */ a4("div", { class: "field", children: [
        /* @__PURE__ */ a4("label", { children: t4("confirm.typeToConfirm", { word }) }),
        /* @__PURE__ */ a4("input", { ref: wordRef, class: "input mono", value: typed, placeholder: word, onInput: (e4) => setTyped(e4.currentTarget.value), onKeyDown: (e4) => e4.key === "Enter" && canConfirm && d4.resolve(true) })
      ] }),
      /* @__PURE__ */ a4("div", { class: "row end", children: [
        /* @__PURE__ */ a4("button", { type: "button", ref: cancelRef, class: "btn", onClick: () => d4.resolve(false), children: t4("action.cancel") }),
        /* @__PURE__ */ a4(Button, { variant: "danger", icon: "zap", disabled: !canConfirm, onClick: () => d4.resolve(true), children: t4("action.confirm") })
      ] })
    ] }) });
  }
  var FAB = 48;
  var FAB_MARGIN = 14;
  var unit = (n3) => Math.min(1, Math.max(0, n3));
  function Fab() {
    const [at, setAt] = s2(null);
    const dragged = _2(false);
    const { fab, fabX, fabY } = settings.value;
    if (!fab) return null;
    const { x: x4, y: y5 } = at ?? { x: fabX, y: fabY };
    const place = (v4, side) => `calc(${FAB_MARGIN}px + (100${side} - ${FAB + 2 * FAB_MARGIN}px) * ${v4})`;
    const drag = (e4) => {
      if (e4.button !== 0) return;
      dragged.current = false;
      let last = null;
      startPointerDrag(e4, (dx, dy) => {
        if (!last && Math.hypot(dx, dy) < 5) return;
        dragged.current = true;
        last = {
          x: unit(x4 + dx / (window.innerWidth - FAB - 2 * FAB_MARGIN)),
          y: unit(y5 + dy / (window.innerHeight - FAB - 2 * FAB_MARGIN))
        };
        setAt(last);
      }, () => {
        if (last) updateSettings({ fabX: last.x, fabY: last.y });
        setAt(null);
      });
    };
    const click = () => {
      if (!dragged.current) toggleWindow();
      dragged.current = false;
    };
    const status = run.status.value;
    const active = status === "running" || status === "paused";
    const pct = active ? percentDone(run.stats.value) : null;
    const r4 = 26;
    const c4 = 2 * Math.PI * r4;
    return /* @__PURE__ */ a4(
      "button",
      {
        type: "button",
        class: `fab${at ? " moving" : ""}`,
        style: { left: place(x4, "%"), top: place(y5, "%") },
        title: `${BRAND} (${SHORTCUT_LABEL})`,
        "aria-label": BRAND,
        onPointerDown: drag,
        onClick: click,
        children: [
          /* @__PURE__ */ a4(Icon, { name: "brand" }),
          active && /* @__PURE__ */ a4("svg", { class: "ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: [
            /* @__PURE__ */ a4("circle", { cx: "28", cy: "28", r: r4, stroke: "rgba(255,255,255,.2)" }),
            /* @__PURE__ */ a4(
              "circle",
              {
                cx: "28",
                cy: "28",
                r: r4,
                stroke: "#25f4ee",
                "stroke-linecap": "round",
                transform: "rotate(-90 28 28)",
                "stroke-dasharray": `${c4}`,
                "stroke-dashoffset": `${c4 * (1 - (pct ?? 15) / 100)}`,
                children: pct === null && /* @__PURE__ */ a4("animateTransform", { attributeName: "transform", type: "rotate", from: "0 28 28", to: "360 28 28", dur: "1.2s", repeatCount: "indefinite" })
              }
            )
          ] })
        ]
      }
    );
  }
  var TOAST_ICON = { info: "info", success: "checkCircle", warn: "alert", error: "xCircle" };
  function Toasts() {
    return /* @__PURE__ */ a4("div", { class: "toasts", role: "status", "aria-live": "polite", children: toasts.value.map((x4) => /* @__PURE__ */ a4("div", { class: `toast ${x4.kind}`, onClick: () => dismissToast(x4.id), children: [
      /* @__PURE__ */ a4(Icon, { name: TOAST_ICON[x4.kind] }),
      x4.text
    ] }, x4.id)) });
  }

  // src/ui/styles.css
  var styles_default = `/* Lives inside a shadow root: nothing here leaks into TikTok and vice versa. */

:host { all: initial; }

.root {
  --font: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans", Helvetica, Arial, system-ui, sans-serif;
  --mono: "JetBrains Mono", "SF Mono", Consolas, "Courier New", monospace;
  --radius: 10px;
  --radius-lg: 14px;
  font: 400 14px/1.45 var(--font);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
}

.root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #121212;
  --bg-2: #1b1b1c;
  --bg-3: #262627;
  --bg-4: #343436;
  --line: rgba(255, 255, 255, 0.07);
  --line-strong: rgba(255, 255, 255, 0.13);
  --text: #f5f5f5;
  --text-2: #bcbcbf;
  --text-3: #8f8f94;
  --accent: #25f4ee;
  --accent-2: #1fd9d3;
  --accent-ink: #06201f;
  --accent-soft: rgba(37, 244, 238, 0.12);
  --accent-text: #7ff5f1;
  --danger: #fe2c55;
  --danger-2: #e0234a;
  --danger-soft: rgba(254, 44, 85, 0.15);
  --danger-text: #ff8fa5;
  --success: #2bb673;
  --success-soft: rgba(43, 182, 115, 0.15);
  --success-text: #7ee2ae;
  --warn: #f0b232;
  --warn-soft: rgba(240, 178, 50, 0.14);
  --warn-text: #f8d48a;
  --shadow: 0 24px 70px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.07);
  --shadow-sm: 0 6px 18px rgba(0, 0, 0, 0.35);
  --overlay: rgba(10, 10, 12, 0.6);
}

.root[data-theme="light"] {
  color-scheme: light;
  --bg: #ffffff;
  --bg-2: #f6f7f9;
  --bg-3: #ebedf0;
  --bg-4: #dfe1e6;
  --line: rgba(0, 0, 0, 0.07);
  --line-strong: rgba(0, 0, 0, 0.13);
  --text: #1d1f23;
  --text-2: #4e5058;
  --text-3: #6d7078;
  --accent: #12c7c2;
  --accent-2: #0fb1ac;
  --accent-ink: #062524;
  --accent-soft: rgba(18, 199, 194, 0.13);
  --accent-text: #03706d;
  --danger: #ea1d49;
  --danger-2: #cc153c;
  --danger-soft: rgba(234, 29, 73, 0.09);
  --danger-text: #b5113a;
  --success: #1f9d5f;
  --success-soft: rgba(31, 157, 95, 0.12);
  --success-text: #157046;
  --warn: #c98a0b;
  --warn-soft: rgba(201, 138, 11, 0.12);
  --warn-text: #8a5d00;
  --shadow: 0 24px 70px rgba(0, 0, 0, 0.18), 0 0 0 1px rgba(0, 0, 0, 0.08);
  --shadow-sm: 0 6px 18px rgba(0, 0, 0, 0.12);
  --overlay: rgba(30, 31, 34, 0.35);
}

*, *::before, *::after { box-sizing: border-box; }
button, input, select, textarea { font: inherit; color: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
::selection { background: var(--accent-soft); }

.scroll { overflow: auto; scrollbar-width: thin; scrollbar-color: var(--bg-4) transparent; }
.scroll::-webkit-scrollbar { width: 10px; height: 10px; }
.scroll::-webkit-scrollbar-thumb { background: var(--bg-4); border-radius: 10px; border: 3px solid transparent; background-clip: padding-box; }

/* ---- window ---------------------------------------------------------- */

.win {
  position: fixed;
  z-index: 2147483000;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  /* Never wider than the window: a long footer shrinks its summary instead. */
  grid-template-columns: minmax(0, 1fr);
  background: var(--bg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
  /* Never scrolled itself: focusing something out of sight would push the whole window out of its frame. */
  overflow: clip;
  animation: win-in 0.16s ease-out;
}
@keyframes win-in { from { opacity: 0; transform: translateY(6px) scale(0.99); } }

.win-header {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  padding: 0 8px 0 14px;
  border-bottom: 1px solid var(--line);
  cursor: grab;
  user-select: none;
  touch-action: none;
}
.win-header:active { cursor: grabbing; }
.win-title { display: flex; flex-direction: column; line-height: 1.15; min-width: 0; }
.win-title b { font-size: 15px; font-weight: 700; letter-spacing: -0.01em; }
.win-title span { font-size: 12px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.win-header kbd { white-space: nowrap; }
.root.compact .win-header kbd { display: none; }
.logo {
  width: 30px; height: 30px; border-radius: 9px; flex: none;
  display: grid; place-items: center; color: #fff;
  background: #000;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.14);
}
/* The mark: white, with the cyan and red edges of an off-register print. */
.logo .icon { width: 18px; height: 18px; }
.fab > .icon { width: 24px; height: 24px; }
.logo .icon, .fab > .icon { filter: drop-shadow(-1px -0.6px 0 #25f4ee) drop-shadow(1px 0.6px 0 #fe2c55); }
.spacer { flex: 1; }

.win-body { display: grid; grid-template-columns: 196px minmax(0, 1fr); min-height: 0; }
.root.compact .win-body { grid-template-columns: 58px minmax(0, 1fr); }

.nav {
  display: flex; flex-direction: column; gap: 2px;
  padding: 10px 8px; background: var(--bg-2); border-right: 1px solid var(--line); min-height: 0;
}
.nav-item {
  all: unset; box-sizing: border-box; cursor: pointer;
  display: flex; align-items: center; gap: 10px; height: 38px; padding: 0 11px;
  border-radius: 9px; color: var(--text-2); font-weight: 500; position: relative;
}
.nav-item:hover { background: var(--bg-3); color: var(--text); }
.nav-item.active { background: var(--accent-soft); color: var(--text); }
.nav-item.active svg { color: var(--accent-text); }
.nav-label { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nav-item .count {
  margin-left: auto; font-size: 11px; font-weight: 700; padding: 1px 7px; border-radius: 99px;
  background: var(--bg-4); color: var(--text-2);
}
.root.compact .nav-item { justify-content: center; padding: 0; }
.root.compact .nav-item .nav-label, .root.compact .nav-item .count, .root.compact .account .who { display: none; }

.account {
  margin-top: auto; display: flex; align-items: center; gap: 9px; padding: 8px;
  border-radius: 10px; background: var(--bg-3); min-width: 0; cursor: pointer;
}
.account:hover { background: var(--bg-4); }
.root.compact .account { justify-content: center; padding: 6px 0; background: none; }
.account .who { min-width: 0; display: flex; flex-direction: column; line-height: 1.2; }
.account .who b { font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account .who span { font-size: 11px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.content { padding: 18px 20px 28px; min-height: 0; }
.content > * + * { margin-top: 18px; }

.win-footer {
  display: flex; align-items: center; gap: 10px; padding: 10px 14px;
  border-top: 1px solid var(--line); background: var(--bg); min-height: 58px;
}
.win-footer .summary { flex: 1 1 auto; min-width: 0; color: var(--text-2); font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.resize {
  position: absolute; right: 0; bottom: 0; width: 18px; height: 18px; cursor: nwse-resize; touch-action: none;
  background: linear-gradient(135deg, transparent 50%, var(--line-strong) 50%, var(--line-strong) 58%, transparent 58%, transparent 70%, var(--line-strong) 70%, var(--line-strong) 78%, transparent 78%);
}

/* ---- primitives ---------------------------------------------------------- */

.icon { width: 18px; height: 18px; flex: none; display: block; }
.icon.sm { width: 15px; height: 15px; }
.icon.lg { width: 22px; height: 22px; }

.btn {
  all: unset; box-sizing: border-box; cursor: pointer; user-select: none;
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  height: 36px; padding: 0 14px; border-radius: 9px; font-weight: 600; font-size: 14px; white-space: nowrap;
  background: var(--bg-3); color: var(--text); transition: background 0.12s, transform 0.06s, opacity 0.12s;
}
.btn:hover { background: var(--bg-4); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.btn[disabled] { opacity: 0.45; pointer-events: none; }
.btn.primary { background: var(--accent); color: var(--accent-ink); }
.btn.primary:hover { background: var(--accent-2); }
.btn.danger { background: var(--danger); color: #fff; }
.btn.danger:hover { background: var(--danger-2); }
.btn.ghost { background: transparent; color: var(--text-2); }
.btn.ghost:hover { background: var(--bg-3); color: var(--text); }
.btn.sm { height: 30px; padding: 0 10px; font-size: 13px; border-radius: 8px; gap: 6px; }
.btn.icon-only { width: 36px; padding: 0; }
.btn.sm.icon-only { width: 30px; }

.input, .select {
  width: 100%; height: 36px; padding: 0 11px; border-radius: 9px; border: 1px solid var(--line);
  background: var(--bg-2); color: var(--text); outline: none; transition: border-color 0.12s, box-shadow 0.12s;
}
.input:hover { border-color: var(--line-strong); }
.input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
.input.invalid { border-color: var(--danger); box-shadow: 0 0 0 3px var(--danger-soft); }
.input::placeholder { color: var(--text-3); }
.input.mono { font-family: var(--mono); font-size: 13px; }

.field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.field > label, .label {
  font-size: 12px; font-weight: 700; color: var(--text-2); text-transform: uppercase; letter-spacing: 0.04em;
}
.hint { font-size: 12.5px; color: var(--text-3); line-height: 1.4; }
.hint > .icon { display: inline-block; vertical-align: -3px; }
.hint.error { color: var(--danger-text); }
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.row { display: flex; align-items: center; gap: 8px; min-width: 0; }
.row.wrap { flex-wrap: wrap; }
.row.end { justify-content: flex-end; }
.root.narrow .grid-2 { grid-template-columns: minmax(0, 1fr); }

.seg {
  display: inline-flex; flex-wrap: wrap; gap: 3px; padding: 3px; border-radius: 11px; background: var(--bg-2);
  border: 1px solid var(--line);
}
.seg button {
  all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
  height: 32px; padding: 0 12px; border-radius: 8px; font-weight: 600; font-size: 13px; color: var(--text-2);
}
.seg button:hover { color: var(--text); background: var(--bg-3); }
.seg button.on { background: var(--bg-4); color: var(--text); box-shadow: var(--shadow-sm); }
.root[data-theme="light"] .seg button.on { background: var(--bg); }
.seg button:focus-visible { outline: 2px solid var(--accent); }
.seg.full { display: flex; }
.seg.full button { flex: 1; justify-content: center; }

.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chip {
  all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
  height: 30px; padding: 0 11px; border-radius: 99px; border: 1px solid var(--line-strong);
  font-size: 13px; font-weight: 500; color: var(--text-2); transition: all 0.12s;
}
.chip:hover { color: var(--text); border-color: var(--text-3); }
.chip.on { background: var(--accent-soft); border-color: var(--accent); color: var(--text); }
.chip.on.neg { background: var(--danger-soft); border-color: var(--danger); }
.chip:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

.switch { position: relative; display: flex; align-items: flex-start; gap: 12px; cursor: pointer; padding: 4px 0; }
.switch .track {
  position: relative; flex: none; width: 38px; height: 22px; border-radius: 99px; margin-top: 1px;
  background: var(--bg-4); transition: background 0.15s;
}
.switch .track::after {
  content: ""; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%;
  background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.3); transition: transform 0.15s;
}
.switch.on .track { background: var(--accent); }
.switch.on .track::after { transform: translateX(16px); background: var(--accent-ink); }
/* Hidden, but kept inside its switch: focused by a click, it must stay where the switch is. */
.switch input { position: absolute; top: 0; left: 0; width: 1px; height: 1px; margin: 0; opacity: 0; pointer-events: none; }
.switch .text { display: flex; flex-direction: column; gap: 2px; }
.switch .text b { font-weight: 600; font-size: 14px; }
.switch:focus-within .track { box-shadow: 0 0 0 3px var(--accent-soft); }

.check {
  appearance: none; -webkit-appearance: none; flex: none; width: 18px; height: 18px; margin: 0; border-radius: 5px;
  border: 2px solid var(--text-3); display: grid; place-items: center; cursor: pointer; transition: all 0.1s;
}
.check:checked { background: var(--accent); border-color: var(--accent); }
.check:checked::after {
  content: ""; width: 9px; height: 5px; border: 2px solid var(--accent-ink); border-top: 0; border-right: 0;
  transform: translateY(-1px) rotate(-45deg);
}
.check:indeterminate { background: var(--accent); border-color: var(--accent); }
.check:indeterminate::after { content: ""; width: 8px; height: 2px; background: var(--accent-ink); border-radius: 2px; }

.section { display: flex; flex-direction: column; gap: 12px; }
.section-head { display: flex; align-items: center; gap: 8px; min-height: 26px; }
.section-head h3 {
  display: flex; align-items: center; gap: 7px; margin: 0; font-size: 12px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-3);
}
.section-head .toggle { all: unset; cursor: pointer; display: flex; align-items: center; gap: 8px; }
.section-head .toggle .icon { color: var(--text-3); transition: transform 0.15s; }
.section-head .toggle.closed .icon { transform: rotate(-90deg); }

.card {
  background: var(--bg-2); border: 1px solid var(--line); border-radius: 12px; padding: 14px;
}
.card.flat { padding: 0; overflow: hidden; }
.stack { display: flex; flex-direction: column; gap: 14px; }
.stack.tight { gap: 8px; }

.pill {
  display: inline-flex; align-items: center; gap: 6px; height: 22px; padding: 0 9px; border-radius: 99px;
  font-size: 12px; font-weight: 700; background: var(--bg-3); color: var(--text-2); white-space: nowrap;
}
.pill.accent { background: var(--accent-soft); color: var(--accent-text); }
.pill.success { background: var(--success-soft); color: var(--success-text); }
.pill.warn { background: var(--warn-soft); color: var(--warn-text); }
.pill.danger { background: var(--danger-soft); color: var(--danger-text); }
.dot { width: 8px; height: 8px; border-radius: 50%; background: currentColor; flex: none; }
.dot.pulse { animation: pulse 1.4s ease-in-out infinite; }
@keyframes pulse { 50% { opacity: 0.35; } }

.avatar {
  width: 32px; height: 32px; border-radius: 50%; flex: none; overflow: hidden; display: grid; place-items: center;
  background: var(--bg-4); color: var(--text-2); font-size: 12px; font-weight: 700;
}
.avatar.square { border-radius: 10px; }
.avatar.sm { width: 26px; height: 26px; font-size: 11px; }
.avatar.lg { width: 44px; height: 44px; font-size: 15px; }
.avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }

.banner { display: flex; gap: 12px; align-items: flex-start; padding: 12px 14px; border-radius: 12px; border: 1px solid; }
.banner .icon { margin-top: 1px; }
.banner > div { flex: 1; min-width: 0; }
.banner > .row { flex: none; align-self: center; }
.banner b { display: block; margin-bottom: 2px; }
.banner.warn { background: var(--warn-soft); border-color: color-mix(in srgb, var(--warn) 35%, transparent); color: var(--warn-text); }
.banner.info { background: var(--accent-soft); border-color: color-mix(in srgb, var(--accent) 35%, transparent); color: var(--accent-text); }
.banner.danger { background: var(--danger-soft); border-color: color-mix(in srgb, var(--danger) 35%, transparent); color: var(--danger-text); }
.banner .hint { color: inherit; opacity: 0.85; }

.empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 10px;
  padding: 28px 16px; color: var(--text-3);
}
.empty .icon { width: 30px; height: 30px; opacity: 0.6; }

.spinner {
  width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--bg-4); border-top-color: var(--accent);
  animation: spin 0.7s linear infinite; flex: none;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ---- form ---------------------------------------------------------------- */

.current {
  display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 12px;
  background: var(--bg-2); border: 1px solid var(--line);
}
.current .meta { min-width: 0; flex: 1; }
.current .meta b { display: block; font-size: 15px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.current .meta span { font-size: 13px; color: var(--text-3); }
.current.open-conv { padding: 9px 12px; margin-bottom: 10px; }
.current.open-conv .meta b { font-size: 14px; }
.current.open-conv .meta span { font-size: 11.5px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }

.list-foot { padding: 7px 12px; font-size: 12px; color: var(--text-3); border-top: 1px solid var(--line); display: flex; gap: 8px; align-items: center; }

.mode-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.root.narrow .mode-cards { grid-template-columns: minmax(0, 1fr); }
.mode-card {
  all: unset; box-sizing: border-box; cursor: pointer; display: flex; gap: 11px; align-items: flex-start;
  padding: 12px 13px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--bg-2);
}
.mode-card:hover { border-color: var(--text-3); }
.mode-card.on { border-color: var(--accent); background: var(--accent-soft); }
.mode-card.on > .icon { color: var(--accent-text); }
.mode-card b { display: block; font-size: 14px; }
.mode-card span { font-size: 12.5px; color: var(--text-3); }
.mode-card:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.mode-card > div { flex: 1; min-width: 0; }
.mode-card:disabled { cursor: default; opacity: 0.6; }
.mode-card b .pill { margin-left: 6px; vertical-align: 1px; }
.pill.tiny { font-size: 10.5px; padding: 1px 6px; text-transform: uppercase; letter-spacing: .03em; }

/* ---- run dashboard ------------------------------------------------------------- */

.hero { display: flex; flex-direction: column; gap: 12px; }
.hero-top { display: flex; align-items: flex-end; gap: 14px; }
.hero-pct { font-size: 40px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; font-variant-numeric: tabular-nums; }
.hero-sub { color: var(--text-2); font-size: 13px; padding-bottom: 4px; }
.progress { height: 10px; border-radius: 99px; background: var(--bg-3); overflow: hidden; position: relative; }
.progress > i {
  display: block; height: 100%; border-radius: inherit; transition: width 0.4s ease;
  background: var(--accent);
}
.progress.danger > i { background: var(--danger); }
.progress.indeterminate > i { width: 35% !important; animation: indet 1.3s ease-in-out infinite; }
.progress.paused > i { background: var(--warn); animation: none; }
.progress.sm { height: 6px; }
@keyframes indet { 0% { transform: translateX(-100%); } 100% { transform: translateX(290%); } }

.stats { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 10px; }
.stat { padding: 11px 13px; border-radius: 12px; background: var(--bg-2); border: 1px solid var(--line); min-width: 0; }
.stat span { display: block; font-size: 11.5px; font-weight: 700; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.04em; }
.stat b { display: block; margin-top: 3px; font-size: 20px; font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.stat.success b { color: var(--success-text); }
.stat.danger b { color: var(--danger-text); }

.feed-item { display: flex; gap: 10px; padding: 9px 12px; border-bottom: 1px solid var(--line); animation: feed-in 0.25s ease-out; }
.feed-item:last-child { border-bottom: 0; }
@keyframes feed-in { from { opacity: 0; transform: translateY(-4px); } }
.feed-item .body { min-width: 0; flex: 1; }
.feed-item .where { font-size: 12px; color: var(--text-3); display: flex; gap: 6px; }
.feed-item .text { font-size: 13.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.feed-item .text.strike { text-decoration: line-through; text-decoration-color: var(--danger); color: var(--text-2); }
.feed-item .icon { margin-top: 2px; }

/* ---- footer run bar -------------------------------------------------------------- */

.runbar { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; }
.runbar .progress { flex: 1; min-width: 60px; }
.runbar .txt { font-size: 13px; color: var(--text-2); white-space: nowrap; font-variant-numeric: tabular-nums; }

/* ---- results / archive / logs ------------------------------------------------------ */

.msg-row { display: flex; gap: 11px; align-items: flex-start; padding: 9px 12px; border-bottom: 1px solid var(--line); }
.msg-row:last-child { border-bottom: 0; }
.msg-row:hover { background: var(--bg-3); }
.msg-row.off { opacity: 0.5; }
.msg-row .check { margin-top: 2px; }
.msg-row .body { flex: 1; min-width: 0; }
.msg-row .top { display: flex; gap: 8px; font-size: 12px; color: var(--text-3); }
.msg-row .top b { color: var(--text-2); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.msg-row .text { white-space: pre-wrap; word-break: break-word; font-size: 13.5px; max-height: 4.4em; overflow: hidden; }
.msg-row .avatar { flex: 0 0 auto; }
.msg-row > .icon { flex: 0 0 auto; margin-top: 2px; }
.root.privacy .msg-row .avatar img { filter: blur(6px); }

.log { font-family: var(--mono); font-size: 12.5px; }
.log-row { display: flex; gap: 10px; padding: 4px 12px; border-bottom: 1px solid var(--line); line-height: 1.5; }
.log-row time { color: var(--text-3); flex: none; }
.log-row .lvl { flex: none; width: 8px; height: 8px; border-radius: 50%; margin-top: 6px; }
.log-row.debug { color: var(--text-2); }
.log-row.debug .lvl { background: var(--text-3); }
.log-row.info .lvl { background: var(--accent); }
.log-row.success { color: var(--success-text); }
.log-row.success .lvl { background: var(--success); }
.log-row.warn { color: var(--warn-text); }
.log-row.warn .lvl { background: var(--warn); }
.log-row.error { color: var(--danger-text); }
.log-row.error .lvl { background: var(--danger); }
.log-row span { word-break: break-word; }

/* ---- range ---------------------------------------------------------------------- */

.range { display: flex; align-items: center; gap: 12px; }
.range input[type="range"] { flex: 1; accent-color: var(--accent); }
.range output { width: 70px; text-align: right; font-variant-numeric: tabular-nums; font-weight: 600; font-size: 13px; }

/* ---- overlays ---------------------------------------------------------------------- */

.overlay {
  position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 16px;
  /* Never taller than the window: a long dialog scrolls inside. */
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  background: var(--overlay); backdrop-filter: blur(3px); animation: fade 0.12s ease-out;
}
@keyframes fade { from { opacity: 0; } }
.dialog {
  width: min(460px, 100%); background: var(--bg); border-radius: 16px; box-shadow: var(--shadow); padding: 20px;
  display: flex; flex-direction: column; gap: 14px; animation: win-in 0.16s ease-out;
}
.dialog h2 { margin: 0; font-size: 18px; display: flex; align-items: center; gap: 10px; }
.dialog .danger-icon { width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; background: var(--danger-soft); color: var(--danger); }
.dialog p { margin: 0; color: var(--text-2); }
.dialog .big-num { font-size: 15px; color: var(--text); font-weight: 600; }

.toasts { position: fixed; right: 20px; bottom: 20px; z-index: 2147483600; display: flex; flex-direction: column; gap: 8px; align-items: flex-end; pointer-events: none; }
.toast {
  pointer-events: auto; display: flex; align-items: center; gap: 10px; max-width: 360px; padding: 10px 14px;
  border-radius: 12px; background: var(--bg); box-shadow: var(--shadow); font-weight: 500; cursor: pointer;
  animation: toast-in 0.2s ease-out; border-left: 4px solid var(--accent);
}
.toast.success { border-left-color: var(--success); }
.toast.warn { border-left-color: var(--warn); }
.toast.error { border-left-color: var(--danger); }
@keyframes toast-in { from { opacity: 0; transform: translateX(12px); } }

.fab {
  all: unset; box-sizing: border-box; cursor: pointer; position: fixed; z-index: 2147482999; touch-action: none;
  width: 48px; height: 48px; border-radius: 16px; display: grid; place-items: center; color: #fff;
  background: #000;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35), inset 0 0 0 1px rgba(255,255,255,.16);
  transition: transform 0.15s;
}
.fab:hover { transform: scale(1.06); }
.fab.moving { cursor: grabbing; transform: scale(1.1); }
.fab .ring { position: absolute; inset: -4px; }
.fab .ring circle { fill: none; stroke-width: 3; }

/* ---- privacy -------------------------------------------------------------------------- */

.root.privacy .priv { filter: blur(6px); transition: filter 0.15s; }
.root.privacy .priv:hover { filter: none; }

.muted { color: var(--text-3); }
.small { font-size: 12.5px; }
.nowrap { white-space: nowrap; }
.grow { flex: 1; min-width: 0; }
.ellipsis { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.link { all: unset; cursor: pointer; color: var(--accent-text); font-weight: 600; }
.link:hover { text-decoration: underline; }
hr.sep { border: 0; border-top: 1px solid var(--line); margin: 4px 0; }
kbd {
  font-family: var(--mono); font-size: 12px; padding: 2px 7px; border-radius: 6px;
  background: var(--bg-3); border: 1px solid var(--line-strong); border-bottom-width: 2px;
}

/* ---- manual review ------------------------------------------------------------- */

.review { display: flex; flex-direction: column; gap: 12px; padding: 16px; }
.review.decided { opacity: 0.85; }
.review-head { display: flex; align-items: center; gap: 12px; }
.review-head .meta { flex: 1; min-width: 0; }
.review-head .meta b { display: block; font-size: 15px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.review-head .meta span { font-size: 12.5px; color: var(--text-3); }
.bubble {
  padding: 12px 14px; border-radius: 12px; background: var(--bg-3);
  white-space: pre-wrap; word-wrap: break-word; font-size: 15px; max-height: 260px; overflow: auto;
}
.icon.verified { display: inline-block; vertical-align: -2px; margin-left: 5px; color: var(--accent-text); }
.caption { margin: 0; font-size: 14.5px; white-space: pre-wrap; word-break: break-word; max-height: 168px; overflow: auto; }
.review-body { display: flex; gap: 18px; align-items: flex-start; }
.review-side { flex: 1 1 220px; min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.review-side p { margin: 0; }
.review-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.review-actions .btn { flex: 1 1 auto; height: 40px; }
.review-actions .btn kbd { font-size: 10.5px; opacity: 0.75; margin-left: 4px; padding: 0 4px; border-radius: 4px; border: 1px solid currentColor; background: transparent; color: inherit; }
/* The buttons must stay in sight: a small window gets a small video. */
.root.compact .review-body { gap: 14px; }
.root.compact .media-wrap { width: 170px; }
.root.narrow .review-body { flex-direction: column; align-items: stretch; }
.root.narrow .media-wrap { width: 100%; }
.review-body.column { flex-direction: column; align-items: stretch; }
.review-body.column .media-wrap { width: 100%; }
.review-body.column .review-side { flex: none; }
a.link { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; }
a.link:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 4px; }

/* ---- lists to clean ---------------------------------------------------------- */

.cats { display: grid; grid-template-columns: repeat(auto-fill, minmax(196px, 1fr)); gap: 8px; }
.cat {
  all: unset; box-sizing: border-box; cursor: pointer; display: flex; align-items: center; gap: 9px; min-width: 0;
  padding: 10px; border-radius: 12px; border: 1px solid var(--line); background: var(--bg-2); transition: border-color 0.12s, background 0.12s;
}
.cat:hover { border-color: var(--line-strong); background: var(--bg-3); }
.cat.on { border-color: var(--accent); background: var(--accent-soft); }
.cat:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.cat-icon { flex: none; width: 32px; height: 32px; border-radius: 10px; display: grid; place-items: center; background: var(--bg-3); color: var(--text-2); }
.cat.on .cat-icon { background: var(--accent); color: var(--accent-ink); }
.cat-text { flex: 1; min-width: 0; line-height: 1.3; }
.cat-text b { display: block; font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cat-text > span { display: block; font-size: 12.5px; color: var(--text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-variant-numeric: tabular-nums; }
.tick {
  flex: none; display: grid; place-items: center; width: 20px; height: 20px; border-radius: 6px;
  border: 1.5px solid var(--line-strong); color: transparent;
}
.tick.on { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); }
.shimmer { display: inline-block; width: 64px; height: 9px; border-radius: 99px; background: var(--bg-4); animation: pulse 1.4s ease-in-out infinite; }

.confirm-list { list-style: none; margin: 0; padding: 0; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
.confirm-list li { display: flex; align-items: center; gap: 10px; padding: 8px 12px; background: var(--bg-2); }
.confirm-list li + li { border-top: 1px solid var(--line); }
.confirm-list b { font-variant-numeric: tabular-nums; white-space: nowrap; }
.dialog { max-height: 100%; }

/* ---- players ---------------------------------------------------------------- */

.media-wrap { flex: 0 0 auto; width: 238px; max-width: 100%; display: flex; flex-direction: column; align-items: center; gap: 10px; }
.media {
  position: relative; max-width: 100%; max-height: 424px; aspect-ratio: 9 / 16;
  border-radius: 14px; overflow: hidden; background: #000; display: flex; align-items: center; justify-content: center;
}
.media-wrap > .media { width: 100%; }
.root.narrow .media { max-height: 250px; }
.media img, .media video { width: 100%; height: 100%; object-fit: contain; display: block; }
.media video::cue { font-size: 14px; }
.media.loading, .media.failed {
  flex-direction: column; gap: 10px; padding: 18px; text-align: center; aspect-ratio: auto; min-height: 220px;
  background: var(--bg-3); border: 1px dashed var(--line-strong);
}
.media.failed > .icon { width: 28px; height: 28px; opacity: 0.6; }
.media.failed > * { position: relative; }
.media.failed > .ghost-cover { position: absolute; inset: 0; object-fit: cover; opacity: 0.28; }
.turn {
  all: unset; cursor: pointer; position: absolute; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; border-radius: 50%;
  display: grid; place-items: center; background: rgba(0, 0, 0, 0.55); color: #fff;
}
.turn:hover { background: rgba(0, 0, 0, 0.8); }
.turn:focus-visible { outline: 2px solid var(--accent); }
.turn.left { left: 8px; }
.turn.right { right: 8px; }
.turn.right .icon { transform: rotate(180deg); }
.pager { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); padding: 2px 9px; border-radius: 99px; background: rgba(0, 0, 0, 0.6); color: #fff; font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }

.sound { width: 100%; padding: 12px; border-radius: 14px; background: var(--bg-3); display: flex; flex-direction: column; gap: 12px; }
.sound.bare { padding: 0; margin-top: 6px; background: none; gap: 0; }
.sound-head { display: flex; align-items: center; gap: 11px; min-width: 0; }
.sound-head .grow { display: flex; flex-direction: column; line-height: 1.3; }
.sound-head .grow span { font-size: 12.5px; color: var(--text-3); }
.disc {
  flex: none; width: 48px; height: 48px; border-radius: 50%; overflow: hidden; display: grid; place-items: center;
  background: #000; color: #fff; box-shadow: 0 0 0 3px #000, 0 0 0 4px var(--line-strong);
}
.disc img { width: 100%; height: 100%; object-fit: cover; }
.disc.on { animation: spin 5s linear infinite; }
.sound-bar { display: flex; align-items: center; gap: 9px; min-width: 0; }
.sound:not(.bare) .sound-bar { flex-wrap: wrap; row-gap: 6px; }
.sound:not(.bare) .seek { order: -1; flex-basis: 100%; }
.sound:not(.bare) .time:last-of-type { margin-right: auto; }
.sound:not(.bare) .time:last-of-type::before { content: "/ "; }
.sound-bar .time { flex: none; min-width: 30px; font-size: 12px; color: var(--text-3); font-variant-numeric: tabular-nums; text-align: center; }
.play {
  all: unset; box-sizing: border-box; cursor: pointer; flex: none; width: 32px; height: 32px; border-radius: 50%;
  display: grid; place-items: center; background: var(--accent); color: var(--accent-ink);
}
.play:hover { background: var(--accent-2); }
.play.quiet { width: 28px; height: 28px; background: none; color: var(--text-2); }
.play.quiet:hover { background: var(--bg-4); color: var(--text); }
.play:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.seek { appearance: none; -webkit-appearance: none; flex: 1; min-width: 40px; height: 20px; margin: 0; background: none; cursor: pointer; }
.seek::-webkit-slider-runnable-track { height: 5px; border-radius: 99px; background: linear-gradient(90deg, var(--accent) var(--at), var(--bg-4) var(--at)); }
.seek::-moz-range-track { height: 5px; border-radius: 99px; background: var(--bg-4); }
.seek::-moz-range-progress { height: 5px; border-radius: 99px; background: var(--accent); }
.seek::-webkit-slider-thumb { appearance: none; -webkit-appearance: none; width: 14px; height: 14px; margin-top: -4.5px; border-radius: 50%; background: var(--text); box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4); }
.seek::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 50%; background: var(--text); }
.seek:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 99px; }

/* ---- preview: covers -------------------------------------------------------------- */

.thumb { flex: none; width: 34px; height: 46px; border-radius: 7px; overflow: hidden; display: grid; place-items: center; background: var(--bg-3); color: var(--text-3); }
.thumb.square { width: 42px; height: 42px; }
.thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(124px, 1fr)); gap: 8px; }
.tile { position: relative; aspect-ratio: 3 / 4; border-radius: 12px; overflow: hidden; background: var(--bg-3); }
.tile.off .tile-open { opacity: 0.35; }
.tile-open { all: unset; cursor: pointer; position: absolute; inset: 0; display: grid; place-items: center; color: var(--text-3); }
.tile-open:focus-visible { outline: 3px solid var(--accent); outline-offset: -3px; border-radius: 12px; }
.tile-open img, .tile-open video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.tile-foot {
  position: absolute; left: 0; right: 0; bottom: 0; padding: 26px 9px 8px; display: flex; flex-direction: column; line-height: 1.3; font-size: 12px; color: #fff;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.78)); pointer-events: none;
}
.tile-foot b, .tile-foot span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-height: 1.3em; }
.tile-foot span { opacity: 0.85; }
.tile-tag { position: absolute; top: 8px; right: 8px; padding: 1px 7px; border-radius: 99px; font-size: 11px; font-weight: 600; background: rgba(0, 0, 0, 0.6); color: #fff; font-variant-numeric: tabular-nums; }
.tile-tag .icon { height: 17px; }
.tile .check { position: absolute; top: 7px; left: 7px; width: 22px; height: 22px; border-color: #fff; background-color: rgba(0, 0, 0, 0.45); box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35); }
.tile .check:checked { background-color: var(--accent); border-color: var(--accent); }
.msg-row { cursor: pointer; }
.msg-row .check { margin-top: 13px; }
.msg-row .avatar { margin-top: 5px; }
.dialog.viewer { width: min(720px, 100%); padding: 16px; }
.dialog.viewer:focus { outline: none; }
.viewer-body { display: flex; flex-direction: column; gap: 14px; min-height: 0; }

/* ---- TikTok's verification ------------------------------------------------------------ */

.captcha-card {
  position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 2147483000; width: min(430px, calc(100vw - 32px));
  display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 14px; background: var(--bg); box-shadow: var(--shadow);
}
.captcha-card b { display: block; }
.captcha-card span { font-size: 13px; color: var(--text-2); }

/* ---- odds and ends --------------------------------------------------------------------- */

.root.privacy .media.priv, .root.privacy .tile-open.priv { filter: blur(14px); }
.root.privacy .media.priv:hover, .root.privacy .tile-open.priv:hover { filter: none; }
.icon.success { color: var(--success); }
.icon.danger { color: var(--danger); }
.spinner.tiny { width: 11px; height: 11px; }
.guide { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; color: var(--text-2); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
}
`;

  // src/main.tsx
  function boot(setHost) {
    initState();
    const host = document.createElement("div");
    host.id = "untiktok";
    setHost(host);
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = styles_default;
    const mount = document.createElement("div");
    shadow.append(style, mount);
    document.body.appendChild(host);
    stopBubblingFrom(host);
    J(/* @__PURE__ */ a4(App, {}), mount);
    setInterval(() => {
      if (!host.isConnected) document.body.appendChild(host);
    }, 2e3);
    watchTheme((light) => ui.pageLight.value = light);
    window.addEventListener("keydown", (e4) => {
      if (!isShortcut(e4)) return;
      e4.preventDefault();
      e4.stopPropagation();
      toggleWindow();
    }, true);
    log("info", "log.ready", { brand: BRAND, version: VERSION, shortcut: SHORTCUT_LABEL });
    void initTikTok();
    console.info(
      `%c ${APP_NAME} %c by ${AUTHOR} %c v${VERSION} · ${REPO_URL}`,
      "background:#fe2c55;color:#fff;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px",
      "background:#111;color:#fff;border-radius:0 4px 4px 0;padding:2px 4px",
      "color:#8e8e8e"
    );
  }
  var flag = window;
  if (!flag.__untiktok) {
    flag.__untiktok = true;
    initStorage();
    let host = null;
    shieldEventsFrom((e4) => !!host && e4.composedPath().includes(host));
    const start2 = () => boot((el) => host = el);
    if (document.body) start2();
    else document.addEventListener("DOMContentLoaded", start2, { once: true });
  }
})();
