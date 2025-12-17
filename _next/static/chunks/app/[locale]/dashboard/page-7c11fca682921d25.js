(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [758], {
        359: (e, r, a) => {
            Promise.resolve().then(a.bind(a, 2088))
        },
        2088: (e, r, a) => {
            "use strict";
            a.r(r), a.d(r, {
                default: () => b
            });
            var s = a(5155),
                d = a(2115),
                t = a(6046),
                n = a(3878),
                o = a(766),
                l = a(3815),
                i = a(9873),
                c = a(4080),
                m = a(5739);

            function b() {
                let e = (0, t.useRouter)(),
                    r = (0, n.c)(),
                    a = (0, o.Ym)(),
                    [b, g] = (0, d.useState)(!1),
                    [x, u] = (0, d.useState)(!0),
                    [h, p] = (0, d.useState)([]),
                    [y, f] = (0, d.useState)("single");
                (0, d.useEffect)(() => {
                    if (!localStorage.getItem("authToken")) {
                        e.push("/".concat(a, "/login"));
                        return
                    }
                    g(!0), v(), u(!1)
                }, [e, a]);
                let v = async () => {
                    try {
                        let r = await (0, m.v)("".concat("https://api.nationalidconvertor.com/api", "/payments/user-plans/"));
                        if (r.ok) {
                            var e;
                            let a = await r.json();
                            p(null !== (e = null == a ? void 0 : a.results) && void 0 !== e ? e : [])
                        }
                    } catch (e) {}
                };
                if (x) return (0, s.jsx)("div", {
                    className: "flex items-center justify-center min-h-screen bg-background",
                    children: (0, s.jsx)("div", {
                        className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary"
                    })
                });
                if (!b) return null;
                let k = h.some(e => e.plan_id >= 3 && e.conversions_remaining > 0),
                    j = h.reduce((e, r) => e + r.conversions_used, 0),
                    N = h.reduce((e, r) => e + r.conversions_limit, 0),
                    w = h.reduce((e, r) => e + r.conversions_remaining, 0),
                    _ = N > 0 ? j / N * 100 : 0;
                return (0, s.jsxs)("div", {
                    className: "min-h-screen bg-background",
                    children: [(0, s.jsx)(l.A, {}), (0, s.jsxs)("main", {
                        className: "container mx-auto px-4 py-8",
                        children: [(0, s.jsx)("div", {
                            className: "mb-8",
                            children: (0, s.jsx)("p", {
                                className: "text-muted-foreground",
                                children: r("dashboard.uploadDescription")
                            })
                        }), (0, s.jsxs)("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                            children: [(0, s.jsxs)("div", {
                                className: "lg:col-span-2",
                                children: [k && (0, s.jsxs)("div", {
                                    className: "mb-6 flex gap-2 bg-card rounded-lg shadow p-2 border border-border",
                                    children: [(0, s.jsx)("button", {
                                        onClick: () => f("single"),
                                        className: "flex-1 py-3 px-6 rounded-lg font-semibold transition ".concat("single" === y ? "bg-black dark:bg-primary text-white dark:text-primary-foreground" : "bg-gray-200 dark:bg-secondary text-gray-700 dark:text-secondary-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                        children: r("dashboard.singleUpload")
                                    }), (0, s.jsx)("button", {
                                        onClick: () => f("bulk"),
                                        className: "flex-1 py-3 px-6 rounded-lg font-semibold transition ".concat("bulk" === y ? "bg-black dark:bg-primary text-white dark:text-primary-foreground" : "bg-gray-200 dark:bg-secondary text-gray-700 dark:text-secondary-foreground hover:bg-gray-300 dark:hover:bg-accent"),
                                        children: r("dashboard.bulkUpload")
                                    })]
                                }), "single" === y ? (0, s.jsx)(i.A, {}) : (0, s.jsx)(c.A, {})]
                            }), (0, s.jsxs)("div", {
                                className: "space-y-6",
                                children: [(0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h2", {
                                        className: "text-xl font-bold mb-4 text-foreground",
                                        children: r("dashboard.yourUsage")
                                    }), (0, s.jsxs)("div", {
                                        className: "space-y-4",
                                        children: [(0, s.jsxs)("div", {
                                            children: [(0, s.jsxs)("div", {
                                                className: "flex justify-between mb-2",
                                                children: [(0, s.jsx)("span", {
                                                    className: "text-sm font-medium text-foreground",
                                                    children: r("dashboard.conversionsUsed")
                                                }), (0, s.jsxs)("span", {
                                                    className: "text-sm font-bold text-gray-900 dark:text-primary",
                                                    children: [j, " / ", N]
                                                })]
                                            }), (0, s.jsx)("div", {
                                                className: "w-full bg-gray-200 dark:bg-secondary rounded-full h-2",
                                                children: (0, s.jsx)("div", {
                                                    className: "bg-gray-900 dark:bg-primary h-2 rounded-full transition-all",
                                                    style: {
                                                        width: "".concat(_, "%")
                                                    }
                                                })
                                            })]
                                        }), (0, s.jsx)("div", {
                                            className: "pt-4 border-t border-border",
                                            children: (0, s.jsxs)("p", {
                                                className: "text-sm text-muted-foreground mb-4",
                                                children: [r("dashboard.youHave"), " ", (0, s.jsx)("span", {
                                                    className: "font-bold text-gray-900 dark:text-primary",
                                                    children: w
                                                }), " ", r("dashboard.conversionsRemaining")]
                                            })
                                        })]
                                    })]
                                }), h.length > 0 ? (0, s.jsxs)("div", {
                                    className: "bg-card rounded-lg shadow-lg p-6 border border-border",
                                    children: [(0, s.jsx)("h2", {
                                        className: "text-xl font-bold mb-4 text-foreground",
                                        children: r("dashboard.currentPlan")
                                    }), h.map(e => (0, s.jsxs)("div", {
                                        className: "mb-4 last:mb-0",
                                        children: [(0, s.jsxs)("div", {
                                            className: "flex items-center justify-between mb-2",
                                            children: [(0, s.jsx)("h3", {
                                                className: "text-lg font-semibold text-gray-900 dark:text-primary",
                                                children: e.plan_name
                                            }), (0, s.jsx)("span", {
                                                className: "px-3 py-1 bg-black dark:bg-primary text-white dark:text-primary-foreground text-xs font-semibold rounded-full",
                                                children: r("common.active")
                                            })]
                                        }), (0, s.jsxs)("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: [e.conversions_remaining, " / ", e.conversions_limit, " ", r("dashboard.conversionsLeft")]
                                        })]
                                    }, e.id)), (0, s.jsx)("a", {
                                        href: "/".concat(a, "/payment"),
                                        className: "block w-full mt-4 bg-black dark:bg-primary text-white dark:text-primary-foreground py-2 rounded-lg text-center font-medium hover:bg-gray-900 dark:hover:opacity-90 transition",
                                        children: r("dashboard.upgradePlan")
                                    })]
                                }) : (0, s.jsxs)("div", {
                                    className: "bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6",
                                    children: [(0, s.jsx)("h3", {
                                        className: "font-bold mb-2 text-foreground",
                                        children: r("dashboard.noActivePlans")
                                    }), (0, s.jsx)("p", {
                                        className: "text-sm text-muted-foreground mb-4",
                                        children: r("dashboard.purchasePlanToStart")
                                    }), (0, s.jsx)("a", {
                                        href: "/".concat(a, "/payment"),
                                        className: "block w-full bg-black dark:bg-primary text-white dark:text-primary-foreground py-2 rounded-lg text-center font-medium hover:bg-gray-900 dark:hover:opacity-90 transition",
                                        children: r("dashboard.viewPricing")
                                    })]
                                }), !k && h.length > 0 && (0, s.jsxs)("div", {
                                    className: "bg-secondary border border-border rounded-lg p-6",
                                    children: [(0, s.jsx)("h3", {
                                        className: "font-bold mb-2 text-foreground",
                                        children: r("dashboard.upgradeForBulk")
                                    }), (0, s.jsx)("p", {
                                        className: "text-sm text-muted-foreground mb-4",
                                        children: r("dashboard.upgradeForBulkDesc")
                                    }), (0, s.jsx)("a", {
                                        href: "/".concat(a, "/payment"),
                                        className: "inline-block bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition text-sm font-medium",
                                        children: r("dashboard.upgradeNow")
                                    })]
                                })]
                            })]
                        })]
                    })]
                })
            }
        }
    },
    e => {
        var r = r => e(e.s = r);
        e.O(0, [839, 766, 815, 856, 441, 517, 358], () => r(359)), _N_E = e.O()
    }
]);