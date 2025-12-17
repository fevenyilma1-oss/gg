(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [743], {
        7388: (e, r, t) => {
            Promise.resolve().then(t.bind(t, 2720))
        },
        2720: (e, r, t) => {
            "use strict";
            t.r(r), t.d(r, {
                default: () => c
            });
            var a = t(5155),
                s = t(2115),
                d = t(6046),
                n = t(7396),
                o = t(3815);
            let l = (0, t(3518).A)("AlertCircle", [
                ["circle", {
                    cx: "12",
                    cy: "12",
                    r: "10",
                    key: "1mglay"
                }],
                ["line", {
                    x1: "12",
                    x2: "12",
                    y1: "8",
                    y2: "12",
                    key: "1pkeuh"
                }],
                ["line", {
                    x1: "12",
                    x2: "12.01",
                    y1: "16",
                    y2: "16",
                    key: "4dfq90"
                }]
            ]);

            function c() {
                let e = (0, d.useRouter)(),
                    [r, t] = (0, s.useState)([]),
                    [c, i] = (0, s.useState)(!0),
                    [u, h] = (0, s.useState)(1),
                    [m, x] = (0, s.useState)(1);
                (0, s.useEffect)(() => {
                    let r = localStorage.getItem("authToken");
                    if (!r) {
                        e.push("/login");
                        return
                    }
                    p(r, u)
                }, [u, e]);
                let p = async (e, r) => {
                        try {
                            let a = await fetch("".concat("https://api.nationalidconvertor.com/api", "/payments/purchase-history/?page=").concat(r), {
                                headers: {
                                    Authorization: "Bearer ".concat(e)
                                }
                            });
                            if (a.ok) {
                                let e = await a.json();
                                t(e.results || e), e.count && x(Math.ceil(e.count / 10))
                            }
                        } catch (e) {
                            console.error("Failed to fetch purchase history")
                        } finally {
                            i(!1)
                        }
                    },
                    g = e => {
                        switch (e) {
                            case "approved":
                                return "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800";
                            case "pending":
                                return "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
                            case "rejected":
                                return "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800";
                            default:
                                return "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700"
                        }
                    };
                return (0, a.jsxs)("div", {
                    className: "min-h-screen bg-background",
                    children: [(0, a.jsx)(o.A, {}), (0, a.jsxs)("main", {
                        className: "container mx-auto px-4 py-8",
                        children: [(0, a.jsxs)("div", {
                            className: "mb-8",
                            children: [(0, a.jsx)(n.default, {
                                href: "/payment",
                                className: "text-blue-600 dark:text-primary hover:text-blue-700 dark:hover:opacity-80 mb-4 inline-block",
                                children: "← Back to Pricing"
                            }), (0, a.jsx)("h1", {
                                className: "text-4xl font-bold mb-2 text-foreground",
                                children: "Purchase History"
                            }), (0, a.jsx)("p", {
                                className: "text-muted-foreground",
                                children: "View all your plan purchases and their status"
                            })]
                        }), c ? (0, a.jsxs)("div", {
                            className: "text-center py-12",
                            children: [(0, a.jsx)("div", {
                                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-primary mx-auto"
                            }), (0, a.jsx)("p", {
                                className: "mt-4 text-muted-foreground",
                                children: "Loading purchase history..."
                            })]
                        }) : 0 === r.length ? (0, a.jsxs)("div", {
                            className: "bg-card rounded-lg shadow-lg p-12 text-center border border-border",
                            children: [(0, a.jsx)("div", {
                                className: "text-5xl mb-4",
                                children: "\uD83D\uDCCB"
                            }), (0, a.jsx)("p", {
                                className: "text-muted-foreground mb-4 text-lg",
                                children: "No purchases yet"
                            }), (0, a.jsx)(n.default, {
                                href: "/payment",
                                className: "inline-block bg-gray-600 dark:bg-primary text-white dark:text-primary-foreground px-6 py-3 rounded-lg hover:bg-gray-700 dark:hover:opacity-90 transition",
                                children: "Browse Pricing"
                            })]
                        }) : (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)("div", {
                                className: "space-y-4",
                                children: r.map(e => (0, a.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, a.jsxs)("div", {
                                        className: "flex flex-col md:flex-row md:items-center md:justify-between gap-4",
                                        children: [(0, a.jsxs)("div", {
                                            className: "flex-1",
                                            children: [(0, a.jsx)("h3", {
                                                className: "text-xl font-bold mb-2 text-foreground",
                                                children: e.plan_name
                                            }), (0, a.jsxs)("div", {
                                                className: "grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground",
                                                children: [(0, a.jsxs)("div", {
                                                    children: [(0, a.jsx)("span", {
                                                        className: "font-medium",
                                                        children: "Reference:"
                                                    }), " ", (0, a.jsx)("span", {
                                                        className: "font-mono",
                                                        children: e.reference_number
                                                    })]
                                                }), (0, a.jsxs)("div", {
                                                    children: [(0, a.jsx)("span", {
                                                        className: "font-medium",
                                                        children: "Amount:"
                                                    }), " ", (0, a.jsxs)("span", {
                                                        className: "font-semibold text-blue-600 dark:text-primary",
                                                        children: [e.amount, " ETB"]
                                                    })]
                                                }), (0, a.jsxs)("div", {
                                                    children: [(0, a.jsx)("span", {
                                                        className: "font-medium",
                                                        children: "Date:"
                                                    }), " ", new Date(e.created_at).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                        day: "numeric"
                                                    })]
                                                })]
                                            })]
                                        }), (0, a.jsx)("div", {
                                            children: (0, a.jsx)("span", {
                                                className: "px-4 py-2 rounded-full text-sm font-semibold border ".concat(g(e.status)),
                                                children: e.status.charAt(0).toUpperCase() + e.status.slice(1)
                                            })
                                        })]
                                    }), "rejected" === e.status && e.rejection_reason && (0, a.jsxs)("div", {
                                        className: "mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3",
                                        children: [(0, a.jsx)(l, {
                                            className: "w-5 h-5 text-red-600 flex-shrink-0 mt-0.5"
                                        }), (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("p", {
                                                className: "font-semibold text-red-800 mb-1",
                                                children: "Rejection Reason:"
                                            }), (0, a.jsx)("p", {
                                                className: "text-sm text-red-700 whitespace-pre-wrap",
                                                children: e.rejection_reason
                                            })]
                                        })]
                                    })]
                                }, e.id))
                            }), m > 1 && (0, a.jsxs)("div", {
                                className: "mt-6 flex justify-center gap-2",
                                children: [(0, a.jsx)("button", {
                                    onClick: () => h(e => Math.max(1, e - 1)),
                                    disabled: 1 === u,
                                    className: "px-4 py-2 bg-card border border-border rounded-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed text-foreground",
                                    children: "Previous"
                                }), (0, a.jsxs)("span", {
                                    className: "px-4 py-2",
                                    children: ["Page ", u, " of ", m]
                                }), (0, a.jsx)("button", {
                                    onClick: () => h(e => Math.min(m, e + 1)),
                                    disabled: u === m,
                                    className: "px-4 py-2 bg-card border border-border rounded-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed text-foreground",
                                    children: "Next"
                                })]
                            })]
                        })]
                    })]
                })
            }
        },
        7396: (e, r, t) => {
            "use strict";
            t.d(r, {
                default: () => s.a
            });
            var a = t(4839),
                s = t.n(a)
        },
        6046: (e, r, t) => {
            "use strict";
            var a = t(6658);
            t.o(a, "notFound") && t.d(r, {
                notFound: function() {
                    return a.notFound
                }
            }), t.o(a, "usePathname") && t.d(r, {
                usePathname: function() {
                    return a.usePathname
                }
            }), t.o(a, "useRouter") && t.d(r, {
                useRouter: function() {
                    return a.useRouter
                }
            }), t.o(a, "useSearchParams") && t.d(r, {
                useSearchParams: function() {
                    return a.useSearchParams
                }
            })
        },
        3518: (e, r, t) => {
            "use strict";
            t.d(r, {
                A: () => n
            });
            var a = t(2115),
                s = {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: 24,
                    height: 24,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                };
            let d = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
            var n = (e, r) => {
                let t = (0, a.forwardRef)((t, n) => {
                    let {
                        color: o = "currentColor",
                        size: l = 24,
                        strokeWidth: c = 2,
                        absoluteStrokeWidth: i,
                        children: u,
                        ...h
                    } = t;
                    return (0, a.createElement)("svg", {
                        ref: n,
                        ...s,
                        width: l,
                        height: l,
                        stroke: o,
                        strokeWidth: i ? 24 * Number(c) / Number(l) : c,
                        className: "lucide lucide-".concat(d(e)),
                        ...h
                    }, [...r.map(e => {
                        let [r, t] = e;
                        return (0, a.createElement)(r, t)
                    }), ...(Array.isArray(u) ? u : [u]) || []])
                });
                return t.displayName = "".concat(e), t
            }
        },
        295: (e, r, t) => {
            "use strict";
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Bell", [
                ["path", {
                    d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",
                    key: "1qo2s2"
                }],
                ["path", {
                    d: "M10.3 21a1.94 1.94 0 0 0 3.4 0",
                    key: "qgo35s"
                }]
            ])
        },
        8020: (e, r, t) => {
            "use strict";
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Monitor", [
                ["rect", {
                    width: "20",
                    height: "14",
                    x: "2",
                    y: "3",
                    rx: "2",
                    key: "48i651"
                }],
                ["line", {
                    x1: "8",
                    x2: "16",
                    y1: "21",
                    y2: "21",
                    key: "1svkeh"
                }],
                ["line", {
                    x1: "12",
                    x2: "12",
                    y1: "17",
                    y2: "21",
                    key: "vw1qmm"
                }]
            ])
        },
        391: (e, r, t) => {
            "use strict";
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Moon", [
                ["path", {
                    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
                    key: "a7tn18"
                }]
            ])
        },
        8372: (e, r, t) => {
            "use strict";
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("Sun", [
                ["circle", {
                    cx: "12",
                    cy: "12",
                    r: "4",
                    key: "4exip2"
                }],
                ["path", {
                    d: "M12 2v2",
                    key: "tus03m"
                }],
                ["path", {
                    d: "M12 20v2",
                    key: "1lh1kg"
                }],
                ["path", {
                    d: "m4.93 4.93 1.41 1.41",
                    key: "149t6j"
                }],
                ["path", {
                    d: "m17.66 17.66 1.41 1.41",
                    key: "ptbguv"
                }],
                ["path", {
                    d: "M2 12h2",
                    key: "1t8f8n"
                }],
                ["path", {
                    d: "M20 12h2",
                    key: "1q8mjw"
                }],
                ["path", {
                    d: "m6.34 17.66-1.41 1.41",
                    key: "1m8zz5"
                }],
                ["path", {
                    d: "m19.07 4.93-1.41 1.41",
                    key: "1shlcs"
                }]
            ])
        },
        6994: (e, r, t) => {
            "use strict";
            t.d(r, {
                A: () => a
            });
            let a = (0, t(3518).A)("X", [
                ["path", {
                    d: "M18 6 6 18",
                    key: "1bl5f8"
                }],
                ["path", {
                    d: "m6 6 12 12",
                    key: "d8bk6v"
                }]
            ])
        },
        3878: (e, r, t) => {
            "use strict";
            t.d(r, {
                c: () => d
            });
            var a = t(766);

            function s(e, r) {
                return (...e) => {
                    try {
                        return r(...e)
                    } catch {
                        throw Error(void 0)
                    }
                }
            }
            let d = s(0, a.c3);
            s(0, a.kc)
        },
        3887: (e, r, t) => {
            "use strict";

            function a(e) {
                return () => {
                    throw Error(`\`${e}\` is not supported in Client Components.`)
                }
            }

            function s(...e) {
                return a("getRequestConfig")
            }
            t.d(r, {
                M6: () => s
            }), a("getFormatter"), a("getNow"), a("getTimeZone"), a("getMessages"), a("getLocale"), a("getExtracted"), a("getTranslations"), a("setRequestLocale")
        }
    },
    e => {
        var r = r => e(e.s = r);
        e.O(0, [839, 766, 815, 441, 517, 358], () => r(7388)), _N_E = e.O()
    }
]);