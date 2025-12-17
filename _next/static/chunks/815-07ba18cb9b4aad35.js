(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [815], {
        5272: (e, t, r) => {
            var a = {
                "./am.json": [3636, 255],
                "./en.json": [9373, 373],
                "./om.json": [7866, 866],
                "./so.json": [8936, 936],
                "./ti.json": [6637, 637]
            };

            function o(e) {
                if (!r.o(a, e)) return Promise.resolve().then(() => {
                    var t = Error("Cannot find module '" + e + "'");
                    throw t.code = "MODULE_NOT_FOUND", t
                });
                var t = a[e],
                    o = t[0];
                return r.e(t[1]).then(() => r.t(o, 19))
            }
            o.keys = () => Object.keys(a), o.id = 5272, e.exports = o
        },
        3815: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => j
            });
            var a = r(5155),
                o = r(7396),
                s = r(6046),
                n = r(2115),
                i = r(3878),
                l = r(766),
                c = r(295),
                d = r(6994);

            function m() {
                let [e, t] = (0, n.useState)([]), [r, o] = (0, n.useState)(0), [s, i] = (0, n.useState)(!1), [l, m] = (0, n.useState)(!1), h = "https://api.nationalidconvertor.com/api", u = () => {
                    let e = localStorage.getItem("authToken");
                    return e && "" !== e.trim() ? e : null
                };
                (0, n.useEffect)(() => {
                    if (!h) {
                        o(0);
                        return
                    }
                    let e = async () => {
                        let e = u();
                        if (!e) {
                            o(0);
                            return
                        }
                        try {
                            let r = await fetch("".concat(h, "/notifications/unread-count/"), {
                                headers: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            });
                            if (401 === r.status) {
                                o(0);
                                return
                            }
                            if (r.ok) {
                                var t;
                                let e = await r.json();
                                o(null !== (t = e.unread_count) && void 0 !== t ? t : 0)
                            } else o(0)
                        } catch (e) {
                            o(0)
                        }
                    };
                    e();
                    let t = setInterval(e, 3e4);
                    return () => clearInterval(t)
                }, [h]);
                let x = async () => {
                        if (!h) return;
                        let e = u();
                        if (!e) {
                            t([]);
                            return
                        }
                        m(!0);
                        try {
                            let r = await fetch("".concat(h, "/notifications/"), {
                                headers: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            });
                            if (401 === r.status) {
                                t([]);
                                return
                            }
                            if (r.ok) {
                                let e = await r.json();
                                t(Array.isArray(e) ? e : e.results || [])
                            } else t([])
                        } catch (e) {
                            t([])
                        } finally {
                            m(!1)
                        }
                    },
                    f = async e => {
                        if (!h) return;
                        let r = u();
                        if (r) try {
                            await fetch("".concat(h, "/notifications/").concat(e, "/mark-read/"), {
                                method: "POST",
                                headers: {
                                    Authorization: "Bearer ".concat(r)
                                }
                            }), t(t => t.map(t => t.id === e ? { ...t,
                                is_read: !0
                            } : t));
                            let s = await fetch("".concat(h, "/notifications/unread-count/"), {
                                headers: {
                                    Authorization: "Bearer ".concat(r)
                                }
                            });
                            if (s.ok) {
                                var a;
                                let e = await s.json();
                                o(null !== (a = e.unread_count) && void 0 !== a ? a : 0)
                            } else 401 === s.status && o(0)
                        } catch (e) {}
                    },
                    g = async () => {
                        if (!h) return;
                        let e = u();
                        if (e) try {
                            await fetch("".concat(h, "/notifications/mark-all-read/"), {
                                method: "POST",
                                headers: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            }), t(e => e.map(e => ({ ...e,
                                is_read: !0
                            }))), o(0)
                        } catch (e) {}
                    },
                    p = e => {
                        let t = new Date(e),
                            r = new Date().getTime() - t.getTime(),
                            a = Math.floor(r / 6e4),
                            o = Math.floor(r / 36e5),
                            s = Math.floor(r / 864e5);
                        return a < 1 ? "Just now" : a < 60 ? "".concat(a, "m ago") : o < 24 ? "".concat(o, "h ago") : s < 7 ? "".concat(s, "d ago") : t.toLocaleDateString()
                    };
                return (0, a.jsxs)("div", {
                    className: "relative",
                    children: [(0, a.jsxs)("button", {
                        onClick: () => {
                            let e = !s;
                            i(e), e && x()
                        },
                        className: "relative p-2 hover:bg-secondary rounded-full transition",
                        "aria-label": "Notifications",
                        children: [(0, a.jsx)(c.A, {
                            className: "w-6 h-6 text-foreground"
                        }), r > 0 && (0, a.jsx)("span", {
                            className: "absolute top-0 right-0 bg-red-500 dark:bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-sm",
                            children: r > 9 ? "9+" : r
                        })]
                    }), s && (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: "fixed inset-0 z-40",
                            onClick: () => i(!1)
                        }), (0, a.jsxs)("div", {
                            className: "absolute right-0 mt-2 w-96 bg-card border border-border rounded-lg shadow-xl z-50 max-h-[600px] flex flex-col",
                            children: [(0, a.jsxs)("div", {
                                className: "p-4 border-b border-border flex items-center justify-between",
                                children: [(0, a.jsx)("h3", {
                                    className: "font-bold text-lg text-foreground",
                                    children: "Notifications"
                                }), (0, a.jsxs)("div", {
                                    className: "flex items-center gap-3",
                                    children: [r > 0 && (0, a.jsx)("button", {
                                        onClick: g,
                                        className: "text-sm text-blue-600 dark:text-primary hover:text-blue-700 dark:hover:opacity-80 font-medium transition",
                                        children: "Mark all read"
                                    }), (0, a.jsx)("button", {
                                        onClick: () => i(!1),
                                        className: "text-muted-foreground hover:text-foreground transition",
                                        children: (0, a.jsx)(d.A, {
                                            className: "w-5 h-5"
                                        })
                                    })]
                                })]
                            }), (0, a.jsx)("div", {
                                className: "overflow-y-auto flex-1",
                                children: l ? (0, a.jsxs)("div", {
                                    className: "p-8 text-center text-muted-foreground",
                                    children: [(0, a.jsx)("div", {
                                        className: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"
                                    }), "Loading..."]
                                }) : 0 === e.length ? (0, a.jsxs)("div", {
                                    className: "p-8 text-center text-muted-foreground",
                                    children: [(0, a.jsx)(c.A, {
                                        className: "w-12 h-12 mx-auto mb-2 text-muted-foreground opacity-50"
                                    }), (0, a.jsx)("p", {
                                        children: "No notifications"
                                    })]
                                }) : (0, a.jsx)("div", {
                                    className: "divide-y divide-border",
                                    children: e.map(e => (0, a.jsxs)("div", {
                                        className: "p-4 hover:bg-secondary transition cursor-pointer ".concat(e.is_read ? "" : "bg-blue-50 dark:bg-blue-900/10"),
                                        onClick: () => !e.is_read && f(e.id),
                                        children: [(0, a.jsxs)("div", {
                                            className: "flex items-start justify-between mb-1 gap-2",
                                            children: [(0, a.jsx)("h4", {
                                                className: "font-semibold text-sm text-foreground flex-1",
                                                children: e.title
                                            }), !e.is_read && (0, a.jsx)("div", {
                                                className: "w-2 h-2 bg-blue-600 dark:bg-primary rounded-full mt-1.5 flex-shrink-0"
                                            })]
                                        }), (0, a.jsx)("p", {
                                            className: "text-sm text-foreground mb-2 whitespace-pre-wrap leading-relaxed",
                                            children: e.message
                                        }), (0, a.jsx)("p", {
                                            className: "text-xs text-muted-foreground",
                                            children: p(e.created_at)
                                        })]
                                    }, e.id))
                                })
                            })]
                        })]
                    })]
                })
            }
            var h = r(9474),
                u = r(8020),
                x = r(8372),
                f = r(391);

            function g(e) {
                let {
                    inDropdown: t = !1
                } = e, {
                    themePreference: r,
                    resolvedTheme: o,
                    setThemePreference: s
                } = (0, h.D)(), [i, l] = (0, n.useState)(!1);
                return t ? (0, a.jsxs)("div", {
                    className: "relative",
                    children: [(0, a.jsxs)("button", {
                        onClick: () => l(!i),
                        className: "w-full text-left px-4 py-2 text-foreground hover:bg-secondary transition text-sm font-medium flex items-center gap-2",
                        children: [(0, a.jsx)(u.A, {
                            className: "w-4 h-4"
                        }), "Theme: ", "system" === r ? "System" : "dark" === r ? "Dark" : "Light"]
                    }), i && (0, a.jsxs)("div", {
                        className: "absolute left-0 bottom-full mb-1 w-48 bg-card border border-border rounded-lg shadow-lg py-2 z-50",
                        children: [(0, a.jsxs)("button", {
                            onClick: () => {
                                s("light"), l(!1)
                            },
                            className: "w-full text-left px-4 py-2 text-sm hover:bg-secondary transition flex items-center gap-2 ".concat("light" === r ? "text-gray-900 dark:text-primary font-semibold" : "text-foreground"),
                            children: [(0, a.jsx)(x.A, {
                                className: "w-4 h-4"
                            }), "Light"]
                        }), (0, a.jsxs)("button", {
                            onClick: () => {
                                s("dark"), l(!1)
                            },
                            className: "w-full text-left px-4 py-2 text-sm hover:bg-secondary transition flex items-center gap-2 ".concat("dark" === r ? "text-gray-900 dark:text-primary font-semibold" : "text-foreground"),
                            children: [(0, a.jsx)(f.A, {
                                className: "w-4 h-4"
                            }), "Dark"]
                        }), (0, a.jsxs)("button", {
                            onClick: () => {
                                s("system"), l(!1)
                            },
                            className: "w-full text-left px-4 py-2 text-sm hover:bg-secondary transition flex items-center gap-2 ".concat("system" === r ? "text-gray-900 dark:text-primary font-semibold" : "text-foreground"),
                            children: [(0, a.jsx)(u.A, {
                                className: "w-4 h-4"
                            }), "System"]
                        })]
                    })]
                }) : (0, a.jsx)("button", {
                    onClick: () => {
                        "system" === r ? s("light") : "light" === r ? s("dark") : s("system")
                    },
                    className: "p-2 rounded-lg bg-secondary hover:bg-accent transition-colors duration-200",
                    "aria-label": "Toggle theme",
                    title: "Theme: ".concat("system" === r ? "System" : r),
                    children: "system" === r ? (0, a.jsx)(u.A, {
                        className: "w-5 h-5 text-foreground"
                    }) : "light" === o ? (0, a.jsx)(x.A, {
                        className: "w-5 h-5 text-foreground"
                    }) : (0, a.jsx)(f.A, {
                        className: "w-5 h-5 text-foreground"
                    })
                })
            }
            var p = r(3887);
            let y = ["en", "am", "om", "so", "ti"];
            (0, p.M6)(async e => {
                let {
                    requestLocale: t
                } = e, a = await t;
                return a || (a = "en"), y.includes(a) || (0, s.notFound)(), {
                    locale: a,
                    messages: (await r(5272)("./".concat(a, ".json"))).default
                }
            });
            let v = {
                en: "English",
                am: "አማርኛ",
                om: "Oromiffa",
                so: "Soomaali",
                ti: "ትግርኛ"
            };

            function b() {
                let e = (0, s.useRouter)(),
                    t = (0, s.usePathname)(),
                    r = (0, l.Ym)(),
                    [o, i] = (0, n.useState)(!1),
                    c = r && y.includes(r) ? r : "en",
                    d = v[c],
                    m = r => {
                        localStorage.setItem("language", r), document.cookie = "NEXT_LOCALE=".concat(r, "; path=/; max-age=31536000; SameSite=Lax");
                        let a = t.replace(/^\/(en|am|om|so|ti)(?=\/|$)/, "") || "/",
                            o = "/".concat(r).concat(a);
                        e.push(o), e.refresh(), i(!1)
                    };
                return (0, a.jsxs)("div", {
                    className: "relative",
                    children: [(0, a.jsxs)("button", {
                        onClick: () => i(e => !e),
                        className: "flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-card hover:bg-gray-50 dark:hover:bg-secondary transition text-sm font-semibold text-gray-900 dark:text-foreground",
                        "aria-haspopup": "listbox",
                        "aria-expanded": o,
                        children: [(0, a.jsx)("svg", {
                            className: "w-4 h-4",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            children: (0, a.jsx)("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10"
                            })
                        }), (0, a.jsx)("span", {
                            className: "min-w-[90px] text-left",
                            children: d
                        }), (0, a.jsx)("svg", {
                            className: "w-4 h-4 transition-transform ".concat(o ? "rotate-180" : ""),
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            children: (0, a.jsx)("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M19 9l-7 7-7-7"
                            })
                        })]
                    }), o && (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: "fixed inset-0 z-40",
                            onClick: () => i(!1)
                        }), (0, a.jsx)("div", {
                            className: "absolute right-0 mt-2 w-48 z-50 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-lg py-1",
                            role: "listbox",
                            children: y.map(e => {
                                let t = c === e;
                                return (0, a.jsxs)("button", {
                                    onClick: () => m(e),
                                    role: "option",
                                    "aria-selected": t,
                                    className: ["w-full px-4 py-2 text-sm flex items-center justify-between", "transition hover:bg-gray-100 dark:hover:bg-secondary", t ? "bg-gray-100 dark:bg-secondary font-semibold text-gray-900 dark:text-foreground" : "text-gray-900 dark:text-foreground"].join(" "),
                                    children: [(0, a.jsx)("span", {
                                        children: v[e]
                                    }), t && (0, a.jsx)("span", {
                                        className: "text-gray-700 dark:text-foreground",
                                        children: "✓"
                                    })]
                                }, e)
                            })
                        })]
                    })]
                })
            }

            function j() {
                var e, t;
                let r = (0, s.useRouter)(),
                    c = (0, i.c)(),
                    d = (0, l.Ym)(),
                    [h, u] = (0, n.useState)(!1),
                    [x, f] = (0, n.useState)(null),
                    [p, y] = (0, n.useState)(!1);
                (0, n.useEffect)(() => {
                    v()
                }, []);
                let v = async () => {
                        try {
                            let e = localStorage.getItem("authToken");
                            if (!e) return;
                            let t = await fetch("".concat("https://api.nationalidconvertor.com/api", "/auth/user/"), {
                                headers: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            });
                            if (t.ok) {
                                let e = await t.json();
                                f(e)
                            }
                        } catch (e) {
                            console.error("Failed to fetch user data:", e)
                        }
                    },
                    j = () => {
                        localStorage.removeItem("authToken"), localStorage.removeItem("refreshToken"), r.push("/".concat(d, "/login"))
                    };
                return (0, a.jsxs)("nav", {
                    className: "bg-card border-b border-border sticky top-0 z-50",
                    children: [(0, a.jsx)("div", {
                        className: "py-2 px-4 text-center text-sm text-white",
                        style: {
                            backgroundColor: "#016B61"
                        },
                        children: (0, a.jsxs)("a", {
                            href: "https://t.me/dejeneadere",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "inline-flex items-center gap-2 hover:opacity-90 transition",
                            children: [(0, a.jsx)("svg", {
                                className: "w-4 h-4",
                                fill: "currentColor",
                                viewBox: "0 0 24 24",
                                children: (0, a.jsx)("path", {
                                    d: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"
                                })
                            }), (0, a.jsxs)("span", {
                                children: [c("navigation.needHelp"), " ", (0, a.jsx)("span", {
                                    className: "font-semibold",
                                    children: "@dejeneadere"
                                })]
                            })]
                        })
                    }), (0, a.jsxs)("div", {
                        className: "container mx-auto px-4 py-4 flex items-center justify-between",
                        children: [(0, a.jsx)(o.default, {
                            href: "/".concat(d, "/dashboard"),
                            className: "text-2xl font-bold text-gray-900 dark:text-primary hover:text-gray-700 dark:hover:text-primary-dark transition",
                            children: c("common.appName")
                        }), (0, a.jsxs)("div", {
                            className: "hidden md:flex items-center gap-8",
                            children: [(0, a.jsx)(o.default, {
                                href: "/".concat(d, "/dashboard"),
                                className: "text-gray-900 dark:text-foreground hover:text-gray-700 dark:hover:text-primary transition font-medium",
                                children: c("navigation.home")
                            }), (0, a.jsx)(o.default, {
                                href: "/".concat(d, "/history"),
                                className: "text-gray-900 dark:text-foreground hover:text-gray-700 dark:hover:text-primary transition font-medium",
                                children: c("navigation.history")
                            }), (0, a.jsx)(o.default, {
                                href: "/".concat(d, "/payment"),
                                className: "text-gray-900 dark:text-foreground hover:text-gray-700 dark:hover:text-primary transition font-medium",
                                children: c("navigation.pricing")
                            }), (null == x ? void 0 : x.is_staff) && (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(o.default, {
                                    href: "/".concat(d, "/admin/analytics/system"),
                                    className: "text-gray-900 dark:text-foreground hover:text-gray-700 dark:hover:text-primary transition font-medium",
                                    children: c("navigation.systemStats")
                                }), (0, a.jsx)(o.default, {
                                    href: "/".concat(d, "/admin/analytics/user"),
                                    className: "text-gray-900 dark:text-foreground hover:text-gray-700 dark:hover:text-primary transition font-medium",
                                    children: c("navigation.userStats")
                                })]
                            }), (0, a.jsx)(b, {}), (0, a.jsx)(m, {}), (0, a.jsxs)("div", {
                                className: "relative",
                                children: [(0, a.jsx)("button", {
                                    onClick: () => y(!p),
                                    className: "flex items-center justify-center w-10 h-10 bg-secondary rounded-full hover:bg-border transition",
                                    "aria-label": "User menu",
                                    children: (0, a.jsx)("div", {
                                        className: "w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm",
                                        children: (null == x ? void 0 : x.firstName) && (null == x ? void 0 : x.lastName) ? "".concat(x.firstName[0]).concat(x.lastName[0]).toUpperCase() : (null == x ? void 0 : null === (t = x.email) || void 0 === t ? void 0 : null === (e = t[0]) || void 0 === e ? void 0 : e.toUpperCase()) || "U"
                                    })
                                }), p && (0, a.jsxs)("div", {
                                    className: "absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-2 z-50",
                                    children: [(0, a.jsxs)("div", {
                                        className: "px-4 py-2 border-b border-border",
                                        children: [(0, a.jsx)("p", {
                                            className: "text-sm font-semibold text-foreground",
                                            children: null == x ? void 0 : x.email
                                        }), (null == x ? void 0 : x.firstName) && (0, a.jsxs)("p", {
                                            className: "text-xs text-muted-foreground",
                                            children: [x.firstName, " ", x.lastName]
                                        })]
                                    }), (0, a.jsx)(g, {
                                        inDropdown: !0
                                    }), (0, a.jsx)("button", {
                                        onClick: j,
                                        className: "w-full text-left px-4 py-2 text-foreground hover:bg-secondary transition text-sm font-medium",
                                        children: c("common.logout")
                                    })]
                                })]
                            })]
                        }), (0, a.jsx)("button", {
                            className: "md:hidden",
                            onClick: () => u(!h),
                            children: (0, a.jsx)("svg", {
                                className: "w-6 h-6",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: (0, a.jsx)("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M4 6h16M4 12h16M4 18h16"
                                })
                            })
                        }), h && (0, a.jsxs)("div", {
                            className: "absolute top-16 right-4 bg-card border border-border rounded-lg shadow-lg p-4 md:hidden w-48 z-50",
                            children: [(0, a.jsx)(o.default, {
                                href: "/".concat(d, "/dashboard"),
                                className: "block py-2 text-foreground hover:text-primary font-medium",
                                children: c("navigation.home")
                            }), (0, a.jsx)(o.default, {
                                href: "/".concat(d, "/history"),
                                className: "block py-2 text-foreground hover:text-primary font-medium",
                                children: c("navigation.history")
                            }), (0, a.jsx)(o.default, {
                                href: "/".concat(d, "/payment"),
                                className: "block py-2 text-foreground hover:text-primary font-medium",
                                children: c("navigation.pricing")
                            }), (null == x ? void 0 : x.is_staff) && (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(o.default, {
                                    href: "/".concat(d, "/admin/analytics/system"),
                                    className: "block py-2 text-foreground hover:text-primary font-medium",
                                    children: c("navigation.systemStats")
                                }), (0, a.jsx)(o.default, {
                                    href: "/".concat(d, "/admin/analytics/user"),
                                    className: "block py-2 text-foreground hover:text-primary font-medium",
                                    children: c("navigation.userStats")
                                })]
                            }), (0, a.jsxs)("div", {
                                className: "border-t border-border my-2 pt-2",
                                children: [(0, a.jsx)("p", {
                                    className: "text-xs text-muted-foreground px-2 py-1",
                                    children: null == x ? void 0 : x.email
                                }), (0, a.jsx)(g, {
                                    inDropdown: !0
                                }), (0, a.jsx)("button", {
                                    onClick: j,
                                    className: "w-full mt-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition font-medium text-sm",
                                    children: c("common.logout")
                                })]
                            })]
                        })]
                    })]
                })
            }
        },
        5739: (e, t, r) => {
            "use strict";
            async function a(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = localStorage.getItem("authToken");
                if (!r) throw window.location.href = "/login", Error("No authentication token");
                let a = { ...t.headers,
                        Authorization: "Bearer ".concat(r)
                    },
                    o = await fetch(e, { ...t,
                        headers: a
                    });
                if (401 === o.status) throw localStorage.removeItem("authToken"), localStorage.removeItem("refreshToken"), window.location.href = "/login", Error("Authentication failed");
                return o
            }
            r.d(t, {
                v: () => a
            })
        },
        9474: (e, t, r) => {
            "use strict";
            r.d(t, {
                D: () => c,
                ThemeProvider: () => l
            });
            var a = r(5155),
                o = r(2115),
                s = r(5739);
            let n = (0, o.createContext)(void 0);

            function i() {
                return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
            }

            function l(e) {
                let {
                    children: t
                } = e, [r, l] = (0, o.useState)("system"), [c, d] = (0, o.useState)("light"), [m, h] = (0, o.useState)(!1);
                (0, o.useEffect)(() => {
                    (async () => {
                        try {
                            if (!localStorage.getItem("authToken")) {
                                let e = i();
                                l("system"), d(e), h(!0);
                                return
                            }
                            let e = await (0, s.v)("".concat("https://api.nationalidconvertor.com/api", "/auth/user/"));
                            if (e.ok) {
                                let t = (await e.json()).theme_preference || "system";
                                l(t), "system" === t ? d(i()) : d(t)
                            } else {
                                let e = i();
                                l("system"), d(e)
                            }
                        } catch (t) {
                            let e = i();
                            l("system"), d(e)
                        } finally {
                            h(!0)
                        }
                    })()
                }, []), (0, o.useEffect)(() => {
                    m && ("system" === r ? d(i()) : d(r))
                }, [r, m]), (0, o.useEffect)(() => {
                    if (!m || "system" !== r) return;
                    let e = window.matchMedia("(prefers-color-scheme: dark)");
                    d(e.matches ? "dark" : "light");
                    let t = e => {
                        d(e.matches ? "dark" : "light")
                    };
                    return e.addEventListener ? (e.addEventListener("change", t), () => e.removeEventListener("change", t)) : (e.addListener(t), () => e.removeListener(t))
                }, [r, m]), (0, o.useEffect)(() => {
                    if (!m) return;
                    let e = document.documentElement;
                    "dark" === c ? e.classList.add("dark") : e.classList.remove("dark")
                }, [c, m]);
                let u = o.useCallback(async e => {
                    l(e);
                    try {
                        if (!localStorage.getItem("authToken")) {
                            localStorage.setItem("theme", e);
                            return
                        }(await (0, s.v)("".concat("https://api.nationalidconvertor.com/api", "/auth/user/"), {
                            method: "PATCH",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                theme_preference: e
                            })
                        })).ok || console.error("Failed to save theme preference")
                    } catch (t) {
                        console.error("Error saving theme preference:", t), localStorage.setItem("theme", e)
                    }
                }, []);
                return m ? (0, a.jsx)(n.Provider, {
                    value: {
                        themePreference: r,
                        resolvedTheme: c,
                        setThemePreference: u
                    },
                    children: t
                }) : (0, a.jsx)(a.Fragment, {
                    children: t
                })
            }

            function c() {
                let e = (0, o.useContext)(n);
                if (void 0 === e) throw Error("useTheme must be used within a ThemeProvider");
                return e
            }
        }
    }
]);