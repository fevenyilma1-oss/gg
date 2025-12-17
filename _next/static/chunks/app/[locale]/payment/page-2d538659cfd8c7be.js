(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [400], {
        9589: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 6458))
        },
        6458: (e, t, r) => {
            "use strict";
            r.r(t), r.d(t, {
                default: () => m
            });
            var s = r(5155),
                a = r(2115),
                n = r(6046),
                d = r(3878),
                o = r(766),
                l = r(7396),
                c = r(3815),
                i = r(5739);

            function m() {
                let e = (0, n.useRouter)(),
                    t = (0, d.c)(),
                    r = (0, o.Ym)(),
                    [m, u] = (0, a.useState)([]),
                    [x, h] = (0, a.useState)(!0),
                    [p, g] = (0, a.useState)(null);
                (0, a.useEffect)(() => {
                    let t = localStorage.getItem("authToken");
                    if (!t) {
                        e.push("/".concat(r, "/login"));
                        return
                    }
                    f(t)
                }, [e, r]);
                let f = async e => {
                        try {
                            let e = await (0, i.v)("".concat("https://api.nationalidconvertor.com/api", "/payments/plans/"));
                            if (e.ok) {
                                let t = await e.json();
                                Array.isArray(t) ? u(t) : t && Array.isArray(t.results) ? u(t.results) : u([])
                            } else u([])
                        } catch (e) {
                            u([])
                        } finally {
                            h(!1)
                        }
                    },
                    b = t => {
                        g(t), e.push("/".concat(r, "/payment/checkout?plan=").concat(t.id))
                    },
                    y = e => "".concat(Number(e || 0).toLocaleString("en-ET"));
                return (0, s.jsxs)("div", {
                    className: "min-h-screen bg-background",
                    children: [(0, s.jsx)(c.A, {}), (0, s.jsxs)("main", {
                        className: "container mx-auto px-4 py-8",
                        children: [(0, s.jsxs)("div", {
                            className: "mb-12",
                            children: [(0, s.jsxs)("div", {
                                className: "text-center mb-12",
                                children: [(0, s.jsx)("h1", {
                                    className: "text-4xl font-bold mb-4 text-foreground",
                                    children: t("payment.pricing")
                                }), (0, s.jsx)("p", {
                                    className: "text-muted-foreground text-lg",
                                    children: t("payment.selectPlan")
                                }), (0, s.jsxs)(l.default, {
                                    href: "/".concat(r, "/payment/purchase-history"),
                                    className: "inline-block mt-4 text-blue-600 dark:text-primary hover:text-blue-700 dark:hover:opacity-80 font-medium",
                                    children: [t("payment.viewPurchaseHistory"), " →"]
                                })]
                            }), x ? (0, s.jsxs)("div", {
                                className: "text-center py-12",
                                children: [(0, s.jsx)("div", {
                                    className: "animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-primary mx-auto"
                                }), (0, s.jsx)("p", {
                                    className: "mt-4 text-muted-foreground",
                                    children: t("payment.loadingPlans")
                                })]
                            }) : (0, s.jsx)("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-[1800px] mx-auto mb-16",
                                children: m.map(e => (0, s.jsx)("div", {
                                    className: "bg-card rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col border border-border",
                                    children: (0, s.jsxs)("div", {
                                        className: "p-6 flex-1 flex flex-col",
                                        children: [(0, s.jsx)("h2", {
                                            className: "text-xl font-bold mb-2 text-foreground",
                                            children: e.name
                                        }), (0, s.jsxs)("div", {
                                            className: "mb-4",
                                            children: [(0, s.jsx)("span", {
                                                className: "text-3xl font-bold text-blue-600 dark:text-primary",
                                                children: y(e.price)
                                            }), (0, s.jsx)("span", {
                                                className: "text-sm text-muted-foreground",
                                                children: " ETB"
                                            })]
                                        }), (0, s.jsxs)("p", {
                                            className: "text-base font-semibold mb-4 text-blue-600 dark:text-primary",
                                            children: [e.conversions_limit, " conversions"]
                                        }), (0, s.jsx)("ul", {
                                            className: "space-y-2 mb-6 text-sm text-foreground flex-1",
                                            children: e.features.map((e, t) => (0, s.jsxs)("li", {
                                                className: "flex items-start",
                                                children: [(0, s.jsx)("span", {
                                                    className: "mr-2 text-green-500 dark:text-green-400 font-bold mt-0.5",
                                                    children: "✓"
                                                }), (0, s.jsx)("span", {
                                                    children: e
                                                })]
                                            }, t))
                                        }), (0, s.jsx)("button", {
                                            onClick: () => b(e),
                                            className: "w-full py-2.5 bg-black dark:bg-primary text-white dark:text-primary-foreground rounded-lg font-medium hover:bg-gray-900 dark:hover:opacity-90 transition text-sm",
                                            children: t("payment.purchasePlan")
                                        })]
                                    })
                                }, e.id))
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "max-w-4xl mx-auto mt-16",
                            children: [(0, s.jsx)("h2", {
                                className: "text-3xl font-bold mb-8 text-center text-foreground",
                                children: t("payment.faq")
                            }), (0, s.jsxs)("div", {
                                className: "space-y-6",
                                children: [(0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-lg font-bold mb-2 text-foreground",
                                        children: t("payment.faqExceedLimit")
                                    }), (0, s.jsx)("p", {
                                        className: "text-muted-foreground",
                                        children: t("payment.faqExceedLimitAnswer")
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-lg font-bold mb-2 text-foreground",
                                        children: t("payment.faqFreeTrial")
                                    }), (0, s.jsx)("p", {
                                        className: "text-muted-foreground",
                                        children: t("payment.faqFreeTrialAnswer")
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-lg font-bold mb-2 text-foreground",
                                        children: t("payment.faqFileTypes")
                                    }), (0, s.jsx)("p", {
                                        className: "text-muted-foreground",
                                        children: t("payment.faqFileTypesAnswer")
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-lg font-bold mb-2 text-foreground",
                                        children: t("payment.faqDownloadPrevious")
                                    }), (0, s.jsx)("p", {
                                        className: "text-muted-foreground",
                                        children: t("payment.faqDownloadPreviousAnswer")
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-lg font-bold mb-2 text-foreground",
                                        children: t("payment.faqViewHistory")
                                    }), (0, s.jsx)("p", {
                                        className: "text-muted-foreground",
                                        children: t("payment.faqViewHistoryAnswer")
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-lg font-bold mb-2 text-foreground",
                                        children: t("payment.faqDataSecurity")
                                    }), (0, s.jsx)("p", {
                                        className: "text-muted-foreground",
                                        children: t("payment.faqDataSecurityAnswer")
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h3", {
                                        className: "text-lg font-bold mb-2 text-foreground",
                                        children: t("payment.faqAccessDevice")
                                    }), (0, s.jsx)("p", {
                                        className: "text-muted-foreground",
                                        children: t("payment.faqAccessDeviceAnswer")
                                    })]
                                })]
                            })]
                        })]
                    })]
                })
            }
        },
        7396: (e, t, r) => {
            "use strict";
            r.d(t, {
                default: () => a.a
            });
            var s = r(4839),
                a = r.n(s)
        },
        6046: (e, t, r) => {
            "use strict";
            var s = r(6658);
            r.o(s, "notFound") && r.d(t, {
                notFound: function() {
                    return s.notFound
                }
            }), r.o(s, "usePathname") && r.d(t, {
                usePathname: function() {
                    return s.usePathname
                }
            }), r.o(s, "useRouter") && r.d(t, {
                useRouter: function() {
                    return s.useRouter
                }
            }), r.o(s, "useSearchParams") && r.d(t, {
                useSearchParams: function() {
                    return s.useSearchParams
                }
            })
        },
        3518: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => d
            });
            var s = r(2115),
                a = {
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
            let n = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
            var d = (e, t) => {
                let r = (0, s.forwardRef)((r, d) => {
                    let {
                        color: o = "currentColor",
                        size: l = 24,
                        strokeWidth: c = 2,
                        absoluteStrokeWidth: i,
                        children: m,
                        ...u
                    } = r;
                    return (0, s.createElement)("svg", {
                        ref: d,
                        ...a,
                        width: l,
                        height: l,
                        stroke: o,
                        strokeWidth: i ? 24 * Number(c) / Number(l) : c,
                        className: "lucide lucide-".concat(n(e)),
                        ...u
                    }, [...t.map(e => {
                        let [t, r] = e;
                        return (0, s.createElement)(t, r)
                    }), ...(Array.isArray(m) ? m : [m]) || []])
                });
                return r.displayName = "".concat(e), r
            }
        },
        295: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => s
            });
            let s = (0, r(3518).A)("Bell", [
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
        8020: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => s
            });
            let s = (0, r(3518).A)("Monitor", [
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
        391: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => s
            });
            let s = (0, r(3518).A)("Moon", [
                ["path", {
                    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
                    key: "a7tn18"
                }]
            ])
        },
        8372: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => s
            });
            let s = (0, r(3518).A)("Sun", [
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
        6994: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => s
            });
            let s = (0, r(3518).A)("X", [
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
        3878: (e, t, r) => {
            "use strict";
            r.d(t, {
                c: () => n
            });
            var s = r(766);

            function a(e, t) {
                return (...e) => {
                    try {
                        return t(...e)
                    } catch {
                        throw Error(void 0)
                    }
                }
            }
            let n = a(0, s.c3);
            a(0, s.kc)
        },
        3887: (e, t, r) => {
            "use strict";

            function s(e) {
                return () => {
                    throw Error(`\`${e}\` is not supported in Client Components.`)
                }
            }

            function a(...e) {
                return s("getRequestConfig")
            }
            r.d(t, {
                M6: () => a
            }), s("getFormatter"), s("getNow"), s("getTimeZone"), s("getMessages"), s("getLocale"), s("getExtracted"), s("getTranslations"), s("setRequestLocale")
        }
    },
    e => {
        var t = t => e(e.s = t);
        e.O(0, [839, 766, 815, 441, 517, 358], () => t(9589)), _N_E = e.O()
    }
]);