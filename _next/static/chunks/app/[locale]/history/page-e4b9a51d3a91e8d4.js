(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [386], {
        7220: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 1756))
        },
        1756: (e, t, r) => {
            "use strict";
            r.r(t), r.d(t, {
                default: () => c
            });
            var o = r(5155),
                s = r(2115),
                a = r(6046),
                d = r(3878),
                n = r(766),
                l = r(3815),
                i = r(5739);

            function c() {
                let e = (0, a.useRouter)(),
                    t = (0, d.c)(),
                    r = (0, n.Ym)(),
                    [c, u] = (0, s.useState)([]),
                    [h, m] = (0, s.useState)(!0),
                    [x, p] = (0, s.useState)(""),
                    [b, g] = (0, s.useState)(1),
                    [y, f] = (0, s.useState)(1),
                    [w, k] = (0, s.useState)(0),
                    [v, j] = (0, s.useState)(null);
                (0, s.useEffect)(() => {
                    let t = localStorage.getItem("authToken");
                    if (!t) {
                        e.push("/".concat(r, "/login"));
                        return
                    }
                    N(t, b)
                }, [b, e, r]);
                let N = async (e, r) => {
                        try {
                            let e = await (0, i.v)("".concat("https://api.nationalidconvertor.com/api", "/convert/?page=").concat(r));
                            if (e.ok) {
                                let t = await e.json();
                                u(t.results || t), k(t.count || 0), t.count && f(Math.ceil(t.count / 10))
                            } else p(t("history.loadFailed") || "Failed to load history")
                        } catch (e) {
                            p(t("history.loadFailed") || "Failed to load history")
                        } finally {
                            m(!1)
                        }
                    },
                    C = async (e, r) => {
                        j(e);
                        try {
                            let o = await (0, i.v)("".concat("https://api.nationalidconvertor.com/api", "/convert/download/").concat(e, "/"));
                            if (!o.ok) throw Error(t("history.downloadFailed") || "Download failed");
                            let s = await o.blob(),
                                a = window.URL.createObjectURL(s),
                                d = document.createElement("a");
                            d.href = a, d.download = r.replace(".pdf", "_converted.jpeg"), document.body.appendChild(d), d.click(), document.body.removeChild(d), window.URL.revokeObjectURL(a)
                        } catch (e) {
                            p(t("history.downloadFailed") || "Failed to download file")
                        } finally {
                            j(null)
                        }
                    },
                    A = e => {
                        switch (e) {
                            case "completed":
                                return "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-200 dark:border-green-800";
                            case "processing":
                                return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800";
                            case "failed":
                                return "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800";
                            default:
                                return "bg-secondary text-secondary-foreground border-border"
                        }
                    };
                return (0, o.jsxs)("div", {
                    className: "min-h-screen bg-background",
                    children: [(0, o.jsx)(l.A, {}), (0, o.jsxs)("main", {
                        className: "container mx-auto px-4 py-8",
                        children: [(0, o.jsxs)("div", {
                            className: "mb-8",
                            children: [(0, o.jsx)("h1", {
                                className: "text-4xl font-bold mb-2 text-foreground",
                                children: t("history.title")
                            }), (0, o.jsxs)("p", {
                                className: "text-muted-foreground",
                                children: [t("history.totalConversions"), ":", " ", (0, o.jsx)("span", {
                                    className: "font-semibold text-foreground",
                                    children: w
                                })]
                            })]
                        }), x && (0, o.jsx)("div", {
                            className: "bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg mb-6",
                            children: x
                        }), h ? (0, o.jsxs)("div", {
                            className: "text-center py-12",
                            children: [(0, o.jsx)("div", {
                                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"
                            }), (0, o.jsx)("p", {
                                className: "mt-4 text-muted-foreground",
                                children: t("history.loading")
                            })]
                        }) : 0 === c.length ? (0, o.jsxs)("div", {
                            className: "bg-card rounded-lg shadow-lg p-12 text-center border border-border",
                            children: [(0, o.jsx)("div", {
                                className: "text-5xl mb-4",
                                children: "\uD83D\uDCC4"
                            }), (0, o.jsx)("p", {
                                className: "text-muted-foreground mb-4 text-lg",
                                children: t("history.noConversions")
                            }), (0, o.jsx)("a", {
                                href: "/".concat(r, "/dashboard"),
                                className: "inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition",
                                children: t("history.startConverting")
                            })]
                        }) : (0, o.jsxs)(o.Fragment, {
                            children: [(0, o.jsx)("div", {
                                className: "bg-card rounded-lg shadow-lg overflow-hidden border border-border",
                                children: (0, o.jsx)("div", {
                                    className: "overflow-x-auto",
                                    children: (0, o.jsxs)("table", {
                                        className: "w-full",
                                        children: [(0, o.jsx)("thead", {
                                            className: "bg-secondary border-b border-border",
                                            children: (0, o.jsxs)("tr", {
                                                children: [(0, o.jsx)("th", {
                                                    className: "px-6 py-4 text-left font-semibold text-sm text-foreground",
                                                    children: t("history.fcnFileName")
                                                }), (0, o.jsx)("th", {
                                                    className: "px-6 py-4 text-left font-semibold text-sm text-foreground",
                                                    children: t("history.date")
                                                }), (0, o.jsx)("th", {
                                                    className: "px-6 py-4 text-left font-semibold text-sm text-foreground",
                                                    children: t("history.status")
                                                }), (0, o.jsx)("th", {
                                                    className: "px-6 py-4 text-left font-semibold text-sm text-foreground",
                                                    children: t("history.action")
                                                })]
                                            })
                                        }), (0, o.jsx)("tbody", {
                                            children: c.map(e => (0, o.jsxs)("tr", {
                                                className: "border-b border-border hover:bg-secondary/50 transition",
                                                children: [(0, o.jsxs)("td", {
                                                    className: "px-6 py-4",
                                                    children: [(0, o.jsx)("div", {
                                                        className: "font-medium text-foreground",
                                                        children: e.FCN
                                                    }), (0, o.jsx)("div", {
                                                        className: "text-sm text-muted-foreground",
                                                        children: e.file_name
                                                    })]
                                                }), (0, o.jsx)("td", {
                                                    className: "px-6 py-4 text-sm text-foreground",
                                                    children: new Date(e.created_at).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                        day: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit"
                                                    })
                                                }), (0, o.jsx)("td", {
                                                    className: "px-6 py-4",
                                                    children: (0, o.jsx)("span", {
                                                        className: "px-3 py-1 rounded-full text-xs font-semibold border ".concat(A(e.status)),
                                                        children: e.status.charAt(0).toUpperCase() + e.status.slice(1)
                                                    })
                                                }), (0, o.jsx)("td", {
                                                    className: "px-6 py-4",
                                                    children: "completed" === e.status ? e.has_download_access ? (0, o.jsx)("button", {
                                                        onClick: () => C(e.id, e.file_name),
                                                        disabled: v === e.id,
                                                        className: "bg-blue-600 dark:bg-primary text-white dark:text-primary-foreground px-4 py-2 rounded-lg hover:bg-blue-700 dark:hover:opacity-90 transition text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2",
                                                        children: v === e.id ? (0, o.jsxs)(o.Fragment, {
                                                            children: [(0, o.jsx)("div", {
                                                                className: "w-4 h-4 border-2 border-white dark:border-primary-foreground border-t-transparent rounded-full animate-spin"
                                                            }), t("history.downloading")]
                                                        }) : t("history.download")
                                                    }) : (0, o.jsxs)("a", {
                                                        href: "/".concat(r, "/payment"),
                                                        className: "inline-flex items-center gap-2 bg-blue-600 dark:bg-primary text-white dark:text-primary-foreground px-4 py-2 rounded-lg hover:bg-blue-700 dark:hover:opacity-90 transition text-sm font-medium",
                                                        children: [(0, o.jsxs)("svg", {
                                                            xmlns: "http://www.w3.org/2000/svg",
                                                            width: "16",
                                                            height: "16",
                                                            viewBox: "0 0 24 24",
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            strokeWidth: "2",
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            children: [(0, o.jsx)("rect", {
                                                                width: "18",
                                                                height: "11",
                                                                x: "3",
                                                                y: "11",
                                                                rx: "2",
                                                                ry: "2"
                                                            }), (0, o.jsx)("path", {
                                                                d: "M7 11V7a5 5 0 0 1 10 0v4"
                                                            })]
                                                        }), t("history.upgradeToDownload")]
                                                    }) : (0, o.jsx)("span", {
                                                        className: "text-muted-foreground text-sm",
                                                        children: "-"
                                                    })
                                                })]
                                            }, e.id))
                                        })]
                                    })
                                })
                            }), y > 1 && (0, o.jsxs)("div", {
                                className: "mt-6 flex justify-center gap-2",
                                children: [(0, o.jsx)("button", {
                                    onClick: () => g(e => Math.max(1, e - 1)),
                                    disabled: 1 === b,
                                    className: "px-4 py-2 bg-card border border-border rounded-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed text-foreground",
                                    children: t("history.previous")
                                }), (0, o.jsxs)("span", {
                                    className: "px-4 py-2 text-foreground",
                                    children: [t("common.page"), " ", b, " ", t("common.of"), " ", y]
                                }), (0, o.jsx)("button", {
                                    onClick: () => g(e => Math.min(y, e + 1)),
                                    disabled: b === y,
                                    className: "px-4 py-2 bg-card border border-border rounded-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed text-foreground",
                                    children: t("history.next")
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
                default: () => s.a
            });
            var o = r(4839),
                s = r.n(o)
        },
        6046: (e, t, r) => {
            "use strict";
            var o = r(6658);
            r.o(o, "notFound") && r.d(t, {
                notFound: function() {
                    return o.notFound
                }
            }), r.o(o, "usePathname") && r.d(t, {
                usePathname: function() {
                    return o.usePathname
                }
            }), r.o(o, "useRouter") && r.d(t, {
                useRouter: function() {
                    return o.useRouter
                }
            }), r.o(o, "useSearchParams") && r.d(t, {
                useSearchParams: function() {
                    return o.useSearchParams
                }
            })
        },
        3518: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => d
            });
            var o = r(2115),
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
            let a = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
            var d = (e, t) => {
                let r = (0, o.forwardRef)((r, d) => {
                    let {
                        color: n = "currentColor",
                        size: l = 24,
                        strokeWidth: i = 2,
                        absoluteStrokeWidth: c,
                        children: u,
                        ...h
                    } = r;
                    return (0, o.createElement)("svg", {
                        ref: d,
                        ...s,
                        width: l,
                        height: l,
                        stroke: n,
                        strokeWidth: c ? 24 * Number(i) / Number(l) : i,
                        className: "lucide lucide-".concat(a(e)),
                        ...h
                    }, [...t.map(e => {
                        let [t, r] = e;
                        return (0, o.createElement)(t, r)
                    }), ...(Array.isArray(u) ? u : [u]) || []])
                });
                return r.displayName = "".concat(e), r
            }
        },
        295: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => o
            });
            let o = (0, r(3518).A)("Bell", [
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
                A: () => o
            });
            let o = (0, r(3518).A)("Monitor", [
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
                A: () => o
            });
            let o = (0, r(3518).A)("Moon", [
                ["path", {
                    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
                    key: "a7tn18"
                }]
            ])
        },
        8372: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => o
            });
            let o = (0, r(3518).A)("Sun", [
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
                A: () => o
            });
            let o = (0, r(3518).A)("X", [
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
                c: () => a
            });
            var o = r(766);

            function s(e, t) {
                return (...e) => {
                    try {
                        return t(...e)
                    } catch {
                        throw Error(void 0)
                    }
                }
            }
            let a = s(0, o.c3);
            s(0, o.kc)
        },
        3887: (e, t, r) => {
            "use strict";

            function o(e) {
                return () => {
                    throw Error(`\`${e}\` is not supported in Client Components.`)
                }
            }

            function s(...e) {
                return o("getRequestConfig")
            }
            r.d(t, {
                M6: () => s
            }), o("getFormatter"), o("getNow"), o("getTimeZone"), o("getMessages"), o("getLocale"), o("getExtracted"), o("getTranslations"), o("setRequestLocale")
        }
    },
    e => {
        var t = t => e(e.s = t);
        e.O(0, [839, 766, 815, 441, 517, 358], () => t(7220)), _N_E = e.O()
    }
]);